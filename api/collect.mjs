#!/usr/bin/env node
/* まちジオポータルAPI 索引収集
   各自治体の公式カタログ（CKAN互換 package_search）からメタデータだけを収集し、
   分野（統一11分類）→シリーズ→データセットの階層を付けて索引JSONを生成する。
   データ本体は取得・保存しない。リソースURLは公開先をそのまま保持する。
   分野・シリーズ判定は common/catalog.js のロジックをそのまま抽出して使う
   （サイト表示とAPIで分類がずれないようにするため）。

   使い方: node api/collect.mjs [--only key,key] [--out api/index-data]
   出力: <out>/meta.json, municipalities.json, search-index.json,
         series.json, ds/<key>.json, report.json
*/
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const argVal = (name, dflt) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : dflt;
};
const OUT = path.resolve(BASE, argVal('--out', 'api/index-data'));
const ONLY = argVal('--only', '') ? new Set(argVal('--only', '').split(',')) : null;
const UA = 'machi-geo-portal-api-indexer (personal, non-official; metadata only)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- hub SITES（自治体一覧の正本） ---------- */
function hubSites() {
  const src = fs.readFileSync(path.join(BASE, 'site-hub/app.js'), 'utf8');
  const m = src.match(/const SITES = (\[[\s\S]*?\n\]);/);
  if (!m) throw new Error('site-hub/app.js から SITES を読めません');
  return eval(m[1]); // 自リポジトリ内の定数配列のみ
}

/* ---------- catalog.js から分類ロジックを抽出 ---------- */
function loadClassifier(orgName, hier, appExtra) {
  const src = fs.readFileSync(path.join(BASE, 'common/catalog.js'), 'utf8');
  const cut = (start, end) => {
    const i = src.indexOf(start);
    const j = src.indexOf(end, i);
    if (i < 0 || j < 0) throw new Error(`catalog.js 抽出失敗: ${start}`);
    return src.slice(i, j);
  };
  const code = [
    'const SITE = Object.assign({ orgName: ' + JSON.stringify(orgName || '') + ' }, ' + JSON.stringify(appExtra || {}) + ');',
    'const HIER = ' + JSON.stringify(hier || {}) + ';',
    'const fileCountOf = (list) => list.reduce((n, ds) => n + (ds.resources || []).length, 0);',
    'const sortNodes = (nodes) => nodes;',
    cut('const KNOWN_EXTS', '/* 公開先URLは'),
    cut('/* 統一分野（表示順） */', '/* ノードの並び順'),
    cut('const LICENSE_LABELS', 'const orgMatches'),
    'return { FIELD_ORDER, formatOf, buildHierarchy, normalizeDataset };',
  ].join('\n');
  return new Function(code)();
}

/* ---------- カタログ取得 ---------- */
/* http のカタログ（新潟市など）は undici fetch で大きな応答が止まる事例があるため
   node:http で取得する。curl / python urllib では同URLが数秒で返ることを実測済み。 */
function fetchJsonHttp(url) {
  return new Promise((resolve, reject) => {
    const req = http.get(url, { headers: { 'User-Agent': UA, Accept: 'application/json', Connection: 'close' } }, (resp) => {
      if (resp.statusCode < 200 || resp.statusCode >= 300) {
        resp.resume();
        reject(new Error('HTTP ' + resp.statusCode));
        return;
      }
      const chunks = [];
      resp.on('data', (c) => chunks.push(c));
      resp.on('end', () => {
        try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); }
        catch (e) { reject(e); }
      });
      resp.on('error', reject);
    });
    req.setTimeout(120000, () => req.destroy(new Error('The operation was aborted due to timeout')));
    req.on('error', reject);
  });
}

async function fetchJson(url, tries = 3) {
  let lastErr;
  for (let t = 0; t < tries; t++) {
    try {
      if (url.startsWith('http://')) return await fetchJsonHttp(url);
      const resp = await fetch(url, {
        headers: { 'User-Agent': UA, Accept: 'application/json' },
        signal: AbortSignal.timeout(120000),
      });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      return await resp.json();
    } catch (e) {
      lastErr = e;
      if (t < tries - 1) await sleep(1500 * (t + 1));
    }
  }
  throw lastErr;
}

