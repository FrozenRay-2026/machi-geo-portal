'use strict';
/* 相生市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later (see LICENSE) */
/* 相生市オープンデータマップ
   データ: 姫路市・播磨圏域連携中枢都市圏オープンデータカタログサイト (CKAN API)
   対象は相生市（organization:aioi）のデータセット。
   データ本体はG空間情報センター (geospatial.jp) から都度取得する（複製・保存しない）。
   施設ポイントはGeoJSONを都度取得し、地形図・道路台帳図などの地図データは
   FlatGeobuf (FGB) のHTTP Range取得で表示範囲分だけを「参照」する
   （全量ダウンロードはしない。ズーム13未満では読み込まない）。
   公開準備版: 姫路市版 v1.8 で確定したUI（データセット／レイヤのタブ分け、
   名前左の「表示」ボタン、目のマークはレイヤ欄だけ、「削除」表記、
   表示中チップ、詳細／ダウンロードの2ボタン、スマホ版パネルの3段階収納）を
   旧相生版に移植した。相生版固有のカテゴリ色分け・凡例・クラスタリング・
   FGB参照・GeoJSONフォールバック時のサイズ確認はそのまま残している。
   ダウンロードは、施設データは表示中データ（未表示なら全件）をGeoJSON保存し、
   地図データは表示中の表示範囲分だけを保存する（全量は取得しない。
   表示していない地図データは、先に表示するよう案内する）。 */

const API_URL = 'https://city.himeji.gkan.jp/gkan/api/3/action/package_search?fq=organization:aioi&rows=100';
const CATALOG_DATASET_URL = 'https://city.himeji.gkan.jp/gkan/dataset/';

const PALETTE = ['#E69F00', '#56B4E9', '#009E73', '#0072B2', '#D55E00', '#CC79A7',
  '#7B3294', '#008837', '#A6D854', '#E78AC3', '#8DA0CB', '#FC8D62', '#66C2A5', '#B3B3B3'];
