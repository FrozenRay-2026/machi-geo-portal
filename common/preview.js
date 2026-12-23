'use strict';
/* オープンデータマップ 共通ファイルプレビューページ Copyright (C) 2026 chaton.rw
SPDX-License-Identifier: GPL-3.0-or-later (see LICENSE) */
/* カタログページのリソース行・リソース名・「プレビュー」ボタンから
   別ページで開く（行クリックでダウンロードは開始しない）。
   方針（伊藤さん決定 2026-12-17）：どんなデータでもプレビューを作る。
   kind: pdf / html / image / csv / geojson / kml / kmz / fgb / shp / json /
   text / video / audio / sheet（Excel・ODS）/ office（DOCX/PPTX/ODT/ODP）/
   zip（ZIP・GTFS）/ file（その他）。
   全形式プレビュー（伊藤さん指示 2026-12-17「どんなデータでもプレビューは
   作ってください」）。取得・変換に失敗してもメタデータと
   「公開先で開く／ダウンロード」導線・再試行は必ず表示する。
   CSVは座標列・座標系を自動判別（手動設定可）して地図表示もできる。
   表表示可能な形式（CSV・地図データ・Excel系・JSON・TSV等の区切り
   テキスト、ZIP/GTFS内CSV/JSON/TXT等）には「表」セクションを付ける。
   PDF・HTML・画像・動画・音声は公開先URL（中継可能なホストは中継経由で
   X-Frame-Options を外す）を埋め込み表示。CSV・テキスト等は先頭部分だけ
   取得して表・テキスト表示する（CSVの続きはRangeで継ぎ足し）。
   GeoJSON・KML・FGB・SHPはセクション表示（表／地図［背景切替可・初期は
   淡色］／文字列／メタデータ）。FGB・SHPの文字列は変換後
   GeoJSONの文字列表示。地図の地物はクリックで地図下の属性パネルに表示する
   （ポップアップ・ツールチップは使わない）。
   どれも複製・保存はしない。
   URLパラメータ: url（公開先URL）、kind、name（ファイル名）、dataset（データセット名）、
   format/size/updated/license/dsname/desc等（メタデータ表示用） */

const SITE = window.SITE_CONFIG || {};
const params = new URLSearchParams(location.search);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
/* 公開先URLは http/https のみ扱う（javascript: 等を弾く） */
const safeUrl = (u) => {
  try {
    const url = new URL(u);
    return (url.protocol === 'https:' || url.protocol === 'http:') ? url.toString() : '';
  } catch (e) {
    return '';
  }
};

const fileUrl = safeUrl(params.get('url') || '');
const kind = params.get('kind') || '';
const fileName = params.get('name') || 'ファイルプレビュー';
const datasetName = params.get('dataset') || '';

const titleEl = document.getElementById('previewTitle');
const datasetEl = document.getElementById('previewDataset');
const bodyEl = document.getElementById('previewBody');
const noteEl = document.getElementById('previewNote');
const openEl = document.getElementById('previewOpen');
const downloadEl = document.getElementById('previewDownload');

titleEl.textContent = fileName;
document.title = fileName + '｜ファイルプレビュー';
datasetEl.textContent = datasetName ? 'データセット：' + datasetName : '';
datasetEl.hidden = !datasetName;

/* 自治体キー：統合版は /<key>/preview.html、個別版はhostname先頭 */
const siteKey = (() => {
  const seg = location.pathname.split('/').filter(Boolean);
  if (seg.length >= 2 && /preview\.html?$/i.test(seg[seg.length - 1])) {
    return seg[seg.length - 2];
  }
  return location.hostname.split('.')[0].replace(/-open-data-map$/, '');
})();
function gaEvent(name, extra) {
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, Object.assign({ kind, site_key: siteKey }, extra || {}));
    }
  } catch (e) { /* 計測失敗で表示を止めない */ }
}

const FETCH_LIMIT = 512 * 1024; // 先頭取得の上限（CSV・テキスト等）
const MAP_LIMIT = 8 * 1024 * 1024; // GeoJSON・KMLの取得上限
const CSV_PAGE_ROWS = 100;
const MAX_COLS = 30;

const fetchUrl = (url) => {
  if (!SITE.useProxy) return url;
  try {
    const host = new URL(url).hostname;
    if ((SITE.dataHosts || []).includes(host)) {
      return 'proxy/data?url=' + encodeURIComponent(url);
    }
  } catch (e) { /* そのまま返す */ }
  return url; // 中継対象外ホストは直接参照（埋め込み・CORS不可ならリンク案内）
};

const fmtSize = (n) => {
  if (!Number.isFinite(n) || n < 0) return '';
  if (n < 1024) return n + ' B';
  if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
  if (n < 1024 * 1024 * 1024) return (n / 1024 / 1024).toFixed(1) + ' MB';
  return (n / 1024 / 1024 / 1024).toFixed(2) + ' GB';
};

/* ---------- リソースのメタデータ表示（伊藤さん指示 2026-12-16） ----------
   カタログからURLパラメータで受け取り、可能ならカタログAPI
   （package_show）を再取得して説明文などを補う。取得できない場合は
   URLから分かる範囲を表示する。GeoJSON/KMLは「メタデータ」タブ、
   他形式は画面上部の折りたたみで表示する */
const meta = {
  dataset: datasetName,
  name: fileName,
  format: params.get('format') || '',
  size: Number(params.get('size')) || 0,
  updated: params.get('updated') || '',
  dsUpdated: params.get('dsupdated') || '',
  license: params.get('license') || '',
  licenseUrl: safeUrl(params.get('license_url') || ''),
  dsname: params.get('dsname') || '',
  rid: params.get('rid') || '',
  desc: params.get('desc') || '',
  rdesc: params.get('rdesc') || '',
};
const metaEl = document.getElementById('previewMeta');
let metaPanelEl = null; // GeoJSON/KMLタブ内のメタデータパネル（構築後に保持）

