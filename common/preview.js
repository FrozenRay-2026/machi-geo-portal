'use strict';
/* オープンデータマップ 共通ファイルプレビューページ Copyright (C) 2026 chaton.rw
SPDX-License-Identifier: GPL-3.0-or-later (see LICENSE) */
/* カタログページのリソース行「プレビュー」から別ページで開く。
   対象は PDF / CSV・TSV / 画像 / GeoJSON・JSON / TXT / KML・GML・XML / HTML。
   PDF・HTML・画像は公開先URL（中継可能なホストは中継経由で
   X-Frame-Options を外す）を埋め込み表示。CSV等は先頭部分だけ取得して
   表・テキスト表示する。どちらも複製・保存はしない。
   URLパラメータ: url（公開先URL）、kind、name（ファイル名）、dataset（データセット名） */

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

const FETCH_LIMIT = 512 * 1024; // 取得上限（先頭のみ）
const CSV_PAGE_ROWS = 100;

const fetchUrl = (url) => {
  if (!SITE.useProxy) return url;
  try {
    const host = new URL(url).hostname;
    if ((SITE.dataHosts || []).includes(host)) {
      return '/proxy/data?url=' + encodeURIComponent(url);
    }
  } catch (e) { /* そのまま返す */ }
  return url; // 中継対象外ホストは直接参照（埋め込み・CORS不可ならリンク案内）
};

function showFallback() {
  bodyEl.innerHTML =
    '<p class="preview-msg">プレビューを取得できませんでした。' +
    '「公開先で開く」または「ダウンロード」をご利用ください。</p>';
}

/* 先頭 FETCH_LIMIT バイトだけ読む（Range要求＋ストリーム打ち切り） */
async function fetchHead(url) {
  const resp = await fetch(fetchUrl(url), {
    headers: { Range: `bytes=0-${FETCH_LIMIT - 1}` },
  });
  if (!resp.ok && resp.status !== 206) throw new Error('HTTP ' + resp.status);
  if (!resp.body || !resp.body.getReader) {
    const buf = await resp.arrayBuffer();
    return { buf: buf.slice(0, FETCH_LIMIT), truncated: buf.byteLength > FETCH_LIMIT };
  }
  const reader = resp.body.getReader();
  const chunks = [];
  let total = 0; let truncated = false;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    total += value.byteLength;
    if (total >= FETCH_LIMIT) { truncated = true; reader.cancel(); break; }
  }
  const out = new Uint8Array(Math.min(total, FETCH_LIMIT));
  let off = 0;
  for (const c of chunks) {
    const part = c.subarray(0, out.length - off);
    out.set(part, off);
    off += part.length;
    if (off >= out.length) break;
  }
  // Rangeが効いて206なら、全体が上限超えかどうかはContent-Rangeで分かる
  const cr = resp.headers.get('content-range');
  const m = cr && cr.match(/\/(\d+)$/);
  if (m && Number(m[1]) > out.length) truncated = true;
  return { buf: out.buffer, truncated };
}

/* 文字コード判定：BOM→UTF-8（厳密）→Shift_JIS（地図ページと同じ） */
function decodeText(buf) {
  const bytes = new Uint8Array(buf);
  if (bytes[0] === 0xEF && bytes[1] === 0xBB && bytes[2] === 0xBF) {
    return new TextDecoder('utf-8').decode(bytes.subarray(3));
  }
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(buf);
  } catch (e) {
    return new TextDecoder('shift_jis').decode(buf);
  }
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