const ZONING_COLORS = {
  '第一種低層住居専用地域': '#8DB600', '第一種中高層住居専用地域': '#66BB6A',
  '第一種住居地域': '#E8C832', '準住居地域': '#FFF176',
  '近隣商業地域': '#F48FB1', '商業地域': '#E53935',
  '準工業地域': '#B39DDB', '工業地域': '#7E9BBD', '工業専用地域': '#4A6FA5'
};
const BIG_WARN = 20 * 1024 * 1024;    // 20MB以上は確認ダイアログ
const HUGE_WARN = 100 * 1024 * 1024;  // 100MB以上は強めの警告
const FGB_MIN_ZOOM = 13;              // 地図データ（FGB参照）はこのズーム以上でのみ取得
const FGB_CAP = 40000;                // 1レイヤーあたりの表示件数上限（超過時は打ち切り通知）
const GROUP_ORDER = ['防災・安全', '子育て・教育', '文化財・観光・スポーツ', '健康・福祉', '施設・行政', '地図データ', 'その他'];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
const fmtSize = (n) => {
  if (!n) return 'サイズ不明';
  if (n >= 1024 * 1024) return (n / 1048576).toFixed(1) + ' MB';
  return Math.max(1, Math.round(n / 1024)) + ' KB';
};
const cssEscape = (s) => (window.CSS && CSS.escape)
  ? CSS.escape(s)
  : String(s).replace(/["\\]/g, '\\$&');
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
const baseOsm = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
  { attribution: '© OpenStreetMap contributors © CARTO', subdomains: 'abcd', maxZoom: 20 });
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
const active = new Map();     // key -> {group, title, resName, kind, source, fgbUrl, catMap, catField, gj, filter, opacity, shown, visible, capped, needZoom, loadSeq}
const dataCache = new Map();  // key -> GeoJSON object（施設・GeoJSONフォールバック用）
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
function popupHtml(props, labelField) {
  const fields = Array.isArray(labelField) ? labelField : (labelField ? [labelField] : []);
  const titleField = fields.find((f) => props[f]);
  const title = titleField ? props[titleField] : '';
  let html = title ? `<div class="popup-title">${esc(title)}</div>` : '';
  html += '<table class="popup-table">';
  for (const [k, v] of Object.entries(props)) {
    if (v === null || v === undefined || v === '') continue;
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

/* filter: null=全件 / Set=そのカテゴリ値だけ表示。catMapは絞り込み・再取得の前から
   引き継いで色を固定する（都市計画図 zoning は用途区分の固定配色を初期値にする）。
   施設ポイントはクラスタリングし、地図データの点は小さな円で描く（旧相生版どおり）。 */
function buildLayer(title, resName, gj, filter, prevCatMap) {
  const cfg = (window.AIOI_CONFIG || {})[title] || {};
  const catField = (cfg.resourceCategory && cfg.resourceCategory[resName]) || cfg.category || null;
  const labelField = cfg.label || null;
  const catMap = prevCatMap || new Map();
  if (resName === 'zoning.geojson' && catMap.size === 0) {
    for (const [k, v] of Object.entries(ZONING_COLORS)) catMap.set(k, v);
  }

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
    layer.bindPopup(popupHtml(feature.properties || {}, labelField), { maxWidth: 340 });

  const group = L.layerGroup();
  let feats = (gj.features || []).filter((f) => f.geometry);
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
    if (cfg.kind === 'facility') {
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
    } else {
      group.addLayer(L.geoJSON(
        { type: 'FeatureCollection', features: points },
        {
          pointToLayer(feature, latlng) {
            return L.circleMarker(latlng, {
              radius: 3, color: colorOf(feature.properties),
              fillColor: colorOf(feature.properties), fillOpacity: 0.8, weight: 1
            });
          },
          onEachFeature: popupFn
        }));
    }
  }
  return { group, catMap, catField, shown: feats.length };
}

/* active の外側グループの中身を、現在の gj＋絞り込みで作り直す */
function rebuildInner(cur) {
  const built = buildLayer(cur.title, cur.resName, cur.gj, cur.filter, cur.catMap);
  cur.group.clearLayers();
  cur.group.addLayer(built.group);
  cur.catMap = built.catMap;
  cur.catField = built.catField;
  cur.shown = built.shown;
  applyOpacity(cur);
}

/* ---------- レイヤーの表示／非表示 ---------- */
/* active には読み込み済みレイヤーが入り、visible=false の間は地図から外れて
   レイヤにだけ残る（レイヤの目を押せば再表示できる）。目のマークはレイヤ欄だけに置く。
   データセット一覧は名前左の「表示」ボタン（またはタイトルクリック）で切り替え、
   表示中はカードをハイライトする。
   カード・レイヤの目・チップ・URLハッシュはすべて visible に同期する。 */
function toggleButtonOf(key) {
  return document.querySelector(`button.ds-toggle[data-key="${cssEscape(key)}"]`);
}
/* 同じレイヤーの「表示」ボタンとタイトルボタンの無効化をそろえる（読み込み中） */
function setToggleDisabled(key, disabled) {
  document.querySelectorAll(
    `button.ds-toggle[data-key="${cssEscape(key)}"], button.ds-show[data-key="${cssEscape(key)}"]`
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
  if (visible) {
    cur.group.addTo(map);
    // FGB参照レイヤーは、非表示の間に動いた表示範囲に合わせて取り直す
    if (cur.source === 'fgb') loadFgbLayer(key);
  } else {
    map.removeLayer(cur.group);
  }
  syncCardStates();
  renderLayers(); renderChips(); syncHash();
}

/* ---------- 地図データ（FGB参照） ---------- */
/* 表示範囲分だけをHTTP Range取得する。全量ダウンロードはしない。
   ズーム13未満では取得せず、1レイヤー40,000件で打ち切って通知する。 */
async function loadFgbLayer(key) {
  const entry = active.get(key);
  if (!entry || entry.source !== 'fgb' || !entry.fgbUrl) return;
  const seq = ++entry.loadSeq;
  if (map.getZoom() < FGB_MIN_ZOOM) {
    entry.needZoom = true;
    entry.capped = false;
    entry.gj = { type: 'FeatureCollection', features: [] };
    rebuildInner(entry);
    showStatus(`地図データはズーム${FGB_MIN_ZOOM}以上で表示されます。地図を拡大してください。`);
    renderLayers();
    return;
  }
  entry.needZoom = false;
  const b = map.getBounds();
  const rect = { minX: b.getWest(), minY: b.getSouth(), maxX: b.getEast(), maxY: b.getNorth() };
  const features = [];
  let capped = false;
  const onFeature = (f) => {
    if (features.length < FGB_CAP) features.push(f);
    else capped = true;
  };
  try {
    showStatus(`「${entry.resName}」を表示範囲分だけ取得中…`);
    const result = flatgeobuf.geojson.deserialize(entry.fgbUrl, rect, onFeature);
    if (result && typeof result[Symbol.asyncIterator] === 'function') {
      for await (const f of result) {
        onFeature(f);
        if (capped) break;  // 上限を超えたら取得自体を打ち切る
      }
    } else if (result && typeof result.then === 'function') {
      await result;
    }
    // 取得中に削除・再取得が始まっていたら古い結果は捨てる
    if (active.get(key) !== entry || entry.loadSeq !== seq) return;
    entry.capped = capped;
    entry.gj = { type: 'FeatureCollection', features };
    rebuildInner(entry);
    showStatus(capped
      ? `「${entry.resName}」は件数が多いため一部のみ表示しています。さらに拡大すると絞り込めます。` : '');
    renderLayers();
  } catch (err) {
    if (active.get(key) !== entry || entry.loadSeq !== seq) return;
    console.warn('FGB取得に失敗:', entry.resName, err);
    showStatus(`「${entry.resName}」を取得できませんでした。地図を動かすと再試行します。`);
  }
}

let fgbReloadTimer = null;
map.on('moveend', () => {
  const keys = [...active.entries()]
    .filter(([, cur]) => cur.source === 'fgb' && cur.visible)
    .map(([key]) => key);
  if (keys.length === 0) return;
  clearTimeout(fgbReloadTimer);
  fgbReloadTimer = setTimeout(() => {
    for (const key of keys) loadFgbLayer(key);
  }, 400);
});

/* 一覧の「表示」ボタン／タイトルを押したとき: 未読み込みなら読み込んでレイヤに追加、読み込み済みなら表示切替 */
async function toggleLayer(title, resName, opts, toggleBtn) {
  const key = toggleBtn.dataset.key;
  if (loadingKeys.has(key)) return;  // 読み込み中の二度押しは無視（レイヤーの二重追加防止）
  const cur = active.get(key);
  if (cur) { setLayerVisible(key, !cur.visible); return; }
  const cfg = (window.AIOI_CONFIG || {})[title] || {};
  // 地図データはFGB（FlatGeobuf）のHTTP範囲取得で「参照」する。全量ダウンロードはしない
  if (cfg.kind === 'map' && opts.fgb) {
    const group = L.layerGroup();
    const entry = {
      group, title, resName, kind: 'map', source: 'fgb', fgbUrl: opts.fgb,
      catMap: new Map(), catField: null,
      gj: { type: 'FeatureCollection', features: [] },
      filter: null, opacity: 1, shown: 0, visible: true,
      capped: false, needZoom: false, loadSeq: 0,
    };
    active.set(key, entry);
    group.addTo(map);
    loadingKeys.add(key);
    setToggleDisabled(key, true);
    syncCardStates();
    renderLayers(); renderChips(); syncHash();
    try {
      await loadFgbLayer(key);
    } finally {
      loadingKeys.delete(key);
      setToggleDisabled(key, false);
    }
    syncCardStates();
    renderLayers(); renderChips();
    return;
  }
  // 施設ポイント、およびFGBがない地図データのGeoJSONフォールバック（サイズ確認つき）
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
      const resp = await fetch(opts.url);
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      gj = await resp.json();
      if (!gj || gj.type !== 'FeatureCollection') throw new Error('GeoJSON形式ではありません');
      const crsName = gj.crs && gj.crs.properties && gj.crs.properties.name;
      // CRS84 / WGS84 / EPSG:4326 / EPSG:4612（JGD2011経緯度）/ EPSG:6668 を経緯度として扱う
      if (crsName && !/CRS84|EPSG:{0,2}(4326|4612|6668)|WGS ?84/i.test(crsName)) {
        throw new Error('経緯度座標系ではないため表示できません（' + crsName + '）');
      }
      dataCache.set(key, gj);
    }
    const group = L.layerGroup();
    const entry = {
      group, title, resName, kind: cfg.kind || 'facility', source: 'geojson', fgbUrl: opts.fgb || null,
      catMap: new Map(), catField: null, gj,
      filter: null, opacity: 1, shown: 0, visible: true,
      capped: false, needZoom: false, loadSeq: 0,
    };
    active.set(key, entry);
    rebuildInner(entry);
    group.addTo(map);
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

function applyOpacityTo(layer, value) {
  if (layer.eachLayer) {
    layer.eachLayer((sub) => applyOpacityTo(sub, value));
  } else if (layer.setStyle) {
    layer.setStyle({ opacity: value, fillOpacity: value * 0.45 });
  } else if (layer.setOpacity) {
    layer.setOpacity(value);
  }
}
function applyOpacity(cur) {
  applyOpacityTo(cur.group, cur.opacity);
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
  rebuildInner(cur);
  renderLayers();
}

/* レイヤーを完全に削除する（レイヤ・チップから消え、カードのハイライトも外れる） */
function removeLayerByKey(key) {
  const cur = active.get(key);
  if (!cur) return;
  cur.loadSeq++;  // 取得中のFGB結果を無効化する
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

/* ---------- レイヤ（凡例・絞り込み・透過度） ---------- */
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
    const total = (cur.gj.features || []).filter((f) => f.geometry).length;
    let countNote;
    if (cur.source === 'fgb' && cur.needZoom) {
      countNote = `ズーム${FGB_MIN_ZOOM}以上で表示されます（地図を拡大してください）`;
    } else if (cur.source === 'fgb') {
      countNote = cur.filter
        ? `${cur.shown}件を表示中（表示範囲内 ${total}件）`
        : `${total}件（表示範囲内）`;
      if (cur.capped) countNote += '／件数が多いため一部のみ';
    } else {
      countNote = cur.filter ? `${cur.shown}件を表示中（全${total}件）` : `${total}件`;
    }
    if (!cur.visible) countNote = '非表示中／' + countNote;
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
      const cfg = (window.AIOI_CONFIG || {})[cur.title] || {};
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
      rebuildInner(cur);
      renderLayers();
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
  if (m) { const [lat, lng, z] = m.split(',').map(Number); if (isFinite(lat) && isFinite(lng)) view = { lat, lng, z: isFinite(z) ? z : 12 }; }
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
  const org = (meta.organization && meta.organization.title) || '相生市';
  // 名前の左の「表示」ボタン（またはタイトルクリック）でレイヤに追加／表示切替する。
  // 目のマークはレイヤ欄だけに置くため、一覧には付けない。
  const toggleAttrs = (r, resName) => `data-key="${esc(keyOf(meta.title, r.id))}" data-title="${esc(meta.title)}" data-res="${esc(resName)}" data-url="${esc(r.url || '')}" data-fgb="${esc(r.fgbUrl || '')}" data-size="${r.size || 0}"`;
  const toggleBtn = (r, resName, labelHtml) =>
    `<button type="button" class="ds-toggle ds-name" ${toggleAttrs(r, resName)} aria-pressed="false" title="表示する">${labelHtml}</button>`;
  const showBtn = (r, resName) =>
    `<button type="button" class="ds-show" ${toggleAttrs(r, resName)} aria-pressed="false" aria-label="${esc(resName)}を表示する" title="レイヤに追加して表示する">表示</button>`;
  let head = '';
  if (cfg.kind === 'facility' && resources.length) {
    const r = resources[0];
    head = `<div class="ds-title">${showBtn(r, meta.title)}${toggleBtn(r, meta.title, esc(meta.title))}<span class="badge ds-state" hidden>表示中</span></div>`;
  } else if (cfg.kind === 'map' && resources.length) {
    head = `<div class="ds-title ds-title-multi"><span>${esc(meta.title)}<span class="badge">地図データ ${resources.length}ファイル</span></span><span class="badge ds-state" hidden>表示中</span></div>
      <div class="resource-list">${resources.map(r =>
        `<div class="resource-item">${showBtn(r, r.name)}${toggleBtn(r, r.name, esc(r.name))}<span class="rsize${!r.fgbUrl && (r.size || 0) >= BIG_WARN ? ' big' : ''}">${r.fgbUrl ? 'FGB参照' : fmtSize(r.size)}</span></div>`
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
      { url: btn.dataset.url, fgb: btn.dataset.fgb, size: Number(btn.dataset.size || 0) }, btn));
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

/* 施設データ: いま表示しているデータをGeoJSONで保存する。
   未表示のリソースはカタログから取得して全件を含める（CSVは含めない）。 */
async function downloadFacilityDataset(ds) {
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
      const resp = await fetch(r.url);
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      gj = await resp.json();
      if (!gj || gj.type !== 'FeatureCollection') throw new Error('GeoJSON形式ではありません');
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

/* 地図データ（FGB参照）: 全量ダウンロードは決して始めない。
   いま表示中のファイルについて、表示範囲分として取得済みのデータだけを
   GeoJSONで保存する。表示していない場合は、先に表示するよう案内し、
   元データ全体は「詳細」からカタログサイトで入手してもらう。 */
async function downloadMapDataset(ds) {
  const title = ds.meta.title;
  const resources = ds.cfg.resources || [];
  const visibleEntries = resources
    .map((r) => ({ r, cur: active.get(keyOf(title, r.id)) || null }))
    .filter(({ cur }) => cur && cur.visible);
  if (visibleEntries.length === 0) {
    alert(`「${title}」は地図データのため、全量ダウンロードは行いません。\n` +
      '先にファイルの「表示」ボタンで地図に表示してからダウンロードすると、表示範囲の分だけを保存できます。\n' +
      '元データ全体は「詳細」からカタログサイトで入手してください。');
    return;
  }
  const features = [];
  let capped = false;
  let allViewportOnly = true;
  for (const { r, cur } of visibleEntries) {
    if (cur.capped) capped = true;
    if (cur.source !== 'fgb') allViewportOnly = false;  // GeoJSONフォールバック分はファイル全件
    for (const f of featuresForDownload(cur.gj, cur)) {
      features.push({ ...f, properties: { ...(f.properties || {}), _resource: r.name } });
    }
  }
  if (features.length === 0) {
    alert(`「${title}」の表示範囲内にはデータがありません。\n` +
      `地図を拡大（ズーム${FGB_MIN_ZOOM}以上）してデータが表示されてから、もう一度ダウンロードしてください。`);
    return;
  }
  if (capped) {
    const ok = confirm(`「${title}」は件数が多いため、表示範囲内の一部のみが表示されています。その分だけをダウンロードしますか？`);
    if (!ok) return;
  }
  const fc = { type: 'FeatureCollection', features };
  const suffix = allViewportOnly ? '_表示範囲' : '';
  const filename = title.replace(/[\\/:*?"<>|]/g, '_') + suffix + '.geojson';
  saveBlob(new Blob([JSON.stringify(fc)], { type: 'application/geo+json' }), filename);
  showStatus(allViewportOnly
    ? `「${title}」の表示範囲分をダウンロードしました（${features.length}件）`
    : `「${title}」をダウンロードしました（${features.length}件）`, true);
}

async function downloadDataset(ds, btn) {
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'ダウンロード中…';
  try {
    if (ds.cfg.kind === 'map') await downloadMapDataset(ds);
    else await downloadFacilityDataset(ds);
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
        ((ds.cfg && ds.cfg.group) || '') + ' ' +
        ((ds.cfg && ds.cfg.resources) || []).map((r) => r.name).join(' ')) : '');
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
async function init() {
  const { view, layers } = parseHash();
  if (view) map.setView([view.lat, view.lng], view.z);
  else map.fitBounds([[34.75, 134.40], [34.88, 134.55]]);  // 相生市全域

  let results = [];
  try {
    const resp = await fetch(API_URL);
    const json = await resp.json();
    results = (json.result && json.result.results) || [];
  } catch (e) {
    listEl.innerHTML = '<p class="loading-note">データセット一覧を取得できませんでした。通信環境を確認して再読み込みしてください。</p>';
    return;
  }
  // 設定ファイル（config.js）を正とする。姫路版のようなカタログAPIでの
  // URL差し替えはしない（相生版のリソースURLはG空間情報センターのものが正）。
  const cfgAll = window.AIOI_CONFIG || {};
  const cfgOrder = new Map(Object.keys(cfgAll).map((t, i) => [t, i]));
  const withCfg = results.map((meta) => ({
    meta,
    cfg: cfgAll[meta.title] || { kind: 'none', resources: [] },
  }));
  // 地図に表示できるデータセットだけを一覧に出す（航空写真など地図データがないものは表示しない）
  const mappable = withCfg
    .filter((ds) => ds.cfg.kind === 'facility' || ds.cfg.kind === 'map')
    .sort((a, b) => (cfgOrder.get(a.meta.title) ?? 999) - (cfgOrder.get(b.meta.title) ?? 999));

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

/* ---------- スマホ: ボトムシートの開閉（全開／半分／収納） ---------- */
(function () {
  const panel = document.getElementById('panel');
  const handle = document.getElementById('sheetHandle');
  if (!panel || !handle) return;
  const mobileMq = window.matchMedia
    ? window.matchMedia('(max-width: 768px)')
    : { matches: false };
  const STAGES = ['stowed', 'half', 'full'];
  let stage = 'half';
  let lastOpen = 'half'; // 収納から戻るときの高さ

  function stageHeightPx(s) {
    if (s === 'stowed') return 82;
    if (s === 'full') return window.innerHeight * 0.74;
    return window.innerHeight * 0.38;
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