const fmtDateTime = (v) => {
  const m = String(v || '').match(/^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}:\d{2}))?/);
  return m ? m[1] + (m[2] ? ' ' + m[2] : '') : '';
};
const KIND_LABELS = {
  pdf: 'PDF', csv: 'CSV', image: '画像', geojson: 'GeoJSON', kml: 'KML',
  json: 'JSON', text: 'テキスト', html: 'HTML', video: '動画', audio: '音声',
  fgb: 'FGB（FlatGeobuf）', shp: 'SHP（シェープファイル）', kmz: 'KMZ',
  sheet: '表計算（Excel等）', office: '文書（Office等）', zip: 'ZIP',
  file: 'ファイル',
};
function metaTableHtml() {
  const rows = [];
  const add = (label, html) => { if (html) rows.push([label, html]); };
  const officialUrl = meta.officialUrl || (meta.dsname && SITE.catalogDatasetUrl
    ? SITE.catalogDatasetUrl + encodeURIComponent(meta.dsname) : '');
  add('データセット名', meta.dataset
    ? (officialUrl
      ? `<a href="${esc(officialUrl)}" target="_blank" rel="noopener">${esc(meta.dataset)}</a>`
      : esc(meta.dataset))
    : '');
  add('リソース名', esc(meta.name));
  add('形式', esc(meta.format || KIND_LABELS[kind] || ''));
  add('サイズ', meta.size ? esc(fmtSize(meta.size)) : '');
  add('更新日時', esc(fmtDateTime(meta.updated)));
  if (!meta.updated) add('データセット更新日時', esc(fmtDateTime(meta.dsUpdated)));
  add('ライセンス', meta.license
    ? (meta.licenseUrl
      ? `<a href="${esc(meta.licenseUrl)}" target="_blank" rel="noopener">${esc(meta.license)}</a>`
      : esc(meta.license))
    : '');
  add('公開先URL', fileUrl
    ? `<a href="${esc(fileUrl)}" target="_blank" rel="noopener">${esc(fileUrl)}</a>` : '');
  add('リソース説明', meta.rdesc
    ? `<span class="preview-meta-desc">${esc(meta.rdesc)}</span>` : '');
  add('データセット説明', meta.desc
    ? `<span class="preview-meta-desc">${esc(meta.desc)}</span>` : '');
  if (!rows.length) return '<p class="preview-msg">メタデータはありません。</p>';
  return '<table class="preview-attr-table preview-meta-table"><tbody>' +
    rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${v}</td></tr>`).join('') +
    '</tbody></table>';
}
function renderMeta() {
  if (metaPanelEl) metaPanelEl.innerHTML = metaTableHtml();
  if (metaEl && !metaEl.hidden) {
    const wasOpen = metaEl.querySelector('details')?.open;
    metaEl.innerHTML =
      `<details class="preview-meta"${wasOpen === false ? '' : ' open'}>` +
      `<summary>メタデータ</summary>${metaTableHtml()}</details>`;
  }
}
function showMetaSection() {
  if (!metaEl) return;
  metaEl.hidden = false;
  renderMeta();
}
/* 取得できた全体サイズで、サイズ不明のメタデータを補う */
function setMetaSize(total) {
  if (!meta.size && total) { meta.size = total; renderMeta(); }
}
/* カタログAPIを再取得してメタデータを補う（失敗時はURLパラメータ分のみ） */
async function fetchDatasetMeta() {
  if (!meta.dsname || !SITE.apiBase) return;
  try {
    const resp = await fetch(
      SITE.apiBase + 'package_show?id=' + encodeURIComponent(meta.dsname));
    if (!resp.ok) return;
    const json = await resp.json();
    let ds = json.result;
    /* DCATカタログ（data.json）互換: 全件からidentifierで探す */
    if (!ds && Array.isArray(json.dataset)) {
      const hit = json.dataset.find((x) => String(x.identifier) === meta.dsname);
      if (hit) {
        ds = { title: hit.title,
          notes: String(hit.description || '').replace(/<[^>]+>/g, ''),
          metadata_modified: hit.modified || '',
          license_url: hit.license || '',
          resources: (hit.distribution || []).map((r, i) => ({
            id: String(hit.identifier) + '-' + i, name: r.title || hit.title || '',
            description: String(r.description || '').replace(/<[^>]+>/g, ''),
            format: String(r.format || '').trim(), url: r.downloadURL || r.accessURL || '',
            size: Number(r.byteSize) || 0, last_modified: r.modified || hit.modified || '' })) };
        const m = String(hit.license || '').match(/licenses\/([a-z-]+)\/([0-9.]+)/)
          || String(hit.license || '').match(/publicdomain\/(zero)\/([0-9.]+)/);
        if (m) ds.license_title = m[1] === 'zero' ? 'CC0 ' + m[2]
          : 'CC ' + m[1].toUpperCase() + ' ' + m[2];
      }
    }
    /* ArcGIS Hubカタログ互換: 全件（features）からidで探す */
    if (!ds && Array.isArray(json.features)) {
      const hit = json.features.map((f) => f.properties || {})
        .find((x) => String(x.id) === meta.dsname);
      if (hit) {
        const layer = (SITE.arcgisLayers && SITE.arcgisLayers[meta.dsname] != null)
          ? SITE.arcgisLayers[meta.dsname] : 0;
        let origin = '';
        try { origin = new URL(SITE.catalogDatasetUrl || '').origin; } catch (e) {}
        const dl = (fmt) => `${origin}/api/download/v1/items/${meta.dsname}/${fmt}?layers=${layer}`;
        const iso = (ms) => (ms ? new Date(ms).toISOString() : '');
        const licInfo = String(hit.licenseInfo || '').replace(/<[^>]+>/g, '').trim();
        ds = { title: hit.title,
          notes: String(hit.description || hit.snippet || '').replace(/<[^>]+>/g, ''),
          metadata_modified: iso(hit.modified),
          license_title: (licInfo && licInfo.length <= 40) ? licInfo
            : String(hit.license || '').replace(/-/g, ' '),
          resources: [
            { id: meta.dsname + '-geojson', name: hit.title || '', format: 'GeoJSON',
              url: SITE.arcgisQuery
                ? `${hit.url}/${layer}/query?where=1%3D1&outFields=*&outSR=4326&f=geojson`
                : dl('geojson'),
              size: 0, last_modified: iso(hit.modified) },
            { id: meta.dsname + '-csv', name: hit.title || '', format: 'CSV',
              url: dl('csv'), size: 0, last_modified: iso(hit.modified) },
            { id: meta.dsname + '-shp', name: hit.title || '', format: 'SHP',
              url: dl('shapefile'), size: 0, last_modified: iso(hit.modified) },
          ] };
        if (SITE.catalogDatasetUrl) {
          meta.officialUrl = SITE.catalogDatasetUrl + encodeURIComponent(meta.dsname);
        }
      }
    }
    if (!ds) return;
    /* シラサギ系（静岡県等）互換: title無し・nameが名称・textが説明 */
    if (!ds.title && ds.name && Array.isArray(ds.groups)) {
      ds.title = ds.name; ds.notes = ds.text || '';
      ds.metadata_modified = ds.updated || '';
      meta.officialUrl = safeUrl(ds.url) || meta.officialUrl;
      const licNames = [...new Set((ds.resources || [])
        .map((r) => (r.license && r.license.name) || (r.license_id === 1 ? '表示（CC BY）' : '')).filter(Boolean))];
      if (licNames.length) ds.license_title = licNames.join(' / ');
      for (const r of ds.resources || []) {
        r.last_modified = r.updated || r.last_modified || '';
        if (!r.description && r.text) r.description = r.text;
        if (r.download_url) r.url = r.download_url;
      /* harp（北海道）の一部リソースはdownload_urlが無くoriginai_urlのみ */
      if (!r.url && r.originai_url) r.url = r.originai_url;
      }
    }
    meta.dataset = ds.title || meta.dataset;
    meta.desc = ds.notes || meta.desc;
    meta.license = ds.license_title || meta.license;
    meta.licenseUrl = safeUrl(ds.license_url) || meta.licenseUrl;
    meta.dsUpdated = ds.metadata_modified || meta.dsUpdated;
    const resources = ds.resources || [];
    const r = resources.find((x) => meta.rid && String(x.id) === meta.rid) ||
      resources.find((x) => safeUrl(x.url) === fileUrl);
    if (r) {
      meta.name = r.name || meta.name;
      meta.format = String(r.format || '').trim() || meta.format;
      meta.size = Number(r.size) || meta.size;
      meta.updated = r.last_modified || r.created || meta.updated;
      if (r.description && r.description !== meta.name) meta.rdesc = r.description;
    }
    if (meta.dataset) {
      datasetEl.textContent = 'データセット：' + meta.dataset;
      datasetEl.hidden = false;
    }
    renderMeta();
  } catch (e) { /* URLパラメータ分の表示のまま */ }
}

/* 読み込み中表示：経過秒・（分かれば）取得量／全体サイズ。
   15秒を超えたら「時間がかかっています＋公開先で開く」を案内する */
function startLoading() {
  bodyEl.innerHTML = '<p class="preview-loading" role="status"></p>';
  const el = bodyEl.querySelector('.preview-loading');
  const t0 = Date.now();
  let received = null; let total = null; let stopped = false;
  const render = () => {
    if (stopped) return;
    const sec = Math.floor((Date.now() - t0) / 1000);
    let text = `読み込み中…（${sec}秒）`;
    if (received != null) {
      text += ` ${fmtSize(received)}取得` + (total ? `／全体 ${fmtSize(total)}` : '');
    } else if (total) {
      text += ` 全体 ${fmtSize(total)}`;
    }
    let html = esc(text);
    if (sec >= 15) {
      html += ` <span class="preview-slow">時間がかかっています。</span>` +
        ` <a href="${esc(fileUrl)}" target="_blank" rel="noopener">公開先で開く</a>`;
    }
    el.innerHTML = html;
  };
  render();
  const timer = setInterval(render, 500);
  return {
    progress(rec, tot) {
      if (rec != null) received = rec;
      if (tot) total = tot;
      render();
    },
    done() { stopped = true; clearInterval(timer); },
  };
}

function showFallback(retryFn) {
  showMetaSection();
  bodyEl.innerHTML =
    '<p class="preview-msg">プレビューを取得できませんでした。' +
    '「公開先で開く」または「ダウンロード」をご利用ください。</p>' +
    (retryFn ? '<p><button type="button" class="preview-retry">再試行</button></p>' : '');
  if (retryFn) {
    bodyEl.querySelector('.preview-retry').addEventListener('click', retryFn);
  }
}

/* ストリームを上限まで読む。skip分は捨てる（Range無視サーバー対策）。
   戻り値 {buf, received, more} more=上限到達で打ち切った（続きがある） */
async function readCapped(resp, limit, skip, onProgress) {
  if (!resp.body || !resp.body.getReader) {
    const all = new Uint8Array(await resp.arrayBuffer());
    const part = all.subarray(skip, skip + limit);
    if (onProgress) onProgress(part.length, null);
    return { buf: part.slice().buffer, more: all.length > skip + limit };
  }
  const reader = resp.body.getReader();
  const chunks = [];
  let kept = 0; let skipped = 0; let more = false;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    let v = value;
    if (skipped < skip) {
      const drop = Math.min(skip - skipped, v.byteLength);
      skipped += drop;
      v = v.subarray(drop);
      if (!v.byteLength) continue;
    }
    if (kept + v.byteLength > limit) {
      chunks.push(v.subarray(0, limit - kept));
      kept = limit;
      more = true;
      reader.cancel();
      break;
    }
    chunks.push(v);
    kept += v.byteLength;
    if (onProgress) onProgress(kept, null);
    if (kept >= limit) {
      // ちょうど上限で終わったかは次を読むまで分からないため打ち切り扱い
      more = true;
      reader.cancel();
      break;
    }
  }
  const out = new Uint8Array(kept);
  let off = 0;
  for (const c of chunks) { out.set(c, off); off += c.length; }
  return { buf: out.buffer, more };
}

/* Rangeで [start, start+length) を読む。Rangeが効かない場合は読み飛ばす。
   戻り値 {buf, total（分かれば全体サイズ）, truncated（続きがある）} */
async function fetchSlice(url, start, length, onProgress) {
  const resp = await fetch(fetchUrl(url), {
    headers: { Range: `bytes=${start}-${start + length - 1}` },
  });
  if (!resp.ok && resp.status !== 206) throw new Error('HTTP ' + resp.status);
  let total = null;
  const cr = resp.headers.get('content-range');
  const m = cr && cr.match(/\/(\d+)$/);
  if (m) total = Number(m[1]);
  else if (resp.status === 200) {
    const len = Number(resp.headers.get('content-length') || 0);
    if (len) total = len;
  }
  const skip = resp.status === 206 ? 0 : start;
  const { buf, more } = await readCapped(resp, length, skip,
    onProgress ? (rec) => onProgress(start + rec, total) : null);
  const got = buf.byteLength;
  const truncated = total != null ? start + got < total : more;
  return { buf, total, truncated };
}

const fetchHead = (url, onProgress) => fetchSlice(url, 0, FETCH_LIMIT, onProgress);

/* 文字コード判定：BOM→UTF-8（厳密）→Shift_JIS（地図ページと同じ） */
function decodeWith(buf, encoding) {
  const bytes = new Uint8Array(buf);
  const hasBom = bytes[0] === 0xEF && bytes[1] === 0xBB && bytes[2] === 0xBF;
  if (encoding === 'utf-8') {
    return { text: new TextDecoder('utf-8').decode(hasBom ? bytes.subarray(3) : bytes), enc: 'utf-8' };
  }
  if (encoding === 'shift_jis') {
    return { text: new TextDecoder('shift_jis').decode(buf), enc: 'shift_jis' };
  }
  if (hasBom) return { text: new TextDecoder('utf-8').decode(bytes.subarray(3)), enc: 'utf-8' };
  try {
    return { text: new TextDecoder('utf-8', { fatal: true }).decode(buf), enc: 'utf-8' };
  } catch (e) {
    return { text: new TextDecoder('shift_jis').decode(buf), enc: 'shift_jis' };
  }
}
const decodeText = (buf) => decodeWith(buf, 'auto').text;

/* CDNスクリプトの動的読み込み（重複読み込み防止） */
const scriptCache = {};
function loadScript(url, check) {
  if (check()) return Promise.resolve();
  if (!scriptCache[url]) {
    scriptCache[url] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = url;
      s.onload = () => (check() ? resolve() : reject(new Error('lib missing')));
      s.onerror = () => { delete scriptCache[url]; reject(new Error('lib load failed')); };
      document.head.appendChild(s);
    });
  }
  return scriptCache[url];
}

/* セル全文ポップオーバー（Esc・外側タップ・×で閉じる） */
let cellPop = null;
function closeCellPop() { if (cellPop) cellPop.hidden = true; }
function showCellPop(text) {
  if (!cellPop) {
    cellPop = document.createElement('div');
    cellPop.className = 'preview-cell-pop';
    cellPop.setAttribute('role', 'dialog');
    cellPop.innerHTML = '<span class="preview-cell-pop-text"></span>' +
      '<button type="button" class="preview-cell-pop-close" aria-label="閉じる">×</button>';
    document.body.appendChild(cellPop);
    cellPop.querySelector('.preview-cell-pop-close')
      .addEventListener('click', closeCellPop);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeCellPop();
    });
    document.addEventListener('click', (e) => {
      if (cellPop && !cellPop.hidden && !cellPop.contains(e.target) &&
          !e.target.closest('.preview-table td, .preview-table th')) {
        closeCellPop();
      }
    });
  }
  cellPop.querySelector('.preview-cell-pop-text').textContent = text;
  cellPop.hidden = false;
}

/* 表表示（CSV用）：100行ずつ、列は先頭30列、
   左端列固定はCSS、文字サイズ切替、セルタップで全文、結合セル対応。
   opts: {merges:[{r,c,rowspan,colspan}], colCount, infoText(shown,total),
          initialShown, onMoreShown} */
function mountTable(container, rows, opts) {
  const o = opts || {};
  const colCount = o.colCount != null
    ? o.colCount : rows.reduce((m, r) => Math.max(m, r.length), 0);
  const shownCols = Math.min(colCount, MAX_COLS);
  const mergeMap = new Map(); // "r,c" -> {rowspan,colspan}
  const covered = new Set();
  for (const mg of o.merges || []) {
    if (mg.r >= rows.length || mg.c >= shownCols) continue;
    const rowspan = Math.min(mg.rowspan, rows.length - mg.r);
    const colspan = Math.min(mg.colspan, shownCols - mg.c);
    if (rowspan < 2 && colspan < 2) continue;
    mergeMap.set(mg.r + ',' + mg.c, { rowspan, colspan });
    for (let r = mg.r; r < mg.r + rowspan; r++) {
      for (let c = mg.c; c < mg.c + colspan; c++) {
        if (r !== mg.r || c !== mg.c) covered.add(r + ',' + c);
      }
    }
  }
  container.innerHTML = `
    <div class="preview-toolbar">
      <span class="preview-toolbar-label">文字サイズ</span>
      <button type="button" class="preview-tool-btn" data-fs="fs-s" aria-pressed="false">小</button>
      <button type="button" class="preview-tool-btn" data-fs="fs-m" aria-pressed="true">標準</button>
      <button type="button" class="preview-tool-btn" data-fs="fs-l" aria-pressed="false">大</button>
      <span class="preview-table-info"></span>
    </div>
    <div class="preview-table-wrap fs-m"><table class="preview-table"></table></div>
    <button type="button" class="catalog-more preview-table-more" hidden>もっと見る</button>`;
  const wrap = container.querySelector('.preview-table-wrap');
  const table = container.querySelector('.preview-table');
  const info = container.querySelector('.preview-table-info');
  const more = container.querySelector('.preview-table-more');
  container.querySelectorAll('[data-fs]').forEach((btn) => {
    btn.addEventListener('click', () => {
      wrap.classList.remove('fs-s', 'fs-m', 'fs-l');
      wrap.classList.add(btn.dataset.fs);
      container.querySelectorAll('[data-fs]').forEach((b) =>
        b.setAttribute('aria-pressed', String(b === btn)));
    });
  });
  table.addEventListener('click', (e) => {
    const cell = e.target.closest('td, th');
    if (cell && cell.textContent) showCellPop(cell.textContent);
  });
  let shownRows = 0;
  const renderChunk = (count) => {
    const end = Math.min(rows.length, shownRows + count);
    let html = '';
    for (let i = shownRows; i < end; i++) {
      const tag = i === 0 ? 'th' : 'td';
      let cells = '';
      for (let j = 0; j < shownCols; j++) {
        if (covered.has(i + ',' + j)) continue;
        const mg = mergeMap.get(i + ',' + j);
        // ページ境界で結合が切れる場合はrowspanをこの塊内に収める
        const rs = mg ? Math.min(mg.rowspan, end - i) : 1;
        const cs = mg ? mg.colspan : 1;
        const attr = (rs > 1 ? ` rowspan="${rs}"` : '') + (cs > 1 ? ` colspan="${cs}"` : '');
        const v = rows[i] && rows[i][j] != null ? rows[i][j] : '';
        cells += `<${tag}${attr}>${esc(v)}</${tag}>`;
      }
      html += `<tr>${cells}</tr>`;
    }
    if (!shownRows) table.innerHTML = `<tbody>${html}</tbody>`;
    else table.querySelector('tbody').insertAdjacentHTML('beforeend', html);
    shownRows = end;
    info.textContent = (o.infoText ? o.infoText(shownRows, rows.length)
      : `${shownRows}行を表示中（全${rows.length}行）`) +
      (colCount > shownCols ? `。列は先頭${shownCols}列のみ表示` : '');
    more.hidden = shownRows >= rows.length;
    if (!more.hidden) more.textContent = `もっと見る（残り${rows.length - shownRows}行）`;
    if (o.onShown) o.onShown(shownRows);
  };
  more.addEventListener('click', () => renderChunk(CSV_PAGE_ROWS));
  renderChunk(Math.max(CSV_PAGE_ROWS, o.initialShown || 0));
  return { get shownRows() { return shownRows; } };
}

/* CSVパース（引用符・改行入りセル対応）。区切りは先頭行から判定 */
function parseCsv(text) {
  const firstLine = text.slice(0, text.indexOf('\n') + 1 || text.length);
  const counts = [',', '\t', ';'].map((d) => firstLine.split(d).length - 1);
  const delim = [',', '\t', ';'][counts.indexOf(Math.max(...counts))];
  const rows = [];
  let row = []; let cell = ''; let inQuote = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuote) {
      if (c === '"') {
        if (text[i + 1] === '"') { cell += '"'; i++; }
        else inQuote = false;
      } else cell += c;
    } else if (c === '"') inQuote = true;
    else if (c === delim) { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); cell = '';
      if (row.length > 1 || row[0] !== '') rows.push(row);
      row = [];
    } else cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

/* ---------- CSV座標の自動判別・地図表示（伊藤さん指示 2026-12-16） ----------
   座標付きCSVを、列名と値の範囲から自動判別し、必要に応じて地図表示する。
   判別結果は画面に表示し、列・座標系・系は手動でも設定できる。
   対応座標系：緯度経度（WGS84/JGD2011）／平面直角座標系（1〜19系）／
   JGD2000／JGD2011／Tokyo Datum／Webメルカトル。変換はproj4jsを遅延読み込みする */
const PROJ4_CDN = 'https://unpkg.com/proj4@2.11.0/dist/proj4.js';
/* 平面直角座標系の原点（緯度, 経度）1〜19系 */
const PLANE_ZONE_ORIGINS = [
  null,
  [33, 129.5], [33, 131], [36, 132 + 10 / 60], [33, 133.5],
  [36, 134 + 20 / 60], [36, 136], [36, 137 + 10 / 60], [36, 138.5],
  [36, 139 + 50 / 60], [40, 140 + 50 / 60], [44, 140.25], [44, 142.25],
  [44, 144.25], [26, 142], [26, 127.5], [26, 124], [26, 131],
  [20, 136], [26, 154],
];
/* ---------- JSON・区切りテキストの表変換（伊藤さん指示 2026-12-17
   「表での表示が可能なデータ形式はプレビューに表のタブを追加」） ----------
   JSON配列／オブジェクト、TSV等の区切りテキストを mountTable 用の
   行配列（先頭行が見出し）に変換する。表にできない場合は null */
const TABLE_MAX_ROWS = 10000; // 表に載せる行数の上限（超過分は案内）
const TABLE_MAX_KEYS = 100; // 列キーの上限（表示は mountTable が先頭30列）
const cellText = (v) => (v != null && typeof v === 'object'
  ? JSON.stringify(v) : String(v == null ? '' : v));
function jsonTableRows(value) {
  // GeoJSON FeatureCollection は地物の属性を表にする
  if (value && typeof value === 'object' && !Array.isArray(value) &&
      Array.isArray(value.features) && value.features.length &&
      value.features.every((f) => f && typeof f === 'object')) {
    const t = jsonTableRows(value.features.map((f) => f.properties || {}));
    if (t) { t.note = '地物の属性を表にしています'; return t; }
  }
  if (Array.isArray(value)) {
    if (!value.length) return null;
    const totalRows = value.length;
    const items = value.slice(0, TABLE_MAX_ROWS);
    const capped = totalRows > TABLE_MAX_ROWS;
    if (items.every((v) => Array.isArray(v))) {
      const colCount = items.reduce((m, r) => Math.max(m, r.length), 0);
      if (!colCount) return null;
      const header = Array.from({ length: Math.min(colCount, TABLE_MAX_KEYS) },
        (_, i) => '列' + (i + 1));
      return { rows: [header].concat(items.map((r) =>
        header.map((_, i) => cellText(r[i])))),
        colCount, totalRows, capped };
    }
    if (items.some((v) => v && typeof v === 'object' && !Array.isArray(v))) {
      const keys = [];
      const seen = new Set();
      let hasPrimitive = false;
      for (const v of items) {
        if (v && typeof v === 'object' && !Array.isArray(v)) {
          for (const k of Object.keys(v)) {
            if (!seen.has(k)) {
              seen.add(k);
              if (keys.length < TABLE_MAX_KEYS) keys.push(k);
            }
          }
        } else hasPrimitive = true;
      }
      if (!keys.length && !hasPrimitive) return null;
      const header = hasPrimitive ? keys.concat(['値']) : keys;
      return { rows: [header].concat(items.map((v) => {
        const isObj = v && typeof v === 'object' && !Array.isArray(v);
        return header.map((k) => (k === '値' && hasPrimitive && !isObj
          ? cellText(v) : cellText(isObj ? v[k] : '')));
      })), colCount: seen.size + (hasPrimitive ? 1 : 0), totalRows, capped };
    }
    return { rows: [['値']].concat(items.map((v) => [cellText(v)])),
      colCount: 1, totalRows, capped };
  }
  if (value && typeof value === 'object') {
    const entries = Object.entries(value);
    if (!entries.length) return null;
    // 中身に配列があれば、最も長い配列を表にする（{results:[...]} 等）
    let best = null;
    for (const [k, v] of entries) {
      if (Array.isArray(v) && v.length && (!best || v.length > best[1].length)) {
        best = [k, v];
      }
    }
    if (best) {
      const t = jsonTableRows(best[1]);
      if (t) { t.note = '「' + best[0] + '」の中身を表にしています'; return t; }
    }
    const totalRows = entries.length;
    return { rows: [['キー', '値']].concat(
      entries.slice(0, TABLE_MAX_ROWS).map(([k, v]) => [k, cellText(v)])),
      colCount: 2, totalRows, capped: totalRows > TABLE_MAX_ROWS };
  }
  return null;
}
/* 区切りテキスト（TSV・CSV形式のTXT等）か判定して行配列を返す。
   先頭行だけでなく複数行で区切り数が揃っている場合だけ表にする
   （通常の文章中の読点・カンマで誤って表にしない） */
function delimitedTableRows(text) {
  const lines = text.split(/\r\n|\r|\n/).filter((l) => l.trim() !== '');
  if (lines.length < 2) return null;
  const sample = lines.slice(0, 20);
  let best = null;
  for (const delim of ['\t', ',', ';']) {
    const counts = sample.map((l) => l.split(delim).length - 1);
    const head = counts[0];
    if (head < 1) continue;
    const match = counts.filter((c) => c === head).length;
    if (match >= Math.ceil(sample.length * 0.8) &&
        (!best || head > best.head)) best = { delim, head };
  }
  if (!best) return null;
  const rows = parseCsv(text);
  if (rows.length < 2 || Math.max(...rows.slice(0, 20).map((r) => r.length)) < 2) {
    return null;
  }
  const totalRows = rows.length - 1;
  const capped = rows.length > TABLE_MAX_ROWS + 1;
  return { rows: capped ? rows.slice(0, TABLE_MAX_ROWS + 1) : rows,
    colCount: rows.reduce((m, r) => Math.max(m, r.length), 0),
    totalRows, capped };
}
/* テキストから表を作る。JSONとして読めればJSON表、そうでなければ
   区切りテキスト判定。戻り値 {table, parsed}（どちらも無ければ null） */
function textTable(text) {
  const trimmed = text.trim();
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      const table = jsonTableRows(parsed);
      if (table) return { table, parsed };
      return { table: null, parsed };
    } catch (e) { /* JSONでなければ区切り判定へ */ }
  }
  const table = delimitedTableRows(text);
  return table ? { table, parsed: null } : null;
}
/* 表セクションの構築（mountTable再利用。行数上限・列数・注記の案内付き） */
function buildTableSection(panel, t) {
  if (t.note || t.capped) {
    const p = document.createElement('p');
    p.className = 'preview-msg';
    p.textContent = [t.note,
      t.capped ? '行数が多いため先頭' + TABLE_MAX_ROWS.toLocaleString() +
        '件のみ表にしています。全量は「ダウンロード」からご覧ください' : '']
      .filter(Boolean).join('。');
    panel.appendChild(p);
  }
  const div = document.createElement('div');
  panel.appendChild(div);
  mountTable(div, t.rows, {
    colCount: t.colCount,
    infoText: (shown, total) =>
      `${(shown - 1).toLocaleString()}件を表示中（全${t.totalRows.toLocaleString()}件）`,
  });
}

const CRS_LABELS = {
  wgs84: '緯度経度（WGS84）',
  jgd2011: '緯度経度（JGD2011）',
  jgd2000: '緯度経度（JGD2000）',
  tokyo: '緯度経度（Tokyo Datum）',
  plane: '平面直角座標系',
  webmercator: 'Webメルカトル',
};
/* 座標値のパース：全角数字・カンマ・度分秒表記（35°41′22″等）に対応 */
function parseCoordValue(s) {
  if (s == null) return NaN;
  let t = String(s).trim()
    .replace(/[０-９．－]/g, (c) => '0123456789.-'['０１２３４５６７８９．－'.indexOf(c)])
    .replace(/,/g, '');
  const dms = t.match(/^(-?\d+(?:\.\d+)?)[°度]\s*(?:(\d+(?:\.\d+)?)[′'分]\s*)?(?:(\d+(?:\.\d+)?)[″"秒]\s*)?$/);
  if (dms) {
    const sign = dms[1].startsWith('-') ? -1 : 1;
    return sign * (Math.abs(Number(dms[1])) +
      (Number(dms[2]) || 0) / 60 + (Number(dms[3]) || 0) / 3600);
  }
  if (!/^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(t)) return NaN;
  return Number(t);
}
function coordColStats(rows, idx) {
  const vals = [];
  let total = 0;
  for (let i = 1; i < rows.length && vals.length < 300; i++) {
    const cell = rows[i] && rows[i][idx];
    if (cell == null || String(cell).trim() === '') continue;
    total++;
    const v = parseCoordValue(cell);
    if (Number.isFinite(v)) vals.push(v);
  }
  if (!vals.length) return null;
  const sorted = [...vals].sort((a, b) => a - b);
  return {
    count: vals.length, ratio: total ? vals.length / total : 0,
    min: sorted[0], max: sorted[sorted.length - 1],
    median: sorted[Math.floor(sorted.length / 2)],
  };
}
const normalizeHeader = (s) => String(s || '').trim().toLowerCase()
  .replace(/[\s　_\-()（）\[\]【】]/g, '');
const V_HEADER_NAMES = ['緯度', '北緯', 'lat', 'latitude', '縦座標'];
const H_HEADER_NAMES = ['経度', '東経', 'lon', 'lng', 'long', 'longitude', '横座標'];
/* サイト中心座標から平面直角の系を推定（手動変更可） */
function guessPlaneZone() {
  const c = SITE.center;
  if (!Array.isArray(c)) return 9;
  let best = 9; let bestD = Infinity;
  for (let z = 1; z <= 19; z++) {
    const [la, lo] = PLANE_ZONE_ORIGINS[z];
    const d = (la - c[0]) ** 2 + ((lo - c[1]) * Math.cos(c[0] * Math.PI / 180)) ** 2;
    if (d < bestD) { bestD = d; best = z; }
  }
  return best;
}
/* 値の範囲から座標系を推定。戻り値 {crs, zone, swapped} か null */
function inferCrs(vStats, hStats) {
  const v = vStats.median; const h = hStats.median;
  const inLat = (x) => x >= -90 && x <= 90;
  const inLon = (x) => x >= -180 && x <= 180;
  if (inLat(v) && inLon(h) && Math.abs(v) > 1 && Math.abs(h) > 1) {
    // 日本付近なら緯度経度で確定。それ以外でも範囲内なら緯度経度とみなす
    return { crs: 'wgs84', zone: null, swapped: false };
  }
  if (inLat(h) && inLon(v) && Math.abs(v) > 90) {
    return { crs: 'wgs84', zone: null, swapped: true };
  }
  if (Math.abs(h) > 1000000 || Math.abs(v) > 1000000) {
    // Webメルカトル：日本付近は東距が約1,300万〜1,600万、北距が約300万〜500万。
    // X=東・Y=北の順なら入れ替える
    const swapped = Math.abs(v) > 9000000 && Math.abs(h) <= 9000000;
    return { crs: 'webmercator', zone: null, swapped };
  }
  if (Math.abs(v) <= 350000 && Math.abs(h) <= 350000 &&
      (Math.abs(v) > 1000 || Math.abs(h) > 1000)) {
    return { crs: 'plane', zone: guessPlaneZone(), swapped: false };
  }
  return null;
}
/* 座標列の自動判別。列名（緯度/経度/lat/lon/X/Y等）を優先し、
   無ければ値の範囲（日本付近の緯度・経度らしい列の組）から探す。
   戻り値 {vCol, hCol, crs, zone, byName} か null */
function detectCoordColumns(rows) {
  if (!rows || rows.length < 2) return null;
  const header = rows[0] || [];
  const colCount = rows.reduce((m, r) => Math.max(m, r.length), 0);
  const stats = [];
  for (let i = 0; i < colCount; i++) stats.push(coordColStats(rows, i));
  const usable = (i) => stats[i] && stats[i].ratio >= 0.8 && stats[i].count >= 1;
  const findByName = (names, exclude) => {
    for (const name of names) {
      for (let i = 0; i < colCount; i++) {
        if (i === exclude || !usable(i)) continue;
        const h = normalizeHeader(header[i]);
        if (h === name) return i;
      }
    }
    // 部分一致（「施設緯度」「経度（度）」等。X/Yの単独文字は誤検出が多いので除く）
    for (const name of names) {
      if (name.length < 2) continue;
      for (let i = 0; i < colCount; i++) {
        if (i === exclude || !usable(i)) continue;
        if (normalizeHeader(header[i]).includes(name)) return i;
      }
    }
    return -1;
  };
  let vCol = findByName(V_HEADER_NAMES, -1);
  let hCol = findByName(H_HEADER_NAMES, vCol);
  if (vCol < 0 || hCol < 0) {
    // X/Y表記：平面直角座標系はX=北・Y=東、Webメルカトル・緯度経度は
    // X=東（経度）・Y=北（緯度）。値の範囲で推定した座標系に合わせて割り当てる
    const xCol = findByName(['x座標', 'x'], -1);
    const yCol = findByName(['y座標', 'y'], xCol);
    if (xCol >= 0 && yCol >= 0) {
      const infXY = inferCrs(stats[xCol], stats[yCol]); // X=縦と仮定
      const infYX = inferCrs(stats[yCol], stats[xCol]); // Y=縦と仮定
      if (infXY && infXY.crs === 'plane') {
        return { vCol: xCol, hCol: yCol, crs: 'plane', zone: infXY.zone, byName: true };
      }
      if (infYX) {
        if (infYX.swapped) {
          return { vCol: xCol, hCol: yCol, crs: infYX.crs, zone: infYX.zone, byName: true };
        }
        return { vCol: yCol, hCol: xCol, crs: infYX.crs, zone: infYX.zone, byName: true };
      }
      if (infXY) {
        return { vCol: xCol, hCol: yCol, crs: infXY.crs, zone: infXY.zone, byName: true };
      }
      // 値から推定できない場合は平面直角の慣例（X=北・Y=東）で手動確認に回す
      return { vCol: xCol, hCol: yCol, crs: 'plane', zone: guessPlaneZone(), byName: true };
    }
  }
  if (vCol >= 0 && hCol >= 0) {
    const inf = inferCrs(stats[vCol], stats[hCol]);
    if (inf) {
      if (inf.swapped) [vCol, hCol] = [hCol, vCol];
      return { vCol, hCol, crs: inf.crs, zone: inf.zone, byName: true };
    }
    // 列名は座標らしいが値が範囲外：緯度経度として手動確認に回す
    return { vCol, hCol, crs: 'wgs84', zone: null, byName: true };
  }
  // 値の範囲から探す（緯度らしい列×経度らしい列、日本付近を優先）
  for (let i = 0; i < colCount; i++) {
    if (!usable(i)) continue;
    const v = stats[i].median;
    if (!(v >= 20 && v <= 46)) continue;
    for (let j = 0; j < colCount; j++) {
      if (j === i || !usable(j)) continue;
      const h = stats[j].median;
      if (h >= 122 && h <= 154) {
        return { vCol: i, hCol: j, crs: 'wgs84', zone: null, byName: false };
      }
    }
  }
  return null;
}
/* 座標変換：縦v・横h → [緯度, 経度]。proj4libはテストでモック差し替え可能 */
function convertCoord(v, h, crs, zone, proj4lib) {
  if (!Number.isFinite(v) || !Number.isFinite(h)) return null;
  if (crs === 'wgs84' || crs === 'jgd2011' || crs === 'jgd2000') {
    return (v >= -90 && v <= 90 && h >= -180 && h <= 180) ? [v, h] : null;
  }
  if (crs === 'tokyo') {
    if (!(v >= -90 && v <= 90 && h >= -180 && h <= 180)) return null;
    const proj4 = proj4lib || window.proj4;
    if (!proj4) return null;
    try {
      const def = '+proj=latlong +ellps=bessel ' +
        '+towgs84=-146.414,507.337,680.507,0,0,0,0 +no_defs';
      const [lon, lat] = proj4(def, 'WGS84', [h, v]);
      return (Number.isFinite(lat) && Number.isFinite(lon)) ? [lat, lon] : null;
    } catch (e) { return null; }
  }
  if (crs === 'webmercator') {
    const R = 6378137;
    const lon = (h / R) * 180 / Math.PI;
    const lat = (2 * Math.atan(Math.exp(v / R)) - Math.PI / 2) * 180 / Math.PI;
    return (Math.abs(lat) <= 90 && Math.abs(lon) <= 180) ? [lat, lon] : null;
  }
  const proj4 = proj4lib || window.proj4;
  if (!proj4) return null;
  let def;
  if (crs === 'plane') {
    const origin = PLANE_ZONE_ORIGINS[zone] || PLANE_ZONE_ORIGINS[9];
    def = `+proj=tmerc +lat_0=${origin[0]} +lon_0=${origin[1]} +k=0.9999 ` +
      '+x_0=0 +y_0=0 +ellps=GRS80 +units=m +no_defs';
  } else return null;
  try {
    const [lon, lat] = proj4(def).inverse([h, v]);
    return (Number.isFinite(lat) && Number.isFinite(lon) &&
      Math.abs(lat) <= 90 && Math.abs(lon) <= 180) ? [lat, lon] : null;
  } catch (e) {
    return null;
  }
}
/* CSV行→地図表示用ポイント [{lat, lon, props}]（上限1000件） */
function csvCoordPoints(rows, coord, proj4lib) {
  const header = rows[0] || [];
  const points = [];
  let skipped = 0;
  for (let i = 1; i < rows.length; i++) {
    const v = parseCoordValue(rows[i] && rows[i][coord.vCol]);
    const h = parseCoordValue(rows[i] && rows[i][coord.hCol]);
    const ll = convertCoord(v, h, coord.crs, coord.zone, proj4lib);
    if (!ll) { skipped++; continue; }
    const props = {};
    header.forEach((name, j) => {
      const key = String(name || '').trim() || ('列' + (j + 1));
      if (rows[i] && rows[i][j] !== '' && rows[i][j] != null) props[key] = rows[i][j];
    });
    points.push({ lat: ll[0], lon: ll[1], props });
    if (points.length >= MAP_FEATURE_LIMIT) break;
  }
  return { points, skipped, totalRows: Math.max(0, rows.length - 1) };
}

/* CSV表示：文字コード切替（UTF-8/Shift_JIS）＋続きのRange継ぎ足し。
   state: {bytes:Uint8Array, truncated, total, encoding, shown, coord} */
/* CSV座標パネル：自動判別結果の表示＋列・座標系・系の手動設定＋地図表示。
   セクションを開いたら自動判別結果で地図をすぐ表示し、手動変更で再描画する
   （二段階操作にしない）。自動判別できない場合は手動設定後に表示する */
function mountCsvCoordPanel(container, rows, state) {
  const header = rows[0] || [];
  const colCount = rows.reduce((m, r) => Math.max(m, r.length), 0);
  if (!state.coord) {
    const detected = detectCoordColumns(rows);
    state.coord = detected
      ? { ...detected, detected: true, userSet: false }
      : { vCol: 0, hCol: Math.min(1, colCount - 1), crs: 'wgs84', zone: null,
          detected: false, userSet: false };
  }
  const coord = state.coord;
  const colLabel = (i) => {
    const name = String(header[i] || '').trim();
    return name ? `${i + 1}列目：${name}` : `${i + 1}列目`;
  };
  const colOptions = (selected) => Array.from({ length: colCount }, (_, i) =>
    `<option value="${i}"${i === selected ? ' selected' : ''}>${esc(colLabel(i))}</option>`).join('');
  const crsOptions = Object.entries(CRS_LABELS).map(([key, label]) =>
    `<option value="${key}"${key === coord.crs ? ' selected' : ''}>${label}</option>`).join('');
  const zoneOptions = () => {
    if (coord.crs === 'plane') {
      return Array.from({ length: 19 }, (_, i) => i + 1).map((z) =>
        `<option value="${z}"${z === (coord.zone || guessPlaneZone()) ? ' selected' : ''}>${z}系</option>`).join('');
    }
    return '';
  };
  const detectedText = coord.detected
    ? `座標を自動判別しました：縦（緯度／X）＝${colLabel(coord.vCol)}、` +
      `横（経度／Y）＝${colLabel(coord.hCol)}、座標系＝${CRS_LABELS[coord.crs]}` +
      (coord.zone ? `（${coord.zone}系）` : '') +
      '。違う場合は下で変更できます。'
    : '座標列は自動判別できませんでした。座標がある場合は列と座標系を設定してください（設定すると地図を表示します）。';
  container.innerHTML = `
      <p class="preview-msg">${esc(detectedText)}</p>
      <div class="preview-toolbar preview-coord-tools">
        <label>縦（緯度／X）<select id="coordVCol">${colOptions(coord.vCol)}</select></label>
        <label>横（経度／Y）<select id="coordHCol">${colOptions(coord.hCol)}</select></label>
        <label>座標系<select id="coordCrs">${crsOptions}</select></label>
        <label id="coordZoneWrap" ${zoneOptions() ? '' : 'hidden'}>系<select id="coordZone">${zoneOptions()}</select></label>
      </div>
      <div id="coordMapWrap">
        <div class="preview-map" id="coordMap"></div>
        <p class="preview-msg" id="coordMapInfo"></p>
      </div>`;
  const vSel = container.querySelector('#coordVCol');
  const hSel = container.querySelector('#coordHCol');
  const crsSel = container.querySelector('#coordCrs');
  const zoneWrap = container.querySelector('#coordZoneWrap');
  const zoneSel = container.querySelector('#coordZone');
  const mapWrap = container.querySelector('#coordMapWrap');
  const mapInfo = container.querySelector('#coordMapInfo');
  let csvMap = null;
  let drawSeq = 0;
  async function drawMap() {
    clearSelection();
    const seq = ++drawSeq;
    // 再描画時は古い属性パネルを残さない
    const oldPanel = mapWrap.querySelector('.preview-attr-panel');
    if (oldPanel) oldPanel.remove();
    mapInfo.textContent = '地図を読み込み中…';
    try {
      const needProj4 = coord.crs === 'plane' || coord.crs === 'tokyo';
      const [L] = await Promise.all([
        loadLeaflet(),
        needProj4 ? loadScript(PROJ4_CDN, () => !!window.proj4) : Promise.resolve(),
      ]);
      if (seq !== drawSeq) return; // 古い非同期結果で上書きしない
      const { points, skipped, totalRows } = csvCoordPoints(rows, coord);
      if (!points.length) {
        if (csvMap && csvMap.remove) csvMap.remove();
        csvMap = null;
        mapInfo.textContent = '座標として読み取れる行がありません。列と座標系の設定を確認してください。';
        return;
      }
      if (csvMap && csvMap.remove) csvMap.remove();
      const mapEl = container.querySelector('#coordMap');
      mapEl.innerHTML = '';
      const stale = mapWrap.querySelector('.preview-attr-panel');
      if (stale) stale.remove();
      csvMap = makeMap(L, mapEl);
      const group = L.featureGroup ? L.featureGroup().addTo(csvMap) : null;
      const latlngs = [];
      for (const p of points) {
        const marker = L.circleMarker([p.lat, p.lon], {
          radius: 6, color: '#1f5fa8', weight: 2,
          fillColor: '#4a90d9', fillOpacity: 0.7,
        });
        bindAttr(marker, p.props);
        if (group) marker.addTo(group); else marker.addTo(csvMap);
        latlngs.push([p.lat, p.lon]);
      }
      if (group && group.getBounds && group.getBounds().isValid()) {
        csvMap.fitBounds(group.getBounds().pad(0.1));
      } else if (L.latLngBounds) {
        csvMap.fitBounds(L.latLngBounds(latlngs).pad(0.1));
      }
      mapInfo.textContent = `${points.length.toLocaleString()}件を地図表示中` +
        (totalRows > points.length + skipped
          ? `（取得できた${totalRows.toLocaleString()}行のうち先頭${MAP_FEATURE_LIMIT.toLocaleString()}件まで）` : '') +
        (skipped ? `。座標が読み取れない行 ${skipped.toLocaleString()}件は除きました` : '') +
        (state.truncated ? '。ファイルの先頭部分のみ取得しています（続きを取得すると増えます）' : '');
      gaEvent('csv_map_show', { crs: coord.crs });
    } catch (e) {
      if (seq !== drawSeq) return;
      mapInfo.textContent = '地図を表示できませんでした。通信環境を確認するか、列と座標系の設定を見直してください。';
    }
  }
  const onSettingChange = () => {
    coord.vCol = Number(vSel.value);
    coord.hCol = Number(hSel.value);
    coord.crs = crsSel.value;
    coord.userSet = true;
    const zones = zoneOptions();
    zoneWrap.hidden = !zones;
    if (zones) {
      zoneSel.innerHTML = zones;
      coord.zone = Number(zoneSel.value);
    } else {
      coord.zone = null;
    }
    drawMap();
  };
  [vSel, hSel, crsSel].forEach((sel) => sel.addEventListener('change', onSettingChange));
  zoneSel.addEventListener('change', () => {
    coord.zone = Number(zoneSel.value);
    coord.userSet = true;
    drawMap();
  });
  if (coord.detected || coord.userSet) drawMap();
  else mapInfo.textContent = '';
}
/* プレビュー表示：PC版は種類ごとにタブ、スマホ版は伸縮式（最初は全部非表示）。
   タブの絶対順序（伊藤さん指示 2026-12-17）：表示→再生→表→地図→文字列→
   構成→メタデータ。あるタブだけをこの順で並べる。呼び出し側の記述順に
   依存しないよう、mountPreviewSections がキーで必ず並び替える。
   未知キーは構成の後・メタデータの前に置く（同順位は記述順を維持）。
   opts.preserve で再描画前（文字コード切替・続き取得・画面幅の境界跨ぎ）の
   開閉／選択状態を引き継ぐ */
const PREVIEW_SECTION_ORDER = {
  display: 0, play: 1, table: 2, map: 3, coord: 3, text: 4, contents: 5, meta: 6,
};
const previewSectionRank = (sec) =>
  (sec.key in PREVIEW_SECTION_ORDER ? PREVIEW_SECTION_ORDER[sec.key] : 5.5);
let previewSectionsState = null;
let previewResizeBound = false;
function mountPreviewSections(sections, opts) {
  clearSelection(); // 再構築時は選択ハイライトを解除
  const o = opts || {};
  let openKeys = o.openKeys || null;
  let activeKey = o.activeKey || null;
  if (o.preserve && !openKeys) {
    openKeys = [...bodyEl.querySelectorAll('.preview-section[open]')]
      .map((d) => d.dataset.section);
    const onTab = bodyEl.querySelector('.preview-tab.on');
    if (onTab) { activeKey = onTab.dataset.tab; openKeys = [activeKey]; }
  }
  const all = sections.concat([{
    key: 'meta', label: 'メタデータ',
    build: (panel) => { metaPanelEl = panel; panel.innerHTML = metaTableHtml(); },
  }]).slice().sort((a, b) => previewSectionRank(a) - previewSectionRank(b));
  if (metaEl) metaEl.hidden = true;
  const mode = window.innerWidth <= 768 ? 'narrow' : 'wide';
  previewSectionsState = { sections, mode };
  if (!previewResizeBound) {
    previewResizeBound = true;
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!previewSectionsState) return;
        const now = window.innerWidth <= 768 ? 'narrow' : 'wide';
        if (now !== previewSectionsState.mode) {
          mountPreviewSections(previewSectionsState.sections, { preserve: true });
        }
      }, 200);
    });
  }
  const built = {};
  const build = (sec, panel) => {
    if (built[sec.key]) return;
    built[sec.key] = true;
    sec.build(panel);
  };
  if (mode === 'narrow') {
    bodyEl.innerHTML = all.map((sec) =>
      `<details class="preview-section" data-section="${sec.key}"` +
      `${openKeys && openKeys.includes(sec.key) ? ' open' : ''}>` +
      `<summary>${esc(sec.label)}</summary>` +
      `<div class="preview-section-body"></div></details>`).join('');
    bodyEl.querySelectorAll('.preview-section').forEach((details, i) => {
      const panel = details.querySelector('.preview-section-body');
      if (details.open) build(all[i], panel);
      details.addEventListener('toggle', () => {
        if (details.open) build(all[i], panel);
      });
    });
    return;
  }
  bodyEl.innerHTML =
    `<div class="preview-tabs" role="tablist" aria-label="プレビュー表示切替">` +
    all.map((sec) =>
      `<button type="button" class="preview-tab" role="tab" data-tab="${sec.key}" ` +
      `aria-selected="false">${esc(sec.label)}</button>`).join('') +
    `</div>` +
    all.map((sec) =>
      `<div class="preview-tab-panel" role="tabpanel" data-panel="${sec.key}" hidden></div>`).join('');
  const panels = {};
  bodyEl.querySelectorAll('[data-panel]').forEach((el) => { panels[el.dataset.panel] = el; });
  const buttons = [...bodyEl.querySelectorAll('[data-tab]')];
  const activate = (key) => {
    buttons.forEach((b) => {
      const on = b.dataset.tab === key;
      b.setAttribute('aria-selected', String(on));
      b.classList.toggle('on', on);
    });
    Object.entries(panels).forEach(([k, el]) => { el.hidden = k !== key; });
    build(all.find((sec) => sec.key === key), panels[key]);
  };
  buttons.forEach((b) => b.addEventListener('click', () => activate(b.dataset.tab)));
  const initial = (activeKey && panels[activeKey]) ? activeKey
    : (openKeys && openKeys.length && panels[openKeys[0]]) ? openKeys[0]
    : all[0].key;
  activate(initial);
}

function renderCsv(state) {
  const { text: rawText, enc } = decodeWith(state.bytes.buffer, state.encoding);
  let text = rawText;
  if (state.truncated) text = text.slice(0, text.lastIndexOf('\n') + 1);
  const rows = parseCsv(text);
  if (!rows.length) throw new Error('empty');
  mountPreviewSections([
    { key: 'table', label: '表', build: (panel) => {
      panel.innerHTML = `
        <div class="preview-toolbar">
          <span class="preview-toolbar-label">文字コード</span>
          <button type="button" class="preview-tool-btn" data-enc="utf-8"
            aria-pressed="${enc === 'utf-8'}">UTF-8</button>
          <button type="button" class="preview-tool-btn" data-enc="shift_jis"
            aria-pressed="${enc === 'shift_jis'}">Shift_JIS</button>
          <span>${state.total ? '全体 ' + esc(fmtSize(state.total)) : ''}</span>
        </div>
        <div id="previewCsvTable"></div>
        ${state.truncated
          ? '<button type="button" class="catalog-more" id="previewCsvContinue">続きを取得</button>'
          : ''}`;
      panel.querySelectorAll('[data-enc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.encoding = btn.dataset.enc;
          renderCsv(state);
        });
      });
      mountTable(panel.querySelector('#previewCsvTable'), rows, {
        initialShown: state.shown || 0,
        onShown: (n) => { state.shown = n; },
        infoText: (shown, totalRows) =>
          `${shown}行を表示中（取得できたのは${totalRows}行` +
          `${state.truncated ? '、ファイルの先頭部分のみ' : ''}）`,
      });
      const cont = panel.querySelector('#previewCsvContinue');
      if (cont) {
        cont.addEventListener('click', async () => {
          cont.disabled = true;
          try {
            const offset = state.bytes.length;
            const next = await fetchSlice(fileUrl, offset, FETCH_LIMIT);
            const merged = new Uint8Array(offset + next.buf.byteLength);
            merged.set(state.bytes, 0);
            merged.set(new Uint8Array(next.buf), offset);
            state.bytes = merged;
            state.truncated = next.truncated;
            if (next.total) state.total = next.total;
            renderCsv(state);
          } catch (e) {
            cont.disabled = false;
            cont.textContent = '続きを取得できませんでした。再試行';
          }
        });
      }
    } },
    { key: 'map', label: '地図', build: (panel) => {
      mountCsvCoordPanel(panel, rows, state);
    } },
  ], { preserve: true });
}

async function loadCsv() {
  const loader = startLoading();
  try {
    const { buf, total, truncated } = await fetchHead(fileUrl,
      (rec, tot) => loader.progress(rec, tot));
    loader.done();
    setMetaSize(total);
    renderCsv({
      bytes: new Uint8Array(buf), truncated, total,
      encoding: 'auto', shown: 0,
    });
  } catch (e) {
    loader.done();
    showFallback(loadCsv);
  }
}

/* GeoJSON・KML：Leaflet（地図ページと同じ1.9.4）で簡易地図＋属性表 */
const LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
const LEAFLET_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
const MAP_FEATURE_LIMIT = 1000;
function loadLeaflet() {
  if (!document.querySelector('link[data-preview-leaflet]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = LEAFLET_CSS;
    link.dataset.previewLeaflet = '1';
    document.head.appendChild(link);
  }
  return loadScript(LEAFLET_JS, () => !!window.L).then(() => window.L);
}
/* 背景地図：標準・淡色・写真・OSMを切り替え可能。初期は淡色（メインマップと同じ標準） */
function makeMap(L, el) {
  const gsi = (name, ext, attribution) => L.tileLayer(
    `https://cyberjapandata.gsi.go.jp/xyz/${name}/{z}/{x}/{y}.${ext}`,
    { attribution, maxZoom: 18 });
  const gsiAttr = '<a href="https://maps.gsi.go.jp/development/ichiran.html" ' +
    'target="_blank" rel="noopener">地理院タイル</a>';
  const baseStd = gsi('std', 'png', gsiAttr);
  const basePale = gsi('pale', 'png', gsiAttr);
  const basePhoto = gsi('seamlessphoto', 'jpg', '地理院タイル（写真）');
  const baseOsm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors', maxZoom: 19,
  });
  const map = L.map(el);
  basePale.addTo(map);
  L.control.layers(
    { '標準': baseStd, '淡色': basePale, '写真': basePhoto, 'OpenStreetMap': baseOsm },
    null, { position: 'topright' }).addTo(map);
  map.setView([35.68, 139.76], 5);
  setTimeout(() => map.invalidateSize(), 0);
  return map;
}