async function loadCsv() {
  try {
    const { buf, truncated } = await fetchHead(fileUrl);
    let text = decodeText(buf);
    if (truncated) text = text.slice(0, text.lastIndexOf('\n') + 1); // 末尾の欠けた行を落とす
    const rows = parseCsv(text);
    if (!rows.length) throw new Error('empty');
    const colCount = Math.max(...rows.map((r) => r.length));
    const shownCols = Math.min(colCount, 30);
    let shownRows = 0;
    bodyEl.innerHTML = `
      <p class="preview-msg" id="previewCsvInfo"></p>
      <div class="preview-table-wrap"><table class="preview-table"></table></div>
      <button type="button" class="catalog-more" id="previewCsvMore" hidden>もっと見る</button>`;
    const table = bodyEl.querySelector('.preview-table');
    const info = bodyEl.querySelector('#previewCsvInfo');
    const more = bodyEl.querySelector('#previewCsvMore');
    const renderRows = () => {
      const next = rows.slice(shownRows, shownRows + CSV_PAGE_ROWS);
      const html = next.map((r, i) => {
        const tag = (shownRows + i === 0) ? 'th' : 'td';
        const cells = Array.from({ length: shownCols }, (_, j) =>
          `<${tag}>${esc(r[j] == null ? '' : r[j])}</${tag}>`).join('');
        return `<tr>${cells}</tr>`;
      }).join('');
      if (!shownRows) table.innerHTML = `<tbody>${html}</tbody>`;
      else table.querySelector('tbody').insertAdjacentHTML('beforeend', html);
      shownRows += next.length;
      info.textContent =
        `${shownRows}行を表示中（取得できたのは${rows.length}行` +
        `${truncated ? '、ファイルの先頭部分のみ' : ''}）` +
        (colCount > shownCols ? `。列は先頭${shownCols}列のみ表示` : '');
      more.hidden = shownRows >= rows.length;
      if (!more.hidden) more.textContent = `もっと見る（残り${rows.length - shownRows}行）`;
    };
    more.addEventListener('click', renderRows);
    renderRows();
  } catch (e) {
    showFallback();
  }
}

/* GeoJSON/JSON/TXT/KML等：先頭部分をテキスト表示（JSONは整形を試みる） */
async function loadText() {
  try {
    const { buf, truncated } = await fetchHead(fileUrl);
    let text = decodeText(buf);
    if (kind === 'json' && !truncated) {
      try { text = JSON.stringify(JSON.parse(text), null, 2); } catch (e) { /* そのまま表示 */ }
    }
    noteEl.textContent = truncated ? 'ファイルの先頭部分のみ表示しています' : '';
    bodyEl.innerHTML = `<pre class="preview-text">${esc(text)}</pre>`;
  } catch (e) {
    showFallback();
  }
}

function init() {
  if (!fileUrl) {
    bodyEl.innerHTML = '<p class="preview-msg">プレビュー対象のファイルが指定されていません。カタログに戻って選び直してください。</p>';
    openEl.hidden = true;
    downloadEl.hidden = true;
    return;
  }
  openEl.href = fileUrl;
  downloadEl.href = fetchUrl(fileUrl) === fileUrl
    ? fileUrl
    : '/proxy/data?download=1&url=' + encodeURIComponent(fileUrl);
  if (kind === 'pdf' || kind === 'html') {
    noteEl.textContent = '表示されない場合は「公開先で開く」をご利用ください';
    const sandbox = kind === 'html' ? ' sandbox' : '';
    bodyEl.innerHTML =
      `<iframe class="preview-pdf" title="${esc(fileName)}"${sandbox} src="${esc(fetchUrl(fileUrl))}"></iframe>`;
  } else if (kind === 'image') {
    noteEl.textContent = '表示されない場合は「公開先で開く」をご利用ください';
    bodyEl.innerHTML =
      `<div class="preview-image-wrap"><img class="preview-image" alt="${esc(fileName)}" src="${esc(fetchUrl(fileUrl))}"></div>`;
    bodyEl.querySelector('img').addEventListener('error', showFallback);
  } else if (kind === 'csv') {
    loadCsv();
  } else if (kind === 'json' || kind === 'text') {
    loadText();
  } else {
    bodyEl.innerHTML =
      '<p class="preview-msg">この形式はプレビューできません。' +
      '「公開先で開く」または「ダウンロード」をご利用ください。</p>';
  }
}
init();
