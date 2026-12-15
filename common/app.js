'use strict';
/* オープンデータマップ 共通コア  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 公開型GIS＋カタログ一体型マップの共通プログラム（姫路市・大分県・港区・
   真鶴町・茅野市版で共用）。サイトごとの差分は index.html 内の
   window.SITE_CONFIG と config.js（window.DATASET_CONFIG）だけに置く。
   データはカタログサイトをリアルタイム参照し、本サイトでは複製・保存しない。
   CORSが開いていないカタログでは、同一オリジンの中継（_worker.js の
   /proxy/api/ と /proxy/data）経由で参照する（SITE_CONFIG.useProxy）。
   UI: タブ、表示ボタン、目のマークはレイヤ欄だけ、詳細／ダウンロード小ボタン、
   カテゴリ分け、表示中チップ、属性絞り込み、URL共有、スマホのパネル収納。
   大きなデータはクラスタリングし、サイズ警告（SITE_CONFIG.bigWarn /
   hugeWarn）を出す。座標なし・座標不正のレコードは表示時に除外し、
   レイヤ欄の件数表示で除外件数が分かるようにする。
   特殊処理はconfigのオプションで有効化する:
   - latestGeoJson: 月次スナップショットの最新リソースへ差し替え（港区）
   - popupHide: ポップアップに出さない属性（茅野市） */

const SITE = window.SITE_CONFIG || {};
const API_BASE = SITE.apiBase;
const API_PAGE_SIZE = SITE.apiPageSize || 100;
const CATALOG_DATASET_URL = SITE.catalogDatasetUrl;

/* GeoJSON実URLを同一オリジンの中継URLに変換する（中継先は_worker.js側で
   許可ドメインに限定）。中継を使わないサイトでは実URLのまま。 */
const proxyDataUrl = (url) => SITE.useProxy ? '/proxy/data?url=' + encodeURIComponent(url) : url;
const PALETTE = ['#E69F00', '#56B4E9', '#009E73', '#0072B2', '#D55E00', '#CC79A7',
  '#7B3294', '#008837', '#A6D854', '#E78AC3', '#8DA0CB', '#FC8D62', '#66C2A5', '#B3B3B3'];
const BIG_WARN = SITE.bigWarn || 5 * 1024 * 1024;    // このサイズ以上は確認ダイアログ
const HUGE_WARN = SITE.hugeWarn || 20 * 1024 * 1024; // このサイズ以上は強めの警告
const GROUP_ORDER = SITE.groupOrder || ['その他'];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
const fmtSize = (n) => {
  if (!n) return 'サイズ不明';
  if (n >= 1024 * 1024) return (n / 1048576).toFixed(1) + ' MB';
  return Math.max(1, Math.round(n / 1024)) + ' KB';
};
/* 目のマーク（表示／非表示）。インラインSVGで描く */
const EYE_ON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
const eyeSvg = (on) => (on ? EYE_ON_SVG : EYE_OFF_SVG);
/* 目のボタンの見た目とaria属性を状態に合わせる。labelは対象レイヤー名 */
function setEyeState(btn, on, label) {
  btn.innerHTML = eyeSvg(on);
  btn.classList.toggle('on', on);
  btn.setAttribute('aria-pressed', String(on));
  btn.setAttribute('aria-label', `${label}を${on ? '非表示にする' : '表示する'}`);
  btn.title = on ? '非表示にする' : '表示する';
}

/* ---------- 地図 ---------- */
const map = L.map('map');
const baseStd = L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png',
  { attribution: '地理院タイル', maxZoom: 18 });
const basePale = L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png',
  { attribution: '地理院タイル', maxZoom: 18 });
const basePhoto = L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg',
  { attribution: '地理院タイル（写真）', maxZoom: 18 });
const baseOsm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  { attribution: '© OpenStreetMap contributors', maxZoom: 19 });
baseStd.addTo(map);
L.control.layers(
  { '地理院タイル（標準）': baseStd, '地理院タイル（淡色）': basePale, '地理院タイル（写真）': basePhoto, 'OpenStreetMap': baseOsm },
  null, { position: 'topright' }).addTo(map);
L.control.scale({ imperial: false }).addTo(map);

const LocateControl = L.Control.extend({
  options: { position: 'topright' },
  onAdd() {
    const btn = L.DomUtil.create('button', 'leaflet-bar leaflet-control');
    btn.textContent = '現在地';
    btn.style.cssText = 'background:#fff;border:0;padding:8px 10px;cursor:pointer;font-size:13px;min-height:44px;';
    btn.title = '現在地を表示';
    L.DomEvent.on(btn, 'click', (e) => {
      L.DomEvent.stop(e);
      map.locate({ setView: true, maxZoom: 16 });
    });
    return btn;
  }
});
map.addControl(new LocateControl());
map.on('locationfound', (e) => {
  L.circleMarker(e.latlng, { radius: 7, color: '#1f5fa8', fillColor: '#4a90d9', fillOpacity: 0.9 })
    .addTo(map).bindPopup('現在地').openPopup();
});
map.on('locationerror', () => alert('現在地を取得できませんでした'));

