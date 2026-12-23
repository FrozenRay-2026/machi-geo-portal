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
   地図データはGeoJSONに加えFGB（FlatGeobuf）・SHP（シェープファイル、
   ZIP入り／単体.shp）・座標付きCSV（座標列・座標系を自動判別）も
   表示できる（変換ライブラリは遅延読み込み）。
   特殊処理はconfigのオプションで有効化する:
   - latestGeoJson: 月次スナップショットの最新リソースへ差し替え（港区）
   - popupHide: ポップアップに出さない属性（茅野市） */

const SITE = window.SITE_CONFIG || {};
const API_BASE = SITE.apiBase;
const API_PAGE_SIZE = SITE.apiPageSize || 100;
const CATALOG_DATASET_URL = SITE.catalogDatasetUrl;

/* GeoJSON実URLを同一オリジンの中継URLに変換する（中継先は_worker.js側で
   許可ドメインに限定）。中継を使わないサイトでは実URLのまま。 */
const proxyDataUrl = (url) => SITE.useProxy ? 'proxy/data?url=' + encodeURIComponent(url) : url;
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
/* 更新の新しさ表示（伊藤さん決定 2026-12-16、同日仕様変更。
   カタログページと共通仕様）:
   色の点＝1ヶ月以内:赤／1年以内:黄／3年以内:緑／それ以降:灰。
   点はグループ見出しの名称のすぐ左にだけ付ける。
   「新着」バッジは1ヶ月以内更新のとき、データセット・リソースの
   名称に空白を空けて右に付ける。グループには付けない。
   判定はカタログAPIで取得したリソースの更新日時
   （last_modified、無ければ created）。グループ・データセットは
   表示対象リソースの最新更新で判定し、取れなければ
   データセットの metadata_modified で代用する */
const DAY_MS = 86400000;
const parseTime = (v) => { const t = Date.parse(v || ''); return isNaN(t) ? 0 : t; };
const resourceTime = (r) => parseTime((r || {}).last_modified || (r || {}).created);
const FRESH_LABEL = { month: '1ヶ月以内に更新', year: '1年以内に更新', '3year': '3年以内に更新', old: '3年以上前に更新' };
const freshTier = (t) => {
  if (!t) return null;
  const age = (Date.now() - t) / DAY_MS;
  if (age <= 30) return 'month';
  if (age <= 365) return 'year';
  if (age <= 365 * 3) return '3year';
  return 'old';
};
const freshLabel = (t, dateStr) => `更新: ${dateStr || ''}（${FRESH_LABEL[freshTier(t)]}）`;
/* 色の点（グループ見出し用。名称のすぐ左に置く） */
const freshDotHtml = (t, dateStr) => {
  const tier = freshTier(t) || 'old'; // 日時不明でも灰の点を常に出す
  const label = t ? freshLabel(t, dateStr) : '更新日時不明';
  return `<span class="fresh-dot fresh-${tier}" role="img" aria-label="${esc(label)}" title="${esc(label)}"></span>`;
};
/* 新着バッジ（データセット・リソース用。1ヶ月以内のみ、名称に空白を空けて右） */
const freshBadgeHtml = (t, dateStr) => freshDotHtml(t, dateStr); // 新着バッジは不要（色の点のみ）
const freshBadgeOfResource = (r) =>
  freshBadgeHtml(resourceTime(r), String((r || {}).last_modified || (r || {}).created || '').slice(0, 10));
/* データセットの最新更新（表示対象リソース優先、無ければ metadata_modified） */
const latestOfDataset = (ds) => {
  const resources = (ds.cfg && ds.cfg.resources) || [];
  const latestRes = resources.reduce((a, r) =>
    (resourceTime(r) > resourceTime(a) ? r : a), null);
  if (latestRes && resourceTime(latestRes)) {
    return { t: resourceTime(latestRes),
      dateStr: String(latestRes.last_modified || latestRes.created).slice(0, 10) };
  }
  return { t: parseTime(ds.meta.metadata_modified),
    dateStr: (ds.meta.metadata_modified || '').slice(0, 10) };
};
const freshDotOfDatasets = (list) => {
  let best = null;
  for (const ds of list) {
    const cur = latestOfDataset(ds);
    if (cur.t && (!best || cur.t > best.t)) best = cur;
  }
  return best ? freshDotHtml(best.t, best.dateStr) : freshDotHtml(0, '');
};

/* 自治体キー: 統合版はURLパス先頭（/<key>/）、個別版はhostname先頭から推定する */
const SITE_KEYS = ['himeji', 'aioi', 'oita', 'minato', 'manazuru', 'chino',
  'takamatsu', 'wakayama', 'sasebo', 'tamana'];