const propText = (v) => (v != null && typeof v === 'object'
  ? JSON.stringify(v) : String(v == null ? '' : v));

/* 地物の属性表示：クリックで地図下の属性パネルに表示する
   （ポップアップ・ツールチップは使わない） */
function attrBoxHtml(props, limit) {
  const entries = Object.entries(props || {})
    .filter(([, v]) => v !== null && v !== undefined && v !== '');
  if (!entries.length) return '<div class="attr-box">属性はありません。</div>';
  const shown = limit ? entries.slice(0, limit) : entries;
  const rows = shown.map(([k, v]) => {
    let val = propText(v);
    if (limit && val.length > 80) val = val.slice(0, 80) + '…';
    const cell = !limit && /^https?:\/\/\S+$/.test(val)
      ? `<a href="${esc(val)}" target="_blank" rel="noopener">${esc(val)}</a>`
      : esc(val);
    return `<tr><th>${esc(k)}</th><td>${cell}</td></tr>`;
  }).join('');
  const more = entries.length > shown.length
    ? `<p class="attr-more">他${entries.length - shown.length}件（クリックで全属性）</p>` : '';
  return `<div class="attr-box"><div class="attr-scroll">` +
    `<table class="preview-attr-table attr-table"><tbody>${rows}</tbody></table>` +
    `</div>${more}</div>`;
}
/* 選択した地物の赤ハイライト（伊藤さん指示 2026-12-17「選択した図形は赤く光ってほしい」）。
   元スタイルを保持し、解除時に正確に戻す（カテゴリ色分け・クラスタ点含む）。
   ポリゴン=赤輪郭＋薄い赤塗り、線=赤く太く、点=赤い円。最前面に表示する */
