/* まちジオポータルAPI Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later
   個人運営・非公式。自治体とは無関係。
   メタデータ索引（KV）のみを配信する。データ本体は複製・保存せず、
   リソースURLは公開先をそのまま返す。 */
'use strict';

const FIELD_ORDER = ['防災・安全', '健康・福祉', '子育て・教育', '交通', '観光・文化',
  '自然・環境', 'まちづくり・土地', '産業・経済', '人口・統計', '施設・行政', 'その他'];
const PORTAL = 'https://open-data-map-hub.pages.dev';

let cache = {}; // isolate内キャッシュ（KV読み取り削減）
async function kvJson(env, key) {
  if (cache[key]) return cache[key];
  const v = await env.INDEX.get(key, 'json');
  if (v && (key === 'meta' || key === 'municipalities' || key === 'search-index' || key === 'series')) {
    cache = { [key]: v, ...cache };
    if (Object.keys(cache).length > 8) cache = { [key]: v };
  }
  return v;
}

const shardCache = new Map();
async function kvShard(env, key) {
  if (shardCache.has(key)) return shardCache.get(key);
  const v = await env.INDEX.get(key, 'json');
  if (shardCache.size > 24) shardCache.clear();
  shardCache.set(key, v);
  return v;
}
const hashId = (id) => {
  let h = 5381;
  for (const ch of String(id)) h = ((h * 33) ^ ch.codePointAt(0)) >>> 0;
  return h;
};
/* 自治体シャードから1件取得（大きい自治体はidハッシュ分割） */
async function loadDataset(env, key, id) {
  const shard = await kvShard(env, 'ds/' + key);
  if (!shard) return null;
  if (Array.isArray(shard)) return shard.find((d) => d.id === id || d.name === id) || null;
  if (shard.chunks) {
    const chunk = await kvShard(env, `ds/${key}/${hashId(id) % shard.chunks}`);
    return (chunk || []).find((d) => d.id === id || d.name === id) || null;
  }
  return null;
}

const json = (obj, status = 200, maxAge = 300) => new Response(JSON.stringify(obj), {
  status,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Cache-Control': `public, max-age=${maxAge}`,
  },
});
const err = (msg, status = 400) => json({ success: false, error: { message: msg } }, status, 0);

/* 検索の表記ゆれ正規化（catalog.js と同じ考え方） */
const normalizeSearch = (str) => String(str || '').normalize('NFKC').toLowerCase()
  .replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));

function parseFq(fq) {
  const out = {};
  if (!fq) return out;
  for (const m of fq.matchAll(/(\w+):(?:"([^"]+)"|\(([^)]+)\)|(\S+))/g)) {
    const val = m[2] || m[3] || m[4] || '';
    out[m[1]] = val.split(/\s+OR\s+/).map((s) => s.trim().replace(/^"|"$/g, '')).filter(Boolean);
  }
  return out;
}

/* search-index レコード:
   [municipalityKey, id, title, fieldIdx, series, formatsCsv, modified, searchText, hasMap] */
