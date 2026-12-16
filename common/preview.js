'use strict';
/* オープンデータマップ 共通ファイルプレビューページ Copyright (C) 2026 chaton.rw
SPDX-License-Identifier: GPL-3.0-or-later (see LICENSE) */
/* カタログページのリソース行・リソース名・「プレビュー」ボタンから
   別ページで開く（行クリックでダウンロードは開始しない）。
   方針（伊藤さん決定 2026-12-16）：直接表示できる形式のみが対象。
   kind: pdf / html / image / csv / geojson / kml / json / text / video / audio。
   展開・変換・抽出などの解析が必要な形式（ZIP・Excel・DOCX/PPTX・
   GTFS・ODS/ODT等）はプレビュー対象としない。kindなしで開かれた場合は
   メタデータ＋「この形式はプレビューできません」案内＋ダウンロード
   ボタンを表示する。
   PDF・HTML・画像・動画・音声は公開先URL（中継可能なホストは中継経由で
   X-Frame-Options を外す）を埋め込み表示。CSV・テキスト等は先頭部分だけ
   取得して表・テキスト表示する（CSVの続きはRangeで継ぎ足し）。
   GeoJSON・KMLはタブ表示（地図［背景切替可・初期は淡色］／先頭地物の属性／
   文字列／表／メタデータ）。地図の地物はホバー（PC）／タップ（スマホ）で
   属性を表示し、スマホではボックスを画面幅80%・高さ40dvh以下に制限する。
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
};
function metaTableHtml() {
  const rows = [];
  const add = (label, html) => { if (html) rows.push([label, html]); };
  const officialUrl = meta.dsname && SITE.catalogDatasetUrl
    ? SITE.catalogDatasetUrl + encodeURIComponent(meta.dsname) : '';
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
    const ds = (await resp.json()).result;
    if (!ds) return;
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

/* CSV表示：文字コード切替（UTF-8/Shift_JIS）＋続きのRange継ぎ足し。
   state: {bytes:Uint8Array, truncated, total, encoding, shown} */