const HIGHLIGHT_COLOR = '#e60012';
let selectedParts = []; // [{layer, orig, origRadius, origIcon, origZ}]
function clearSelection() {
  for (const p of selectedParts) {
    try {
      if (p.origIcon) {
        p.layer.setIcon(p.origIcon);
        if (p.layer.setZIndexOffset) p.layer.setZIndexOffset(p.origZ || 0);
      } else if (p.layer.setStyle) {
        p.layer.setStyle(p.orig);
        if (p.origRadius != null && p.layer.setRadius) p.layer.setRadius(p.origRadius);
      }
    } catch (e) { /* 既に地図から外れている等は無視 */ }
  }
  selectedParts = [];
}
function highlightLayer(layer) {
  clearSelection();
  if (!layer) return;
  const leaves = [];
  const collect = (l) => {
    if (!l) return;
    if (l.setIcon && l.options && l.options.icon) { leaves.push(l); return; }
    if (l.setStyle && (l.getLatLngs || l.getLatLng)) { leaves.push(l); return; }
    if (l.eachLayer) l.eachLayer(collect);
  };
  collect(layer);
  for (const l of leaves) {
    if (l.setIcon && l.options && l.options.icon) {
      selectedParts.push({ layer: l, origIcon: l.options.icon, origZ: l.options.zIndexOffset || 0 });
      l.setIcon(L.divIcon({
        className: 'dot-icon dot-selected',
        html: '<span class="dot" style="background:' + HIGHLIGHT_COLOR + '"></span>',
        iconSize: [20, 20], iconAnchor: [10, 10],
      }));
      if (l.setZIndexOffset) l.setZIndexOffset(1000);
      continue;
    }
    const o = l.options || {};
    const orig = { color: o.color, weight: o.weight, opacity: o.opacity,
      fillColor: o.fillColor, fillOpacity: o.fillOpacity };
    const gt = l.feature && l.feature.geometry && l.feature.geometry.type;
    const isPoint = !!l.getRadius;
    const isPoly = gt ? gt.includes('Polygon')
      : (!isPoint && o.fillOpacity != null && o.fillOpacity > 0);
    const origRadius = isPoint ? l.getRadius() : null;
    selectedParts.push({ layer: l, orig, origRadius });
    if (isPoint) {
      l.setStyle({ color: HIGHLIGHT_COLOR, weight: 3, opacity: 1,
        fillColor: HIGHLIGHT_COLOR, fillOpacity: 0.9 });
      if (l.setRadius) l.setRadius(origRadius + 3);
    } else if (isPoly) {
      l.setStyle({ color: HIGHLIGHT_COLOR, weight: 3, opacity: 1,
        fillColor: HIGHLIGHT_COLOR, fillOpacity: 0.35 });
    } else {
      l.setStyle({ color: HIGHLIGHT_COLOR, weight: 5, opacity: 1 });
    }
    if (l.bringToFront) l.bringToFront();
  }
}
function bindAttr(lyr, props) {
  if (!lyr || !lyr.on) return;
  lyr.on('click', () => {
    highlightLayer(lyr);
    const mapEl = lyr._map && lyr._map.getContainer();
    if (!mapEl || !mapEl.parentElement) return;
    let panel = mapEl.parentElement.querySelector('.preview-attr-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.className = 'preview-attr-panel';
      mapEl.after(panel);
    }
    panel.innerHTML = '<div class="attr-panel-head"><strong>属性</strong>' +
      '<button type="button" aria-label="属性を閉じる">×</button></div>' +
      attrBoxHtml(props);
    panel.querySelector('button').addEventListener('click', () => { clearSelection(); panel.remove(); });
  });
}

const TEXT_TAB_LIMIT = 512 * 1024; // 文字列タブで表示する上限（文字数）

/* 文字列タブ：整形済みテキスト（あれば）か原文を、行数・サイズ付きで表示。
   巨大ファイルは冒頭のみ＋案内 */
function stringPanelHtml(o) {
  const source = o.prettyText || o.rawText || '';
  const capped = source.length > TEXT_TAB_LIMIT;
  const shown = capped ? source.slice(0, TEXT_TAB_LIMIT) : source;
  const lines = shown ? shown.split('\n').length : 0;
  const notes = [];
  if (o.totalBytes) notes.push('全体 ' + fmtSize(o.totalBytes));
  notes.push(`${lines.toLocaleString()}行を表示`);
  if (o.prettyText) notes.push('整形して表示');
  if (o.truncated) notes.push('ファイルの先頭部分のみ取得しています');
  if (capped) notes.push('サイズが大きいため冒頭のみ表示しています。全量は「ダウンロード」からご覧ください');
  else if (!o.prettyText && o.rawText && o.rawText.length > 1024 * 1024) {
    notes.push('サイズが大きいため整形せずに表示しています');
  }
  return `<p class="preview-msg">${esc(notes.join('。'))}</p>` +
    `<pre class="preview-text">${esc(shown)}</pre>`;
}

/* GeoJSON・KMLプレビューのタブ表示：表（全地物の属性表）／地図（背景切替可）／
   文字列／メタデータ（絶対順序は mountPreviewSections が保証する）。
   opts: {info, propsList, rawText, prettyText, totalBytes, truncated,
          tooLarge（表・地図は案内のみ、文字列が既定）, renderMap(el)->map|null} */