/* ---------- 状態 ---------- */
const datasets = new Map();   // title -> {meta, cfg}
const active = new Map();     // key -> {group, title, resName, catMap, catField, gj, filter, opacity}
const dataCache = new Map();  // key -> GeoJSON object
const loadingKeys = new Set();  // 読み込み中のレイヤー（二度押し防止）
const keyOf = (title, resId) => title + '::' + resId;

const statusEl = document.getElementById('loadStatus');
let statusTimer = null;
function showStatus(msg, autoHide) {
  statusEl.hidden = !msg;
  if (msg) statusEl.textContent = msg;
  clearTimeout(statusTimer);
  if (msg && autoHide) statusTimer = setTimeout(() => { statusEl.hidden = true; }, 2500);
}

/* ---------- ポップアップ ---------- */
function popupHtml(props, labelField, hideFields) {
  const fields = Array.isArray(labelField) ? labelField : (labelField ? [labelField] : []);
  const titleField = fields.find((f) => props[f]);
  const title = titleField ? props[titleField] : '';
  let html = title ? `<div class="popup-title">${esc(title)}</div>` : '';
  html += '<table class="popup-table">';
  for (const [k, v] of Object.entries(props)) {
    if (v === null || v === undefined || v === '') continue;
    if (hideFields && hideFields.includes(k)) continue;  // configのpopupHide指定属性は表示しない
    const val = String(v);
    const cell = /^https?:\/\/\S+$/.test(val)
      ? `<a href="${esc(val)}" target="_blank" rel="noopener">${esc(val)}</a>` : esc(val);
    html += `<tr><th>${esc(k)}</th><td>${cell}</td></tr>`;
  }
  return html + '</table>';
}

/* ---------- レイヤー構築 ---------- */
function colorFor(catMap, value) {
  if (!catMap.has(value)) {
    catMap.set(value, PALETTE[catMap.size % PALETTE.length]);
  }
  return catMap.get(value);
}

/* 座標が日本の範囲に収まっているか（Pointは厳密に、その他は代表座標で判定） */
function validCoord(c) {
  return Array.isArray(c) && isFinite(c[0]) && isFinite(c[1]) &&
    c[0] >= 129 && c[0] <= 146 && c[1] >= 30 && c[1] <= 46;
}
function firstCoord(coords) {
  let c = coords;
  while (Array.isArray(c) && Array.isArray(c[0])) c = c[0];
  return c;
}
function validGeometry(geo) {
  if (!geo || !geo.coordinates) return false;
  if (geo.type === 'Point') return validCoord(geo.coordinates);
  if (geo.type === 'MultiPoint') return geo.coordinates.some(validCoord);
  return validCoord(firstCoord(geo.coordinates));
}

/* filter: null=全件 / Set=そのカテゴリ値だけ表示。catMapは絞り込み前から引き継いで色を固定する */
function buildLayer(title, resName, gj, filter, prevCatMap) {
  const cfg = (window.DATASET_CONFIG || {})[title] || {};
  const catField = (cfg.resourceCategory && cfg.resourceCategory[resName]) || cfg.category || null;
  const labelField = cfg.label || null;
  const catMap = prevCatMap || new Map();

  const colorOf = (props) => catField
    ? colorFor(catMap, String((props || {})[catField] ?? 'その他'))
    : (cfg.baseColor || '#0072B2');
  const styleFn = (feature) => {
    const color = colorOf(feature && feature.properties);
    const gt = feature.geometry && feature.geometry.type;
    if (gt && gt.includes('Polygon')) return { color, weight: 1, fillColor: color, fillOpacity: 0.45 };
    return { color, weight: 2 };
  };
  const popupFn = (feature, layer) =>
    layer.bindPopup(popupHtml(feature.properties || {}, labelField, cfg.popupHide), { maxWidth: 340 });

  const group = L.layerGroup();
  const allFeats = gj.features || [];
  // 座標なし・座標不正（緯度経度の取り違え等）を除外する
  // （SITE_CONFIG.excludeInvalidCoords=false のサイトはジオメトリ有無だけを見る）
  let feats = SITE.excludeInvalidCoords === false
    ? allFeats.filter((f) => f.geometry)
    : allFeats.filter((f) => f.geometry && validGeometry(f.geometry));
  const excluded = SITE.excludeInvalidCoords === false ? 0 : allFeats.length - feats.length;
  const total = SITE.excludeInvalidCoords === false ? feats.length : allFeats.length;
  if (filter && catField) {
    feats = feats.filter((f) => filter.has(String((f.properties || {})[catField] ?? 'その他')));
  }
  const isPt = (f) => ['Point', 'MultiPoint'].includes(f.geometry.type);
  const points = feats.filter(isPt);
  const others = feats.filter((f) => !isPt(f));

  if (others.length) {
    group.addLayer(L.geoJSON(
      { type: 'FeatureCollection', features: others },
      { style: styleFn, onEachFeature: popupFn }));
  }
  if (points.length) {
    const cluster = L.markerClusterGroup({ maxClusterRadius: 50 });
    cluster.addLayer(L.geoJSON(
      { type: 'FeatureCollection', features: points },
      {
        pointToLayer(feature, latlng) {
          const icon = L.divIcon({
            className: 'dot-icon',
            html: `<span class="dot" style="background:${colorOf(feature.properties)}"></span>`,
            iconSize: [14, 14], iconAnchor: [7, 7]
          });
          return L.marker(latlng, { icon });
        },
        onEachFeature: popupFn
      }));
    group.addLayer(cluster);
  }
  return { group, catMap, catField, shown: feats.length, total, excluded };
}