function renderCsv(state) {
  const { text: rawText, enc } = decodeWith(state.bytes.buffer, state.encoding);
  let text = rawText;
  if (state.truncated) text = text.slice(0, text.lastIndexOf('\n') + 1); // 末尾の欠けた行を落とす
  const rows = parseCsv(text);
  if (!rows.length) throw new Error('empty');
  bodyEl.innerHTML = `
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
  bodyEl.querySelectorAll('[data-enc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.encoding = btn.dataset.enc;
      renderCsv(state);
    });
  });
  mountTable(bodyEl.querySelector('#previewCsvTable'), rows, {
    initialShown: state.shown || 0,
    onShown: (n) => { state.shown = n; },
    infoText: (shown, totalRows) =>
      `${shown}行を表示中（取得できたのは${totalRows}行` +
      `${state.truncated ? '、ファイルの先頭部分のみ' : ''}）`,
  });
  const cont = bodyEl.querySelector('#previewCsvContinue');
  if (cont) {
    cont.addEventListener('click', async () => {
      cont.disabled = true;
      const t0 = Date.now();
      const tick = () => {
        cont.textContent =
          `取得中…（${Math.floor((Date.now() - t0) / 1000)}秒）`;
      };
      tick();
      const timer = setInterval(tick, 500);
      try {
        const offset = state.bytes.length;
        const next = await fetchSlice(fileUrl, offset, FETCH_LIMIT);
        const merged = new Uint8Array(offset + next.buf.byteLength);
        merged.set(state.bytes, 0);
        merged.set(new Uint8Array(next.buf), offset);
        state.bytes = merged;
        state.truncated = next.truncated;
        if (next.total) state.total = next.total;
        clearInterval(timer);
        renderCsv(state);
      } catch (e) {
        clearInterval(timer);
        cont.disabled = false;
        cont.textContent = '続きを取得できませんでした。再試行';
      }
    });
  }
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

/* 先頭地物の属性（キー・値の表） */
function attrTableHtml(props) {
  const keys = Object.keys(props || {});
  if (!keys.length) return '<p class="preview-msg">先頭の地物に属性はありません。</p>';
  const rows = keys.map((k) =>
    `<tr><th>${esc(k)}</th><td>${esc(propText(props[k]))}</td></tr>`).join('');
  return `<table class="preview-attr-table"><tbody>${rows}</tbody></table>`;
}

/* 地物の属性表示（伊藤さん指示 2026-12-16）：
   PCはカーソルを近づける（ホバー）と属性ツールチップ、スマホはタップで
   属性ポップアップ。スマホではボックスを画面幅80%・高さ40dvh以下に制限し、
   属性が多い場合はボックス内スクロール（ツールチップは先頭10件＋件数案内）。 */
const isNarrowScreen = () => window.innerWidth <= 768;
function attrPopupOptions() {
  return isNarrowScreen()
    ? { maxWidth: Math.floor(window.innerWidth * 0.8),
        maxHeight: Math.floor(window.innerHeight * 0.4) }
    : { maxWidth: 340, maxHeight: Math.floor(window.innerHeight * 0.55) };
}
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
function bindAttr(lyr, props) {
  lyr.bindPopup(attrBoxHtml(props), attrPopupOptions());
  const canHover = window.matchMedia &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canHover && lyr.bindTooltip) {
    lyr.bindTooltip(attrBoxHtml(props, 10),
      { sticky: true, direction: 'top', opacity: 0.96, className: 'attr-tip' });
    if (lyr.on) lyr.on('popupopen', () => { if (lyr.closeTooltip) lyr.closeTooltip(); });
  }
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

/* GeoJSON・KMLプレビューのタブ表示（伊藤さん指示 2026-12-16）：
   地図（既定、背景切替可）／先頭地物の属性／文字列／表（全地物の属性表）／メタデータ。
   opts: {info, propsList, rawText, prettyText, totalBytes, truncated,
          tooLarge（地図・属性・表は案内のみ、文字列が既定）, renderMap(el)->map|null} */
function mountGeoTabs(o) {
  const tabs = [
    ['map', '地図'], ['attr', '先頭地物の属性'], ['text', '文字列'], ['table', '表'],
    ['meta', 'メタデータ'],
  ];
  bodyEl.innerHTML = `
    <p class="preview-msg">${esc(o.info)}</p>
    <div class="preview-tabs" role="tablist" aria-label="プレビュー表示切替">
      ${tabs.map(([key, label]) =>
        `<button type="button" class="preview-tab" role="tab" data-tab="${key}" ` +
        `aria-selected="false">${label}</button>`).join('')}
    </div>
    ${tabs.map(([key]) =>
      `<div class="preview-tab-panel" role="tabpanel" data-panel="${key}" hidden></div>`).join('')}`;
  const panels = {};
  bodyEl.querySelectorAll('[data-panel]').forEach((el) => { panels[el.dataset.panel] = el; });
  const buttons = [...bodyEl.querySelectorAll('[data-tab]')];
  const tooLargeMsg = '<p class="preview-msg">ファイルが大きいため、この表示はできません。' +
    '「文字列」タブで冒頭を確認するか、「ダウンロード」からご覧ください。</p>';
  let map = null;
  let mapBuilt = false;
  const built = {};
  function buildPanel(key) {
    if (built[key]) return;
    built[key] = true;
    const panel = panels[key];
    if (key === 'map') {
      if (o.tooLarge) { panel.innerHTML = tooLargeMsg; return; }
      panel.innerHTML = '<div class="preview-map" id="previewMap"></div>';
      mapBuilt = true;
      map = o.renderMap(panel.querySelector('#previewMap'));
      if (!map) {
        panel.innerHTML = '<p class="preview-msg">地図を表示できませんでした。' +
          '他のタブで中身を確認するか、「公開先で開く」をご利用ください。</p>';
      }
    } else if (key === 'attr') {
      panel.innerHTML = o.tooLarge ? tooLargeMsg
        : attrTableHtml((o.propsList || [])[0] || {});
    } else if (key === 'meta') {
      metaPanelEl = panel;
      panel.innerHTML = metaTableHtml();
    } else if (key === 'text') {
      panel.innerHTML = stringPanelHtml(o);
    } else if (key === 'table') {
      if (o.tooLarge) { panel.innerHTML = tooLargeMsg; return; }
      const propsList = o.propsList || [];
      // 列は全地物の属性キーの和集合（収集上限100列、表示はmountTableが先頭30列まで）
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
    }
  }
  function activate(key) {
    buttons.forEach((b) => {
      const on = b.dataset.tab === key;
      b.setAttribute('aria-selected', String(on));
      b.classList.toggle('on', on);
    });
    Object.entries(panels).forEach(([k, el]) => { el.hidden = k !== key; });
    buildPanel(key);
    if (key === 'map' && map) setTimeout(() => map.invalidateSize(), 0);
  }
  buttons.forEach((b) => b.addEventListener('click', () => activate(b.dataset.tab)));
  activate(o.tooLarge ? 'text' : 'map');
  return { activate, get mapBuilt() { return mapBuilt; } };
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

async function loadKml() {
  const loader = startLoading();
  try {
    const [L, slice] = await Promise.all([
      loadLeaflet().catch(() => null),
      fetchSlice(fileUrl, 0, MAP_LIMIT, (rec, tot) => loader.progress(rec, tot)),
    ]);
    const rawText = decodeText(slice.buf);
    const totalBytes = slice.total || slice.buf.byteLength;
    setMetaSize(totalBytes);
    const doc = new DOMParser().parseFromString(rawText, 'application/xml');
    if (doc.querySelector('parsererror')) {
      if (!slice.truncated) throw new Error('xml parse error');
      loader.done();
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
    loader.done();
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
    loader.done();
    showFallback(loadKml);
  }
}

/* GeoJSON/JSON/TXT等：先頭部分をテキスト表示（JSONは整形を試みる） */
async function loadText() {
  const loader = startLoading();
  try {
    const { buf, total, truncated } = await fetchHead(fileUrl,
      (rec, tot) => loader.progress(rec, tot));
    setMetaSize(total);
    let text = decodeText(buf);
    if (kind === 'json' && !truncated) {
      try { text = JSON.stringify(JSON.parse(text), null, 2); } catch (e) { /* そのまま表示 */ }
    }
    loader.done();
    noteEl.textContent = truncated ? 'ファイルの先頭部分のみ表示しています' : '';
    bodyEl.innerHTML = `<pre class="preview-text">${esc(text)}</pre>`;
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
  noteEl.textContent = 'タップで原寸表示／縮小表示を切り替えます。表示されない場合は「公開先で開く」をご利用ください';
  bodyEl.innerHTML =
    `<p class="preview-loading" role="status">読み込み中…</p>
     <div class="preview-image-wrap"><img class="preview-image" alt="${esc(fileName)}"
       src="${esc(fetchUrl(fileUrl))}"></div>
     <p class="preview-exif" hidden></p>`;
  const loading = bodyEl.querySelector('.preview-loading');
  const wrap = bodyEl.querySelector('.preview-image-wrap');
  const img = bodyEl.querySelector('img');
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
      const el = bodyEl.querySelector('.preview-exif');
      if (date && el) {
        el.textContent = '撮影日時：' + date;
        el.hidden = false;
      }
    }).catch(() => { /* 表示なし */ });
  }
}

/* PDF・HTML iframe：load検知＋10秒で失敗案内（注記とiframeは残す） */
function loadFrame() {
  noteEl.textContent = '表示されない場合は「公開先で開く」をご利用ください';
  const sandbox = kind === 'html' ? ' sandbox' : '';
  bodyEl.innerHTML =
    `<p class="preview-loading" role="status">読み込み中…</p>
     <iframe class="preview-pdf" title="${esc(fileName)}"${sandbox}
       src="${esc(fetchUrl(fileUrl))}"></iframe>`;
  const loading = bodyEl.querySelector('.preview-loading');
  const frame = bodyEl.querySelector('iframe');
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

function loadMedia() {
  noteEl.textContent = '再生できない場合は「公開先で開く」をご利用ください';
  const tag = kind === 'video' ? 'video' : 'audio';
  bodyEl.innerHTML =
    `<p class="preview-loading" role="status">読み込み中…</p>
     <${tag} class="preview-media" controls preload="metadata"
       src="${esc(fetchUrl(fileUrl))}"></${tag}>`;
  const loading = bodyEl.querySelector('.preview-loading');
  const media = bodyEl.querySelector(tag);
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
  gaEvent('preview_open');
  // 旧カタログがgeojson→json、kml→textで送ってきても地図表示にする
  const ext = (fileName + ' ' + fileUrl).toLowerCase();
  const isGeo = kind === 'geojson' || kind === 'kml' ||
    (kind === 'json' && /\.geojson($|[\s?#])/.test(ext)) ||
    (kind === 'text' && /\.kml($|[\s?#])/.test(ext));
  // メタデータ：GeoJSON/KMLはタブ内、それ以外は画面上部の折りたたみ
  if (isGeo) { if (metaEl) metaEl.hidden = true; } else showMetaSection();
  fetchDatasetMeta();
  if (kind === 'pdf') {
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
  } else if (kind === 'kml' ||
      (kind === 'text' && /\.kml($|[\s?#])/.test(ext))) {
    loadKml();
  } else if (kind === 'video' || kind === 'audio') {
    loadMedia();
  } else if (kind === 'json' || kind === 'text') {
    loadText();
  } else {
    bodyEl.innerHTML =
      '<p class="preview-msg">この形式はプレビューできません。' +
      '「公開先で開く」または「ダウンロード」をご利用ください。</p>';
  }
}
init();