async function fetchCatalogAll(apiUrl, params = {}, rows = 500) {
  if (apiUrl.endsWith('.json') || apiUrl.includes('?')) { // DCAT data.json / ArcGIS Hub items 等の静的カタログ
    if (apiUrl.includes('{startindex}')) { // ArcGIS Hub のページング（1始まり）
      const all = [];
      for (let startindex = 1; ; ) {
        const json = await fetchJson(apiUrl.replace('{startindex}', String(startindex)));
        const page = Array.isArray(json.features)
          ? json.features.map((f) => f.properties || {}) : [];
        all.push(...page);
        const count = json.numberMatched || all.length;
        if (!page.length || all.length >= count) return { datasets: all, count };
        startindex += page.length;
        await sleep(150);
      }
    }
    const json = await fetchJson(apiUrl);
    const datasets = Array.isArray(json.features)
      ? json.features.map((f) => f.properties || {})
      : (json.dataset || json.datasets || []);
    return { datasets, count: json.numberMatched || datasets.length };
  }
  const all = [];
  for (let start = 0; ; ) {
    const qs = new URLSearchParams({ ...params, rows: String(rows), start: String(start) });
    const json = await fetchJson(`${apiUrl}?${qs}`);
    const page = (json.result && json.result.results) || [];
    all.push(...page);
    const count = (json.result && json.result.count) || all.length;
    if (!page.length || all.length >= count) return { datasets: all, count };
    start += page.length;
    await sleep(150);
  }
}

/* 自治体への割り当て判定（catalog.js orgMatches + fq/catalogQ 相当） */
function assignPredicate(site) {
  const app = site.app || {};
  if (app.orgId != null) {
    const ids = (Array.isArray(app.orgId) ? app.orgId : [app.orgId]).map(String);
    return (ds) => {
      const o = ds.organization || {};
      return ids.includes(String(o.id)) || ids.includes(String(o.name))
        || (o.names || []).some((n) => ids.includes(String(n)));
    };
  }
  if (app.catalogAllFq) {
    const fq = app.catalogAllFq;
    const multi = fq.match(/^organization:\((.+)\)$/);
    if (multi) {
      const pats = multi[1].split(/\s+OR\s+/).map((s) => s.trim());
      return (ds) => {
        const name = String((ds.organization && ds.organization.name) || '');
        return pats.some((p) => p.endsWith('*') ? name.startsWith(p.slice(0, -1)) : name === p);
      };
    }
    const m = fq.match(/^organization:(\S+)$/);
    if (m) {
      const pat = m[1];
      return (ds) => {
        const o = ds.organization || {};
        const names = [String(o.name || ''), String(o.id || ''), ...(o.names || []).map(String)];
        return pat.endsWith('*')
          ? names.some((n) => n.startsWith(pat.slice(0, -1)))
          : names.includes(pat);
      };
    }
  }
  if (app.catalogQ) {
    const q = app.catalogQ;
    return (ds) => String(ds.title || ds.name || '').includes(q)
      || String(ds.notes || '').includes(q);
  }
  return () => true; // 単独カタログは全件がその自治体
}

const MAP_FORMATS = new Set(['GEOJSON', 'KML', 'KMZ', 'SHP', 'GML', 'FGB']);
const stripHtml = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