async function search(env, params) {
  const index = await kvJson(env, 'search-index');
  const municipalities = await kvJson(env, 'municipalities');
  if (!index || !municipalities) return null;
  const byKey = new Map(municipalities.map((m) => [m.key, m]));
  const q = normalizeSearch(params.q || '').split(/\s+/).filter(Boolean)
    .filter((t) => t !== '*:*' && t !== '*');
  const formats = (params.format || []).map((f) => f.toUpperCase());
  const fields = params.field || [];
  const munis = params.municipality || [];
  const prefs = params.pref || [];
  const seriesQ = params.series || '';
  const hits = [];
  for (const rec of index) {
    const [key, id, title, fieldIdx, series, formatsCsv, modified, text, hasMap] = rec;
    if (munis.length && !munis.includes(key)) {
      const m = byKey.get(key);
      if (!m || !munis.includes(m.name) && !munis.includes(m.code)) continue;
    }
    if (prefs.length) {
      const m = byKey.get(key);
      if (!m || !prefs.includes(m.pref)) continue;
    }
    if (fields.length && !fields.includes(FIELD_ORDER[fieldIdx])) continue;
    if (seriesQ && series !== seriesQ) continue;
    if (formats.length) {
      const fs = formatsCsv.split(',');
      if (!formats.some((f) => fs.includes(f))) continue;
    }
    if (params.mapOnly && !hasMap) continue;
    if (q.length && !q.every((t) => text.includes(t)
      || normalizeSearch((byKey.get(key) || {}).name || '').includes(t))) continue;
    hits.push(rec);
  }
  const sort = params.sort || 'metadata_modified desc';
  if (/title/.test(sort)) {
    const dir = /desc/.test(sort) ? -1 : 1;
    hits.sort((a, b) => dir * a[2].localeCompare(b[2], 'ja'));
  } else if (/metadata_modified asc|modified-asc/.test(sort)) {
    hits.sort((a, b) => a[6].localeCompare(b[6]));
  } else {
    hits.sort((a, b) => b[6].localeCompare(a[6]));
  }
  const rows = Math.min(Math.max(parseInt(params.rows || '20', 10) || 20, 0), 1000);
  const start = Math.max(parseInt(params.start || '0', 10) || 0, 0);
  const page = hits.slice(start, start + rows);
  /* ページ分の完全レコードを自治体シャードから取得 */
  const results = (await Promise.all(
    page.map((rec) => loadDataset(env, rec[0], rec[1])))).filter(Boolean)
    .map((ds) => ({ ...ds, resources: ds.resources.map(
      (r) => ({ ...r, format: displayFormat(r.format) })) }));
  return { count: hits.length, results, start, rows };
}

const displayFormat = (f) => f === 'GEOJSON' ? 'GeoJSON' : f;
function toCkan(ds, origin) {
  return {
    id: ds.id, name: ds.name, title: ds.title, notes: ds.notes,
    license_title: ds.license_title, license_id: ds.license_id,
    author: ds.author, maintainer: ds.maintainer,
    metadata_created: ds.metadata_created, metadata_modified: ds.metadata_modified,
    num_resources: ds.resources.length, num_tags: ds.tags.length,
    organization: {
      name: ds.municipality, title: ds.municipalityName,
      description: `${ds.pref} ${ds.municipalityName}（まちジオポータル自治体キー: ${ds.municipality}）`,
    },
    groups: [{ name: ds.field, title: ds.field, display_name: ds.field }],
    tags: ds.tags.map((t) => ({ name: t, display_name: t })),
    resources: ds.resources.map((r) => ({
      id: r.id, name: r.name, format: displayFormat(r.format), url: r.url,
      size: r.size, last_modified: r.last_modified, description: r.description,
      license_id: r.license || undefined,
    })),
    extras: [
      { key: 'municipality', value: ds.municipality },
      { key: 'municipality_name', value: ds.municipalityName },
      { key: 'prefecture', value: ds.pref },
      { key: 'municipality_code', value: ds.code },
      { key: 'field', value: ds.field },
      ...(ds.series ? [{ key: 'series', value: ds.series }] : []),
      { key: 'official_url', value: ds.officialUrl },
      { key: 'portal_url', value: ds.portalUrl },
    ],
    /* まちジオポータル独自の階層情報 */
    machi_geo: {
      municipality: ds.municipality, municipalityName: ds.municipalityName,
      pref: ds.pref, code: ds.code, field: ds.field, series: ds.series,
      officialUrl: ds.officialUrl, portalUrl: ds.portalUrl,
    },
  };
}