function siteKey() {
  const seg = location.pathname.split('/').filter(Boolean)[0] || '';
  if (SITE_KEYS.includes(seg)) return seg;
  return (location.hostname.split('.')[0] || '').split('-')[0];
}
/* GAイベント（gtag未読み込み・GAなしサイトでは何もしない） */
function gaEvent(name, datasetName) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, { municipality: siteKey(), dataset_name: datasetName });
  }
}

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
const BASEMAPS = { std: baseStd, pale: basePale, photo: basePhoto, osm: baseOsm };
/* 標準背景は淡色地図（伊藤さん決定 2026-12-16）。共有URLに背景指定（b=）があればそちらを優先 */
let currentBase = 'pale';
try {
  const b = new URLSearchParams(location.hash.replace(/^#/, '')).get('b');
  if (b && BASEMAPS[b]) currentBase = b;
} catch (e) { /* ハッシュ不正時は淡色 */ }
BASEMAPS[currentBase].addTo(map);
L.control.layers(
  { '地理院タイル（標準）': baseStd, '地理院タイル（淡色）': basePale, '地理院タイル（写真）': basePhoto, 'OpenStreetMap': baseOsm },
  null, { position: 'topright' }).addTo(map);
map.on('baselayerchange', (e) => {
  const hit = Object.entries(BASEMAPS).find(([, layer]) => layer === e.layer);
  if (hit) { currentBase = hit[0]; syncHash(); }
});
L.control.scale({ imperial: false }).addTo(map);

const LocateControl = L.Control.extend({
  options: { position: 'topright' },
  onAdd() {
    const btn = L.DomUtil.create('button', 'leaflet-bar leaflet-control locate-btn');
    btn.textContent = '現在地';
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
    .addTo(map);
});
map.on('locationerror', () => showStatus('現在地を取得できませんでした', true, 4000));

/* ---------- 状態 ---------- */
const datasets = new Map();   // title -> {meta, cfg}
const active = new Map();     // key -> {group, title, resName, catMap, catField, gj, filter}
const dataCache = new Map();  // key -> GeoJSON object
const loadingKeys = new Set();  // 読み込み中のレイヤー（二度押し防止）
const keyOf = (title, resId) => title + '::' + resId;

const statusEl = document.getElementById('loadStatus');
let statusTimer = null;
function showStatus(msg, autoHide, duration) {
  statusEl.hidden = !msg;
  if (msg) statusEl.textContent = msg;
  clearTimeout(statusTimer);
  if (msg && autoHide) statusTimer = setTimeout(() => { statusEl.hidden = true; }, duration || 2500);
}

/* ---------- ポップアップ ---------- */
function popupHtml(props, labelField, hideFields) {
  const fields = Array.isArray(labelField) ? labelField : (labelField ? [labelField] : []);
  const titleField = fields.find((f) => props[f]);
  const title = titleField ? props[titleField] : '';
  let html = title ? `<div class="popup-title">${esc(title)}</div>` : '';
  html += '<div class="popup-scroll"><table class="popup-table">';
  for (const [k, v] of Object.entries(props)) {
    if (v === null || v === undefined || v === '') continue;
    if (hideFields && hideFields.includes(k)) continue;  // configのpopupHide指定属性は表示しない
    const val = String(v);
    const cell = /^https?:\/\/\S+$/.test(val)
      ? `<a href="${esc(val)}" target="_blank" rel="noopener">${esc(val)}</a>` : esc(val);
    html += `<tr><th>${esc(k)}</th><td>${cell}</td></tr>`;
  }
  return html + '</table></div>';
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

/* 数値として読める値か（カンマ区切り文字列も可）。読めなければNaN */
function numValue(v) {
  if (typeof v === 'number') return isFinite(v) ? v : NaN;
  if (typeof v !== 'string') return NaN;
  const t = v.trim().replace(/,/g, '');
  return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? Number(t) : NaN;
}
/* 数値範囲で絞り込める属性を検出する（数値率が高く値に幅があるもの、上限4件） */
function detectNumFields(gj, catField) {
  const stats = new Map();
  const feats = (gj.features || []).slice(0, 2000);
  for (const f of feats) {
    for (const [k, v] of Object.entries(f.properties || {})) {
      if (k === catField || /^(id|code)$|コード|緯度|経度|(^|_)(lat|lng|lon|latitude|longitude)($|_)/i.test(k)) continue;
      if (v === null || v === undefined || v === '') continue;
      let st = stats.get(k);
      if (!st) { st = { total: 0, num: 0, vals: new Set() }; stats.set(k, st); }
      st.total++;
      const n = numValue(v);
      if (isFinite(n)) { st.num++; if (st.vals.size < 3) st.vals.add(n); }
    }
  }
  return [...stats.entries()]
    .filter(([, st]) => st.total >= 2 && st.num / st.total >= 0.8 && st.vals.size >= 2)
    .map(([k]) => k).slice(0, 4);
}
function passNumFilters(props, numFilters) {
  if (!numFilters) return true;
  for (const [field, range] of Object.entries(numFilters)) {
    if (range.min === null && range.max === null) continue;
    const n = numValue((props || {})[field]);
    if (!isFinite(n)) return false;
    if (range.min !== null && n < range.min) return false;
    if (range.max !== null && n > range.max) return false;
  }
  return true;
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

/* filter: null=全件 / Set=そのカテゴリ値だけ表示。numFiltersは数値範囲（AND）。
   paneName指定時は専用Paneに入れて重なり順を制御する。
   catMapは絞り込み前から引き継いで色を固定する */
function buildLayer(title, resName, gj, filter, prevCatMap, numFilters, paneName) {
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
  // ポップアップは不要。クリックした地物の属性は地図下部の属性パネルに出す
  const popupFn = (feature, layer) => {
    if (layer && layer.on) {
      layer.on('click', () => { highlightLayer(layer); showAttrPanel(feature && feature.properties); });
    }
  };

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
  if (numFilters) feats = feats.filter((f) => passNumFilters(f.properties, numFilters));
  const isPt = (f) => ['Point', 'MultiPoint'].includes(f.geometry.type);
  const points = feats.filter(isPt);
  const others = feats.filter((f) => !isPt(f));

  if (others.length) {
    group.addLayer(L.geoJSON(
      { type: 'FeatureCollection', features: others },
      { style: styleFn, onEachFeature: popupFn, pane: paneName }));
  }
  if (points.length) {
    const cluster = L.markerClusterGroup({ maxClusterRadius: 50, clusterPane: paneName });
    cluster.addLayer(L.geoJSON(
      { type: 'FeatureCollection', features: points },
      {
        pointToLayer(feature, latlng) {
          const icon = L.divIcon({
            className: 'dot-icon',
            html: `<span class="dot" style="background:${colorOf(feature.properties)}"></span>`,
            iconSize: [14, 14], iconAnchor: [7, 7]
          });
          return L.marker(latlng, { icon, pane: paneName });
        },
        onEachFeature: popupFn
      }));
    group.addLayer(cluster);
  }
  return { group, catMap, catField, shown: feats.length, total, excluded };
}

/* ---------- 地図データ取得（GeoJSON / FGB / SHP） ----------
   伊藤さん指示 2026-12-16「FGB、SHPのファイル形式を用意して」。
   FGB（FlatGeobuf）とSHP（シェープファイル。ZIP入り／単体.shp）も
   公開先ファイルを直接取得してブラウザでGeoJSONに変換し、既存の
   レイヤ表示・属性ポップアップ・絞り込み・GeoJSONダウンロードに乗せる。
   変換ライブラリは必要な時だけCDNから遅延読み込みする（通常表示では
   読み込まない）。データの複製・保存はしない。
   形式判定はリソースのformat（カタログAPI由来。configに無くてもよい）と
   URL拡張子の両方を見る。シェープファイルZIPは format=SHP／.shp.zip／
   名前にシェープ等の手がかりがあるZIP を対象とする（無関係なZIPは
   対象にしない）。 */
const FGB_CDN = 'https://unpkg.com/flatgeobuf@3.37.1/dist/flatgeobuf-geojson.min.js';
const JSZIP_CDN = 'https://unpkg.com/jszip@3.10.1/dist/jszip.min.js';
const SHAPEFILE_CDN = 'https://unpkg.com/shapefile@0.6.6/dist/shapefile.js';
/* CDNスクリプトの遅延読み込み（重複読み込み防止。preview.jsと同じ方式） */
const scriptCache = {};
function loadScriptOnce(url, check) {
  if (check()) return Promise.resolve();
  if (!scriptCache[url]) {
    scriptCache[url] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = url;
      s.onload = () => (check() ? resolve() : reject(new Error('変換ライブラリを読み込めませんでした')));
      s.onerror = () => { delete scriptCache[url]; reject(new Error('変換ライブラリを読み込めませんでした（通信環境を確認してください）')); };
      document.head.appendChild(s);
    });
  }
  return scriptCache[url];
}
/* 中継URL（proxy/data?url=…）の内側の実URLを取り出す（拡張子判定用） */
function unwrapProxyUrl(url) {
  const s = String(url || '');
  const m = s.match(/[?&]url=([^&]+)/);
  if (m && /(^|\/)proxy\/data(\?|$)/.test(s)) {
    try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; }
  }
  return s;
}
/* リソースの地図形式判定。戻り値 'fgb' / 'shp' / 'csv' / null（nullはGeoJSON扱い） */
function detectMapFormat(url, format, name) {
  const f = String(format || '').trim().toUpperCase().replace(/^\./, '');
  if (f === 'FGB' || f === 'FLATGEOBUF') return 'fgb';
  if (f === 'SHP' || f === 'SHAPE' || f === 'SHAPEFILE') return 'shp';
  if (f === 'CSV' || f === 'TSV') return 'csv';
  let path = unwrapProxyUrl(url).split(/[?#]/)[0];
  try { path = decodeURIComponent(path); } catch (e) { /* そのまま */ }
  path = path.toLowerCase();
  if (path.endsWith('.fgb')) return 'fgb';
  if (path.endsWith('.csv') || path.endsWith('.tsv')) return 'csv';
  if (path.endsWith('.shp') || path.endsWith('.shp.zip')) return 'shp';
  if (path.endsWith('.zip') &&
      /(shapefile|シェープ|(^|[^a-z])shp([^a-z]|$))/i.test(`${name || ''} ${path}`)) {
    return 'shp';
  }
  return null;
}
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
/* .cpg の文字コード名を TextDecoder のラベルへ。読めなければ null */
function encodingFromCpg(text) {
  const t = String(text || '').trim().toLowerCase().replace(/[\s_-]/g, '');
  if (!t) return null;
  if (t === 'utf8' || t === '65001') return 'utf-8';
  if (['shiftjis', 'sjis', 'cp932', 'ms932', 'windows31j', '932'].includes(t)) return 'shift_jis';
  if (t === 'eucjp' || t === '20932') return 'euc-jp';
  if (t === 'iso2022jp' || t === '50220' || t === '50221') return 'iso-2022-jp';
  return null;
}
/* 属性が文字化けしているか（置換文字やLatin-1範囲の文字が多い）。
   .cpg が無いShift_JISのDBF（国土数値情報等）を既定で読むとこうなる */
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
/* SHP→GeoJSON。isZip=true はZIP入りシェープファイル（.shp/.dbf/.prj/.cpgを
   同名で対にする。複数入っていれば統合し _shp に元ファイル名を付ける）、
   false は単体.shp（属性なしで図形のみ表示）。
   libsはテストでモック差し替え可能（既定は遅延読み込みした
   window.JSZip / window.shapefile） */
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
function convertShpProjected(features, prj, proj4lib) {
  const samples = shpSampleCoords(features, 200)
    .filter((c) => Number.isFinite(c[0]) && Number.isFinite(c[1]));
  if (!samples.length) return {};
  const projected = samples.some((c) => Math.abs(c[0]) > 180 || Math.abs(c[1]) > 90);
  if (!projected) return {};
  const cx = samples.reduce((s, c) => s + c[0], 0) / samples.length;
  const cy = samples.reduce((s, c) => s + c[1], 0) / samples.length;
  let convert = null;
  let note = '';
  if (Math.abs(cx) > 1000000 || Math.abs(cy) > 1000000) {
    const R = 6378137;
    convert = (x, y) => [(x / R) * 180 / Math.PI,
      (2 * Math.atan(Math.exp(y / R)) - Math.PI / 2) * 180 / Math.PI];
    note = 'Webメルカトル座標を緯度経度に変換して表示しています';
  } else {
    const proj4 = proj4lib || (typeof window !== 'undefined' && window.proj4);
    if (!proj4) return { unconvertible: true };
    const prjZone = shpPlaneZoneFromPrj(prj);
    const zones = prjZone ? [prjZone]
      : Array.from({ length: 19 }, (_, i) => i + 1);
    const center = (typeof SITE !== 'undefined' && Array.isArray(SITE.center))
      ? SITE.center : null;
    let best = null;
    for (const zone of zones) {
      const origin = PLANE_ZONE_ORIGINS[zone];
      const def = `+proj=tmerc +lat_0=${origin[0]} +lon_0=${origin[1]} ` +
        '+k=0.9999 +x_0=0 +y_0=0 +ellps=GRS80 +units=m +no_defs';
      let inv;
      try { inv = proj4(def).inverse; } catch (e) { continue; }
      // 通常はx=東・y=北。x=北・y=東で格納されたSHPも候補にする
      for (const swapped of [false, true]) {
        let ll;
        try { ll = swapped ? inv([cy, cx]) : inv([cx, cy]); } catch (e) { continue; }
        const [lon, lat] = ll;
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
        if (lat < 18 || lat > 46.5 || lon < 122 || lon > 154.5) continue;
        const d = center
          ? (lat - center[0]) ** 2 +
            ((lon - center[1]) * Math.cos(center[0] * Math.PI / 180)) ** 2
          : (lat - origin[0]) ** 2 + (lon - origin[1]) ** 2;
        if (!best || d < best.d) best = { zone, swapped, inv, d, lat, lon };
      }
    }
    if (!best || (center && best.d > 64)) return { unconvertible: true };
    const inv = best.inv;
    const swapped = best.swapped;
    convert = swapped ? (x, y) => inv([y, x]) : (x, y) => inv([x, y]);
    note = `平面直角座標系${best.zone}系を緯度経度に変換して表示しています` +
      (prjZone ? '' : '（系は位置から推定）');
  }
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
  return { note };
}
async function shpToGeoJson(buf, isZip, libs) {
  const JSZipLib = (libs && libs.JSZip) || window.JSZip;
  const shapefileLib = (libs && libs.shapefile) || window.shapefile;
  if (!shapefileLib) throw new Error('シェープファイル変換ライブラリが読み込まれていません');
  if (!isZip) {
    const features = await readShapefileFeatures(buf, null, null, shapefileLib);
    const conv = convertShpProjected(features, null, libs && libs.proj4);
    return { type: 'FeatureCollection', features,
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
  const crsNotes = [];
  let mapUnavailable = false;
  for (const shpEntry of shpEntries) {
    const prjEntry = sibling(shpEntry.name, '.prj');
    const prjText = prjEntry ? await prjEntry.async('string') : null;
    const shpBuf = await shpEntry.async('arraybuffer');
    const dbfEntry = sibling(shpEntry.name, '.dbf');
    const dbfBuf = dbfEntry ? await dbfEntry.async('arraybuffer') : null;
    let encoding = null;
    const cpgEntry = sibling(shpEntry.name, '.cpg');
    if (cpgEntry) encoding = encodingFromCpg(await cpgEntry.async('string'));
    // DBFヘッダの言語ドライバID 0x13 は日本語Shift_JIS
    if (!encoding && dbfBuf && new Uint8Array(dbfBuf)[29] === 0x13) encoding = 'shift_jis';
    let feats = await readShapefileFeatures(shpBuf, dbfBuf, encoding, shapefileLib);
    if (!encoding && dbfBuf && looksMojibake(feats)) {
      // .cpg 無しで文字化けする場合はShift_JISで読み直す
      const retry = await readShapefileFeatures(shpBuf, dbfBuf, 'shift_jis', shapefileLib);
      if (!looksMojibake(retry)) feats = retry;
    }
    const conv = convertShpProjected(feats, prjText, libs && libs.proj4);
    if (conv.note && !crsNotes.includes(conv.note)) crsNotes.push(conv.note);
    if (conv.unconvertible) mapUnavailable = true;
    for (const feat of feats) {
      if (shpEntries.length > 1) {
        feat.properties = { ...(feat.properties || {}),
          _shp: shpEntry.name.split('/').pop() };
      }
      features.push(feat);
    }
  }
  return { type: 'FeatureCollection', features,
    crsNote: crsNotes.join('。'), mapUnavailable };
}
/* ---------- 座標付きCSV→GeoJSON（伊藤さん指示 2026-12-16） ----------
   configに登録されたCSVリソースをレイヤ表示できるようにする。
   座標列・座標系の自動判別はプレビュー（common/preview.js）と同じ基準。
   手動設定はプレビュー側で行う（マップ側は自動判別のみ。
   判別できないCSVはエラー案内を出す）。全CSVを自動で一覧に載せることは
   しない（一覧はconfigのキュレーションを維持する） */
const PROJ4_CDN = 'https://unpkg.com/proj4@2.11.0/dist/proj4.js';
const PLANE_ZONE_ORIGINS = [
  null,
  [33, 129.5], [33, 131], [36, 132 + 10 / 60], [33, 133.5],
  [36, 134 + 20 / 60], [36, 136], [36, 137 + 10 / 60], [36, 138.5],
  [36, 139 + 50 / 60], [40, 140 + 50 / 60], [44, 140.25], [44, 142.25],
  [44, 144.25], [26, 142], [26, 127.5], [26, 124], [26, 131],
  [20, 136], [26, 154],
];
function parseCoordValue(s) {
  if (s == null) return NaN;
  const t = String(s).trim()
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
function parseCsvRows(text) {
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
  return { count: vals.length, ratio: total ? vals.length / total : 0,
    median: sorted[Math.floor(sorted.length / 2)] };
}
const normalizeHeader = (s) => String(s || '').trim().toLowerCase()
  .replace(/[\s　_\-()（）\[\]【】]/g, '');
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
function guessUtmZone() {
  const c = SITE.center;
  if (!Array.isArray(c)) return 54;
  return Math.min(56, Math.max(51, Math.floor((c[1] + 180) / 6) + 1));
}
function inferCrs(vStats, hStats) {
  const v = vStats.median; const h = hStats.median;
  const inLat = (x) => x >= -90 && x <= 90;
  const inLon = (x) => x >= -180 && x <= 180;
  if (inLat(v) && inLon(h) && Math.abs(v) > 1 && Math.abs(h) > 1) {
    return { crs: 'wgs84', zone: null, swapped: false };
  }
  if (inLat(h) && inLon(v) && Math.abs(v) > 90) {
    return { crs: 'wgs84', zone: null, swapped: true };
  }
  // UTM：横=東距(10万〜90万)・縦=北距(100万〜950万)。X/Y表記で
  // X=東・Y=北の順に並んでいる場合は入れ替える
  if (h >= 100000 && h <= 900000 && v >= 1000000 && v <= 9500000) {
    return { crs: 'utm', zone: guessUtmZone(), swapped: false };
  }
  if (v >= 100000 && v <= 900000 && h >= 1000000 && h <= 9500000) {
    return { crs: 'utm', zone: guessUtmZone(), swapped: true };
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
        if (normalizeHeader(header[i]) === name) return i;
      }
    }
    for (const name of names) {
      if (name.length < 2) continue;
      for (let i = 0; i < colCount; i++) {
        if (i === exclude || !usable(i)) continue;
        if (normalizeHeader(header[i]).includes(name)) return i;
      }
    }
    return -1;
  };
  let vCol = findByName(['緯度', '北緯', 'lat', 'latitude', '縦座標'], -1);
  let hCol = findByName(['経度', '東経', 'lon', 'lng', 'long', 'longitude', '横座標'], vCol);
  if (vCol < 0 || hCol < 0) {
    // X/Y表記：平面直角はX=北・Y=東、UTM・Webメルカトル・緯度経度はX=東・Y=北
    const xCol = findByName(['x座標', 'x'], -1);
    const yCol = findByName(['y座標', 'y'], xCol);
    if (xCol >= 0 && yCol >= 0) {
      const infXY = inferCrs(stats[xCol], stats[yCol]);
      const infYX = inferCrs(stats[yCol], stats[xCol]);
      if (infXY && infXY.crs === 'plane') {
        return { vCol: xCol, hCol: yCol, crs: 'plane', zone: infXY.zone };
      }
      if (infYX) {
        return infYX.swapped
          ? { vCol: xCol, hCol: yCol, crs: infYX.crs, zone: infYX.zone }
          : { vCol: yCol, hCol: xCol, crs: infYX.crs, zone: infYX.zone };
      }
      if (infXY) return { vCol: xCol, hCol: yCol, crs: infXY.crs, zone: infXY.zone };
      return { vCol: xCol, hCol: yCol, crs: 'plane', zone: guessPlaneZone() };
    }
  }
  if (vCol >= 0 && hCol >= 0) {
    const inf = inferCrs(stats[vCol], stats[hCol]);
    if (inf) {
      if (inf.swapped) [vCol, hCol] = [hCol, vCol];
      return { vCol, hCol, crs: inf.crs, zone: inf.zone };
    }
    return { vCol, hCol, crs: 'wgs84', zone: null };
  }
  for (let i = 0; i < colCount; i++) {
    if (!usable(i)) continue;
    const v = stats[i].median;
    if (!(v >= 20 && v <= 46)) continue;
    for (let j = 0; j < colCount; j++) {
      if (j === i || !usable(j)) continue;
      const h = stats[j].median;
      if (h >= 122 && h <= 154) return { vCol: i, hCol: j, crs: 'wgs84', zone: null };
    }
  }
  return null;
}
function convertCoord(v, h, crs, zone, proj4lib) {
  if (!Number.isFinite(v) || !Number.isFinite(h)) return null;
  if (crs === 'wgs84') {
    return (v >= -90 && v <= 90 && h >= -180 && h <= 180) ? [v, h] : null;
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
  } else if (crs === 'utm') {
    def = `+proj=utm +zone=${zone || 54} +ellps=WGS84 +units=m +no_defs`;
  } else return null;
  try {
    const [lon, lat] = proj4(def).inverse([h, v]);
    return (Number.isFinite(lat) && Number.isFinite(lon) &&
      Math.abs(lat) <= 90 && Math.abs(lon) <= 180) ? [lat, lon] : null;
  } catch (e) {
    return null;
  }
}
/* CSV→GeoJSON（点）。座標列を自動判別できない場合はエラー案内 */
function csvToGeoJson(text, proj4lib) {
  const rows = parseCsvRows(text);
  const coord = detectCoordColumns(rows);
  if (!coord) {
    throw new Error('CSVの座標列を自動判別できませんでした' +
      '（カタログのプレビュー画面で列と座標系を設定して確認できます）');
  }
  const header = rows[0] || [];
  const features = [];
  for (let i = 1; i < rows.length; i++) {
    const ll = convertCoord(
      parseCoordValue(rows[i] && rows[i][coord.vCol]),
      parseCoordValue(rows[i] && rows[i][coord.hCol]),
      coord.crs, coord.zone, proj4lib);
    if (!ll) continue;
    const props = {};
    header.forEach((name, j) => {
      const key = String(name || '').trim() || ('列' + (j + 1));
      if (rows[i] && rows[i][j] !== '' && rows[i][j] != null) props[key] = rows[i][j];
    });
    features.push({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [ll[1], ll[0]] },
      properties: props,
    });
  }
  if (!features.length) {
    throw new Error('CSVの座標として読み取れる行がありませんでした' +
      '（カタログのプレビュー画面で列と座標系を設定して確認できます）');
  }
  return { type: 'FeatureCollection', features };
}


/* Webメルカトル（EPSG:3857）座標のGeoJSONを緯度経度へ変換する。
   ArcGIS HubダウンロードGeoJSONが3857で出る自治体（渋谷区で実測）があり、
   そのままでは座標不正として全地物が除外され地図に出なかった。
   crs表記か座標値（絶対値100万超）で判定し、該当時のみ変換する */
function convertWebMercatorGeoJson(gj) {
  const crsName = String((gj && gj.crs && gj.crs.properties && gj.crs.properties.name) || '');
  const sample = shpSampleCoords(gj.features || [], 20);
  const mercator = /3857|900913/.test(crsName)
    || sample.some((c) => Math.abs(c[0]) > 1000000 || Math.abs(c[1]) > 1000000);
  if (!mercator) return gj;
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
  return { ...gj, crs: { type: 'name', properties: { name: 'EPSG:4326' } },
    features: (gj.features || []).map((f) => ({ ...f, geometry: convGeom(f.geometry) })) };
}

/* 地図データ取得。GeoJSONはUTF-8 BOM付きやShift_JISがあり得るため
   文字コードを判定して読む。FGB/SHPは全体を取得して変換する
   （サイズ警告は表示前の確認ダイアログで既存仕組みに乗る） */
async function fetchGeoJson(url, format, name) {
  const kind = detectMapFormat(url, format, name);
  // 取得と変換ライブラリの遅延読み込みを並行させる
  const libPromise = kind === 'fgb'
    ? loadScriptOnce(FGB_CDN, () => !!window.flatgeobuf)
    : kind === 'shp'
      ? Promise.all([
          loadScriptOnce(SHAPEFILE_CDN, () => !!window.shapefile),
          loadScriptOnce(JSZIP_CDN, () => !!window.JSZip),
        ])
      : Promise.resolve();
  const resp = await fetch(url);
  if (!resp.ok) throw new Error('HTTP ' + resp.status);
  const buf = await resp.arrayBuffer();
  if (kind === 'fgb') {
    await libPromise;
    return fgbToGeoJson(buf);
  }
  if (kind === 'shp') {
    await libPromise;
    const head = new Uint8Array(buf.slice(0, 2));
    const isZip = head[0] === 0x50 && head[1] === 0x4B; // 'PK'
    let gj = await shpToGeoJson(buf, isZip);
    if (gj.mapUnavailable && !window.proj4) {
      // 平面直角等の投影座標系だった場合だけproj4を読み込んで変換し直す
      await loadScriptOnce(PROJ4_CDN, () => !!window.proj4).catch(() => null);
      if (window.proj4) gj = await shpToGeoJson(buf, isZip);
    }
    if (gj.mapUnavailable) {
      throw new Error('経緯度座標系ではないため地図表示できません' +
        '（投影座標系の変換に失敗しました。カタログのプレビューで属性を確認できます）');
    }
    return gj;
  }
  let text;
  try {
    text = new TextDecoder('utf-8', { fatal: true }).decode(buf);
  } catch (e) {
    text = new TextDecoder('shift_jis').decode(buf);
  }
  text = text.replace(/^\uFEFF/, '');
  if (kind === 'csv') {
    // 平面直角・UTMの変換にproj4jsが要る場合だけ遅延読み込みする
    const rows = parseCsvRows(text);
    const coord = detectCoordColumns(rows);
    if (coord && (coord.crs === 'plane' || coord.crs === 'utm')) {
      await loadScriptOnce(PROJ4_CDN, () => !!window.proj4);
    }
    return csvToGeoJson(text);
  }
  const gj = JSON.parse(text);
  if (!gj || gj.type !== 'FeatureCollection') throw new Error('GeoJSON形式ではありません');
  return convertWebMercatorGeoJson(gj);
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
/* 一覧カードのハイライトと左の「表示／表示中」ボタンを表示状態に合わせる */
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
/* 重なり順: activeの並び順（下→上）をPaneのzIndexに反映する */
let paneSeq = 0;
function applyLayerOrder() {
  let i = 0;
  for (const cur of active.values()) {
    const pane = cur.pane && map.getPane(cur.pane);
    if (pane) pane.style.zIndex = String(410 + i * 2);
    i++;
  }
}
/* レイヤ欄の上下ボタン: dir=+1で前面へ、-1で背面へ。URLのl=順序にも反映される */
function moveLayer(key, dir) {
  const entries = [...active.entries()];
  const idx = entries.findIndex(([k]) => k === key);
  const to = idx + dir;
  if (idx < 0 || to < 0 || to >= entries.length) return;
  [entries[idx], entries[to]] = [entries[to], entries[idx]];
  active.clear();
  for (const [k, v] of entries) active.set(k, v);
  applyLayerOrder();
  renderLayers(); renderChips(); syncHash();
}
function setLayerVisible(key, visible) {
  const cur = active.get(key);
  if (!cur || cur.visible === visible) return;
  cur.visible = visible;
  if (visible) { cur.group.addTo(map); applyLayerOrder(); gaEvent('layer_show', cur.title); }
  else { clearSelection(); map.removeLayer(cur.group); }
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
      gj = await fetchGeoJson(opts.url, opts.format, resName);
      const crsName = gj.crs && gj.crs.properties && gj.crs.properties.name;
      // CRS84 / WGS84 / EPSG:4326 / EPSG:4612（JGD2011経緯度）/ EPSG:6668 を経緯度として扱う
      if (crsName && !/CRS84|EPSG:{0,2}(4326|4612|6668)|WGS ?84/i.test(crsName)) {
        throw new Error('経緯度座標系ではないため表示できません（' + crsName + '）');
      }
      dataCache.set(key, gj);
    }
    const pane = 'layerPane' + (++paneSeq);
    if (!map.getPane(pane)) map.createPane(pane);
    const { group, catMap, catField, shown, total, excluded } = buildLayer(title, resName, gj, null, null, null, pane);
    group.addTo(map);
    active.set(key, { group, title, resName, catMap, catField, gj, filter: null,
      numFilters: {}, numFields: detectNumFields(gj, catField), pane,
      shown, total, excluded, visible: true });
    applyLayerOrder();
    gaEvent('layer_show', title);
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

/* 絞り込み（区分＋数値範囲、AND）を反映してレイヤーを作り直す */
function rebuildLayer(cur) {
  clearSelection();
  if (cur.visible) map.removeLayer(cur.group);
  const built = buildLayer(cur.title, cur.resName, cur.gj, cur.filter, cur.catMap, cur.numFilters, cur.pane);
  cur.group = built.group;
  cur.shown = built.shown;
  if (cur.visible) cur.group.addTo(map);
  applyLayerOrder();
  renderLayers();
}
function hasNumFilter(cur) {
  return Object.values(cur.numFilters || {}).some((r) => r.min !== null || r.max !== null);
}

/* 属性絞り込み: レイヤの値をクリックでその区分だけ表示（複数選択可、全解除で全件） */
function toggleCatFilter(key, value) {
  const cur = active.get(key);
  if (!cur || !cur.catField) return;
  const filter = cur.filter ? new Set(cur.filter) : new Set();
  if (filter.has(value)) filter.delete(value); else filter.add(value);
  cur.filter = filter.size ? filter : null;
  rebuildLayer(cur);
}
/* 数値範囲の絞り込み（最小／最大、空欄は無制限） */
function setNumFilter(key, field, bound, raw) {
  const cur = active.get(key);
  if (!cur) return;
  const range = cur.numFilters[field] || { min: null, max: null };
  const n = raw === '' ? null : Number(raw);
  range[bound] = (n === null || isFinite(n)) ? n : null;
  if (range.min === null && range.max === null) delete cur.numFilters[field];
  else cur.numFilters[field] = range;
  rebuildLayer(cur);
}

/* レイヤーを完全に削除する（レイヤ・チップから消え、カードのハイライトも外れる） */
function removeLayerByKey(key) {
  const cur = active.get(key);
  if (!cur) return;
  clearSelection();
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
    const swatch = document.createElement('span');
    swatch.className = 'chip-swatch';
    swatch.setAttribute('aria-hidden', 'true');
    const chipColors = cur.catMap && cur.catMap.size ? [...cur.catMap.values()].slice(0, 4)
      : [((window.DATASET_CONFIG || {})[cur.title] || {}).baseColor || '#0072B2'];
    swatch.style.background = chipColors.length > 1
      ? `linear-gradient(90deg, ${chipColors.map((c, i) =>
          `${c} ${i * 100 / chipColors.length}%, ${c} ${(i + 1) * 100 / chipColors.length}%`).join(', ')})`
      : chipColors[0];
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
    chip.append(swatch, nameBtn, xBtn);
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
  // レイヤ欄は前面（上）にあるものから並べる。active自体は下→上の順
  const ordered = [...active.entries()].reverse();
  ordered.forEach(([key, cur], pos) => {
    const box = document.createElement('div');
    box.className = 'layer-item' + (cur.visible ? '' : ' layer-hidden');
    const label = cur.title === cur.resName ? cur.title : `${cur.title}／${cur.resName}`;
    const total = cur.total ?? (cur.gj.features || []).length;
    const validTotal = total - (cur.excluded || 0);
    const countNote = (!cur.visible ? '非表示中／' : '') + ((cur.filter || hasNumFilter(cur))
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
        ((cur.filter || hasNumFilter(cur)) ? '<button type="button" class="cat-clear">絞り込みを解除（全件表示）</button>' : '');
    } else {
      const cfg = (window.DATASET_CONFIG || {})[cur.title] || {};
      cats = `<div class="cat-row"><span class="swatch dot" style="background:${esc(cfg.baseColor || '#0072B2')}"></span>${esc(cur.resName)}</div>` +
        (hasNumFilter(cur) ? '<button type="button" class="cat-clear">絞り込みを解除（全件表示）</button>' : '');
    }
    // 数値属性の範囲絞り込み（区分フィルタとAND）
    let numRows = '';
    if (cur.numFields && cur.numFields.length) {
      numRows = cur.numFields.map((field) => {
        const r = cur.numFilters[field] || { min: null, max: null };
        return `<div class="num-filter"><span class="num-field">${esc(field)}</span>` +
          `<input type="number" inputmode="decimal" data-num-field="${esc(field)}" data-bound="min" ` +
          `placeholder="最小" aria-label="${esc(field)}の最小値" value="${r.min === null ? '' : r.min}">` +
          `<span aria-hidden="true">〜</span>` +
          `<input type="number" inputmode="decimal" data-num-field="${esc(field)}" data-bound="max" ` +
          `placeholder="最大" aria-label="${esc(field)}の最大値" value="${r.max === null ? '' : r.max}"></div>`;
      }).join('');
    }
    box.innerHTML = `
      <div class="layer-head">
      <button type="button" class="eye-toggle layer-eye"></button>
      <span class="layer-name">${esc(label)}</span>
      <button type="button" class="layer-move" data-dir="1" title="前面へ移動" aria-label="${esc(label)}を前面へ移動" ${pos === 0 ? 'disabled' : ''}>↑</button>
      <button type="button" class="layer-move" data-dir="-1" title="背面へ移動" aria-label="${esc(label)}を背面へ移動" ${pos === ordered.length - 1 ? 'disabled' : ''}>↓</button>
      <button type="button" class="layer-remove">削除</button></div>
      <p class="layer-count">${esc(countNote)}</p>
      ${cats}
      ${numRows}`;
    const layerEye = box.querySelector('.layer-eye');
    setEyeState(layerEye, cur.visible, label);
    layerEye.addEventListener('click', () => setLayerVisible(key, !cur.visible));
    box.querySelector('.layer-remove').addEventListener('click', () => removeLayerByKey(key));
    box.querySelectorAll('.cat-row[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => toggleCatFilter(key, btn.dataset.cat));
    });
    box.querySelectorAll('.layer-move').forEach((btn) => {
      btn.addEventListener('click', () => moveLayer(key, Number(btn.dataset.dir)));
    });
    box.querySelectorAll('input[data-num-field]').forEach((input) => {
      input.addEventListener('change', () =>
        setNumFilter(key, input.dataset.numField, input.dataset.bound, input.value.trim()));
    });
    const clearBtn = box.querySelector('.cat-clear');
    if (clearBtn) clearBtn.addEventListener('click', () => {
      cur.filter = null;
      cur.numFilters = {};
      rebuildLayer(cur);
    });
    layerListEl.appendChild(box);
  });
}

/* ---------- URL共有（ハッシュ） ---------- */
function syncHash() {
  const c = map.getCenter(); const z = map.getZoom();
  const layers = [...active.entries()].filter(([, cur]) => cur.visible)
    .map(([key]) => encodeURIComponent(key)).join(',');
  try {
    history.replaceState(null, '', `#m=${c.lat.toFixed(5)},${c.lng.toFixed(5)},${z}&l=${layers}&b=${currentBase}`);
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

/* クリックした地物の属性表示（ポップアップではなく地図下部のパネル） */
function showAttrPanel(props) {
  const panel = document.getElementById('attrPanel');
  const body = document.getElementById('attrPanelBody');
  if (!panel || !body) return;
  const entries = Object.entries(props || {})
    .filter(([, v]) => v !== null && v !== undefined && v !== '');
  body.innerHTML = entries.length
    ? '<table class="attr-panel-table"><tbody>' + entries.map(([k, v]) =>
        `<tr><th>${esc(k)}</th><td>${esc(typeof v === 'object' ? JSON.stringify(v) : String(v))}</td></tr>`
      ).join('') + '</tbody></table>'
    : '<p>属性はありません。</p>';
  panel.hidden = false;
}
document.getElementById('attrPanelClose')?.addEventListener('click', () => {
  document.getElementById('attrPanel').hidden = true;
  clearSelection();
});

/* ---------- データセット一覧UI ---------- */
const listEl = document.getElementById('datasetList');
function datasetCard(ds) {
  const { meta, cfg } = ds;
  const card = document.createElement('div');
  card.className = 'dataset-card';
  card.dataset.title = meta.title;
  const resources = cfg.resources || [];
  const latestRes = resources.reduce((a, r) =>
    (resourceTime(r) > resourceTime(a) ? r : a), null);
  const updated = (latestRes && resourceTime(latestRes))
    ? String(latestRes.last_modified || latestRes.created).slice(0, 10)
    : (meta.metadata_modified || '').slice(0, 10);
  const freshBadge = (latestRes && resourceTime(latestRes))
    ? freshBadgeOfResource(latestRes)
    : freshBadgeHtml(parseTime(meta.metadata_modified), updated);
  const org = (meta.organization && meta.organization.title) || SITE.orgName || '';
  // 名前の左の「表示」ボタン（またはタイトルクリック）でレイヤに追加／表示切替する。
  // 目のマークはレイヤ欄だけに置くため、一覧には付けない。
  const toggleAttrs = (r, resName) => `data-key="${esc(keyOf(meta.title, r.id))}" data-title="${esc(meta.title)}" data-res="${esc(resName)}" data-url="${esc(r.url || '')}" data-format="${esc(r.format || '')}" data-size="${r.size || 0}"`;
  const toggleBtn = (r, resName, labelHtml) =>
    `<button type="button" class="ds-toggle ds-name" ${toggleAttrs(r, resName)} aria-pressed="false" title="表示する">${labelHtml}</button>`;
  const showBtn = (r, resName) =>
    `<button type="button" class="ds-show" ${toggleAttrs(r, resName)} aria-pressed="false" aria-label="${esc(resName)}を表示する" title="レイヤに追加して表示する">表示</button>`;
  let head = '';
  if (resources.length === 1) {
    head = `<div class="ds-title"><span class="fresh-left">${freshBadge}</span>${showBtn(resources[0], meta.title)}${toggleBtn(resources[0], meta.title, esc(meta.title))}</div>`;
  } else {
    head = `<div class="ds-title ds-title-multi"><span class="fresh-left">${freshBadge}</span><span>${esc(meta.title)}<span class="badge">${resources.length}ファイル</span></span></div>
      <div class="resource-list">${resources.map(r =>
        `<div class="resource-item"><span class="fresh-left">${freshBadgeOfResource(r)}</span>${showBtn(r, r.name)}${toggleBtn(r, r.name, esc(r.name))}<span class="rsize">${fmtSize(r.size)}</span></div>`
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
      { url: btn.dataset.url, format: btn.dataset.format || '',
        size: Number(btn.dataset.size || 0) }, btn));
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
  head.innerHTML = `<span class="group-arrow">${collapsed ? '▶' : '▼'}</span>${freshDotOfDatasets(list)}<span class="group-label">${esc(label)}</span><span class="group-count">${list.length}件</span>`;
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
    feats = feats.filter((f) => passNumFilters(f.properties, cur.numFilters));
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
      gj = await fetchGeoJson(r.url, r.format, r.name);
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
  gaEvent('download', title);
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
let setSheetStage = null; // ボトムシート側で実体を入れる
document.getElementById('searchBox').addEventListener('focus', () => {
  if (setSheetStage && window.matchMedia('(max-width: 768px)').matches) setSheetStage('full');
});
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
      return { ...cfg, resources: [{ ...base, id: latest.id, name: latest.name, format: latest.format || base.format || '', url: proxyDataUrl(latest.url), size: 0, last_modified: latest.last_modified, created: latest.created }] };
    }
  }
  const resources = (cfg.resources || []).map((r) => {
    // 名前一致のフォールバックでは地図形式（GeoJSON/FGB/SHP）を優先する。
    // formatはカタログAPI側の値を引き継ぎ、FGB/SHP判定に使う
    // （configにformatが無くてもURL拡張子でも判定できる）
    const hit = fresh.find((f) => f.id === r.id)
      || fresh.find((f) => f.name === r.name &&
          ['GEOJSON', 'FGB', 'FLATGEOBUF', 'SHP', 'SHAPE', 'SHAPEFILE']
            .includes((f.format || '').toUpperCase()))
      || fresh.find((f) => f.name === r.name);
    if (!hit) return { ...r, url: proxyDataUrl(r.url) };
    // サイトによってはカタログのsizeが実バイト数でないため、実測した設定値を維持する
    const size = SITE.keepConfigSize ? r.size : (hit.size ?? r.size);
    return { ...r, id: hit.id || r.id, format: hit.format || r.format || '', url: proxyDataUrl(hit.url || r.url), size, last_modified: hit.last_modified, created: hit.created };
  });
  return { ...cfg, resources };
}

/* dataeye系カタログ（ckan_api）の互換正規化: name/idが数値、ライセンスは
   リソース単位の resource_license_id に入る。表示用に文字列化・補完する */
const LICENSE_LABELS = {
  'cc-by4_0': 'CC BY 4.0', 'cc-by': 'CC BY', 'cc-by2_1': 'CC BY 2.1 JP',
  'CC-BY-SA': 'CC BY-SA', 'cc-zero': 'CC0', pdl: 'PDL1.0（公共データ利用規約）',
  gov: '政府標準利用規約', 'other-open': 'その他（オープンライセンス）',
  'other-pd': 'Public Domain', 'other-closed': 'その他（非オープンライセンス）',
};
function normalizeDataset(ds) {
  /* シラサギ系カタログ（静岡県オープンデータ等、/api/package_search）互換:
     titleが無くnameが名称、組織はgroups、ライセンスはリソース単位 */
  if (!ds.title && ds.name && Array.isArray(ds.groups)) {
    ds.title = ds.name;
    ds.name = String(ds.uuid || ds.id || '');
    ds.notes = ds.text || '';
    ds.metadata_modified = ds.updated || '';
    ds.metadata_created = ds.created || '';
    ds.official_url = ds.url || '';
    const g = ds.groups[0] || {};
    /* 複数グループ所属（県部局＋市町等）があるため全グループ名を保持し、
       orgMatchesはどれか一致で判定する */
    ds.organization = { id: g.name || '', name: g.name || '', title: g.name || '',
      names: ds.groups.map((x) => x.name || '') };
    for (const r of ds.resources || []) {
      r.last_modified = r.updated || r.last_modified || '';
      if (!r.description && r.text) r.description = r.text;
      if (r.download_url) r.url = r.download_url;
      /* harp（北海道）の一部リソースはdownload_urlが無くoriginai_urlのみ */
      if (!r.url && r.originai_url) r.url = r.originai_url;
      if (r.license && r.license.uid) r.resource_license_id = r.license.uid;
    }
    const licNames = [...new Set((ds.resources || [])
      .map((r) => (r.license && r.license.name) || (r.license_id === 1 ? '表示（CC BY）' : '')).filter(Boolean))];
    if (licNames.length) ds.license_title = licNames.join(' / ');
  }
  /* DCATカタログ（東三河オープンデータ data.json）互換:
     publisherが組織、distributionがリソース、licenseはURL */
  if (Array.isArray(ds.distribution) && ds.publisher) {
    ds.name = String(ds.identifier || '');
    ds.notes = String(ds.description || '').replace(/<[^>]+>/g, '');
    ds.metadata_modified = ds.modified || '';
    ds.metadata_created = (ds.issued && ds.issued !== '1970-01-01') ? ds.issued : '';
    const pub = (ds.publisher && ds.publisher.name) || '';
    ds.organization = { id: pub, name: pub, title: pub, names: [pub] };
    ds.resources = ds.distribution.map((r, i) => ({
      id: ds.name + '-' + i,
      name: r.title || ds.title || '',
      description: String(r.description || '').replace(/<[^>]+>/g, ''),
      format: String(r.format || '').trim(),
      url: r.downloadURL || r.accessURL || '',
      size: Number(r.byteSize) || 0,
      last_modified: r.modified || ds.modified || '',
      created: '',
    })).filter((r) => r.url);
    if (ds.license) {
      ds.license_url = ds.license;
      const m = String(ds.license).match(/licenses\/([a-z-]+)\/([0-9.]+)/)
        || String(ds.license).match(/publicdomain\/(zero)\/([0-9.]+)/);
      ds.license_title = m ? (m[1] === 'zero' ? 'CC0 ' + m[2]
        : 'CC ' + m[1].toUpperCase() + ' ' + m[2]) : ds.license;
    }
  }
  /* ArcGIS Hubカタログ（双葉町・柏崎市等、/api/search/v1/collections/dataset/items）互換:
     propertiesがデータセット本体、リソースはHubダウンロードAPI（GeoJSON/CSV/SHP）。
     レイヤIDは検索結果に無いため、実測した対応表 SITE.arcgisLayers で補う（既定0）。
     HubのGeoJSON生成が使えない自治体は SITE.arcgisQuery でFeatureServer直接クエリを使う */
  if (ds.type && ds.owner && /arcgis\/rest\/services\//.test(ds.url || '') && ds.id) {
    const arcId = String(ds.id);
    const layer = (SITE.arcgisLayers && SITE.arcgisLayers[arcId] != null)
      ? SITE.arcgisLayers[arcId] : 0;
    let origin = '';
    try { origin = new URL(SITE.catalogDatasetUrl || '').origin; } catch (e) {}
    const dl = (fmt) => `${origin}/api/download/v1/items/${arcId}/${fmt}?layers=${layer}`;
    const iso = (ms) => (ms ? new Date(ms).toISOString() : '');
    ds.name = arcId;
    ds.notes = String(ds.description || ds.snippet || '').replace(/<[^>]+>/g, '');
    ds.metadata_modified = iso(ds.modified);
    ds.metadata_created = iso(ds.created);
    ds.official_url = SITE.catalogDatasetUrl ? SITE.catalogDatasetUrl + arcId : '';
    const org = ds.source || SITE.orgName || '';
    ds.organization = { id: org, name: org, title: org, names: [org] };
    const licInfo = String(ds.licenseInfo || '').replace(/<[^>]+>/g, '').trim();
    ds.license_title = (licInfo && licInfo.length <= 40) ? licInfo
      : String(ds.license || '').replace(/-/g, ' ');
    const geoUrl = SITE.arcgisQuery
      ? `${ds.url}/${layer}/query?where=1%3D1&outFields=*&outSR=4326&f=geojson`
      : dl('geojson');
    ds.resources = [
      { id: arcId + '-geojson', name: ds.title || '', description: '', format: 'GeoJSON',
        url: geoUrl, size: 0, last_modified: ds.metadata_modified, created: ds.metadata_created },
      { id: arcId + '-csv', name: ds.title || '', description: '', format: 'CSV',
        url: dl('csv'), size: 0, last_modified: ds.metadata_modified, created: ds.metadata_created },
      { id: arcId + '-shp', name: ds.title || '', description: '', format: 'SHP',
        url: dl('shapefile'), size: 0, last_modified: ds.metadata_modified, created: ds.metadata_created },
    ];
  }
  if (ds.name != null) ds.name = String(ds.name);
  if (!ds.license_title) {
    const ids = [...new Set((ds.resources || [])
      .map((r) => r.resource_license_id).filter(Boolean))];
    if (ids.length) ds.license_title = ids.map((i) => LICENSE_LABELS[i] || i).join(' / ');
  }
  return ds;
}
const orgMatches = (d) => {
  if (SITE.orgId != null) {
    const o = d.organization || {};
    const ids = (Array.isArray(SITE.orgId) ? SITE.orgId : [SITE.orgId]).map(String);
    return ids.includes(String(o.id)) || ids.includes(String(o.name))
      || (o.names || []).some((n) => ids.includes(String(n)));
  }
  if (SITE.orgPrefix) return String((d.organization && d.organization.name) || '').startsWith(SITE.orgPrefix);
  return true;
};

async function init() {
  const { view, layers } = parseHash();
  if (view) map.setView([view.lat, view.lng], view.z);
  else map.setView(SITE.center, SITE.zoom);  // サイトごとの初期表示範囲

  let results = [];
  try {
    // 地図登録が無い自治体（カタログのみ）は一覧に出すものが無いので取得しない
    const all = [];
    const hasCfg = Object.keys(window.DATASET_CONFIG || {}).length > 0;
    for (let start = 0; hasCfg; start += API_PAGE_SIZE) {
      const fq = SITE.catalogFq ? `&fq=${encodeURIComponent(SITE.catalogFq)}` : '';
      const q = SITE.catalogQ ? `&q=${encodeURIComponent(SITE.catalogQ)}` : '';
      const resp = await fetch(`${API_BASE}package_search?rows=${API_PAGE_SIZE}&start=${start}${fq}${q}`);
      const json = await resp.json();
      const page = Array.isArray(json.features)
        ? json.features.map((f) => f.properties || {})
        : (Array.isArray(json.dataset) ? json.dataset
          : ((json.result && json.result.results) || []));
      all.push(...page);
      const count = Array.isArray(json.features)
        ? (json.numberMatched || json.features.length)
        : (Array.isArray(json.dataset) ? json.dataset.length
          : ((json.result && json.result.count) || all.length));
      if (!page.length || all.length >= count) break;
    }
    results = all.map(normalizeDataset).filter(orgMatches);  // fq指定サイトはカタログ側で絞り込み済み、orgId/orgPrefixはここで絞る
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
/* 統合版は別ページ（../about.html）へのリンクでモーダルは無い。
   個別版（姫路・大分等）は従来どおりその場でモーダルを開く。
   旧URLの #about は、統合版ではaboutページへ誘導する。 */
const modal = document.getElementById('aboutModal');
if (!modal && location.hash === '#about') {
  const aboutBtn = document.getElementById('aboutBtn');
  if (aboutBtn) location.replace(aboutBtn.href);
}
if (modal) {
let modalReturnFocus = null;
function openModal() {
  modalReturnFocus = document.activeElement;
  modal.hidden = false;
  document.getElementById('aboutClose').focus();
}
function closeModal() {
  modal.hidden = true;
  if (modalReturnFocus && modalReturnFocus.focus) modalReturnFocus.focus();
  modalReturnFocus = null;
}
document.getElementById('aboutBtn').addEventListener('click', (e) => {
  e.preventDefault();
  openModal();
});
// #about で開かれたらモーダルを開く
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

}

/* ---------- スマホ: ボトムシートの開閉（全開／最小化の二択。中途半端に止めない） ---------- */
(function () {
  const panel = document.getElementById('panel');
  const handle = document.getElementById('sheetHandle');
  if (!panel || !handle) return;
  const mobileMq = window.matchMedia('(max-width: 768px)');
  const STAGES = ['stowed', 'full'];
  let stage = 'stowed';
  let lastOpen = 'full'; // 収納から戻るときの高さ

  function stageHeightPx(s) {
    if (s === 'stowed') return 76;
    return document.getElementById('layout').getBoundingClientRect().height; // 全開は地図を完全に覆う
  }
  function refreshMapSoon() {
    setTimeout(() => { if (typeof map !== 'undefined' && map.invalidateSize) map.invalidateSize(); }, 320);
  }
  let stageTimer = null;
  function setStage(next, instant) {
    stage = next;
    if (next !== 'stowed') lastOpen = next;
    handle.setAttribute('aria-expanded', String(next !== 'stowed'));
    handle.setAttribute('aria-label', next === 'stowed' ? 'パネルを開く' : 'パネルをしまう');
    clearTimeout(stageTimer);
    if (instant || !mobileMq.matches) {
      panel.classList.remove('sheet-stowed', 'sheet-full');
      panel.classList.add('sheet-' + next);
      panel.style.height = '';
      refreshMapSoon();
      return;
    }
    // 高さをpxでアニメーションしてから最終状態のクラスを付ける（滑らかに上げ下げ）
    const layout = document.getElementById('layout');
    const target = next === 'full' ? layout.getBoundingClientRect().height : stageHeightPx('stowed');
    const start = panel.getBoundingClientRect().height;
    panel.classList.remove('sheet-full');
    panel.style.flex = 'none';
    panel.style.height = start + 'px';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      panel.style.height = target + 'px';
    }));
    stageTimer = setTimeout(() => {
      panel.classList.remove('sheet-stowed', 'sheet-full');
      panel.classList.add('sheet-' + next);
      panel.style.height = '';
      panel.style.flex = '';
      refreshMapSoon();
    }, 380);
  }
  setStage('stowed', true);
  setSheetStage = setStage;
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (map.invalidateSize) map.invalidateSize(); }, 200);
  });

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
    // 全開中は地図が隠れているので、ドラッグ開始時に地図を戻して高さを固定する
    if (panel.classList.contains('sheet-full')) {
      panel.classList.remove('sheet-full');
      panel.style.flex = 'none';
      panel.style.height = drag.h + 'px';
      if (typeof map !== 'undefined' && map.invalidateSize) map.invalidateSize();
    }
    try { handle.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
  });
  handle.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dy = e.clientY - drag.y;
    if (Math.abs(dy) > 8) drag.moved = true;
    if (!drag.moved) return;
    const min = stageHeightPx('stowed');
    const max = document.getElementById('layout').getBoundingClientRect().height;
    const h = Math.min(max, Math.max(min, drag.h - dy));
    // 指の動きにそのまま追従させる（古い高さを描画しない）
    drag.pendingH = h;
    if (!drag.raf) {
      drag.raf = requestAnimationFrame(() => {
        if (!drag) return;
        drag.raf = null;
        panel.style.flex = 'none';
        panel.style.height = drag.pendingH + 'px';
      });
    }
  });
  function endDrag(e) {
    if (!drag) return;
    const wasDrag = drag.moved;
    const dy = e.clientY - drag.y;
    drag = null;
    panel.classList.remove('sheet-dragging');
    if (!wasDrag) { panel.style.height = ''; panel.style.flex = ''; return; } // タップはclickに任せる
    suppressClick = true;
    // 十分に動かしたら1段階以上、そうでなければ最寄りの段階へ
    const h = panel.getBoundingClientRect().height;
    let nearest = STAGES[0];
    for (const s of STAGES) {
      if (Math.abs(stageHeightPx(s) - h) < Math.abs(stageHeightPx(nearest) - h)) nearest = s;
    }
    if (Math.abs(dy) > 60) {
      const idx = STAGES.indexOf(stage);
      const stepped = STAGES[Math.min(STAGES.length - 1, Math.max(0, idx + (dy < 0 ? 1 : -1)))];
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