/* GeoJSON取得。UTF-8 BOM付きやShift_JISのファイルがあり得るため、
   文字コードを判定して読む */
async function fetchGeoJson(url) {
  const resp = await fetch(url);
  if (!resp.ok) throw new Error('HTTP ' + resp.status);
  const buf = await resp.arrayBuffer();
  let text;
  try {
    text = new TextDecoder('utf-8', { fatal: true }).decode(buf);
  } catch (e) {
    text = new TextDecoder('shift_jis').decode(buf);
  }
  const gj = JSON.parse(text.replace(/^\uFEFF/, ''));
  if (!gj || gj.type !== 'FeatureCollection') throw new Error('GeoJSON形式ではありません');
  return gj;
}


/* ---------- レイヤーの表示／非表示 ---------- */
/* active には読み込み済みレイヤーが入り、visible=false の間は地図から外れて
   レイヤにだけ残る（レイヤの目を押せば再表示できる）。目のマークはレイヤ欄だけに置く。
   データセット一覧は名前左の「表示」ボタン（またはタイトルクリック）で切り替え、
   表示中はカードをハイライトする。
   カード・レイヤの目・チップ・URLハッシュはすべて visible に同期する。 */
function toggleButtonOf(key) {
  return document.querySelector(`button.ds-toggle[data-key="${CSS.escape(key)}"]`);
}
/* 同じレイヤーの「表示」ボタンとタイトルボタンの無効化をそろえる（読み込み中） */
function setToggleDisabled(key, disabled) {
  document.querySelectorAll(
    `button.ds-toggle[data-key="${CSS.escape(key)}"], button.ds-show[data-key="${CSS.escape(key)}"]`
  ).forEach((b) => {
    b.disabled = disabled;
    if (disabled) b.setAttribute('aria-busy', 'true');
    else b.removeAttribute('aria-busy');
  });
}
/* 一覧カードのハイライトと「表示中」バッジを表示状態に合わせる */
function syncCardStates() {
  document.querySelectorAll('button.ds-toggle').forEach((btn) => {
    const cur = active.get(btn.dataset.key);
    const on = !!(cur && cur.visible);
    btn.setAttribute('aria-pressed', String(on));
    btn.title = on ? '非表示にする' : '表示する';
    const row = btn.closest('.resource-item') || btn.closest('.dataset-card');
    if (row) row.classList.toggle('on', on);
    const card = btn.closest('.dataset-card');
    if (card) {
      const anyOn = [...card.querySelectorAll('button.ds-toggle')]
        .some((b) => { const c = active.get(b.dataset.key); return !!(c && c.visible); });
      card.classList.toggle('on', anyOn);
      const badge = card.querySelector('.ds-state');
      if (badge) badge.hidden = !anyOn;
    }
  });
  document.querySelectorAll('button.ds-show').forEach((btn) => {
    const cur = active.get(btn.dataset.key);
    const on = !!(cur && cur.visible);
    btn.classList.toggle('on', on);
    btn.textContent = on ? '表示中' : '表示';
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', `${btn.dataset.res}を${on ? '非表示にする' : '表示する'}`);
    btn.title = on ? '非表示にする' : 'レイヤに追加して表示する';
  });
}
function setLayerVisible(key, visible) {
  const cur = active.get(key);
  if (!cur || cur.visible === visible) return;
  cur.visible = visible;
  if (visible) cur.group.addTo(map); else map.removeLayer(cur.group);
  syncCardStates();
  renderLayers(); renderChips(); syncHash();
}

/* 一覧の「表示」ボタン／タイトルを押したとき: 未読み込みなら読み込んでレイヤに追加、読み込み済みなら表示切替 */
async function toggleLayer(title, resName, opts, toggleBtn) {
  const key = toggleBtn.dataset.key;
  if (loadingKeys.has(key)) return;  // 読み込み中の二度押しは無視（レイヤーの二重追加防止）
  const cur = active.get(key);
  if (cur) { setLayerVisible(key, !cur.visible); return; }
  const size = opts.size || 0;
  if (size >= HUGE_WARN) {
    const ok = confirm(`「${resName}」は約${fmtSize(size)}と非常に大きなデータです。読み込みに時間がかかり、スマートフォンでは動作が不安定になる場合があります。読み込みますか？`);
    if (!ok) return;
  } else if (size >= BIG_WARN) {
    const ok = confirm(`「${resName}」は約${fmtSize(size)}のデータです。読み込みますか？`);
    if (!ok) return;
  }
  loadingKeys.add(key);
  setToggleDisabled(key, true);
  try {
    let gj = dataCache.get(key);
    if (!gj) {
      showStatus(`「${title}／${resName}」を読み込み中…（${fmtSize(size)}）`);
      gj = await fetchGeoJson(opts.url);
      const crsName = gj.crs && gj.crs.properties && gj.crs.properties.name;
      // CRS84 / WGS84 / EPSG:4326 / EPSG:4612（JGD2011経緯度）/ EPSG:6668 を経緯度として扱う
      if (crsName && !/CRS84|EPSG:{0,2}(4326|4612|6668)|WGS ?84/i.test(crsName)) {
        throw new Error('経緯度座標系ではないため表示できません（' + crsName + '）');
      }
      dataCache.set(key, gj);
    }
    const { group, catMap, catField, shown, total, excluded } = buildLayer(title, resName, gj, null, null);
    group.addTo(map);
    active.set(key, { group, title, resName, catMap, catField, gj, filter: null, opacity: 1, shown, total, excluded, visible: true });
    showStatus('');
  } catch (err) {
    showStatus('');
    alert(`「${resName}」を読み込めませんでした。\n${err.message}`);
    return;
  } finally {
    loadingKeys.delete(key);
    setToggleDisabled(key, false);
  }
  syncCardStates();
  renderLayers(); renderChips(); syncHash();
}