const DOCS = (origin, meta) => ({
  name: 'まちジオポータルAPI',
  description: '自治体オープンデータのメタデータを、分野（統一11分類）→シリーズ→データセットの階層付きで配信するAPI。個人運営・非公式で、自治体とは無関係。データ本体は複製・保存せず、リソースURLは公開先をそのまま返す。',
  portal: PORTAL,
  index: meta,
  endpoints: {
    municipalities: `${origin}/api/v1/municipalities?pref=大分県&q=市`,
    municipality: `${origin}/api/v1/municipalities/oita`,
    search: `${origin}/api/v1/search?q=AED&format=GeoJSON&field=防災・安全&municipality=oita&rows=20&start=0`,
    fields: `${origin}/api/v1/fields`,
    series: `${origin}/api/v1/series?municipality=oita&field=防災・安全`,
    ckan_package_search: `${origin}/api/3/action/package_search?q=AED&fq=res_format:GeoJSON&rows=20`,
    ckan_package_show: `${origin}/api/3/action/package_show?id=<dataset id>&municipality=oita`,
    ckan_organization_list: `${origin}/api/3/action/organization_list`,
    ckan_group_list: `${origin}/api/3/action/group_list`,
  },
  search_params: {
    q: 'キーワード（空白区切りAND、表記ゆれ正規化あり）',
    format: '形式（GeoJSON,CSV,SHP,FGB等、カンマ区切り複数可）',
    field: '分野（統一11分類: ' + FIELD_ORDER.join('、') + '）',
    municipality: '自治体キー／自治体名／自治体コード（カンマ区切り複数可）',
    pref: '都道府県名（カンマ区切り複数可）',
    series: 'シリーズ名（完全一致）',
    map: 'map=1 で地図データ（GeoJSON/KML/KMZ/SHP/GML/FGB）を持つものだけ',
    rows: '取得件数（最大1000、既定20）', start: '開始位置（既定0）',
    sort: 'metadata_modified desc（既定）/ metadata_modified asc / title asc / title desc',
  },
  license: '各データセットのライセンスはレスポンスの license_title を確認し、公開先の条件に従うこと。',
});

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    if (request.method === 'OPTIONS') return json({}, 200, 0);
    if (request.method !== 'GET') return err('GET only', 405);
    const p = url.searchParams;
    const split = (name) => (p.get(name) || '').split(',').map((s) => s.trim()).filter(Boolean);

    try {
      if (path === '/' || path === '/api' || path === '/api/v1') {
        return json(DOCS(url.origin, await kvJson(env, 'meta')));
      }
      if (path === '/health') {
        const meta = await kvJson(env, 'meta');
        return json({ ok: !!meta, index: meta }, meta ? 200 : 503, 0);
      }
      if (path === '/api/v1/municipalities') {
        let list = await kvJson(env, 'municipalities');
        if (!list) return err('index not ready', 503);
        const q = normalizeSearch(p.get('q') || '');
        if (p.get('pref')) list = list.filter((m) => m.pref === p.get('pref'));
        if (q) list = list.filter((m) => normalizeSearch(m.name + m.key + m.code).includes(q));
        return json({ count: list.length, results: list });
      }
      const muniMatch = path.match(/^\/api\/v1\/municipalities\/([a-z0-9-]+)$/);
      if (muniMatch) {
        const list = await kvJson(env, 'municipalities');
        const m = (list || []).find((x) => x.key === muniMatch[1]);
        return m ? json(m) : err('municipality not found', 404);
      }
      if (path === '/api/v1/fields') {
        const list = await kvJson(env, 'municipalities');
        const agg = new Map(FIELD_ORDER.map((f) => [f, { field: f, datasets: 0, files: 0 }]));
        for (const m of list || []) {
          for (const f of m.fields || []) {
            const a = agg.get(f.field);
            if (a) { a.datasets += f.datasets; a.files += f.files; }
          }
        }
        return json({ count: FIELD_ORDER.length, results: [...agg.values()] });
      }
      if (path === '/api/v1/series') {
        let list = await kvJson(env, 'series');
        if (!list) return err('index not ready', 503);
        if (p.get('municipality')) list = list.filter((s) => s.municipality === p.get('municipality'));
        if (p.get('field')) list = list.filter((s) => s.field === p.get('field'));
        if (p.get('pref')) list = list.filter((s) => s.pref === p.get('pref'));
        const q = normalizeSearch(p.get('q') || '');
        if (q) list = list.filter((s) => normalizeSearch(s.series).includes(q));
        const rows = Math.min(parseInt(p.get('rows') || '100', 10) || 100, 1000);
        const start = Math.max(parseInt(p.get('start') || '0', 10) || 0, 0);
        return json({ count: list.length, results: list.slice(start, start + rows) });
      }
      if (path === '/api/v1/search') {
        const r = await search(env, {
          q: p.get('q') || '', format: split('format'), field: split('field'),
          municipality: split('municipality'), pref: split('pref'),
          series: p.get('series') || '', mapOnly: p.get('map') === '1',
          rows: p.get('rows'), start: p.get('start'), sort: p.get('sort'),
        });
        if (!r) return err('index not ready', 503);
        return json(r);
      }
      /* ---- CKAN互換 ---- */
      if (path === '/api/3/action/package_search') {
        const fq = parseFq(p.get('fq') || '');
        const r = await search(env, {
          q: p.get('q') || '',
          format: fq.res_format || fq.format || [],
          field: fq.groups || fq.field || [],
          municipality: fq.organization || [],
          pref: fq.prefecture || [],
          series: (fq.series || [])[0] || '',
          rows: p.get('rows'), start: p.get('start'), sort: p.get('sort'),
        });
        if (!r) return err('index not ready', 503);
        return json({
          help: `${url.origin}/api/3/action/help_show?name=package_search`,
          success: true,
          result: {
            count: r.count, sort: p.get('sort') || 'metadata_modified desc',
            facets: {}, results: r.results.map((ds) => toCkan(ds, url.origin)),
          },
        });
      }
      if (path === '/api/3/action/package_show') {
        const id = p.get('id') || '';
        const muni = p.get('municipality') || '';
        if (!id) return err('id is required');
        if (muni) {
          const ds = await loadDataset(env, muni, id);
          return ds ? json({ success: true, result: toCkan(ds, url.origin) })
            : err('dataset not found', 404);
        }
        const index = await kvJson(env, 'search-index');
        const rec = (index || []).find((r) => r[1] === id);
        if (!rec) return err('dataset not found (municipality指定で確実)', 404);
        const ds = await loadDataset(env, rec[0], id);
        return ds ? json({ success: true, result: toCkan(ds, url.origin) })
          : err('dataset not found', 404);
      }
      if (path === '/api/3/action/organization_list') {
        const list = await kvJson(env, 'municipalities');
        const all = p.get('all_fields') === 'true';
        return json({
          success: true,
          result: (list || []).map((m) => all ? {
            id: m.key, name: m.key, title: m.name, display_name: m.name,
            description: `${m.pref} ${m.name}`, package_count: m.indexedDatasets || m.catalogTotal,
            extras: [{ key: 'prefecture', value: m.pref }, { key: 'code', value: m.code }],
          } : m.key),
        });
      }
      if (path === '/api/3/action/organization_show') {
        const list = await kvJson(env, 'municipalities');
        const m = (list || []).find((x) => x.key === p.get('id') || x.name === p.get('id'));
        return m ? json({
          success: true,
          result: {
            id: m.key, name: m.key, title: m.name, display_name: m.name,
            description: m.summary, package_count: m.indexedDatasets || m.catalogTotal,
            extras: [
              { key: 'prefecture', value: m.pref }, { key: 'code', value: m.code },
              { key: 'catalog_url', value: m.catalogUrl }, { key: 'portal_url', value: m.portalUrl },
            ],
          },
        }) : err('organization not found', 404);
      }
      if (path === '/api/3/action/group_list') {
        const all = p.get('all_fields') === 'true';
        return json({
          success: true,
          result: FIELD_ORDER.map((f) => all
            ? { id: f, name: f, title: f, display_name: f } : f),
        });
      }
      if (path === '/api/3/action/help_show') {
        return json({ success: true, result: DOCS(url.origin, await kvJson(env, 'meta')) });
      }
      if (path === '/api/3/action/site_read') {
        return json({ success: true, result: true });
      }
      return err('not found: ' + path, 404);
    } catch (e) {
      return err(String(e && e.message || e), 500);
    }
  },
};