function mountGeoTabs(o) {
  const tooLargeMsg = '<p class="preview-msg">ファイルが大きいため、この表示はできません。' +
    '「文字列」で冒頭を確認するか、「ダウンロード」からご覧ください。</p>';
  let map = null;
  const buildMapSection = (panel) => {
    let infoEl = null;
    if (o.info) {
      infoEl = document.createElement('p');
      infoEl.className = 'preview-msg';
      infoEl.textContent = o.info;
      panel.appendChild(infoEl);
    }
    if (o.tooLarge) {
      const d = document.createElement('div');
      d.innerHTML = tooLargeMsg;
      panel.appendChild(d);
      return;
    }
    if (o.buildMapSection) {
      // SHP等：座標系セレクタ付きで地図セクションを自前で組み立てる
      map = o.buildMapSection(panel, infoEl);
    } else {
      const inner = document.createElement('div');
      inner.innerHTML = '<div class="preview-map" id="previewMap"></div>';
      panel.appendChild(inner);
      map = o.renderMap(inner.querySelector('#previewMap'));
      if (!map) {
        inner.innerHTML = '<p class="preview-msg">地図を表示できませんでした。' +
          '他の表示で中身を確認するか、「公開先で開く」をご利用ください。</p>';
      }
    }
    if (map) setTimeout(() => map.invalidateSize(), 0);
  };
  let sections = [
    { key: 'map', label: '地図', build: buildMapSection },
    { key: 'text', label: '文字列', build: (panel) => {
      panel.innerHTML = stringPanelHtml(o);
    } },
    { key: 'table', label: '表', build: (panel) => {
      if (o.tooLarge) { panel.innerHTML = tooLargeMsg; return; }
      const propsList = o.propsList || [];
      const keys = [];
      const seen = new Set();
      for (const props of propsList) {
        for (const k of Object.keys(props || {})) {
          if (!seen.has(k)) {
            seen.add(k);
            if (keys.length < 100) keys.push(k);
          }
        }
      }
      if (!keys.length) {
        panel.innerHTML = '<p class="preview-msg">属性のある地物がありません。</p>';
        return;
      }
      const rows = [keys].concat(propsList.map((props) =>
        keys.map((k) => propText((props || {})[k]))));
      mountTable(panel, rows, {
        colCount: seen.size,
        infoText: (shown, total) =>
          `${(shown - 1).toLocaleString()}件を表示中（全${(total - 1).toLocaleString()}件）`,
      });
    } },
  ];
  if (o.noMap) {
    // 地図表示できない形式（変換できない投影座標系等）は地図セクションを外し、
    // 表・文字列・メタデータだけ表示する。案内文は先頭タブ（表）に付ける
    sections = sections.filter((sec) => sec.key !== 'map');
    if (o.info && sections.length) {
      const idx = sections.findIndex((sec) => sec.key === 'table');
      const first = sections[idx >= 0 ? idx : 0];
      const origBuild = first.build;
      sections[idx >= 0 ? idx : 0] = { ...first, build: (panel) => {
        const p = document.createElement('p');
        p.className = 'preview-msg';
        p.textContent = o.info;
        panel.appendChild(p);
        const inner = document.createElement('div');
        panel.appendChild(inner);
        origBuild(inner);
      } };
    }
  }
  mountPreviewSections(sections, o.tooLarge ? { activeKey: 'text' } : undefined);
  return {};
}


/* Webメルカトル（EPSG:3857）座標のGeoJSON地物を緯度経度へ変換する
   （common/app.jsと同じ判定・変換。ArcGIS HubダウンロードGeoJSON対策） */
function convertWebMercatorFeatures(features, crsName) {
  const sample = shpSampleCoords(features, 20);
  const mercator = /3857|900913/.test(String(crsName || ''))
    || sample.some((c) => Math.abs(c[0]) > 1000000 || Math.abs(c[1]) > 1000000);
  if (!mercator) return features;
  const R = 6378137;
  const conv = (coords) => {
    if (!Array.isArray(coords)) return coords;
    if (typeof coords[0] === 'number' && typeof coords[1] === 'number') {
      return [(coords[0] / R) * 180 / Math.PI,
        (2 * Math.atan(Math.exp(coords[1] / R)) - Math.PI / 2) * 180 / Math.PI,
        ...coords.slice(2)];
    }
    return coords.map(conv);
  };
  const convGeom = (g) => {
    if (!g) return g;
    if (g.type === 'GeometryCollection') {
      return { ...g, geometries: (g.geometries || []).map(convGeom) };
    }
    return { ...g, coordinates: conv(g.coordinates) };
  };
  return features.map((f) => ({ ...f, geometry: convGeom(f.geometry) }));
}

async function loadGeoJson() {
  const loader = startLoading();
  try {
    const [L, slice] = await Promise.all([
      loadLeaflet().catch(() => null),
      fetchSlice(fileUrl, 0, MAP_LIMIT, (rec, tot) => loader.progress(rec, tot)),
    ]);
    const rawText = decodeText(slice.buf);
    const totalBytes = slice.total || slice.buf.byteLength;
    setMetaSize(totalBytes);
    if (slice.truncated) {
      // 8MB超：地図・属性・表は出さず、文字列タブで冒頭のみ表示
      loader.done();
      mountGeoTabs({
        info: `ファイルが大きいため（全体 ${fmtSize(totalBytes)}）地図表示はできません`,
        propsList: [], rawText, prettyText: null,
        totalBytes, truncated: true, tooLarge: true, renderMap: () => null,
      });
      return;
    }
    const data = JSON.parse(rawText);
    let features = [];
    if (data.type === 'FeatureCollection') features = data.features || [];
    else if (data.type === 'Feature') features = [data];
    else if (data.type) features = [{ type: 'Feature', geometry: data, properties: {} }];
    features = convertWebMercatorFeatures(features,
      data.crs && data.crs.properties && data.crs.properties.name);
    if (!features.length) throw new Error('no features');
    const shown = features.slice(0, MAP_FEATURE_LIMIT);
    loader.done();
    mountGeoTabs({
      info: `地物 ${features.length.toLocaleString()}件` +
        (features.length > shown.length ? `（地図は先頭${shown.length.toLocaleString()}件のみ表示）` : ''),
      propsList: features.map((f) => f.properties || {}),
      rawText,
      prettyText: rawText.length <= 1024 * 1024 ? JSON.stringify(data, null, 2) : null,
      totalBytes, truncated: false, tooLarge: false,
      renderMap: (el) => {
        if (!L) return null;
        const map = makeMap(L, el);
        const layer = L.geoJSON(
          { type: 'FeatureCollection', features: shown },
          {
            pointToLayer: (feature, latlng) => L.circleMarker(latlng, {
              radius: 6, color: '#1f5fa8', weight: 2,
              fillColor: '#4a90d9', fillOpacity: 0.7,
            }),
            onEachFeature: (feature, lyr) => bindAttr(lyr, feature.properties || {}),
          }).addTo(map);
        const bounds = layer.getBounds();
        if (bounds.isValid()) map.fitBounds(bounds.pad(0.1));
        return map;
      },
    });
  } catch (e) {
    loader.done();
    showFallback(loadGeoJson);
  }
}

function parseKmlCoords(text) {
  return String(text || '').trim().split(/\s+/).map((pair) => {
    const [lng, lat] = pair.split(',').map(Number);
    return Number.isFinite(lat) && Number.isFinite(lng) ? [lat, lng] : null;
  }).filter(Boolean);
}
const stripHtml = (s) => {
  if (!s || !s.includes('<')) return s || '';
  const doc = new DOMParser().parseFromString(s, 'text/html');
  return doc.body ? doc.body.textContent : s;
};

/* FGB（FlatGeobuf）：マップ表示（common/app.js）と同じ変換処理を共通利用する。
   変換ライブラリは必要な時だけCDNから遅延読み込みする */
const FGB_CDN = 'https://unpkg.com/flatgeobuf@3.37.1/dist/flatgeobuf-geojson.min.js';
/* FGB→GeoJSON。libはテストでモック差し替え可能（既定は遅延読み込みした
   window.flatgeobuf。UMD版は flatgeobuf.deserialize が実体で、
   flatgeobuf.geojson.deserialize の形も受け付ける） */
async function fgbToGeoJson(buf, lib) {
  const flatgeobuf = lib || window.flatgeobuf;
  const deserialize = flatgeobuf &&
    ((flatgeobuf.geojson && flatgeobuf.geojson.deserialize) || flatgeobuf.deserialize);
  if (!deserialize) throw new Error('FlatGeobuf変換ライブラリが読み込まれていません');
  let header = null;
  let result;
  try {
    result = deserialize(new Uint8Array(buf), (h) => { header = h; });
  } catch (e) {
    throw new Error('FGB（FlatGeobuf）形式として読み込めませんでした');
  }
  let features;
  if (result && result.type === 'FeatureCollection') {
    features = result.features || [];
  } else if (result && typeof result[Symbol.asyncIterator] === 'function') {
    features = [];
    for await (const feat of result) features.push(feat);
  } else if (result && typeof result.then === 'function') {
    const fc = await result;
    features = (fc && fc.features) || [];
  } else {
    throw new Error('FGB（FlatGeobuf）形式として読み込めませんでした');
  }
  // CRSが経緯度以外（平面直角等）なら表示できない旨を明示する
  const crsCode = header && header.crs && header.crs.code;
  if (crsCode && ![4326, 4612, 6668, 4979].includes(Number(crsCode))) {
    throw new Error('経緯度座標系ではないため表示できません（EPSG:' + crsCode + '）');
  }
  return { type: 'FeatureCollection', features };
}

async function loadFgb() {
  const loader = startLoading();
  try {
    const [L, , slice] = await Promise.all([
      loadLeaflet().catch(() => null),
      loadScript(FGB_CDN, () => !!window.flatgeobuf),
      fetchSlice(fileUrl, 0, MAP_LIMIT, (rec, tot) => loader.progress(rec, tot)),
    ]);
    const totalBytes = slice.total || slice.buf.byteLength;
    setMetaSize(totalBytes);
    if (slice.truncated) {
      // 8MB超：変換表示はせず、案内のみ（文字列タブが既定）
      loader.done();
      mountGeoTabs({
        info: `ファイルが大きいため（全体 ${fmtSize(totalBytes)}）地図表示はできません`,
        propsList: [],
        rawText: 'ファイルが大きいため、FGB（FlatGeobuf）の変換表示はできません。' +
          '「ダウンロード」からご覧ください。',
        prettyText: null,
        totalBytes, truncated: false, tooLarge: true, renderMap: () => null,
      });
      return;
    }
    const data = await fgbToGeoJson(slice.buf);
    const features = data.features || [];
    if (!features.length) throw new Error('no features');
    const shown = features.slice(0, MAP_FEATURE_LIMIT);
    // 文字列タブは変換後GeoJSONの文字列表示
    const geoJsonText = JSON.stringify(data);
    loader.done();
    mountGeoTabs({
      info: `地物 ${features.length.toLocaleString()}件` +
        (features.length > shown.length ? `（地図は先頭${shown.length.toLocaleString()}件のみ表示）` : ''),
      propsList: features.map((f) => f.properties || {}),
      rawText: geoJsonText,
      prettyText: geoJsonText.length <= 1024 * 1024
        ? JSON.stringify(data, null, 2) : null,
      totalBytes, truncated: false, tooLarge: false,
      renderMap: (el) => {
        if (!L) return null;
        const map = makeMap(L, el);
        const layer = L.geoJSON(
          { type: 'FeatureCollection', features: shown },
          {
            pointToLayer: (feature, latlng) => L.circleMarker(latlng, {
              radius: 6, color: '#1f5fa8', weight: 2,
              fillColor: '#4a90d9', fillOpacity: 0.7,
            }),
            onEachFeature: (feature, lyr) => bindAttr(lyr, feature.properties || {}),
          }).addTo(map);
        const bounds = layer.getBounds();
        if (bounds.isValid()) map.fitBounds(bounds.pad(0.1));
        return map;
      },
    });
  } catch (e) {
    loader.done();
    showFallback(loadFgb);
  }
}

/* SHP（シェープファイル。ZIP入り／単体.shp）：マップ表示（common/app.js）と
   同じ変換処理を共通利用する。伊藤さん質問 2026-12-16
   「shpもジップにまとめていれば参照できないですかね」を受けて
   プレビュー対象とし、GeoJSON/FGBと同じタブ表示にする */
const JSZIP_CDN = 'https://unpkg.com/jszip@3.10.1/dist/jszip.min.js';
const SHAPEFILE_CDN = 'https://unpkg.com/shapefile@0.6.6/dist/shapefile.js';
function encodingFromCpg(text) {
  const t = String(text || '').trim().toLowerCase().replace(/[\s_-]/g, '');
  if (!t) return null;
  if (t === 'utf8' || t === '65001') return 'utf-8';
  if (['shiftjis', 'sjis', 'cp932', 'ms932', 'windows31j', '932'].includes(t)) return 'shift_jis';
  if (t === 'eucjp' || t === '20932') return 'euc-jp';
  if (t === 'iso2022jp' || t === '50220' || t === '50221') return 'iso-2022-jp';
  return null;
}
function looksMojibake(features) {
  let total = 0; let weird = 0;
  for (const feat of features.slice(0, 200)) {
    for (const v of Object.values(feat.properties || {})) {
      if (typeof v !== 'string') continue;
      for (const ch of v) {
        total++;
        const code = ch.codePointAt(0);
        if (code === 0xFFFD || (code >= 0x80 && code <= 0xFF)) weird++;
      }
    }
  }
  return total > 0 && weird / total > 0.05;
}
async function readShapefileFeatures(shpBuf, dbfBuf, encoding, lib) {
  const source = await lib.open(shpBuf, dbfBuf || null,
    encoding ? { encoding } : undefined);
  const features = [];
  for (;;) {
    const r = await source.read();
    if (r.done) break;
    if (r.value) features.push(r.value);
  }
  return features;
}
/* SHP→GeoJSON。isZip=true はZIP入り（.shp/.dbf/.prj/.cpgを同名で対にし、
   複数入っていれば統合して _shp に元ファイル名を付ける）、
   false は単体.shp（属性なしで図形のみ）。
   libsはテストでモック差し替え可能 */
/* ZIP内ファイル名の拡張子判定。日本語ファイル名のZIP（UTF-8フラグなし）は
   JSZipで文字化けし「…殳hp」のように拡張子の先頭が壊れることがあるため、
   壊れた形（非ASCII文字＋hp/bf/hx/rj/pg）も拾う */
function shpEntryExt(name) {
  const m = String(name || '').match(/\.(shp|dbf|shx|prj|cpg)$/i);
  if (m) return '.' + m[1].toLowerCase();
  const m2 = String(name || '').match(/[^\x00-\x7f](hp|bf|hx|rj|pg)$/i);
  if (m2) {
    return { hp: '.shp', bf: '.dbf', hx: '.shx', rj: '.prj', pg: '.cpg' }[m2[1].toLowerCase()];
  }
  return '';
}
function shpEntryBase(name) {
  const ext = shpEntryExt(name);
  if (!ext) return String(name || '').toLowerCase();
  // 通常形は拡張子分、文字化け形は末尾3文字（壊れた1文字＋2文字）分を落とす
  const drop = /\.(shp|dbf|shx|prj|cpg)$/i.test(name) ? ext.length : 3;
  return String(name).slice(0, -drop).toLowerCase();
}
/* 投影座標系（平面直角・Webメルカトル）のSHPを緯度経度へ変換する。
   .prjが無い平面直角SHPが実在し（大津市・鹿児島市で実測）、従来は
   緯度経度として描くため地図に出なかった。.prjがあれば系を読み、
   無ければ変換後の中心がサイト中心に最も近い系を選ぶ。
   戻り値: {}=緯度経度のまま / {note}=変換した / {unconvertible:true} */