function applyOpacity(cur) {
  const value = cur.opacity;
  cur.group.eachLayer((l) => {
    if (l.setStyle) l.setStyle({ opacity: value, fillOpacity: value * 0.45 });
    if (l.setOpacity) l.setOpacity(value);
    if (l.eachLayer) l.eachLayer((sub) => { if (sub.setOpacity) sub.setOpacity(value); });
  });
}
function setOpacity(key, value) {
  const cur = active.get(key);
  if (!cur) return;
  cur.opacity = value;
  applyOpacity(cur);
}

/* 属性絞り込み: レイヤの値をクリックでその区分だけ表示（複数選択可、全解除で全件） */
function toggleCatFilter(key, value) {
  const cur = active.get(key);
  if (!cur || !cur.catField) return;
  const filter = cur.filter ? new Set(cur.filter) : new Set();
  if (filter.has(value)) filter.delete(value); else filter.add(value);
  cur.filter = filter.size ? filter : null;
  if (cur.visible) map.removeLayer(cur.group);
  const built = buildLayer(cur.title, cur.resName, cur.gj, cur.filter, cur.catMap);
  cur.group = built.group;
  cur.shown = built.shown;
  if (cur.visible) cur.group.addTo(map);
  applyOpacity(cur);
  renderLayers();
}

/* レイヤーを完全に削除する（レイヤ・チップから消え、カードのハイライトも外れる） */
function removeLayerByKey(key) {
  const cur = active.get(key);
  if (!cur) return;
  if (cur.visible) map.removeLayer(cur.group);
  active.delete(key);
  syncCardStates();
  renderLayers(); renderChips(); syncHash();
}

/* ---------- 表示中チップ ---------- */
const chipBar = document.getElementById('chipBar');
function renderChips() {
  const visibleLayers = [...active.entries()].filter(([, cur]) => cur.visible);
  if (visibleLayers.length === 0) { chipBar.hidden = true; chipBar.innerHTML = ''; return; }
  chipBar.hidden = false;
  chipBar.innerHTML = '';
  for (const [key, cur] of visibleLayers) {
    const chip = document.createElement('span');
    chip.className = 'chip';
    const label = cur.title === cur.resName ? cur.title : `${cur.title}／${cur.resName}`;
    const nameBtn = document.createElement('button');
    nameBtn.type = 'button';
    nameBtn.className = 'chip-name';
    nameBtn.textContent = label;
    nameBtn.title = 'カタログサイトで詳細を見る（別タブ）';
    nameBtn.addEventListener('click', () => {
      const ds = datasets.get(cur.title);
      if (ds) openCatalog(ds);
    });
    const xBtn = document.createElement('button');
    xBtn.type = 'button';
    xBtn.className = 'chip-x';
    xBtn.textContent = '×';
    xBtn.title = 'このレイヤーを削除';
    xBtn.setAttribute('aria-label', `${label}を削除`);
    xBtn.addEventListener('click', () => removeLayerByKey(key));
    chip.append(nameBtn, xBtn);
    chipBar.appendChild(chip);
  }
  const allOff = document.createElement('button');
  allOff.type = 'button';
  allOff.className = 'chip-alloff';
  allOff.textContent = 'すべてOFF';
  allOff.addEventListener('click', () => { [...active.keys()].forEach(removeLayerByKey); });
  chipBar.appendChild(allOff);
}