async function main() {
  const hub = hubSites().filter((s) => !ONLY || ONLY.has(s.key));
  const sites = new Map();
  for (const h of hub) {
    const cfg = JSON.parse(fs.readFileSync(path.join(BASE, 'sites', h.key, 'site.json'), 'utf8'));
    sites.set(h.key, { hub: h, cfg });
  }
  /* カタログAPI単位にまとめて取得（同じカタログを自治体数分叩かない）。
     organization fq が効くカタログは自治体を束ねて絞り込み、
     catalogQ の自治体は個別に、orgId 判定のカタログは全体を1回取得する。 */
  const jobs = []; // {apiUrl, params, keys, label}
  const catalogs = new Map();
  for (const [key, { cfg }] of sites) {
    const w = cfg.worker || {};
    const scheme = w.apiScheme || 'https';
    const apiUrl = w.apiFile
      ? `${scheme}://${w.apiHost}/${w.apiFile}`
      : `${scheme}://${w.apiHost}/${w.apiPath || 'api/3/action'}/package_search${w.apiSuffix || ''}`;
    if (!catalogs.has(apiUrl)) catalogs.set(apiUrl, []);
    catalogs.get(apiUrl).push(key);
  }
  for (const [apiUrl, keys] of catalogs) {
    const fqKeys = []; const wholeKeys = [];
    for (const key of keys) {
      const app = sites.get(key).cfg.app || {};
      if (app.catalogQ) {
        jobs.push({ apiUrl, params: { q: app.catalogQ }, keys: [key], label: key });
      } else if (app.catalogAllFq && /^organization:/.test(app.catalogAllFq)) {
        fqKeys.push(key);
      } else {
        wholeKeys.push(key);
      }
    }
    for (let i = 0; i < fqKeys.length; i += 40) {
      const chunk = fqKeys.slice(i, i + 40);
      const pats = chunk.map((k) => sites.get(k).cfg.app.catalogAllFq.replace(/^organization:/, ''));
      const fq = pats.length === 1 && !pats[0].startsWith('(')
        ? `organization:${pats[0]}` : `organization:(${pats.join(' OR ')})`;
      jobs.push({ apiUrl, params: { fq }, keys: chunk, label: chunk[0] + '+' + chunk.length });
    }
    if (wholeKeys.length) jobs.push({ apiUrl, params: {}, keys: wholeKeys, label: wholeKeys[0] + '+' + wholeKeys.length });
  }
  console.log(`自治体 ${sites.size} / カタログ ${catalogs.size} / 取得ジョブ ${jobs.length}`);

  const perSite = new Map(); // key -> datasets[]
  const report = { catalogs: [], sites: {} };
  const queue = [...jobs];
  async function worker() {
    while (queue.length) {
      const job = queue.shift();
      const t0 = Date.now();
      try {
        let fetched;
        try {
          fetched = await fetchCatalogAll(job.apiUrl, job.params, 500);
        } catch (e1) {
          fetched = await fetchCatalogAll(job.apiUrl, job.params, 100);
        }
        const { datasets, count } = fetched;
        const firstCfg = sites.get(job.keys[0]).cfg;
        const { normalizeDataset } = loadClassifier('', {}, {
          catalogDatasetUrl: (firstCfg.app || {}).catalogDatasetUrl,
          arcgisLayers: (firstCfg.app || {}).arcgisLayers,
          arcgisQuery: (firstCfg.app || {}).arcgisQuery,
          orgName: (firstCfg.app || {}).orgName,
        });
        const norm = datasets.map((ds) => normalizeDataset(structuredClone(ds)));
        for (const key of job.keys) {
          const pred = assignPredicate(sites.get(key).cfg);
          const prev = perSite.get(key) || [];
          const seen = new Set(prev.map((d) => String(d.id || d.name)));
          perSite.set(key, prev.concat(norm.filter(pred).filter((d) => !seen.has(String(d.id || d.name)))));
        }
        report.catalogs.push({ apiUrl: job.apiUrl, label: job.label, sites: job.keys.length, count, fetched: datasets.length, ms: Date.now() - t0 });
        console.log(`ok ${job.label} ${job.apiUrl} count=${count} fetched=${datasets.length}`);
      } catch (e) {
        report.catalogs.push({ apiUrl: job.apiUrl, label: job.label, sites: job.keys.length, error: String(e.message || e) });
        console.log(`NG ${job.label} ${job.apiUrl} ${e.message || e}`);
        for (const key of job.keys) if (!perSite.has(key)) perSite.set(key, null);
      }
    }
  }
  await Promise.all(Array.from({ length: 4 }, worker));

  /* ---------- 索引生成 ---------- */
  fs.mkdirSync(path.join(OUT, 'ds'), { recursive: true });
  const municipalities = [];
  const searchIndex = [];
  const seriesIndex = [];
  let totalDs = 0; let totalRes = 0; let failed = [];
  for (const h of hub) {
    const { cfg } = sites.get(h.key);
    const datasets = perSite.get(h.key);
    const base = {
      key: h.key, name: h.name, code: h.code, pref: h.pref,
      catalogTotal: h.catalogTotal, mapDatasets: h.datasets,
      catalogName: h.catalog, catalogUrl: h.catalogUrl,
      portalUrl: `https://open-data-map-hub.pages.dev/${h.key}/`,
      catalogPageUrl: `https://open-data-map-hub.pages.dev/${h.key}/catalog.html`,
      summary: h.summary || '',
    };
    if (!datasets) { failed.push(h.key); municipalities.push({ ...base, indexed: false }); continue; }
    const cls = loadClassifier(cfg.app && cfg.app.orgName, cfg.app && cfg.app.catalogHierarchy);
    const hier = cls.buildHierarchy(datasets);
    const fieldOfDs = new Map(); const seriesOfDs = new Map();
    for (const f of hier.fields) {
      for (const node of f.nodes) {
        for (const ds of node.datasets) {
          fieldOfDs.set(ds, f.field);
          seriesOfDs.set(ds, node.series || null);
        }
        if (node.series) {
          seriesIndex.push({
            municipality: h.key, municipalityName: h.name, pref: h.pref,
            field: f.field, series: node.series, datasets: node.datasets.length,
            files: node.datasets.reduce((n, d) => n + (d.resources || []).length, 0),
          });
        }
      }
    }
    const records = datasets.map((ds) => {
      const resources = (ds.resources || []).map((r) => ({
        id: String(r.id || ''), name: r.name || '', format: cls.formatOf(r),
        url: r.url || '', size: r.size != null ? Number(r.size) || null : null,
        last_modified: r.last_modified || r.created || '',
        description: stripHtml(r.description).slice(0, 500),
        license: r.resource_license_id || '',
      })).filter((r) => /^https?:\/\//.test(r.url));
      const field = fieldOfDs.get(ds) || 'その他';
      const series = seriesOfDs.get(ds) || null;
      const rec = {
        id: String(ds.id || ds.name || ''), name: String(ds.name || ds.id || ''),
        title: ds.title || ds.name || '',
        notes: stripHtml(ds.notes).slice(0, 2000),
        municipality: h.key, municipalityName: h.name, pref: h.pref, code: h.code,
        field, series,
        license_title: ds.license_title || '', license_id: ds.license_id || '',
        author: ds.author || '', maintainer: ds.maintainer || '',
        metadata_created: ds.metadata_created || '',
        metadata_modified: ds.metadata_modified || '',
        tags: (ds.tags || []).map((t) => t.name || t).filter(Boolean),
        groups: (ds.groups || []).map((g) => g.title || g.display_name || g.name).filter(Boolean),
        organization: {
          name: (ds.organization && ds.organization.name) || '',
          title: (ds.organization && (ds.organization.title || ds.organization.name)) || h.name,
        },
        officialUrl: ds.official_url
          || ((cfg.app && cfg.app.catalogDatasetUrl) ? cfg.app.catalogDatasetUrl + encodeURIComponent(String(ds.name || ds.id || '')) : ''),
        portalUrl: base.catalogPageUrl,
        resources,
      };
      searchIndex.push([
        h.key, rec.id, rec.title, cls.FIELD_ORDER.indexOf(field), series || '',
        [...new Set(resources.map((r) => r.format))].join(','),
        rec.metadata_modified.slice(0, 10),
        (rec.title + ' ' + (series || '') + ' ' + rec.tags.join(' ') + ' ' + rec.notes.slice(0, 120)).toLowerCase(),
        resources.some((r) => MAP_FORMATS.has(r.format)) ? 1 : 0,
      ]);
      totalRes += resources.length;
      return rec;
    });
    totalDs += records.length;
    fs.writeFileSync(path.join(OUT, 'ds', h.key + '.json'), JSON.stringify(records));
    municipalities.push({
      ...base, indexed: true, indexedDatasets: records.length,
      indexedFiles: records.reduce((n, r) => n + r.resources.length, 0),
      fields: hier.fields.map((f) => ({ field: f.field, datasets: f.count, files: f.files })),
    });
    report.sites[h.key] = { catalogTotal: h.catalogTotal, indexed: records.length };
  }
  const meta = {
    generated_at: new Date().toISOString(),
    municipalities: municipalities.length,
    indexedMunicipalities: municipalities.filter((m) => m.indexed).length,
    datasets: totalDs, resources: totalRes, series: seriesIndex.length,
    failed,
    note: '個人運営・非公式。自治体とは無関係。メタデータのみを索引し、データ本体は公開先を直接参照する。',
  };
  fs.writeFileSync(path.join(OUT, 'meta.json'), JSON.stringify(meta, null, 1));
  fs.writeFileSync(path.join(OUT, 'municipalities.json'), JSON.stringify(municipalities));
  fs.writeFileSync(path.join(OUT, 'search-index.json'), JSON.stringify(searchIndex));
  fs.writeFileSync(path.join(OUT, 'series.json'), JSON.stringify(seriesIndex));
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 1));
  console.log(JSON.stringify(meta, null, 1));
  const sizes = ['meta.json', 'municipalities.json', 'search-index.json', 'series.json']
    .map((f) => `${f}=${fs.statSync(path.join(OUT, f)).size}`).join(' ');
  console.log(sizes);
}

main().catch((e) => { console.error(e); process.exit(1); });