function shpSampleCoords(features, limit) {
  const out = [];
  const walk = (coords) => {
    if (out.length >= limit || !Array.isArray(coords)) return;
    if (typeof coords[0] === 'number' && typeof coords[1] === 'number') {
      out.push(coords);
      return;
    }
    for (const c of coords) walk(c);
  };
  for (const f of features) {
    if (out.length >= limit) break;
    const g = f && f.geometry;
    if (!g) continue;
    if (g.type === 'GeometryCollection') {
      for (const sub of g.geometries || []) walk(sub && sub.coordinates);
    } else walk(g.coordinates);
  }
  return out;
}
function shpPlaneZoneFromPrj(prj) {
  const t = String(prj || '');
  const epsg = t.match(/AUTHORITY\s*\[\s*"EPSG"\s*,\s*"?(\d+)"?\s*\]\s*\]?\s*$/i) ||
    t.match(/EPSG[:\s]*(\d{4,5})/i);
  if (epsg) {
    const code = Number(epsg[1]);
    if (code >= 6669 && code <= 6687) return code - 6668; // JGD2011平面直角1〜19系
    if (code >= 2443 && code <= 2461) return code - 2442; // JGD2000平面直角
    if (code >= 30161 && code <= 30179) return code - 30160; // Tokyo Datum平面直角
  }
  const cm = t.match(/Central_Meridian"\s*,\s*(-?[\d.]+)/i);
  const lo = t.match(/Latitude_Of_Origin"\s*,\s*(-?[\d.]+)/i);
  if (cm && lo) {
    for (let z = 1; z <= 19; z++) {
      const o = PLANE_ZONE_ORIGINS[z];
      if (Math.abs(o[0] - Number(lo[1])) < 0.01 &&
          Math.abs(o[1] - Number(cm[1])) < 0.01) return z;
    }
  }
  return null;
}
/* SHP座標への変換適用（featuresのgeometryを書き換える） */
function mapShpCoords(features, convert) {
  const mapCoords = (coords) => {
    if (!Array.isArray(coords)) return coords;
    if (typeof coords[0] === 'number' && typeof coords[1] === 'number') {
      const ll = convert(coords[0], coords[1]);
      return coords.length > 2 ? [ll[0], ll[1], ...coords.slice(2)] : ll;
    }
    return coords.map(mapCoords);
  };
  for (const f of features) {
    const g = f && f.geometry;
    if (!g) continue;
    if (g.type === 'GeometryCollection') {
      for (const sub of g.geometries || []) {
        if (sub) sub.coordinates = mapCoords(sub.coordinates);
      }
    } else if (g.coordinates) g.coordinates = mapCoords(g.coordinates);
  }
}
function shpWebMercatorConvert(x, y) {
  const R = 6378137;
  return [(x / R) * 180 / Math.PI,
    (2 * Math.atan(Math.exp(y / R)) - Math.PI / 2) * 180 / Math.PI];
}
function shpPlaneInverse(zone, proj4) {
  const origin = PLANE_ZONE_ORIGINS[zone];
  const def = `+proj=tmerc +lat_0=${origin[0]} +lon_0=${origin[1]} ` +
    '+k=0.9999 +x_0=0 +y_0=0 +ellps=GRS80 +units=m +no_defs';
  return proj4(def).inverse;
}
/* 平面直角の軸順判定：通常はx=東・y=北だが、x=北・y=東で格納された
   SHPも実在する。変換後の中心がサイト中心（無ければ系原点）に近い方を選ぶ。
   戻り値 {swapped, d, lat, lon} か null */
function shpPlaneAxisChoice(cx, cy, zone, inv, japanOnly) {
  const center = (typeof SITE !== 'undefined' && Array.isArray(SITE.center))
    ? SITE.center : null;
  const origin = PLANE_ZONE_ORIGINS[zone];
  let best = null;
  for (const swapped of [false, true]) {
    let ll;
    try { ll = swapped ? inv([cy, cx]) : inv([cx, cy]); } catch (e) { continue; }
    const [lon, lat] = ll;
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
    if (japanOnly && (lat < 18 || lat > 46.5 || lon < 122 || lon > 154.5)) continue;
    const d = center
      ? (lat - center[0]) ** 2 +
        ((lon - center[1]) * Math.cos(center[0] * Math.PI / 180)) ** 2
      : (lat - origin[0]) ** 2 + (lon - origin[1]) ** 2;
    if (!best || d < best.d) best = { swapped, d, lat, lon };
  }
  return best;
}
function convertShpProjected(features, prj, proj4lib) {
  const samples = shpSampleCoords(features, 200)
    .filter((c) => Number.isFinite(c[0]) && Number.isFinite(c[1]));
  if (!samples.length) return {};
  const projected = samples.some((c) => Math.abs(c[0]) > 180 || Math.abs(c[1]) > 90);
  if (!projected) return { kind: 'latlon' };
  const cx = samples.reduce((s, c) => s + c[0], 0) / samples.length;
  const cy = samples.reduce((s, c) => s + c[1], 0) / samples.length;
  let convert = null;
  let note = '';
  let kind = '';
  let zone = null;
  if (Math.abs(cx) > 1000000 || Math.abs(cy) > 1000000) {
    convert = shpWebMercatorConvert;
    note = 'Webメルカトル座標を緯度経度に変換して表示しています';
    kind = 'webmercator';
  } else {
    const proj4 = proj4lib || (typeof window !== 'undefined' && window.proj4);
    if (!proj4) return { unconvertible: true };
    const prjZone = shpPlaneZoneFromPrj(prj);
    const zones = prjZone ? [prjZone]
      : Array.from({ length: 19 }, (_, i) => i + 1);
    const center = (typeof SITE !== 'undefined' && Array.isArray(SITE.center))
      ? SITE.center : null;
    let best = null;
    for (const z of zones) {
      let inv;
      try { inv = shpPlaneInverse(z, proj4); } catch (e) { continue; }
      const choice = shpPlaneAxisChoice(cx, cy, z, inv, true);
      if (!choice) continue;
      if (choice.lat < 18 || choice.lat > 46.5 ||
          choice.lon < 122 || choice.lon > 154.5) continue;
      if (!best || choice.d < best.d) best = { zone: z, inv, ...choice };
    }
    if (!best || (center && best.d > 64)) return { unconvertible: true };
    const inv = best.inv;
    const swapped = best.swapped;
    convert = swapped ? (x, y) => inv([y, x]) : (x, y) => inv([x, y]);
    note = `平面直角座標系${best.zone}系を緯度経度に変換して表示しています` +
      (prjZone ? '' : '（系は位置から推定）');
    kind = 'plane';
    zone = best.zone;
  }
  mapShpCoords(features, convert);
  return { note, kind, zone };
}
/* SHPプレビューの座標系手動選択（CSVプレビューと同様、系などを選べる）。
   choice: 'auto'（.prj／位置から推定）／'latlon'（変換なし）／
   'plane'＋zone 1〜19／'webmercator'。rawFeaturesは元のSHP座標のままの
   地物（書き換えず複製して変換する）。戻り値 {features, note, unconvertible} */
function convertShpWithChoice(rawFeatures, choice, zone, prj, proj4lib) {
  const features = JSON.parse(JSON.stringify(rawFeatures || []));
  if (choice === 'latlon') {
    return { features, note: '緯度経度として表示しています（変換なし）' };
  }
  if (choice === 'webmercator') {
    mapShpCoords(features, shpWebMercatorConvert);
    return { features,
      note: 'Webメルカトル座標を緯度経度に変換して表示しています（手動選択）' };
  }
  if (choice === 'plane') {
    const z = Math.min(19, Math.max(1, Number(zone) || guessPlaneZone()));
    const proj4 = proj4lib || (typeof window !== 'undefined' && window.proj4);
    if (!proj4) return { features, unconvertible: true };
    const samples = shpSampleCoords(features, 200)
      .filter((c) => Number.isFinite(c[0]) && Number.isFinite(c[1]));
    if (!samples.length) return { features, note: '' };
    const cx = samples.reduce((s, c) => s + c[0], 0) / samples.length;
    const cy = samples.reduce((s, c) => s + c[1], 0) / samples.length;
    let inv;
    try { inv = shpPlaneInverse(z, proj4); } catch (e) {
      return { features, unconvertible: true };
    }
    // 自動変換と一致させるため、軸順（x=東・y=北／x=北・y=東）は
    // 選んだ系の中で位置から判定する
    const axis = shpPlaneAxisChoice(cx, cy, z, inv);
    if (!axis) return { features, unconvertible: true };
    const swapped = axis.swapped;
    mapShpCoords(features, swapped ? (x, y) => inv([y, x]) : (x, y) => inv([x, y]));
    return { features,
      note: `平面直角座標系${z}系を緯度経度に変換して表示しています（手動選択）` };
  }
  const conv = convertShpProjected(features, prj, proj4lib);
  return { features, note: conv.note || '', unconvertible: !!conv.unconvertible,
    kind: conv.kind || '', zone: conv.zone || null };
}
async function shpToGeoJson(buf, isZip, libs) {
  const JSZipLib = (libs && libs.JSZip) || window.JSZip;
  const shapefileLib = (libs && libs.shapefile) || window.shapefile;
  if (!shapefileLib) throw new Error('シェープファイル変換ライブラリが読み込まれていません');
  if (!isZip) {
    const features = await readShapefileFeatures(buf, null, null, shapefileLib);
    // 座標系手動選択で再変換できるよう、元の座標の地物（地図表示分）も返す
    const rawFeatures = JSON.parse(JSON.stringify(
      features.slice(0, MAP_FEATURE_LIMIT)));
    const conv = convertShpProjected(features, null, libs && libs.proj4);
    return { type: 'FeatureCollection', features, rawFeatures, prjText: null,
      crsKind: conv.kind || '', crsZone: conv.zone || null,
      crsNote: conv.note || '', mapUnavailable: !!conv.unconvertible };
  }
  if (!JSZipLib) throw new Error('ZIP展開ライブラリが読み込まれていません');
  let zip;
  try {
    zip = await JSZipLib.loadAsync(buf);
  } catch (e) {
    throw new Error('ZIP形式として読み込めませんでした');
  }
  const entries = Object.values(zip.files || {})
    .filter((e) => !e.dir && !/(^|\/)__MACOSX\//.test(e.name));
  const shpEntries = entries.filter((e) => shpEntryExt(e.name) === '.shp');
  if (!shpEntries.length) {
    throw new Error('ZIP内にシェープファイル（.shp）が見つかりませんでした');
  }
  const sibling = (shpName, ext) => {
    const base = shpEntryBase(shpName);
    return entries.find((e) => shpEntryBase(e.name) === base &&
      shpEntryExt(e.name) === ext) || null;
  };
  const features = [];
  const rawFeatures = [];
  const crsNotes = [];
  let mapUnavailable = false;
  let prjText = null;
  let crsKind = '';
  let crsZone = null;
  for (const shpEntry of shpEntries) {
    const prjEntry = sibling(shpEntry.name, '.prj');
    const prjEntryText = prjEntry ? await prjEntry.async('string') : null;
    const shpBuf = await shpEntry.async('arraybuffer');
    const dbfEntry = sibling(shpEntry.name, '.dbf');
    const dbfBuf = dbfEntry ? await dbfEntry.async('arraybuffer') : null;
    let encoding = null;
    const cpgEntry = sibling(shpEntry.name, '.cpg');
    if (cpgEntry) encoding = encodingFromCpg(await cpgEntry.async('string'));
    if (!encoding && dbfBuf && new Uint8Array(dbfBuf)[29] === 0x13) encoding = 'shift_jis';
    let feats = await readShapefileFeatures(shpBuf, dbfBuf, encoding, shapefileLib);
    if (!encoding && dbfBuf && looksMojibake(feats)) {
      const retry = await readShapefileFeatures(shpBuf, dbfBuf, 'shift_jis', shapefileLib);
      if (!looksMojibake(retry)) feats = retry;
    }
    if (prjText == null) prjText = prjEntryText;
    // 座標系手動選択用に元の座標を複製しておく（地図表示分まで）
    const rawFeats = JSON.parse(JSON.stringify(feats));
    const conv = convertShpProjected(feats, prjEntryText, libs && libs.proj4);
    if (conv.note && !crsNotes.includes(conv.note)) crsNotes.push(conv.note);
    if (conv.unconvertible) mapUnavailable = true;
    if (!crsKind && conv.kind) { crsKind = conv.kind; crsZone = conv.zone || null; }
    feats.forEach((feat, i) => {
      if (shpEntries.length > 1) {
        feat.properties = { ...(feat.properties || {}),
          _shp: shpEntry.name.split('/').pop() };
        rawFeats[i].properties = feat.properties;
      }
      if (rawFeatures.length < MAP_FEATURE_LIMIT) rawFeatures.push(rawFeats[i]);
      features.push(feat);
    });
  }
  return { type: 'FeatureCollection', features, rawFeatures, prjText,
    crsKind, crsZone,
    crsNote: crsNotes.join('。'), mapUnavailable };
}

async function loadShp() {
  const loader = startLoading();
  try {
    const [L, , , slice] = await Promise.all([
      loadLeaflet().catch(() => null),
      loadScript(SHAPEFILE_CDN, () => !!window.shapefile),
      loadScript(JSZIP_CDN, () => !!window.JSZip),
      fetchSlice(fileUrl, 0, MAP_LIMIT, (rec, tot) => loader.progress(rec, tot)),
    ]);
    const totalBytes = slice.total || slice.buf.byteLength;
    setMetaSize(totalBytes);
    if (slice.truncated) {
      loader.done();
      mountGeoTabs({
        info: `ファイルが大きいため（全体 ${fmtSize(totalBytes)}）地図表示はできません`,
        propsList: [],
        rawText: 'ファイルが大きいため、SHP（シェープファイル）の変換表示はできません。' +
          '「ダウンロード」からご覧ください。',
        prettyText: null,
        totalBytes, truncated: false, tooLarge: true, renderMap: () => null,
      });
      return;
    }
    const head = new Uint8Array(slice.buf.slice(0, 2));
    const isZip = head[0] === 0x50 && head[1] === 0x4B; // 'PK'
    let data = await shpToGeoJson(slice.buf, isZip);
    if (data.mapUnavailable && !window.proj4) {
      // 平面直角等の投影座標系だった場合だけproj4を読み込んで変換し直す
      // （緯度経度SHPの表示をproj4読込で待たせない。失敗時は地図なし表示）
      await loadScript(PROJ4_CDN, () => !!window.proj4).catch(() => null);
      if (window.proj4) data = await shpToGeoJson(slice.buf, isZip);
    }
    const features = data.features || [];
    if (!features.length) throw new Error('no features');
    const shownCount = Math.min(features.length, MAP_FEATURE_LIMIT);
    const rawShown = (data.rawFeatures || []).slice(0, MAP_FEATURE_LIMIT);
    const geoJsonText = JSON.stringify(
      { type: 'FeatureCollection', features });
    const baseInfo = `地物 ${features.length.toLocaleString()}件` +
      (features.length > shownCount
        ? `（地図は先頭${shownCount.toLocaleString()}件のみ表示）` : '');
    const autoNote = data.crsNote ||
      (data.mapUnavailable
        ? '投影座標系のため自動では地図表示できません。座標系を選んでください' : '');
    loader.done();
    mountGeoTabs({
      info: baseInfo + (autoNote ? `。${autoNote}` : ''),
      propsList: features.map((f) => f.properties || {}),
      rawText: geoJsonText,
      prettyText: geoJsonText.length <= 1024 * 1024
        ? JSON.stringify({ type: 'FeatureCollection', features }, null, 2) : null,
      totalBytes, truncated: false, tooLarge: false,
      /* 地図セクション：CSVプレビューと同様に座標系（系など）を手動選択でき、
         選択変更で元のSHP座標から再変換して再描画する。緯度経度SHPでも
         誤判定の修正手段としてセレクタを表示する */
      buildMapSection: (panel, infoEl) => {
        const zoneDefault = data.crsZone || guessPlaneZone();
        const zoneOptions = Array.from({ length: 19 }, (_, i) => i + 1).map((z) =>
          `<option value="${z}"${z === zoneDefault ? ' selected' : ''}>${z}系</option>`).join('');
        const tools = document.createElement('div');
        tools.className = 'preview-toolbar preview-coord-tools';
        tools.innerHTML =
          '<label>座標系<select id="shpCrs">' +
          '<option value="auto" selected>自動（.prj／位置から推定）</option>' +
          '<option value="latlon">緯度経度（変換なし）</option>' +
          '<option value="plane">平面直角座標系</option>' +
          '<option value="webmercator">Webメルカトル</option>' +
          '</select></label>' +
          `<label id="shpZoneWrap" hidden>系<select id="shpZone">${zoneOptions}</select></label>`;
        panel.appendChild(tools);
        const mapWrap = document.createElement('div');
        panel.appendChild(mapWrap);
        const msg = document.createElement('p');
        msg.className = 'preview-msg';
        msg.hidden = true;
        panel.appendChild(msg);
        const crsSel = tools.querySelector('#shpCrs');
        const zoneWrap = tools.querySelector('#shpZoneWrap');
        const zoneSel = tools.querySelector('#shpZone');
        let shpMap = null;
        let drawSeq = 0;
        async function draw() {
          clearSelection();
          const seq = ++drawSeq;
          const choice = crsSel.value;
          zoneWrap.hidden = choice !== 'plane';
          if (!L) {
            msg.hidden = false;
            msg.textContent = '地図を表示できませんでした。' +
              '他の表示で中身を確認するか、「公開先で開く」をご利用ください。';
            return null;
          }
          if (choice === 'plane' && !window.proj4) {
            // proj4は平面直角を選んだときだけ遅延読み込みする
            await loadScript(PROJ4_CDN, () => !!window.proj4).catch(() => null);
            if (seq !== drawSeq) return shpMap;
          }
          const result = convertShpWithChoice(
            rawShown, choice, Number(zoneSel.value), data.prjText);
          if (infoEl) {
            infoEl.textContent = baseInfo +
              (result.note ? `。${result.note}` : '') +
              (result.unconvertible
                ? '。この座標系では変換できませんでした。設定を見直してください' : '');
          }
          if (result.unconvertible) {
            if (shpMap && shpMap.remove) shpMap.remove();
            shpMap = null;
            mapWrap.innerHTML = '';
            msg.hidden = false;
            msg.textContent = '地図を表示できませんでした。座標系の設定を見直してください。';
            return null;
          }
          msg.hidden = true;
          if (shpMap && shpMap.remove) shpMap.remove();
          mapWrap.innerHTML = '<div class="preview-map" id="previewMap"></div>';
          shpMap = makeMap(L, mapWrap.querySelector('#previewMap'));
          const layer = L.geoJSON(
            { type: 'FeatureCollection', features: result.features },
            {
              pointToLayer: (feature, latlng) => L.circleMarker(latlng, {
                radius: 6, color: '#1f5fa8', weight: 2,
                fillColor: '#4a90d9', fillOpacity: 0.7,
              }),
              onEachFeature: (feature, lyr) => bindAttr(lyr, feature.properties || {}),
            }).addTo(shpMap);
          const bounds = layer.getBounds();
          if (bounds.isValid()) shpMap.fitBounds(bounds.pad(0.1));
          setTimeout(() => shpMap && shpMap.invalidateSize(), 0);
          return shpMap;
        }
        const onChange = () => {
          gaEvent('shp_crs_change', { crs: crsSel.value });
          draw();
        };
        crsSel.addEventListener('change', onChange);
        zoneSel.addEventListener('change', onChange);
        draw();
        return shpMap;
      },
    });
  } catch (e) {
    loader.done();
    showFallback(loadShp);
  }
}

async function loadKmz() {
  const loader = startLoading();
  try {
    const [L, , slice] = await Promise.all([
      loadLeaflet().catch(() => null),
      loadScript(JSZIP_CDN, () => !!window.JSZip),
      fetchSlice(fileUrl, 0, MAP_LIMIT, (rec, tot) => loader.progress(rec, tot)),
    ]);
    const totalBytes = slice.total || slice.buf.byteLength;
    setMetaSize(totalBytes);
    if (slice.truncated) throw new Error('ファイルが大きいため（全体 ' +
      fmtSize(totalBytes) + '）プレビューできません');
    const zip = await window.JSZip.loadAsync(slice.buf);
    const names = Object.keys(zip.files).filter((n) => !zip.files[n].dir);
    const kmlName = names.find((n) => /(^|\/)doc\.kml$/i.test(n)) ||
      names.find((n) => /\.kml$/i.test(n));
    if (!kmlName) throw new Error('KMZ内にKMLファイルが見つかりませんでした');
    const rawText = await zip.files[kmlName].async('string');
    loader.done();
    renderKml(L, rawText, totalBytes, false);
  } catch (e) {
    loader.done();
    showFallback(loadKmz);
  }
}
async function loadKml() {
  const loader = startLoading();
  try {
    const [L, slice] = await Promise.all([
      loadLeaflet().catch(() => null),
      fetchSlice(fileUrl, 0, MAP_LIMIT, (rec, tot) => loader.progress(rec, tot)),
    ]);
    const rawText = decodeText(slice.buf);
    const totalBytes = slice.total || slice.buf.byteLength;
    loader.done();
    renderKml(L, rawText, totalBytes, slice.truncated);
  } catch (e) {
    loader.done();
    showFallback(loadKml);
  }
}
function renderKml(L, rawText, totalBytes, truncated) {
  try {
    const slice = { truncated };
    setMetaSize(totalBytes);
    const doc = new DOMParser().parseFromString(rawText, 'application/xml');
    if (doc.querySelector('parsererror')) {
      if (!slice.truncated) throw new Error('xml parse error');
      mountGeoTabs({
        info: `ファイルが大きいため（全体 ${fmtSize(totalBytes)}）地図表示はできません`,
        propsList: [], rawText, prettyText: null,
        totalBytes, truncated: true, tooLarge: true, renderMap: () => null,
      });
      return;
    }
    const placemarks = Array.from(doc.getElementsByTagName('*'))
      .filter((el) => el.localName === 'Placemark');
    if (!placemarks.length) throw new Error('no placemarks');
    const items = placemarks.map((pm) => {
      const childText = (name) => {
        const el = Array.from(pm.children).find((c) => c.localName === name);
        return el ? el.textContent.trim() : '';
      };
      const props = {};
      const name = childText('name');
      const desc = stripHtml(childText('description'));
      if (name) props['名前'] = name;
      if (desc) props['説明'] = desc;
      // ExtendedData（Data / SimpleData）の属性も拾う
      for (const el of pm.getElementsByTagName('*')) {
        if ((el.localName === 'Data' || el.localName === 'SimpleData') &&
            el.getAttribute('name')) {
          const valueEl = Array.from(el.children)
            .find((c) => c.localName === 'value');
          props[el.getAttribute('name')] =
            (valueEl ? valueEl.textContent : el.textContent).trim();
        }
      }
      const geoms = [];
      for (const el of pm.getElementsByTagName('*')) {
        if (el.localName === 'Point' || el.localName === 'LineString' ||
            el.localName === 'Polygon') {
          const coordEl = Array.from(el.getElementsByTagName('*'))
            .find((c) => c.localName === 'coordinates');
          const coords = coordEl ? parseKmlCoords(coordEl.textContent) : [];
          if (coords.length) geoms.push({ type: el.localName, coords });
        }
      }
      return { name, desc, props, geoms };
    });
    const mapItems = items.filter((it) => it.geoms.length)
      .slice(0, MAP_FEATURE_LIMIT);
    if (!mapItems.length) throw new Error('no geometry');
    mountGeoTabs({
      info: `地物 ${placemarks.length.toLocaleString()}件` +
        (placemarks.length > mapItems.length
          ? `（地図は先頭${mapItems.length.toLocaleString()}件のみ表示）` : '') +
        (slice.truncated ? '。ファイルの先頭部分のみ取得' : ''),
      propsList: items.map((it) => it.props),
      rawText, prettyText: null,
      totalBytes, truncated: slice.truncated, tooLarge: false,
      renderMap: (el) => {
        if (!L) return null;
        const map = makeMap(L, el);
        const group = L.featureGroup().addTo(map);
        for (const it of mapItems) {
          for (const g of it.geoms) {
            let lyr;
            if (g.type === 'Point') {
              lyr = L.circleMarker(g.coords[0], {
                radius: 6, color: '#1f5fa8', weight: 2,
                fillColor: '#4a90d9', fillOpacity: 0.7,
              });
            } else if (g.type === 'LineString') {
              lyr = L.polyline(g.coords, { color: '#1f5fa8', weight: 3 });
            } else {
              lyr = L.polygon(g.coords, { color: '#1f5fa8', weight: 2, fillOpacity: 0.2 });
            }
            bindAttr(lyr, it.props);
            lyr.addTo(group);
          }
        }
        const bounds = group.getBounds();
        if (bounds.isValid()) map.fitBounds(bounds.pad(0.1));
        return map;
      },
    });
  } catch (e) {
    showFallback(kind === 'kmz' ? loadKmz : loadKml);
  }
}

/* JSON/TXT等：先頭部分をテキスト表示（JSONは整形を試みる）。
   表にできるもの（JSON配列・オブジェクト、TSV等の区切りテキスト）は
   「表」セクションを先頭に追加する（伊藤さん指示 2026-12-17）。
   DXFは行ペア形式のため表にしない */
async function loadText() {
  const loader = startLoading();
  try {
    const { buf, total, truncated } = await fetchHead(fileUrl,
      (rec, tot) => loader.progress(rec, tot));
    setMetaSize(total);
    const rawText = decodeText(buf);
    let text = rawText;
    let table = null;
    const isDxf = /\.dxf($|[\s?#])/i.test(fileName + ' ' + fileUrl) ||
      String(meta.format || '').trim().toUpperCase() === 'DXF';
    if (!isDxf) {
      // 切り捨てられたJSONは読めないため表にしない（区切りテキストは
      // 最終行を落として先頭部分だけ表にする）
      const src = truncated && !/^\s*[[{]/.test(rawText)
        ? rawText.slice(0, rawText.lastIndexOf('\n') + 1) : rawText;
      const r = truncated && /^\s*[[{]/.test(rawText) ? null : textTable(src);
      if (r) {
        table = r.table;
        if (r.parsed != null && (kind === 'json' || table)) {
          text = JSON.stringify(r.parsed, null, 2);
        }
      }
    }
    loader.done();
    noteEl.textContent = truncated ? 'ファイルの先頭部分のみ表示しています' : '';
    const sections = [];
    if (table) {
      sections.push({ key: 'table', label: '表', build: (panel) => {
        if (truncated) {
          const p = document.createElement('p');
          p.className = 'preview-msg';
          p.textContent = 'ファイルの先頭部分のみ表にしています。';
          panel.appendChild(p);
        }
        buildTableSection(panel, table);
      } });
    }
    sections.push({ key: 'text', label: '文字列', build: (panel) => {
      panel.innerHTML = `<pre class="preview-text">${esc(text)}</pre>`;
    } });
    mountPreviewSections(sections);
  } catch (e) {
    loader.done();
    showFallback(loadText);
  }
}

/* JPEGのEXIF撮影日時（DateTimeOriginal優先）。位置情報は読まない */
function parseExifDate(buf) {
  try {
    const view = new DataView(buf);
    if (view.getUint16(0) !== 0xFFD8) return '';
    let pos = 2;
    while (pos + 4 <= buf.byteLength) {
      const marker = view.getUint16(pos);
      if ((marker & 0xFF00) !== 0xFF00) return '';
      const len = view.getUint16(pos + 2);
      if (marker === 0xFFE1 && len > 8 &&
          view.getUint32(pos + 4) === 0x45786966) { // "Exif"
        const tiff = pos + 10;
        const little = view.getUint16(tiff) === 0x4949;
        const u16 = (o) => view.getUint16(o, little);
        const u32 = (o) => view.getUint32(o, little);
        const readIfd = (offset, wanted) => {
          const found = {};
          if (offset + 2 > buf.byteLength) return found;
          const count = u16(offset);
          for (let i = 0; i < count; i++) {
            const e = offset + 2 + i * 12;
            if (e + 12 > buf.byteLength) break;
            const tag = u16(e);
            if (wanted.includes(tag)) {
              found[tag] = { type: u16(e + 2), count: u32(e + 4), valueOff: e + 8 };
            }
          }
          return found;
        };
        const ascii = (entry) => {
          if (!entry) return '';
          const start = entry.count <= 4 ? entry.valueOff : tiff + u32(entry.valueOff);
          let s = '';
          for (let i = 0; i < entry.count && start + i < buf.byteLength; i++) {
            const ch = view.getUint8(start + i);
            if (!ch) break;
            s += String.fromCharCode(ch);
          }
          return s.trim();
        };
        const ifd0 = readIfd(tiff + u32(tiff + 4), [0x0132, 0x8769]);
        let date = '';
        if (ifd0[0x8769]) {
          const exif = readIfd(tiff + u32(ifd0[0x8769].valueOff), [0x9003, 0x9004]);
          date = ascii(exif[0x9003]) || ascii(exif[0x9004]);
        }
        if (!date) date = ascii(ifd0[0x0132]);
        const m = date.match(/^(\d{4}):(\d{2}):(\d{2})[ ](\d{2}:\d{2}:\d{2})/);
        return m ? `${m[1]}/${m[2]}/${m[3]} ${m[4]}` : '';
      }
      if (marker === 0xFFDA) break; // 画像データ開始
      pos += 2 + len;
    }
  } catch (e) { /* 読めなければ表示しない */ }
  return '';
}

function loadImage() {
  let root;
  mountPreviewSections([{ key: 'display', label: '表示', build: (panel) => { root = panel; buildMain(); } }]);
  if (!root) return;
  function buildMain() {
  noteEl.textContent = 'タップで原寸表示／縮小表示を切り替えます。表示されない場合は「公開先で開く」をご利用ください';
  root.innerHTML =
    `<p class="preview-loading" role="status">読み込み中…</p>
     <div class="preview-image-wrap"><img class="preview-image" alt="${esc(fileName)}"
       src="${esc(fetchUrl(fileUrl))}"></div>
     <p class="preview-exif" hidden></p>`;
  const loading = root.querySelector('.preview-loading');
  const wrap = root.querySelector('.preview-image-wrap');
  const img = root.querySelector('img');
  const t0 = Date.now();
  const timer = setInterval(() => {
    const sec = Math.floor((Date.now() - t0) / 1000);
    loading.innerHTML = esc(`読み込み中…（${sec}秒）`) +
      (sec >= 15
        ? ` <span class="preview-slow">時間がかかっています。</span>` +
          ` <a href="${esc(fileUrl)}" target="_blank" rel="noopener">公開先で開く</a>`
        : '');
  }, 500);
  img.addEventListener('load', () => {
    clearInterval(timer);
    loading.remove();
  });
  img.addEventListener('error', () => {
    clearInterval(timer);
    showFallback(loadImage);
  });
  wrap.addEventListener('click', () => wrap.classList.toggle('original'));
  // EXIF撮影日時（JPEGのみ、先頭だけ取得）
  if (/\.jpe?g($|[?#])/i.test(fileName) || /\.jpe?g($|[?#])/i.test(fileUrl)) {
    fetchSlice(fileUrl, 0, 256 * 1024).then(({ buf }) => {
      const date = parseExifDate(buf);
      const el = root.querySelector('.preview-exif');
      if (date && el) {
        el.textContent = '撮影日時：' + date;
        el.hidden = false;
      }
    }).catch(() => { /* 表示なし */ });
  }
  }
}

/* PDF・HTML iframe：load検知＋10秒で失敗案内（注記とiframeは残す） */
function loadFrame() {
  let root;
  mountPreviewSections([{ key: 'display', label: '表示', build: (panel) => { root = panel; buildMain(); } }]);
  if (!root) return;
  function buildMain() {
  noteEl.textContent = '表示されない場合は「公開先で開く」をご利用ください';
  const sandbox = kind === 'html' ? ' sandbox' : '';
  root.innerHTML =
    `<p class="preview-loading" role="status">読み込み中…</p>
     <iframe class="preview-pdf" title="${esc(fileName)}"${sandbox}
       src="${esc(fetchUrl(fileUrl))}"></iframe>`;
  const loading = root.querySelector('.preview-loading');
  const frame = root.querySelector('iframe');
  const t0 = Date.now();
  let loaded = false;
  const timer = setInterval(() => {
    if (loaded) return;
    const sec = Math.floor((Date.now() - t0) / 1000);
    if (sec >= 10) {
      loading.innerHTML =
        '<span class="preview-slow">表示に時間がかかっています。' +
        '表示されない場合は</span>' +
        ` <a href="${esc(fileUrl)}" target="_blank" rel="noopener">公開先で開く</a>` +
        ' をご利用ください。' +
        ' <button type="button" class="preview-retry">再試行</button>';
      const btn = loading.querySelector('.preview-retry');
      if (btn) btn.addEventListener('click', loadFrame);
      clearInterval(timer);
    } else {
      loading.textContent = `読み込み中…（${sec}秒）`;
    }
  }, 500);
  frame.addEventListener('load', () => {
    loaded = true;
    clearInterval(timer);
    loading.remove();
  });
  }
}

function loadMedia() {
  let root;
  mountPreviewSections([{ key: 'play', label: '再生', build: (panel) => { root = panel; buildMain(); } }]);
  if (!root) return;
  function buildMain() {
  noteEl.textContent = '再生できない場合は「公開先で開く」をご利用ください';
  const tag = kind === 'video' ? 'video' : 'audio';
  root.innerHTML =
    `<p class="preview-loading" role="status">読み込み中…</p>
     <${tag} class="preview-media" controls preload="metadata"
       src="${esc(fetchUrl(fileUrl))}"></${tag}>`;
  const loading = root.querySelector('.preview-loading');
  const media = root.querySelector(tag);
  const t0 = Date.now();
  const timer = setInterval(() => {
    const sec = Math.floor((Date.now() - t0) / 1000);
    loading.innerHTML = esc(`読み込み中…（${sec}秒）`) +
      (sec >= 15
        ? ` <span class="preview-slow">時間がかかっています。</span>` +
          ` <a href="${esc(fileUrl)}" target="_blank" rel="noopener">公開先で開く</a>`
        : '');
  }, 500);
  const ready = () => { clearInterval(timer); loading.remove(); };
  media.addEventListener('loadedmetadata', ready);
  media.addEventListener('canplay', ready);
  media.addEventListener('error', () => {
    clearInterval(timer);
    loading.innerHTML =
      '<span class="preview-slow">再生できませんでした。</span>' +
      ` <a href="${esc(fileUrl)}" target="_blank" rel="noopener">公開先で開く</a>` +
      ' <button type="button" class="preview-retry">再試行</button>';
    loading.querySelector('.preview-retry')
      .addEventListener('click', loadMedia);
  });
  }
}

/* ---------- 全形式プレビュー（伊藤さん指示 2026-12-17） ----------
   どんなデータでもプレビューを作る。メタデータは必ず表示し、
   Excel/ODSは表、DOCX/PPTX/ODTは本文抽出、ZIP/GTFSは中身一覧、
   その他はテキスト／16進ダンプで中身を見せる。 */
const XLSX_CDN = 'https://unpkg.com/xlsx@0.18.5/dist/xlsx.full.min.js';
/* 上限付き全量取得：Content-Lengthが上限超なら取得前に、無ければ
   ストリーム読み取り中に上限で打ち切ってエラーにする（全量読み切らない） */
async function fetchArrayBuffer(limit) {
  const loading = startLoading();
  try {
    const resp = await fetch(fetchUrl(fileUrl));
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    const len = Number(resp.headers.get('content-length') || 0);
    if (limit && len > limit) {
      if (resp.body && resp.body.cancel) resp.body.cancel().catch(() => {});
      setMetaSize(len);
      throw new Error('ファイルが大きいため（全体 ' + fmtSize(len) +
        '、上限 ' + fmtSize(limit) + '）プレビューできません');
    }
    const { buf, more } = await readCapped(resp, limit ? limit + 1 : Infinity, 0,
      (rec) => loading.progress(rec, len || null));
    loading.done();
    if (limit && (more || buf.byteLength > limit)) {
      setMetaSize(len || null);
      throw new Error('ファイルが大きいため（上限 ' + fmtSize(limit) +
        '）プレビューできません');
    }
    setMetaSize(buf.byteLength);
    return buf;
  } catch (e) {
    loading.done();
    throw e;
  }
}
/* エラー時もメタデータ＋公開先/ダウンロード導線＋再試行を必ず表示する
   （showFallbackと統一） */
function previewError(e, retryFn) {
  showMetaSection();
  bodyEl.innerHTML = '<p class="preview-msg">プレビューを取得できませんでした（' +
    esc((e && e.message) || e) + '）。メタデータを表示しています。' +
    '「公開先で開く」または「ダウンロード」をご利用ください。</p>' +
    (retryFn ? '<p><button type="button" class="preview-retry">再試行</button></p>' : '');
  if (retryFn) {
    bodyEl.querySelector('.preview-retry').addEventListener('click', retryFn);
  }
}
async function loadSheet() {
  try {
    const [buf] = await Promise.all([
      fetchArrayBuffer(32 * 1024 * 1024),
      loadScript(XLSX_CDN, () => !!window.XLSX),
    ]);
    const wb = window.XLSX.read(buf, { type: 'array' });
    if (!wb.SheetNames.length) throw new Error('シートがありません');
    let bar; let sheetBody;
    const showSheet = (name) => {
      const rows = window.XLSX.utils.sheet_to_json(wb.Sheets[name],
        { header: 1, raw: false, defval: '' });
      mountTable(sheetBody, rows.map((r) => r.map((c) => String(c == null ? '' : c))), {});
      bar.querySelectorAll('button').forEach((b) =>
        b.setAttribute('aria-pressed', String(b.dataset.sheet === name)));
    };
    mountPreviewSections([{ key: 'display', label: '表示', build: (panel) => {
      panel.innerHTML = '<div class="preview-toolbar"></div><div class="preview-sheet-body"></div>';
      bar = panel.querySelector('.preview-toolbar');
      sheetBody = panel.querySelector('.preview-sheet-body');
      for (const name of wb.SheetNames) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'preview-tool-btn';
        b.dataset.sheet = name; b.textContent = name;
        b.addEventListener('click', () => showSheet(name));
        bar.appendChild(b);
      }
      showSheet(wb.SheetNames[0]);
    } }]);
  } catch (e) { previewError(e, loadSheet); }
}
async function loadZipLike(mode) {
  try {
    const [buf] = await Promise.all([
      fetchArrayBuffer(64 * 1024 * 1024),
      loadScript(JSZIP_CDN, () => !!window.JSZip),
    ]);
    const zip = await window.JSZip.loadAsync(buf);
    const names = Object.keys(zip.files).filter((n) => !zip.files[n].dir).sort();
    if (mode === 'office') {
      const targets = names.filter((n) =>
        /(^|\/)(document|content)\.xml$/.test(n) ||
        /ppt\/slides\/slide\d+\.xml$/.test(n));
      const texts = [];
      for (const n of targets) {
        const xml = await zip.files[n].async('string');
        const doc = new DOMParser().parseFromString(xml, 'text/xml');
        const parts = [...doc.getElementsByTagName('*')]
          .filter((el) => /(^|:)t$/.test(el.tagName) || el.tagName === 'text:p')
          .map((el) => el.textContent.trim()).filter(Boolean);
        if (parts.length) texts.push(parts.join('\n'));
      }
      mountPreviewSections([{ key: 'display', label: '表示', build: (panel) => {
        panel.innerHTML = '<pre class="preview-text"></pre>';
        panel.querySelector('.preview-text').textContent =
          texts.join('\n\n') || '本文テキストを抽出できませんでした。ダウンロードして確認してください。';
      } }]);
      return;
    }
    let zipPanel;
    mountPreviewSections([{ key: 'contents', label: '構成', build: (panel) => { zipPanel = panel; buildZipList(panel); } }]);
    if (!zipPanel) return;
    function buildZipList(panel) {
    panel.innerHTML = '<p class="preview-msg"></p><ul class="res-list"></ul><div class="preview-zip-inner"></div>';
    panel.querySelector('.preview-msg').textContent =
      'ZIP内のファイル ' + names.length + ' 件。テキスト系ファイルはクリックで中身を表示します。';
    const ul = panel.querySelector('.res-list');
    const inner = panel.querySelector('.preview-zip-inner');
    for (const n of names) {
      const li = document.createElement('li');
      li.className = 'res-item';
      const ext = (n.split('.').pop() || '').toUpperCase();
      li.innerHTML = '<span class="badge">' + esc(ext) + '</span>' +
        '<span class="res-info"><span class="res-name-wrap">' +
        '<a class="res-name" href="#" title="' + esc(n) + '">' + esc(n) + '</a></span></span>' +
        '<span class="res-meta">' + esc(fmtSize(zip.files[n]._data?.uncompressedSize || 0)) + '</span>';
      li.querySelector('a').addEventListener('click', async (ev) => {
        ev.preventDefault();
        inner.innerHTML = '<p class="preview-loading">読み込み中…</p>';
        try {
          const data = await zip.files[n].async('arraybuffer');
          const truncated = data.byteLength > 512 * 1024;
          const text = decodeText(data.slice(0, 512 * 1024));
          /* CSV/TSV/JSON/TXT（GTFSのtxt含む）は表表示もできるようにし、
             表／文字列を切り替えられるようにする（伊藤さん指示 2026-12-17） */
          let table = null;
          if (/\.(csv|tsv|json|geojson|txt)$/i.test(n)) {
            const src = truncated && !/^\s*[[{]/.test(text)
              ? text.slice(0, text.lastIndexOf('\n') + 1) : text;
            const r = truncated && /^\s*[[{]/.test(text) ? null : textTable(src);
            if (r) table = r.table;
          }
          inner.innerHTML = '<h3></h3>' +
            (truncated
              ? '<p class="preview-msg">ファイルの先頭部分のみ表示しています。</p>' : '') +
            (table
              ? '<div class="preview-toolbar">' +
                '<button type="button" class="preview-tool-btn" data-inner="table" aria-pressed="true">表</button>' +
                '<button type="button" class="preview-tool-btn" data-inner="text" aria-pressed="false">文字列</button>' +
                '</div><div class="preview-zip-table"></div>' : '') +
            '<pre class="preview-text"></pre>';
          inner.querySelector('h3').textContent = n;
          const pre = inner.querySelector('.preview-text');
          pre.textContent = text;
          if (table) {
            const tableDiv = inner.querySelector('.preview-zip-table');
            buildTableSection(tableDiv, table);
            pre.hidden = true;
            inner.querySelectorAll('[data-inner]').forEach((btn) => {
              btn.addEventListener('click', () => {
                const showTable = btn.dataset.inner === 'table';
                tableDiv.hidden = !showTable;
                pre.hidden = showTable;
                inner.querySelectorAll('[data-inner]').forEach((b) =>
                  b.setAttribute('aria-pressed', String(b === btn)));
              });
            });
          }
        } catch (e) {
          inner.innerHTML = '<p class="preview-msg">ファイルを表示できませんでした。</p>';
        }
      });
      ul.appendChild(li);
    }
    }
  } catch (e) { previewError(e, () => loadZipLike(mode)); }
}
/* その他形式：先頭512KBだけ取得してテキスト／16進表示する（全量取得しない）。
   旧Office（DOC/PPT等のOLE複合ファイル）はUTF-16LEの文字列を抽出して表示 */
async function loadGeneric() {
  const loader = startLoading();
  try {
    const { buf, total, truncated } = await fetchHead(fileUrl,
      (rec, tot) => loader.progress(rec, tot));
    loader.done();
    setMetaSize(total);
    const head = new Uint8Array(buf);
    const isOle = head.length > 8 &&
      [0xD0, 0xCF, 0x11, 0xE0, 0xA1, 0xB1, 0x1A, 0xE1]
        .every((b, i) => head[i] === b);
    if (isOle) {
      const uni = new TextDecoder('utf-16le').decode(buf);
      const runs = uni.match(/[^\u0000-\u001f\ufffd]{4,}/g) || [];
      const text = runs.join('\n').slice(0, TEXT_TAB_LIMIT);
      mountPreviewSections([{ key: 'display', label: '表示', build: (panel) => {
        panel.innerHTML = '<p class="preview-msg"></p><pre class="preview-text"></pre>';
        panel.querySelector('.preview-msg').textContent =
          '旧Office形式（DOC/PPT等）のため本文の完全な抽出はできません。' +
          'ファイル内の文字列を抽出して表示します' +
          (total ? '（全体 ' + fmtSize(total) + '）' : '') + '。';
        panel.querySelector('.preview-text').textContent =
          text || '文字列を抽出できませんでした。「ダウンロード」からご覧ください。';
      } }]);
      return;
    }
    const text = decodeText(buf);
    const printable = (text.match(/[\u0020-\u007e\u3000-\u30ff\u3400-\u9fff\uff00-\uffef\n\r\t]/g) || []).length;
    if (text.length && printable / text.length > 0.85) {
      // その他形式でも、JSON・区切りテキストとして読めれば表を追加する
      const src = truncated && !/^\s*[[{]/.test(text)
        ? text.slice(0, text.lastIndexOf('\n') + 1) : text;
      const r = truncated && /^\s*[[{]/.test(text) ? null : textTable(src);
      const sections = [];
      if (r && r.table) {
        sections.push({ key: 'table', label: '表', build: (panel) => {
          if (truncated) {
            const p = document.createElement('p');
            p.className = 'preview-msg';
            p.textContent = 'ファイルの先頭部分のみ表にしています。';
            panel.appendChild(p);
          }
          buildTableSection(panel, r.table);
        } });
      }
      sections.push({ key: 'text', label: '文字列', build: (panel) => {
        panel.innerHTML = (truncated
          ? '<p class="preview-msg">ファイルの先頭部分のみ表示しています。</p>' : '') +
          '<pre class="preview-text"></pre>';
        panel.querySelector('.preview-text').textContent = text;
      } });
      mountPreviewSections(sections);
      return;
    }
    const bytes = head.subarray(0, 64 * 1024);
    const lines = [];
    for (let i = 0; i < bytes.length; i += 16) {
      const chunk = bytes.subarray(i, i + 16);
      const hex = [...chunk].map((b) => b.toString(16).padStart(2, '0')).join(' ');
      const asc = [...chunk].map((b) => (b >= 32 && b < 127) ? String.fromCharCode(b) : '.').join('');
      lines.push(i.toString(16).padStart(8, '0') + '  ' + hex.padEnd(47) + '  ' + asc);
    }
    mountPreviewSections([{ key: 'text', label: '文字列', build: (panel) => {
      panel.innerHTML = '<p class="preview-msg"></p><pre class="preview-text"></pre>';
      panel.querySelector('.preview-msg').textContent =
        'バイナリ形式のため先頭64KBを16進表示します' +
        (total ? '（全体 ' + fmtSize(total) + '）' : '') + '。';
      panel.querySelector('.preview-text').textContent = lines.join('\n');
    } }]);
  } catch (e) {
    loader.done();
    previewError(e, loadGeneric);
  }
}

function init() {
  if (!fileUrl) {
    bodyEl.innerHTML = '<p class="preview-msg">プレビュー対象のファイルが指定されていません。カタログに戻って選び直してください。</p>';
    openEl.hidden = true;
    downloadEl.hidden = true;
    if (metaEl) metaEl.hidden = true;
    return;
  }
  openEl.href = fileUrl;
  downloadEl.href = fetchUrl(fileUrl) === fileUrl
    ? fileUrl
    : 'proxy/data?download=1&url=' + encodeURIComponent(fileUrl);
  downloadEl.addEventListener('click', () => gaEvent('download'));
  gaEvent('preview_open', { format: meta.format || '' });
  // 旧カタログがgeojson→json、kml→textで送ってきても地図表示にする
  const ext = (fileName + ' ' + fileUrl).toLowerCase();
  /* FGB・SHP（ZIP入り含む）はプレビュー対象（GeoJSONと同じタブ表示）。
     kind／formatパラメータ／拡張子のいずれで来ても判定する */
  const fmtUpper = String(meta.format || '').trim().toUpperCase().replace(/^\./, '');
  const isFgb = kind === 'fgb' || fmtUpper === 'FGB' || fmtUpper === 'FLATGEOBUF' ||
    /\.fgb($|[\s?#])/.test(ext);
  const isShp = kind === 'shp' || ['SHP', 'SHAPE', 'SHAPEFILE'].includes(fmtUpper) ||
    /\.shp(\.zip)?($|[\s?#])/.test(ext) ||
    (fmtUpper === 'ZIP' && /(shapefile|シェープ)/i.test(fileName));
  const isKmz = kind === 'kmz' || fmtUpper === 'KMZ' || /\.kmz($|[\s?#])/.test(ext);
  const isGeo = isShp || isFgb || isKmz || kind === 'geojson' || kind === 'kml' ||
    (kind === 'json' && /\.geojson($|[\s?#])/.test(ext)) ||
    (kind === 'text' && /\.kml($|[\s?#])/.test(ext));
  /* 形式名の表記ゆれ（Microsoft Excel等）＋拡張子なしURLでも判定する */
  const fmtNorm = fmtUpper.replace(/[\s_-]+/g, '');
  const isSheetFmt = ['XLSX', 'XLS', 'XLSM', 'ODS', 'EXCEL', 'MICROSOFTEXCEL',
    'MSEXCEL', '表計算'].includes(fmtNorm);
  const isOfficeFmt = ['DOCX', 'PPTX', 'ODT', 'ODP', 'WORD', 'MICROSOFTWORD',
    'MSWORD', 'POWERPOINT', 'MICROSOFTPOWERPOINT', 'MSPOWERPOINT'].includes(fmtNorm);
  // メタデータ：GeoJSON/KML/FGB/SHPはタブ内、それ以外は画面上部の折りたたみ
  if (isGeo) { if (metaEl) metaEl.hidden = true; } else showMetaSection();
  fetchDatasetMeta();
  if (isShp) {
    loadShp();
  } else if (isFgb) {
    loadFgb();
  } else if (kind === 'pdf') {
    // PDFは「公開先で開く」を目立たせる
    openEl.classList.add('primary');
    downloadEl.classList.remove('primary');
    loadFrame();
  } else if (kind === 'html') {
    loadFrame();
  } else if (kind === 'image') {
    loadImage();
  } else if (kind === 'csv') {
    loadCsv();
  } else if (kind === 'geojson' ||
      (kind === 'json' && /\.geojson($|[\s?#])/.test(ext))) {
    loadGeoJson();
  } else if (isKmz) {
    loadKmz();
  } else if (kind === 'kml' ||
      (kind === 'text' && /\.kml($|[\s?#])/.test(ext))) {
    loadKml();
  } else if (kind === 'video' || kind === 'audio') {
    loadMedia();
  } else if (kind === 'json' || kind === 'text' || fmtUpper === 'DXF' ||
      /\.dxf($|[\s?#])/.test(ext)) {
    loadText();
  } else if (kind === 'sheet' || isSheetFmt ||
      /\.(xlsx|xls|xlsm|ods)($|[\s?#])/.test(ext)) {
    loadSheet();
  } else if (kind === 'office' || isOfficeFmt ||
      /\.(docx|pptx|odt|odp)($|[\s?#])/.test(ext)) {
    loadZipLike('office');
  } else if (kind === 'zip' || /\.(zip|gtfs)($|[\s?#])/.test(ext) || fmtUpper === 'GTFS') {
    loadZipLike('zip');
  } else {
    loadGeneric();
  }
}

/* ---------- このサイトについて（個別版はその場でモーダル、統合版は別ページ） ---------- */
(function () {
  const modal = document.getElementById('aboutModal');
  const btn = document.getElementById('aboutBtn');
  if (!modal) {
    // 統合版は別ページへのリンク。旧URLの #about はaboutページへ誘導
    if (btn && location.hash === '#about') location.replace(btn.href);
    return;
  }
  if (!btn) return;
  let returnFocus = null;
  function openModal() {
    returnFocus = document.activeElement;
    modal.hidden = false;
    document.getElementById('aboutClose').focus();
  }
  function closeModal() {
    modal.hidden = true;
    if (returnFocus && returnFocus.focus) returnFocus.focus();
    returnFocus = null;
  }
  btn.addEventListener('click', (e) => { e.preventDefault(); openModal(); });
  if (location.hash === '#about') openModal();
  document.getElementById('aboutClose').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key !== 'Tab') return;
    // フォーカストラップ: モーダル内のフォーカス可能要素で循環させる
    const focusables = [...modal.querySelectorAll('a[href], button:not([disabled])')]
      .filter((el) => el.getClientRects().length);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
})();

init();