/* ---------- レイヤ ---------- */
const layerListEl = document.getElementById('layerList');
function renderLayers() {
  // レイヤタブのバッジに表示中レイヤー数を出す
  const badge = document.getElementById('layerBadge');
  const visibleCount = [...active.values()].filter((cur) => cur.visible).length;
  badge.hidden = visibleCount === 0;
  badge.textContent = String(visibleCount);
  if (active.size === 0) {
    layerListEl.innerHTML = '<p class="empty-note">表示中のレイヤーはありません。「データセット」タブで「表示」ボタンを押してレイヤに追加してください。</p>';
    return;
  }
  layerListEl.innerHTML = '';
  for (const [key, cur] of active) {
    const box = document.createElement('div');
    box.className = 'layer-item' + (cur.visible ? '' : ' layer-hidden');
    const label = cur.title === cur.resName ? cur.title : `${cur.title}／${cur.resName}`;
    const total = cur.total ?? (cur.gj.features || []).length;
    const validTotal = total - (cur.excluded || 0);
    const countNote = (!cur.visible ? '非表示中／' : '') + (cur.filter
      ? `${cur.shown}件を表示中（${SITE.excludeInvalidCoords === false ? '全' : '表示可能'}${validTotal}件）`
      : `${validTotal}件`) +
      (cur.excluded ? `／座標なし・不正${cur.excluded}件は表示対象外` : '');
    let cats = '';
    if (cur.catField && cur.catMap.size) {
      cats = `<p class="cat-hint">区分をタップするとその区分だけ表示します</p>` +
        [...cur.catMap.entries()].map(([name, color]) => {
          const selected = cur.filter && cur.filter.has(name);
          const dimmed = cur.filter && !selected;
          return `<button type="button" class="cat-row${selected ? ' selected' : ''}${dimmed ? ' dimmed' : ''}" data-cat="${esc(name)}" aria-pressed="${!!selected}">
            <span class="swatch dot" style="background:${esc(color)}"></span>${esc(name)}</button>`;
        }).join('') +
        (cur.filter ? '<button type="button" class="cat-clear">絞り込みを解除（全件表示）</button>' : '');
    } else {
      const cfg = (window.DATASET_CONFIG || {})[cur.title] || {};
      cats = `<div class="cat-row"><span class="swatch dot" style="background:${esc(cfg.baseColor || '#0072B2')}"></span>${esc(cur.resName)}</div>`;
    }
    box.innerHTML = `
      <div class="layer-head">
      <button type="button" class="eye-toggle layer-eye"></button>
      <span class="layer-name">${esc(label)}</span>
      <button type="button" class="layer-remove">削除</button></div>
      <p class="layer-count">${esc(countNote)}</p>
      ${cats}
      <label style="font-size:12px;color:#666">透過度<input type="range" min="0.1" max="1" step="0.05" value="${cur.opacity}"></label>`;
    const layerEye = box.querySelector('.layer-eye');
    setEyeState(layerEye, cur.visible, label);
    layerEye.addEventListener('click', () => setLayerVisible(key, !cur.visible));
    box.querySelector('.layer-remove').addEventListener('click', () => removeLayerByKey(key));
    box.querySelectorAll('.cat-row[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => toggleCatFilter(key, btn.dataset.cat));
    });
    const clearBtn = box.querySelector('.cat-clear');
    if (clearBtn) clearBtn.addEventListener('click', () => {
      cur.filter = null;
      if (cur.visible) map.removeLayer(cur.group);
      const built = buildLayer(cur.title, cur.resName, cur.gj, null, cur.catMap);
      cur.group = built.group; cur.shown = built.shown;
      if (cur.visible) cur.group.addTo(map);
      applyOpacity(cur); renderLayers();
    });
    box.querySelector('input[type="range"]').addEventListener('input', (e) => setOpacity(key, parseFloat(e.target.value)));
    layerListEl.appendChild(box);
  }
}

/* ---------- URL共有（ハッシュ） ---------- */
function syncHash() {
  const c = map.getCenter(); const z = map.getZoom();
  const layers = [...active.entries()].filter(([, cur]) => cur.visible)
    .map(([key]) => encodeURIComponent(key)).join(',');
  try {
    history.replaceState(null, '', `#m=${c.lat.toFixed(5)},${c.lng.toFixed(5)},${z}&l=${layers}`);
  } catch (e) { /* ローカルファイル（file://）ではURLを書き換えられないため無視 */ }
}
map.on('moveend', syncHash);
function parseHash() {
  const h = new URLSearchParams(location.hash.replace(/^#/, ''));
  const m = h.get('m'); const l = h.get('l');
  let view = null;
  if (m) { const [lat, lng, z] = m.split(',').map(Number); if (isFinite(lat) && isFinite(lng)) view = { lat, lng, z: isFinite(z) ? z : 13 }; }
  const layers = l ? l.split(',').map(decodeURIComponent) : [];
  return { view, layers };
}

/* ---------- データセット一覧UI ---------- */
const listEl = document.getElementById('datasetList');
function datasetCard(ds) {
  const { meta, cfg } = ds;
  const card = document.createElement('div');
  card.className = 'dataset-card';
  card.dataset.title = meta.title;
  const resources = cfg.resources || [];
  const updated = (meta.metadata_modified || '').slice(0, 10);
  const org = (meta.organization && meta.organization.title) || SITE.orgName || '';
  // 名前の左の「表示」ボタン（またはタイトルクリック）でレイヤに追加／表示切替する。
  // 目のマークはレイヤ欄だけに置くため、一覧には付けない。
  const toggleAttrs = (r, resName) => `data-key="${esc(keyOf(meta.title, r.id))}" data-title="${esc(meta.title)}" data-res="${esc(resName)}" data-url="${esc(r.url || '')}" data-size="${r.size || 0}"`;
  const toggleBtn = (r, resName, labelHtml) =>
    `<button type="button" class="ds-toggle ds-name" ${toggleAttrs(r, resName)} aria-pressed="false" title="表示する">${labelHtml}</button>`;
  const showBtn = (r, resName) =>
    `<button type="button" class="ds-show" ${toggleAttrs(r, resName)} aria-pressed="false" aria-label="${esc(resName)}を表示する" title="レイヤに追加して表示する">表示</button>`;
  let head = '';
  if (resources.length === 1) {
    head = `<div class="ds-title">${showBtn(resources[0], meta.title)}${toggleBtn(resources[0], meta.title, esc(meta.title))}<span class="badge ds-state" hidden>表示中</span></div>`;
  } else {
    head = `<div class="ds-title ds-title-multi"><span>${esc(meta.title)}<span class="badge">${resources.length}ファイル</span></span><span class="badge ds-state" hidden>表示中</span></div>
      <div class="resource-list">${resources.map(r =>
        `<div class="resource-item">${showBtn(r, r.name)}${toggleBtn(r, r.name, esc(r.name))}<span class="rsize">${fmtSize(r.size)}</span></div>`
      ).join('')}</div>`;
  }
  card.innerHTML = `${head}
    <p class="ds-meta"><span class="ds-org">${esc(org)}</span>／更新: ${esc(updated)}／${meta.resources.length}ファイル</p>
    <div class="ds-actions">
      <button type="button" class="ds-btn ds-btn-detail" title="カタログサイトのデータセットページを開く（別タブ）">詳細</button>
      <button type="button" class="ds-btn ds-btn-download">ダウンロード</button>
    </div>`;
  card.querySelectorAll('button.ds-toggle, button.ds-show').forEach(btn => {
    btn.addEventListener('click', () => toggleLayer(
      btn.dataset.title, btn.dataset.res,
      { url: btn.dataset.url, size: Number(btn.dataset.size || 0) }, btn));
  });
  card.querySelector('.ds-btn-detail').addEventListener('click', () => openCatalog(ds));
  const dlBtn = card.querySelector('.ds-btn-download');
  dlBtn.addEventListener('click', () => downloadDataset(ds, dlBtn));
  return card;
}

function groupBlock(label, list, collapsed) {
  const wrap = document.createElement('div');
  wrap.className = 'group-block';
  const head = document.createElement('button');
  head.type = 'button';
  head.className = 'group-head';
  head.setAttribute('aria-expanded', String(!collapsed));
  head.innerHTML = `<span class="group-arrow">${collapsed ? '▶' : '▼'}</span>${esc(label)}<span class="group-count">${list.length}件</span>`;
  const body = document.createElement('div');
  body.className = 'group-body';
  body.hidden = !!collapsed;
  for (const ds of list) {
    datasets.set(ds.meta.title, ds);
    body.appendChild(datasetCard(ds));
  }
  head.addEventListener('click', () => {
    body.hidden = !body.hidden;
    head.setAttribute('aria-expanded', String(!body.hidden));
    head.querySelector('.group-arrow').textContent = body.hidden ? '▶' : '▼';
  });
  wrap.append(head, body);
  return wrap;
}

/* ---------- 詳細（カタログサイト）／ダウンロード ---------- */
const catalogUrlOf = (ds) => CATALOG_DATASET_URL + encodeURIComponent(ds.meta.name);
function openCatalog(ds) {
  window.open(catalogUrlOf(ds), '_blank', 'noopener');
}

/* 表示中レイヤーの絞り込みを適用したフィーチャを取り出す。
   cur: active の要素（未表示なら null）。表示中は地図に出ているもの
   （ジオメトリあり＋属性絞り込み適用後）、未表示は全件。 */
function featuresForDownload(gj, cur) {
  let feats = (gj && gj.features) || [];
  if (cur) {
    feats = feats.filter((f) => f.geometry);
    if (cur.filter && cur.catField) {
      feats = feats.filter((f) => cur.filter.has(String((f.properties || {})[cur.catField] ?? 'その他')));
    }
  }
  return feats;
}

function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/* 地図表示対応データセット: いま表示しているデータをGeoJSONで保存する。
   未表示のリソースはカタログから取得して全件を含める。
   複数リソースは1つのFeatureCollectionに統合し、_resource に元リソース名を付ける。 */
async function downloadMapDataset(ds, btn) {
  const title = ds.meta.title;
  const resources = ds.cfg.resources || [];
  if (!resources.length) throw new Error('ダウンロードできる地図データがありません');
  const features = [];
  for (const r of resources) {
    const key = keyOf(title, r.id);
    const loaded = active.get(key) || null;
    const cur = (loaded && loaded.visible) ? loaded : null;  // 非表示中は「表示中データ」ではないので全件
    let gj = loaded ? loaded.gj : dataCache.get(key);
    if (!gj) {
      showStatus(`「${title}」のデータを取得中…`);
      gj = await fetchGeoJson(r.url);
      dataCache.set(key, gj);
    }
    for (const f of featuresForDownload(gj, cur)) {
      if (resources.length > 1) {
        features.push({ ...f, properties: { ...(f.properties || {}), _resource: r.name } });
      } else {
        features.push(f);
      }
    }
  }
  const fc = { type: 'FeatureCollection', features };
  const filename = title.replace(/[\\/:*?"<>|]/g, '_') + '.geojson';
  saveBlob(new Blob([JSON.stringify(fc)], { type: 'application/geo+json' }), filename);
  showStatus(`「${title}」をダウンロードしました（${features.length}件）`, true);
}

async function downloadDataset(ds, btn) {
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'ダウンロード中…';
  try {
    await downloadMapDataset(ds, btn);
  } catch (err) {
    showStatus('');
    alert(`「${ds.meta.title}」をダウンロードできませんでした。\n${err.message}`);
  } finally {
    btn.disabled = false;
    btn.textContent = label;
  }
}

/* ---------- 検索（グループ横断） ---------- */
document.getElementById('searchBox').addEventListener('input', (e) => {
  const q = e.target.value.trim();
  document.querySelectorAll('.group-block').forEach((group) => {
    let visible = 0;
    group.querySelectorAll('.dataset-card').forEach((card) => {
      const ds = datasets.get(card.dataset.title);
      const hay = card.dataset.title + ' ' + (ds ? ((ds.meta.notes || '') + ' ' +
        ((ds.meta.organization && ds.meta.organization.title) || '') + ' ' +
        ((ds.cfg && ds.cfg.group) || '')) : '');
      const show = !q || hay.includes(q);
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    group.style.display = visible ? '' : 'none';
    if (q && visible) {
      const body = group.querySelector('.group-body');
      const head = group.querySelector('.group-head');
      body.hidden = false;
      head.setAttribute('aria-expanded', 'true');
      head.querySelector('.group-arrow').textContent = '▼';
    }
  });
});

/* ---------- 初期化 ---------- */
/* 設定ファイルのリソース（ID・URL・サイズ）を、カタログAPIで取得した最新の
   リソース情報に差し替える。カタログ側でファイルが差し替わっても常に最新を参照する。
   名前はカテゴリ色分けの設定キーになっているため設定ファイルのものを維持する。 */
function resolveFreshResources(meta, cfg) {
  const fresh = meta.resources || [];
  // 月次スナップショット等は、最新のGeoJSONリソースに差し替える（港区の住宅宿泊事業）
  if (cfg.latestGeoJson) {
    const geo = fresh.filter((f) => (f.format || '').toUpperCase() === 'GEOJSON' && f.url);
    if (geo.length) {
      const latest = geo.slice().sort((x, y) =>
        String(x.last_modified || x.created || '').localeCompare(String(y.last_modified || y.created || ''))).pop();
      const base = (cfg.resources || [])[0] || {};
      // カタログのsizeは実バイト数でない場合があるため使わない。最新版のサイズは不明として0にする
      return { ...cfg, resources: [{ ...base, id: latest.id, name: latest.name, url: proxyDataUrl(latest.url), size: 0 }] };
    }
  }
  const resources = (cfg.resources || []).map((r) => {
    const hit = fresh.find((f) => f.id === r.id)
      || fresh.find((f) => f.name === r.name && (f.format || '').toUpperCase() === 'GEOJSON')
      || fresh.find((f) => f.name === r.name);
    if (!hit) return { ...r, url: proxyDataUrl(r.url) };
    // サイトによってはカタログのsizeが実バイト数でないため、実測した設定値を維持する
    const size = SITE.keepConfigSize ? r.size : (hit.size ?? r.size);
    return { ...r, id: hit.id || r.id, url: proxyDataUrl(hit.url || r.url), size };
  });
  return { ...cfg, resources };
}

async function init() {
  const { view, layers } = parseHash();
  if (view) map.setView([view.lat, view.lng], view.z);
  else map.setView(SITE.center, SITE.zoom);  // サイトごとの初期表示範囲

  let results = [];
  try {
    // 取りこぼしがないよう全ページ取得する
    const all = [];
    for (let start = 0; ; start += API_PAGE_SIZE) {
      const fq = SITE.catalogFq ? `&fq=${encodeURIComponent(SITE.catalogFq)}` : '';
      const resp = await fetch(`${API_BASE}package_search?rows=${API_PAGE_SIZE}&start=${start}${fq}`);
      const json = await resp.json();
      const page = (json.result && json.result.results) || [];
      all.push(...page);
      const count = (json.result && json.result.count) || all.length;
      if (!page.length || all.length >= count) break;
    }
    results = SITE.orgPrefix
      ? all.filter((d) => ((d.organization && d.organization.name) || '').startsWith(SITE.orgPrefix))
      : all;  // fq指定サイトはカタログ側で絞り込み済み
  } catch (e) {
    listEl.innerHTML = '<p class="loading-note">データセット一覧を取得できませんでした。通信環境を確認して再読み込みしてください。</p>';
    return;
  }
  const cfgAll = window.DATASET_CONFIG || {};
  const withCfg = results.map((meta) => ({
    meta,
    cfg: resolveFreshResources(meta, cfgAll[meta.title] || { kind: 'none', resources: [] }),
  }));
  // 地図に表示できるデータセットだけを一覧に出す（地図データがないものは表示しない）
  const mappable = withCfg.filter((ds) => ds.cfg.kind === 'facility');
  if (SITE.sortByConfigOrder) {
    // 一覧の並びはconfigの定義順にそろえる（茅野市の洪水浸水想定区域は深さの浅い順）
    const cfgOrder = Object.keys(cfgAll);
    mappable.sort((a, b) => cfgOrder.indexOf(a.meta.title) - cfgOrder.indexOf(b.meta.title));
  }

  listEl.innerHTML = '';
  for (const g of GROUP_ORDER) {
    const list = mappable.filter((ds) => (ds.cfg.group || 'その他') === g);
    if (list.length) listEl.appendChild(groupBlock(g, list, false));
  }

  // ハッシュで指定されたレイヤーを復元
  for (const key of layers) {
    const btn = toggleButtonOf(key);
    if (btn && !active.has(key)) btn.click();
  }
}
init();

/* ---------- タブ（データセット／レイヤ） ---------- */
const tabBtns = [
  { btn: document.getElementById('tabBtnDatasets'), panel: document.getElementById('tabDatasets') },
  { btn: document.getElementById('tabBtnLayers'), panel: document.getElementById('tabLayers') },
];
for (const { btn, panel } of tabBtns) {
  btn.addEventListener('click', () => {
    for (const t of tabBtns) {
      const selected = t.btn === btn;
      t.btn.classList.toggle('active', selected);
      t.btn.setAttribute('aria-selected', String(selected));
      t.panel.hidden = !selected;
    }
  });
}

/* ---------- このサイトについて ---------- */
const modal = document.getElementById('aboutModal');
document.getElementById('aboutBtn').addEventListener('click', () => { modal.hidden = false; });
document.getElementById('aboutClose').addEventListener('click', () => { modal.hidden = true; });
modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; });
modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });

/* ---------- スマホ: ボトムシートの開閉（全開／半分／収納） ---------- */
(function () {
  const panel = document.getElementById('panel');
  const handle = document.getElementById('sheetHandle');
  if (!panel || !handle) return;
  const mobileMq = window.matchMedia('(max-width: 768px)');
  const STAGES = ['stowed', 'half', 'full'];
  let stage = 'half';
  let lastOpen = 'half'; // 収納から戻るときの高さ

  function stageHeightPx(s) {
    if (s === 'stowed') return 64;
    if (s === 'full') return window.innerHeight * 0.78;
    return window.innerHeight * 0.30;
  }
  function refreshMapSoon() {
    setTimeout(() => { if (typeof map !== 'undefined' && map.invalidateSize) map.invalidateSize(); }, 320);
  }
  function setStage(next) {
    stage = next;
    if (next !== 'stowed') lastOpen = next;
    panel.classList.remove('sheet-stowed', 'sheet-half', 'sheet-full');
    panel.classList.add('sheet-' + next);
    panel.style.height = '';
    handle.setAttribute('aria-expanded', String(next !== 'stowed'));
    handle.setAttribute('aria-label', next === 'stowed' ? 'パネルを開く' : 'パネルをしまう');
    refreshMapSoon();
  }
  setStage('half');

  // ハンドルのタップ: 収納⇔開く（ドラッグ後のクリックは無視）
  let suppressClick = false;
  handle.addEventListener('click', () => {
    if (suppressClick) { suppressClick = false; return; }
    if (!mobileMq.matches) return;
    setStage(stage === 'stowed' ? lastOpen : 'stowed');
  });

  // 収納中にタブを押したらパネルを開く（タブ切り替え自体は通常どおり）
  for (const { btn } of tabBtns) {
    btn.addEventListener('click', () => {
      if (mobileMq.matches && stage === 'stowed') setStage(lastOpen);
    });
  }

  // ハンドルのドラッグ: 追従して動かし、離したら最寄りの段階にスナップ
  let drag = null;
  handle.addEventListener('pointerdown', (e) => {
    if (!mobileMq.matches) return;
    drag = { y: e.clientY, h: panel.getBoundingClientRect().height, moved: false };
    panel.classList.add('sheet-dragging');
    try { handle.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
  });
  handle.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dy = e.clientY - drag.y;
    if (Math.abs(dy) > 8) drag.moved = true;
    if (!drag.moved) return;
    const min = stageHeightPx('stowed');
    const max = stageHeightPx('full');
    const h = Math.min(max, Math.max(min, drag.h - dy));
    panel.style.height = h + 'px';
  });
  function endDrag(e) {
    if (!drag) return;
    const wasDrag = drag.moved;
    const dy = e.clientY - drag.y;
    drag = null;
    panel.classList.remove('sheet-dragging');
    if (!wasDrag) { panel.style.height = ''; return; } // タップはclickに任せる
    suppressClick = true;
    // 十分に動かしたら1段階以上、そうでなければ最寄りの段階へ
    const h = panel.getBoundingClientRect().height;
    let nearest = STAGES[0];
    for (const s of STAGES) {
      if (Math.abs(stageHeightPx(s) - h) < Math.abs(stageHeightPx(nearest) - h)) nearest = s;
    }
    if (Math.abs(dy) > 60) {
      const idx = STAGES.indexOf(stage);
      const stepped = STAGES[Math.min(2, Math.max(0, idx + (dy < 0 ? 1 : -1)))];
      // スワイプ方向の段階が最寄りより先ならそちらを採用
      if (dy < 0 && STAGES.indexOf(stepped) > STAGES.indexOf(nearest)) nearest = stepped;
      if (dy > 0 && STAGES.indexOf(stepped) < STAGES.indexOf(nearest)) nearest = stepped;
    }
    setStage(nearest);
  }
  handle.addEventListener('pointerup', endDrag);
  handle.addEventListener('pointercancel', endDrag);

  panel.addEventListener('transitionend', (e) => {
    if (e.propertyName === 'height' && typeof map !== 'undefined' && map.invalidateSize) map.invalidateSize();
  });
})();
