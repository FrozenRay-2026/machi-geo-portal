'use strict';
/* オープンデータマップ 共通カタログページ Copyright (C) 2026 chaton.rw
SPDX-License-Identifier: GPL-3.0-or-later (see LICENSE) */
/* その自治体の全データセットをカタログAPI（CKAN系 package_search）から
リアルタイム取得して階層表示する。データセットを押すとリソース
（CSV・PDF等）がファイル単位で開き、各ファイルは公開先URLへ直接リンクする。
データは複製・保存しない。CORSが開いていないカタログでは
同一オリジンの中継（_worker.js の /proxy/api/）経由で参照する。
絞り込み条件は SITE_CONFIG.catalogAllFq（組織のみ。形式では絞らない）。

階層ルール（詳細は カタログ階層ルール.md）:
- 階層は意味のある段だけ：分野（統一11分類）→ シリーズ → データセット
  → リソース（最小単位＝同じデータの別形式ファイルの集まり）。子数の上限は設けず、意味のない分割・併合・
  範囲分割はしない
- 件数対策は検索・並び替え・形式フィルタ・30件ずつの遅延表示。
  形式・更新時期・大項目（分野）フィルタ中も階層表示のまま該当しない
  枝を隠す（伊藤さん指示 2026-12-16）。キーワード検索中と一覧表示
  指定時のみ階層を横断してフラット表示する
- シリーズは年度・地区・年代等の系列に加え、GTFS等の規格・共通接尾辞、
  統計年鑑等の刊行物（章・版をまとめる。表記ゆれ・誤記も吸収）、
  世論調査・基礎調査等の調査刊行物（テーマ別・回別をまとめる）を束ねる。
  刊行物の分野は内容で決める（交通統計年鑑は交通、自治体統計年鑑は人口・統計）。
  シリーズが作れない自治体は無理に束ねない
- 束ね漏れは正規化で吸収する（自治体名の有無、接尾辞「一覧」、
  「確定値／確報値」等の表記違い）。誤束ねを避けるため正規化は
  判定キーにだけ適用し、表示名は元の表記を保つ
- CKANのグループ（人が付けた分類）は誤りがあるため鵜呑みにせず、
  タイトル・タグ・説明の内容から分野を判定する（CKANグループは参考票）。
  「施設」「届出」等の汎用語は弱く数え、内容語を優先する */

const SITE = window.SITE_CONFIG || {};
const API_BASE = SITE.apiBase;
const API_PAGE_SIZE = SITE.apiPageSize || 100;
const CATALOG_DATASET_URL = SITE.catalogDatasetUrl;
const PAGE_RENDER = 30; // フラット表示で1回に描画する件数
const HIER = SITE.catalogHierarchy || {};

const listEl = document.getElementById('catalogList');
const countEl = document.getElementById('catalogCount');
const searchEl = document.getElementById('catalogSearch');
const formatEl = document.getElementById('catalogFormat');
const formatListEl = document.getElementById('catalogFormatList');
const formatLabelEl = document.getElementById('catalogFormatLabel');
const sortEl = document.getElementById('catalogSort');
const freshEl = document.getElementById('catalogFresh');
const freshWrapEl = document.getElementById('catalogFreshWrap');
const freshLabelEl = document.getElementById('catalogFreshLabel');
const fieldEl = document.getElementById('catalogField');
const fieldListEl = document.getElementById('catalogFieldList');
const fieldLabelEl = document.getElementById('catalogFieldLabel');
const viewEl = document.getElementById('catalogView');
const moreBtn = document.getElementById('catalogMore');

let allDatasets = [];
let filtered = [];
let shown = 0;
let flatUnits = null; // 一覧表示の最小単位リスト（null=階層表示）
let lastHierarchy = null;
let applyingUrl = false;
/* 開閉状態は再描画（検索・並び替え等）をまたいで保持する */
const openSections = new Set();
const openDatasets = new Set();
const selectedFormats = new Set();
const selectedFields = new Set();
const scrollByUrl = new Map();

const esc = (s) => String(s == null? '': s).replace(/[&<>"']/g, (c) => ({
'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
const fmtSize = (n) => {
if (!n) return '';
if (n >= 1024 * 1024) return (n / 1048576).toFixed(1) + ' MB';
return Math.max(1, Math.round(n / 1024)) + ' KB';
};
/* 更新日はスラッシュ表記（2026/12/14。伊藤さん指示 2026-12-16） */
const fmtDate = (s) => {
if (!s) return '';
const m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})/);
return m? `${m[1]}/${m[2]}/${m[3]}`: '';
};
/* 更新の新しさ表示（伊藤さん決定 2026-12-16、同日仕様変更）:
   色の点＝1ヶ月以内:赤／1年以内:黄／3年以内:緑／それ以降:灰。
   点はグループ（分野）・シリーズの名称のすぐ左にだけ付ける。
   「新着」バッジは1ヶ月以内更新のとき、最小単位（データセット）と
   リソースの名称に空白を空けて右に付ける。グループ・シリーズには付けない。
   判定はリソースの更新日時（last_modified、無ければ created）。
   グループ・シリーズ・データセットは配下リソースの最新更新で判定する
   （リソースに日時が無ければデータセットの metadata_modified で代用） */
const DAY_MS = 86400000;
const parseTime = (v) => { const t = Date.parse(v || ''); return isNaN(t) ? 0 : t; };
const resourceTime = (r) => parseTime(r.last_modified || r.created);
const datasetLatestTime = (ds) => {
  let t = 0;
  for (const r of ds.resources || []) t = Math.max(t, resourceTime(r));
  return t || parseTime(ds.metadata_modified);
};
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
/* 色の点（グループ・シリーズ用。名称のすぐ左に置く） */
const freshDotHtml = (t, dateStr) => {
  const tier = freshTier(t) || 'old'; // 日時不明でも灰の点を常に出す
  const label = t ? freshLabel(t, dateStr) : '更新日時不明';
  return `<span class="fresh-dot fresh-${tier}" role="img" aria-label="${esc(label)}" title="${esc(label)}"></span>`;
};
/* 新着バッジ（最小単位・リソース用。1ヶ月以内のみ、名称に空白を空けて右） */
const freshBadgeHtml = (t, dateStr) => freshDotHtml(t, dateStr); // 新着バッジは不要（色の点のみ）
const latestOfDataset = (ds) => {
  let t = 0; let dateStr = '';
  for (const r of ds.resources || []) {
    const rt = resourceTime(r);
    if (rt > t) { t = rt; dateStr = fmtDate(r.last_modified || r.created); }
  }
  if (!t) { t = parseTime(ds.metadata_modified); dateStr = fmtDate(ds.metadata_modified); }
  return { t, dateStr };
};
const freshBadgeOfDataset = (ds) => {
  const { t, dateStr } = latestOfDataset(ds);
  return freshBadgeHtml(t, dateStr);
};
const freshDotOfDatasets = (list) => {
  let best = null; let bt = 0;
  for (const ds of list) {
    const t = datasetLatestTime(ds);
    if (t > bt) { bt = t; best = ds; }
  }
  if (!best) return freshDotHtml(0, '');
  const { t, dateStr } = latestOfDataset(best);
  return freshDotHtml(t, dateStr);
};
const freshDotOfResources = (list) => {
  let t = 0; let dateStr = '';
  for (const r of list || []) {
    const rt = resourceTime(r);
    if (rt > t) { t = rt; dateStr = fmtDate(r.last_modified || r.created); }
  }
  return freshDotHtml(t, dateStr);
};
/* 更新時期の絞り込み（選択肢→日数） */
const FRESH_PERIODS = { month: 30, year: 365, '3year': 365 * 3 };
const freshValue = () => {
  const checked = freshEl ? freshEl.querySelector('input[type="radio"]:checked') : null;
  return checked ? checked.value : '';
};
const freshDays = () => FRESH_PERIODS[freshValue()] || 0;

/* 形式名。カタログ側で format が空欄のリソース（GeoJSON等）があるため、
   空欄のときはURL・ファイル名の拡張子から補う（「その他」に落とさない） */
const KNOWN_EXTS = new Set(['PDF', 'CSV', 'TSV', 'XLS', 'XLSX', 'XLSM', 'DOC', 'DOCX',
'PPT', 'PPTX', 'ZIP', 'GEOJSON', 'JSON', 'XML', 'KML', 'KMZ', 'SHP', 'DBF', 'PRJ',
'SHX', 'FGB', 'TXT', 'HTML', 'HTM', 'JPG', 'JPEG', 'PNG', 'GIF', 'WEBP', 'SVG', 'MP4',
'DXF', 'RDF', 'GTFS', 'GML', 'ODS', 'ODT', 'ODP', 'WEBM', 'MOV', 'MP3', 'WAV', 'OGG', 'M4A']);
/* 形式名の表記ゆれを正規化する（Microsoft Excel→XLSX等。バッジ・フィルタ・
   プレビュー判定で共通に使う） */
const FORMAT_ALIASES = {
  'MICROSOFT EXCEL': 'XLSX', 'MS-EXCEL': 'XLSX', 'MSEXCEL': 'XLSX',
  'EXCEL': 'XLSX', 'MICROSOFT WORD': 'DOCX', 'MS-WORD': 'DOCX',
  'MSWORD': 'DOCX', 'WORD': 'DOCX', 'MICROSOFT POWERPOINT': 'PPTX',
  'MS-POWERPOINT': 'PPTX', 'MSPOWERPOINT': 'PPTX', 'POWERPOINT': 'PPTX',
  'FLATGEOBUF': 'FGB', 'SHAPE': 'SHP', 'SHAPEFILE': 'SHP',
};
const formatOf = (r) => {
let f = String(r.format || '').trim().toUpperCase().replace(/^\./, '');
if (FORMAT_ALIASES[f]) f = FORMAT_ALIASES[f];
/* シェープファイルZIPは形式がZIPと書かれていることがあるため、
   名前・URLの手がかり（.shp.zip／シェープ等）があればSHPに分類する
   （左バーの形式フィルタに出し、「その他」やZIPに落とさない） */
if ((f === 'ZIP' || !f || f === 'その他') &&
/(\.shp(\.zip)?($|[?#\s])|shapefile|シェープ|(^|[^a-z])shp([^a-z]|$))/i
.test(`${r.name || ''} ${r.url || ''}`)) return 'SHP';
if (f && f !== 'その他') return f;
for (const s of [r.url, r.name]) {
const m = String(s || '').split(/[?#]/)[0].match(/\.([A-Za-z0-9]{2,7})$/);
if (m && KNOWN_EXTS.has(m[1].toUpperCase())) return m[1].toUpperCase();
}
return 'その他';
};
/* 公開先URLは http/https のみリンクする（javascript: 等を弾く） */
const safeUrl = (u) => {
try {
const url = new URL(u);
return (url.protocol === 'https:' || url.protocol === 'http:')? url.toString(): '';
} catch (e) {
return '';
}
};

/* 自治体キー：統合版は /<key>/catalog.html のパス、個別版はhostname先頭 */
const SITE_KEY = (() => {
const seg = location.pathname.split('/').filter(Boolean);
if (seg.length >= 2 && seg[seg.length - 1] === 'catalog.html') {
try { return decodeURIComponent(seg[seg.length - 2]); } catch (e) { return seg[seg.length - 2]; }
}
return location.hostname.split('.')[0].replace(/-open-data-map$/, '');
})();
/* GAイベント（検索語は送らない） */
const gaEvent = (name, params) => {
if (typeof window.gtag === 'function') {
window.gtag('event', name, Object.assign({ municipality: SITE_KEY }, params || {}));
}
};
const datasetKey = (ds) => ds.name || ds.id || '';
const fileCountOf = (list) => list.reduce((n, ds) => n + (ds.resources || []).length, 0);

/* 検索状態のURL同期。パラメータ: q / format(カンマ区切り複数) / fresh /
   field(カンマ区切り複数) / sort / view / open(カンマ区切り複数)。
   既定値（sort=modified、view=hierarchy）は省略する */
function currentUrl() {
const p = new URLSearchParams();
const q = searchEl.value.trim();
if (q) p.set('q', q);
if (selectedFormats.size) p.set('format', [...selectedFormats].join(','));
if (freshValue()) p.set('fresh', freshValue());
if (selectedFields.size) p.set('field', [...selectedFields].join(','));
if (sortEl.value && sortEl.value !== 'modified') p.set('sort', sortEl.value);
if (viewEl && viewEl.value && viewEl.value !== 'hierarchy') p.set('view', viewEl.value);
if (openDatasets.size) p.set('open', [...openDatasets].join(','));
const qs = p.toString();
return location.pathname + (qs ? '?' + qs : '') + location.hash;
}
function syncUrl(mode) {
if (applyingUrl) return;
const url = currentUrl();
if (url === location.pathname + location.search + location.hash) return;
scrollByUrl.set(location.href, window.scrollY);
try { history[mode === 'push' ? 'pushState' : 'replaceState']({ catalog: true }, '', url); } catch (e) { /* file://等では同期しない */ }
}
function readUrlState() {
const p = new URLSearchParams(location.search);
searchEl.value = p.get('q') || '';
selectedFormats.clear();
for (const f of (p.get('format') || '').split(',')) {
if (f.trim()) selectedFormats.add(f.trim().toUpperCase());
}
if (freshEl) {
const v = FRESH_PERIODS[p.get('fresh')] ? p.get('fresh') : '';
for (const r of freshEl.querySelectorAll('input[type="radio"]')) r.checked = (r.value === v);
}
selectedFields.clear();
for (const f of (p.get('field') || '').split(',')) {
if (FIELD_ORDER.includes(f.trim())) selectedFields.add(f.trim());
}
/* 旧値 resources は廃止。来ても既定の新しい順に落とす */
sortEl.value = ['modified-asc', 'title', 'title-desc'].includes(p.get('sort')) ? p.get('sort') : 'modified';
if (viewEl) viewEl.value = p.get('view') === 'flat' ? 'flat' : 'hierarchy';
openDatasets.clear();
for (const n of (p.get('open') || '').split(',')) if (n) openDatasets.add(n);
syncFormatUi();
syncFieldUi();
syncFreshUi();
}
function syncFormatUi() {
if (formatListEl) {
for (const cb of formatListEl.querySelectorAll('input[type="checkbox"]')) {
cb.checked = selectedFormats.has(cb.value);
}
}
if (formatLabelEl) {
formatLabelEl.textContent = selectedFormats.size
? `${selectedFormats.size}件選択中` : '';
}
if (formatListEl) {
const clear = formatListEl.querySelector('.format-clear');
if (clear) clear.disabled = !selectedFormats.size;
}
}
function syncFieldUi() {
if (fieldListEl) {
for (const cb of fieldListEl.querySelectorAll('input[type="checkbox"]')) {
cb.checked = selectedFields.has(cb.value);
}
const clear = fieldListEl.querySelector('.format-clear');
if (clear) clear.disabled = !selectedFields.size;
}
if (fieldLabelEl) {
fieldLabelEl.textContent = selectedFields.size
? `${selectedFields.size}件選択中` : '';
}
}
const FRESH_OPTION_LABEL = { month: '1ヶ月以内', year: '1年以内', '3year': '3年以内' };
function syncFreshUi() {
if (freshLabelEl) {
freshLabelEl.textContent = FRESH_OPTION_LABEL[freshValue()] || '';
}
}

/* 検索の表記ゆれ正規化：全角半角（NFKC）・ひらがな→カタカナ・漢数字→算用数字。
   検索語と対象の双方に適用する */
const KANJI_DIGIT = { '零': 0, '〇': 0, '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9 };
const KANJI_UNIT = { '十': 10, '百': 100, '千': 1000 };
const KANJI_BIG = { '万': 10000, '億': 100000000 };
function kanjiToArabic(str) {
return str.replace(/[零〇一二三四五六七八九十百千万億]+/g, (run) => {
if (!/[十百千万億]/.test(run)) return [...run].map((c) => KANJI_DIGIT[c]).join('');
let total = 0; let section = 0; let num = null;
for (const c of run) {
if (c in KANJI_DIGIT) num = KANJI_DIGIT[c];
else if (c in KANJI_UNIT) { section += (num == null ? 1 : num) * KANJI_UNIT[c]; num = null; }
else { section += num || 0; total += (section || 1) * KANJI_BIG[c]; section = 0; num = null; }
}
return String(total + section + (num || 0));
});
}
const normalizeSearch = (str) => kanjiToArabic(String(str || '').normalize('NFKC').toLowerCase())
.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));

/* ================= 分野（最大グループ・共通ルール） ================= */

/* 統一分野（表示順） */
const FIELD_ORDER = ['防災・安全', '健康・福祉', '子育て・教育', '交通', '観光・文化',
'自然・環境', 'まちづくり・土地', '産業・経済', '人口・統計', '施設・行政', 'その他'];
/* CKAN group名 → 統一分野。参考票としてだけ使う（内容判定が主） */
const GROUP_ALIAS = {
'司法・安全・環境': '防災・安全', '防災': '防災・安全',
'社会保障・衛生': '健康・福祉', '健康・福祉': '健康・福祉', '高齢者・福祉': '健康・福祉',
'健康・医療': '健康・福祉',
'教育・文化・スポーツ・生活': '子育て・教育', '子育て': '子育て・教育',
'子供・若者・教育': '子育て・教育',
'運輸・観光': '交通', '交通': '交通',
'観光': '観光・文化', '文化・芸術': '観光・文化', 'スポーツ': '観光・文化',
'国土・気象': '自然・環境', 'エネルギー・水': '自然・環境', '環境・自然': '自然・環境',
'住宅・土地・建設': 'まちづくり・土地', 'インフラ・まちづくり': 'まちづくり・土地',
'くらし・住まい': 'まちづくり・土地', '地域コミュニティ': 'まちづくり・土地',
'農林水産業': '産業・経済', '鉱工業': '産業・経済', '商業・サービス業': '産業・経済',
'企業・家計・経済': '産業・経済', '労働・賃金': '産業・経済', '産業・仕事': '産業・経済',
'人口・世帯': '人口・統計',
'行財政': '施設・行政', 'くらしの情報': '施設・行政', '情報通信・科学技術': '施設・行政',
'デジタル・最新技術': '施設・行政',
'教育・子育て': '子育て・教育', '保健・医療・福祉': '健康・福祉', '保健衛生': '健康・福祉',
'文化・スポーツ・公園': '観光・文化', '観光・産業': '観光・文化',
'防災施設': '防災・安全', '防災・安心・安全': '防災・安全',
'都市計画・交通': 'まちづくり・土地', '統計関連情報': '人口・統計',
'くらし': '施設・行政', '行政機関': '施設・行政', 'ライフイベント': '施設・行政',
'届出・手続': '施設・行政',
'その他': 'その他',
};
/* 分野判定キーワード（タイトル・タグ・説明の内容から判定する） */
const FIELD_KEYWORDS = {
'防災・安全': ['防災', '避難', '災害', '消防', '救急', '火災', '警察', '犯罪', '交通事故', '交通安全', '取締', 'ハザード', '洪水', '浸水', '土砂', '地震', '津波', '防犯', '熱中症', '土のう', '水利', '断層', '液状化', '氾濫', '河岸侵食', 'AED', 'クーリングシェルター', '安全安心', '安心安全', '防災行政無線'],
'健康・福祉': ['介護', '医療', '健康', '福祉', '障害', '障がい', '高齢', '保険', '年金', '病院', '診療', '薬局', '衛生', '検診', '健診', '予防接種', '生活保護', '母子', '献血', '食品', '施術', '歯科', '理容', '美容', 'クリーニング', '旅館', '公衆浴場', '助産', '柔道整復', 'あはき', '保健', '老人', '包括支援', 'グループホーム', '斎場', '墓地', '火葬', '被保険者', '要介護', '興行'],
'子育て・教育': ['子育て', '保育', '児童', '学校', '教育', '学力', '幼稚園', '生徒', '学生', '学卒', '青少年', '子ども', '子供', '赤ちゃん', '給食', '大学', '高等学校', '中学校', '小学校', '生涯学習', '放課後', '病児', '通学', '校区', '学習', '社会教育'],
'交通': ['交通', 'バス', '給油', '鉄道', '駅', '道路', '駐車', '駐輪', 'GTFS', '自動車', '輸送', '港湾', '船舶', '入港', '航路', '自転車', 'レンタサイクル', 'パークアンドライド', '通行量', '路線', '交差点', '運転'],
'観光・文化': ['観光', '文化財', '文化', 'スポーツ', '公園', 'イベント', '写真', '図書館', '美術', '歴史', '祭', 'ホール', 'グラウンド', 'テニス', '体育館', '野球', '陸上', 'プール', '道の駅', '民俗', 'ランドマーク', '名所', '温泉', '芸術', '史跡', '伝統', '神社', '仏閣', '出土', '石橋', '古文書'],
'自然・環境': ['環境', '自然', '気象', '大気', '水質', 'ごみ', '資源回収', 'リサイクル', '廃棄物', 'フロン', '河川', '森林', '温暖化', 'エネルギー', '公害', '騒音', '家電', '分別', '収集', '鳥獣', '野生', '海岸', '植物', '動物', '特殊地形'],
'まちづくり・土地': ['都市計画', '土地', '地価', '住宅', '空家', '空き家', '建築', '建設', '宅地', '盛土', '区画', '住居', '住所', '町丁目', '区域', '境界', 'PLATEAU', '下水道', '水道', 'インフラ', '橋梁', 'ため池', 'まちづくり', '景観', '地籍', '登記', '都市', 'ポリゴン', '行政区', '小地域', '地区界', '町界', '字界', '用途地域', '塗分け', '塗り分け', '地図', 'GIS'],
'産業・経済': ['産業', '経済', '商業', '小売', '店舗', '工業', '農業', '漁業', '林業', '事業所', '企業', '労働', '賃金', '雇用', '物価', '金融', '商店', '石材', '貨物', 'センサス', '鉱工業', '市場', '食肉', '購買', 'レシート', '勤労', '就業', '求人', '畜産', '水産', '農地', '耕作', '観光統計', '木材', '建設業', '業者', '入札'],
'人口・統計': ['人口', '世帯', '統計', '推計', '指標', '年鑑', '国勢', '出生', '死亡', '転入', '転出', '年齢別', '住民基本台帳', '調査'],
'施設・行政': ['施設', '行政', '選挙', '議会', '予算', '決算', '財政', '会計', '税', '職員', '組織', '公共', '投票', 'ポスター', '無線', 'LAN', 'Wi-Fi', 'WiFi', 'トイレ', '集会所', '市役所', '支所', '出張所', 'オープンデータ', '協議会', '市民活動', '男女共同参画', 'コミュニティ', '交流', 'センター', '会館', '申告', '手続', '届出', '証明', 'アクセス状況', '世論調査', '総合計画', '便利帳', '持続的発展'],
};
/* 汎用語は弱く、分野を強く示す語は強く数える */
const WEAK_KW = new Set(['統計', '施設', '行政', 'センター', '会館', '交流', '協議会', '無線', '調査', '都市', '産業', '文化', '公共', '届出', '手続', '情報', '事業', '関連', '状況', '結果', '一覧']);
const STRONG_KW = new Set(['AED', '防災行政無線', '公園', '観光施設', '介護保険', '国民健康保険', '学校基本調査', '人口', '避難', '防災', '保育', '介護', '観光', '選挙', '投票', '交通事故', '世論調査', '衛生', '理容', '美容', 'クリーニング', '廃棄物', '食品']);
/* 自治体個別のキーワード追加（site.json） */
for (const [f, kws] of Object.entries(HIER.fieldKeywords || {})) {
if (FIELD_KEYWORDS[f]) FIELD_KEYWORDS[f].push(...kws);
}
const groupAlias = Object.assign({}, GROUP_ALIAS, HIER.groupAlias || {});
const overrides = new Map((HIER.overrides || []).map((o) => [o.match, o]));
const overrideOf = (ds) => overrides.get(ds.name) || overrides.get(ds.title) || null;

/* 分野スコア: タイトル×3、タグ×2、説明×1。CKANグループは参考票+2のみ */
function fieldScores(ds) {
const scores = {};
const title = ds.title || '';
const tags = (ds.tags || []).map((t) => t.name).join(' ');
const notes = (ds.notes || '').slice(0, 2000);
for (const f of FIELD_ORDER.slice(0, -1)) {
let s = 0;
for (const kw of FIELD_KEYWORDS[f]) {
const w = STRONG_KW.has(kw)? 2: WEAK_KW.has(kw)? 0.25: 1;
if (title.includes(kw)) s += 3 * w;
else if (tags.includes(kw)) s += 2 * w;
else if (notes.includes(kw)) s += 1 * w;
}
scores[f] = s;
}
for (const g of ds.groups || []) {
const f = groupAlias[g.title || g.display_name || g.name];
if (f && f!== 'その他') scores[f] = (scores[f] || 0) + 2;
}
return scores;
}
/* 地図データ（GeoJSON等）を持つか。形式が空欄でも拡張子で判定する */
const MAP_FORMATS = new Set(['GEOJSON', 'KML', 'KMZ', 'SHP', 'SHAPE', 'GML', 'FGB']);
const hasMapData = (ds) => (ds.resources || []).some((r) => MAP_FORMATS.has(formatOf(r)));
function fieldOf(ds) {
const o = overrideOf(ds);
if (o && o.field) return o.field;
const sc = fieldScores(ds);
let best = 'その他'; let bv = 0;
for (const f of FIELD_ORDER.slice(0, -1)) if (sc[f] > bv) { bv = sc[f]; best = f;}
// 地図データは無信号でも「その他」に落とさず、まちづくり・土地へ
if (best === 'その他' && hasMapData(ds)) return 'まちづくり・土地';
return best; // 根拠が弱くても最も近い分野へ。無信号のときだけ「その他」
}
/* シリーズ単位の分野（メンバー全員のスコア合計で決め、割れないようにする） */
function seriesField(members) {
const tot = {};
for (const ds of members) {
const o = overrideOf(ds);
if (o && o.field) return o.field;
const sc = fieldScores(ds);
for (const f in sc) tot[f] = (tot[f] || 0) + sc[f];
}
let best = 'その他'; let bv = 0;
for (const f of FIELD_ORDER.slice(0, -1)) if ((tot[f] || 0) > bv) { bv = tot[f]; best = f;}
if (best === 'その他' && members.some(hasMapData)) return 'まちづくり・土地';
return best;
}


/* ================= シリーズ ================= */

/* シリーズ判定用のタイトル正規化。時間・地区・年代表現等を取り除く */
function normalizeTitle(title, forDisplay) {
let s = String(title || '');
s = s.replace(/[０-９Ａ-Ｚａ-ｚ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
s = s.replace(/[\s　]+/g, forDisplay? ' ': '');
s = s.replace(/^\d{1,3}[_＿・.、\-]/, '');
s = s.replace(/[（(][^（）()]*[都道府県市区町村][）)]$/, '');
const era = '(?:令和|平成|昭和|大正|明治)(?:元|\\d{1,2})年(?:度|版)?';
s = s.replace(new RegExp(era + '(?:[・~〜～\\-]?' + era + ')?', 'g'), '');
s = s.replace(/[RHS]\d{1,2}(?:年度|年)?/g, '');
s = s.replace(/\d{4}(?:年度|年版|年)?/g, '');
s = s.replace(/[~〜～]\d{0,4}/g, '');
s = s.replace(/\d{1,2}月\d{1,2}日/g, '');
s = s.replace(/\d{1,2}月(?:分|版)/g, '');
s = s.replace(/第\d+四半期/g, '');
s = s.replace(/第\d+回/g, '');
s = s.replace(/(上半期|下半期)/g, '');
s = s.replace(/執行の/g, '');
s = s.replace(/\d{1,3}歳(?:以上|以下|未満)?/g, '');
s = s.replace(/\d{1,2}代/g, '');
s = s.replace(/[（(][^（）()]*地区[）)]/g, '');
s = s.replace(/[（(](?:データ)?[）)]/g, '');
s = s.replace(/[（(]\d+[）)]$/, '');
s = s.replace(/その\d+$/, '');
if (!forDisplay) {
s = s.replace(/[・、,，]/g, '');
s = s.replace(/及び/g, 'および');
/* 束ね漏れの吸収（判定キーのみ）：
   自治体名の有無（「大分県新規学卒者実態調査」と「新規学卒者実態調査」）、
   接尾辞「一覧」の有無（「介護保険指定事業所一覧」と「介護保険指定事業所」）、
   「確定値／確報値」等の表記違い */
s = s.replace(/^[\[［【][^\]］】]*[\]］】]/, '');
if (SITE.orgName && s.startsWith(SITE.orgName)) s = s.slice(SITE.orgName.length);
s = s.replace(/[（(](?:確定値|確報値|速報値|暫定値)[）)]/g, '');
s = s.replace(/(?:確定値|確報値|速報値|暫定値)$/, '');
s = s.replace(/(?:一覧表|一覧|リスト)(?=[（(]|$)/g, '');
}
s = s.replace(/^[\s・\-ー]+|[\s・\-ー]+$/g, '');
return s;
}

const STOP_TOKENS = new Set(['一覧', '情報', 'データ', '施設', '調査', '統計', '状況', '結果', '事業', '関連', '一覧表', '件数', '年度', '現在', '市内', '県内', '町内', '区内', '全国', '日本', '市立', '県立', '町立', '公立', '私立', 'その他', 'について', 'における', 'に関する', '及び', 'および', 'データセット', 'オープンデータ']);

/* 刊行物シリーズ：統計年鑑等の章・版をまとめる。
   表記ゆれ（「大分県統計　付表」）や誤記（「統計建艦」）も吸収する。
   戻り値は刊行物名（例「大分県統計年鑑」）。該当しなければ null */
function publicationOf(title) {
  let s = String(title || '');
  s = s.replace(/[０-９Ａ-Ｚａ-ｚ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
  s = s.replace(/^[\[［【][^\]］】]*[\]］】]\s*/, '');
  const era = '(?:令和|平成|昭和|大正|明治)(?:元|\\d{1,2})年(?:度|版)?';
  s = s.replace(new RegExp('^' + era + '(?:[・~〜～\-]' + era + ')?'), '');
  s = s.replace(/^\d{4}(?:年度|年版|年)?/, '');
  const m = s.match(/^(.{0,16}?統計(?:年[鑑艦]|建艦|書)?)(?:[\s　]+(?:\d|付表)|$)/);
  if (!m) return null;
  let name = m[1].replace(/[\s　]+/g, '');
  if (/統計$/.test(name)) name += '年鑑'; // 「大分県統計　付表」→「大分県統計年鑑」
  name = name.replace(/統計建艦$/, '統計年鑑');
  return name.length >= 4 ? name : null;
}

/* 刊行物の分野は内容で決める。刊行物名に分野を示す語があればその分野
   （交通統計年鑑→交通）、なければ人口・統計（自治体の統計年鑑）。
   「統計」等の汎用語は分野の根拠にしない */
function publicationField(name) {
  let best = '人口・統計'; let bv = 0;
  for (const f of FIELD_ORDER.slice(0, -1)) {
    let s = 0;
    for (const kw of FIELD_KEYWORDS[f]) {
      if (WEAK_KW.has(kw)) continue;
      if (name.includes(kw)) s += STRONG_KW.has(kw) ? 2 : 1;
    }
    if (s > bv) { bv = s; best = f; }
  }
  return best;
}

/* 調査刊行物シリーズ：世論調査・基礎調査は刊行物的に束ねる。
   テーマ別・回別・集計表別に割れていても調査名でまとめる
   （例「第34回港区民世論調査クロス集計表・災害対策について」→「港区民世論調査」） */
function surveyOf(title) {
  let s = String(title || '');
  s = s.replace(/[０-９Ａ-Ｚａ-ｚ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
  s = s.replace(/^[\[［【][^\]］】]*[\]］】]\s*/, '');
  s = s.replace(/^第\d+回\s*/, '');
  const era = '(?:令和|平成|昭和|大正|明治)(?:元|\\d{1,2})年(?:度|版)?';
  s = s.replace(new RegExp('^' + era + '(?:[・~〜～\\-]' + era + ')?'), '');
  s = s.replace(/^\d{4}(?:年度|年版|年)?/, '');
  const m = s.match(/^(.{2,24}?(?:世論調査|基礎調査))/);
  return m ? m[1].replace(/[\s　]+/g, '') : null;
}

/* 規格・共通接尾辞シリーズ：GTFS等の規格名で終わるものを束ねる */
const STANDARD_SUFFIXES = [
  { re: /GTFS(?:-JP)?(?:データ)?\s*$/i, name: 'GTFSデータ' },
];
function standardOf(title) {
  const s = String(title || '');
  for (const st of STANDARD_SUFFIXES) if (st.re.test(s)) return st.name;
  return null;
}

/* ノード = シリーズ束 or 単独データセット */
const nodeTitle = (node) => node.series || node.datasets[0].title || '';

/* 全データセットから階層（分野 → シリーズ → データセット）を組み立てる。
   子数の上限は設けない。意味のある束ねだけを行う */
function buildHierarchy(datasets) {
  const usable = datasets.filter((ds) => {
    const o = overrideOf(ds);
    return !(o && o.exclude);
  });
  const nodes = [];
  const inSeries = new Set();
  const addSeries = (name, members, field) => {
    members.forEach((d) => inSeries.add(d));
    nodes.push({ series: name, datasets: members, field: field || seriesField(members) });
  };
  const groupBy = (keyFn) => {
    const map = new Map();
    for (const ds of usable) {
      if (inSeries.has(ds)) continue;
      const o = overrideOf(ds);
      if (o && 'series' in o) continue;
      const key = keyFn(ds);
      if (!key) continue;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(ds);
    }
    return map;
  };
  // 1) 刊行物（統計年鑑等）：章の内容で分野に散らさず、刊行物として束ねる。
  //    分野は刊行物名の内容で決める（交通統計年鑑は交通）
  for (const [name, members] of groupBy((ds) => publicationOf(ds.title))) {
    if (members.length >= 2) addSeries(name, members, publicationField(name));
  }
  // 1.5) 調査刊行物（世論調査・基礎調査）：テーマ別・回別を調査名で束ねる
  for (const [name, members] of groupBy((ds) => surveyOf(ds.title))) {
    if (members.length >= 2) addSeries(name, members);
  }
  // 2) 規格・共通接尾辞（GTFS等）
  for (const [name, members] of groupBy((ds) => standardOf(ds.title))) {
    if (members.length >= 2) addSeries(name, members);
  }
  // 3) 正規化名が一致する系列（時間・地区・年代違い）
  const byKey = new Map();
  for (const ds of usable) {
    if (inSeries.has(ds)) continue;
    const o = overrideOf(ds);
    let key = null;
    if (o && 'series' in o) key = o.series;
    else {
      const k = normalizeTitle(ds.title);
      key = k.length >= 3 ? k : null;
    }
    if (key) {
      if (!byKey.has(key)) byKey.set(key, []);
      byKey.get(key).push(ds);
    }
  }
  for (const [key, members] of byKey) {
    if (members.length < 2) continue;
    const sorted = [...members].sort((a, b) =>
      String(b.metadata_modified || '').localeCompare(String(a.metadata_modified || '')));
    const o = overrideOf(sorted[0]);
    addSeries((o && o.series) || normalizeTitle(sorted[0].title, true) || key, members);
  }
  // 4) 接頭辞が共通する系列（「○○・△△」「○○（△△）」の○○、3件以上）
  const byPrefix = new Map();
  for (const ds of usable) {
    if (inSeries.has(ds)) continue;
    const o = overrideOf(ds);
    if (o && 'series' in o) continue;
    let t = String(ds.title || '').replace(/^[\[［]*[\]］】]\s*/, '');
    t = t.replace(/^(?:令和|平成|昭和|大正|明治)(?:元|\d{1,2})年(?:度|版)?[・\s]*/, '');
    const m = t.match(/^(.{4,}?)[・：:／（(]/);
    if (!m) continue;
    const prefix = m[1].trim();
    if (prefix.length < 4 || STOP_TOKENS.has(prefix)) continue;
    if (/^(?:令和|平成|昭和|大正|明治|\d)/.test(prefix)) continue;
    /* 判定キーは正規化する（自治体名の有無、接尾辞「一覧」の有無で
       割れないように。例「介護保険指定事業所一覧（…）」と
       「介護保険指定事業所（…）」は同じシリーズ） */
    let key = prefix.replace(/[\s　]+/g, '');
    if (SITE.orgName && key.startsWith(SITE.orgName)) key = key.slice(SITE.orgName.length);
    key = key.replace(/(?:一覧表|一覧|リスト)$/, '');
    if (key.length < 3 || STOP_TOKENS.has(key)) continue;
    if (!byPrefix.has(key)) byPrefix.set(key, { members: [], prefixes: new Map() });
    const entry = byPrefix.get(key);
    entry.members.push(ds);
    entry.prefixes.set(prefix, (entry.prefixes.get(prefix) || 0) + 1);
  }
  for (const [key, entry] of byPrefix) {
    const { members, prefixes } = entry;
    if (members.length < 3 || members.some((d) => inSeries.has(d))) continue;
    /* 表示名は元の表記を保つ（最も多い接頭辞から接尾辞「一覧」だけ落とす。
       自治体名は落とさない。「港区の環境に関する…」が「の環境…」にならないように） */
    const display = [...prefixes.entries()].sort((a, b) => b[1] - a[1])[0][0]
      .replace(/(?:一覧表|一覧|リスト)$/, '');
    addSeries(display.length >= 3 ? display : key, members);
  }
  // 5) 単独データセット
  for (const ds of usable) {
    if (!inSeries.has(ds)) nodes.push({ series: null, datasets: [ds], field: fieldOf(ds) });
  }
  // 分野（最大グループ）は件数によらず常に出す
  const fields = FIELD_ORDER
    .map((f) => ({ field: f, nodes: nodes.filter((n) => n.field === f) }))
    .filter((x) => x.nodes.length)
    .map((x) => ({
      field: x.field,
      count: x.nodes.reduce((n, node) => n + node.datasets.length, 0),
      files: x.nodes.reduce((n, node) => n + fileCountOf(node.datasets), 0),
      items: x.nodes.length,
      nodes: sortNodes(x.nodes),
    }));
  const seriesCount = nodes.filter((n) => n.series).length;
  const itemCount = nodes.length;
  return { fields, total: usable.length, seriesCount, itemCount, files: fileCountOf(usable) };
}

/* ノードの並び順（並び替え指定に従う） */
function sortNodes(nodes) {
  const arr = [...nodes];
  const latest = (node) => node.datasets.reduce(
    (m, ds) => Math.max(m, Date.parse(ds.metadata_modified || '') || 0), 0);
  const v = sortEl ? sortEl.value : 'modified';
  if (v === 'title') {
    arr.sort((a, b) => nodeTitle(a).localeCompare(nodeTitle(b), 'ja'));
  } else if (v === 'title-desc') {
    arr.sort((a, b) => nodeTitle(b).localeCompare(nodeTitle(a), 'ja'));
  } else if (v === 'modified-asc') {
    arr.sort((a, b) => latest(a) - latest(b));
  } else {
    arr.sort((a, b) => latest(b) - latest(a));
  }
  return arr;
}

/* ================= 表示 ================= */

/* プレビュー可能な形式。別ページ（preview.html）で開く。
   方針（伊藤さん決定 2026-12-16）：直接表示できる形式のみ。
   展開・変換・抽出などの解析が必要な形式（ZIP・Excel・DOCX/PPTX・
   GTFS・ODS/ODT・SHP等）はプレビュー対象とせず、ボタン自体を出さない。
   FGBは伊藤さん指摘（2026-12-16「fgbはプレビューできますよね」）により
   プレビュー対象とする（GeoJSONと同じタブ表示）。SHP（ZIP入り含む）も
   伊藤さん質問（2026-12-16「shpもジップにまとめていれば参照できないですかね」）
   を受けてプレビュー対象とする（GeoJSONと同じタブ表示）。
   ただしリソース行・リソース名のクリックは全形式ともプレビュー画面を
   開く（ダウンロードは開始しない）。プレビュー不可形式の画面では
   メタデータ＋案内＋ダウンロードボタンを表示する */
const PREVIEW_KINDS = {
  PDF: 'pdf', CSV: 'csv', TSV: 'csv',
  JPEG: 'image', JPG: 'image', PNG: 'image', GIF: 'image', WEBP: 'image', SVG: 'image',
  GEOJSON: 'geojson', JSON: 'json', KML: 'kml', KMZ: 'kmz', FGB: 'fgb', SHP: 'shp',
  TXT: 'text', GML: 'text', XML: 'text', DXF: 'text',
  HTML: 'html', HTM: 'html',
  MP4: 'video', WEBM: 'video', MOV: 'video',
  MP3: 'audio', WAV: 'audio', OGG: 'audio', M4A: 'audio',
  XLSX: 'sheet', XLS: 'sheet', XLSM: 'sheet', ODS: 'sheet',
  DOCX: 'office', PPTX: 'office', ODT: 'office', ODP: 'office',
  ZIP: 'zip', GTFS: 'zip',
};
const previewKindOf = (r) => {
  /* FGB・SHP（ZIP入り含む）はプレビュー対象（kind=fgb/shp。
     formatOfでFlatGeobuf→FGB、Shapefile・シェープファイルZIP→SHPに
     正規化済み）。単体.shpもURL拡張子で拾う */
  const byFormat = PREVIEW_KINDS[formatOf(r)];
  if (byFormat) return byFormat;
  if (/\.shp(\.zip)?$/i.test(String(r.url || '').split(/[?#]/)[0])) return 'shp';
  const m = String(r.url || '').split(/[?#]/)[0]
    .match(/\.(pdf|csv|tsv|jpe?g|png|gif|webp|svg|geojson|json|txt|kml|kmz|gml|xml|dxf|html?|mp4|webm|mov|mp3|wav|ogg|m4a|fgb|xlsx|xls|xlsm|ods|docx|pptx|odt|odp|zip|gtfs)$/i);
  if (m) return PREVIEW_KINDS[m[1].toUpperCase().replace('JPG', 'JPEG')] || 'file';
  return 'file'; // どんなデータでもプレビューを作る（メタデータ＋中身表示）
};

function resourceRow(r, datasetTitle, ds) {
  const url = safeUrl(r.url);
  const name = r.name || r.description || url || '（名称なし）';
  const meta = [fmtSize(r.size), fmtDate(r.last_modified || r.created)]
    .filter(Boolean).join('｜');
  const desc = r.description && r.description !== name
    ? `<span class="res-desc">${esc(r.description)}</span>` : '';
  let buttons = '';
  let previewUrl = '';
  const kind = url ? previewKindOf(r) : null;
  if (url) {
    // 中継対象ホストは中継経由で添付ファイルとして保存させる
    let downloadUrl = url;
    if (SITE.useProxy) {
      try {
        if ((SITE.dataHosts || []).includes(new URL(url).hostname)) {
          downloadUrl = 'proxy/data?download=1&url=' + encodeURIComponent(url);
        }
      } catch (e) { /* 直接リンクのまま */ }
    }
    /* プレビュー画面のメタデータ表示用に、リソース／データセットの
       メタデータをURLパラメータで渡す（説明文は上限付き。プレビュー側で
       カタログAPIを再取得できれば全文に差し替える）。
       プレビュー不可形式は kind を付けずに開き、画面側でメタデータ＋
       「この形式はプレビューできません」案内＋ダウンロードを表示する */
    const q = new URLSearchParams({ url, name, dataset: datasetTitle || '' });
    if (kind) q.set('kind', kind);
    const put = (k, v) => { if (v !== '' && v != null) q.set(k, String(v)); };
    put('format', formatOf(r));
    put('size', r.size || '');
    put('updated', r.last_modified || r.created || '');
    put('rid', r.id || '');
    if (r.description && r.description !== name) {
      put('rdesc', String(r.description).slice(0, 500));
    }
    if (ds) {
      put('dsname', ds.name || '');
      put('license', ds.license_title || '');
      put('license_url', safeUrl(ds.license_url));
      put('dsupdated', ds.metadata_modified || '');
      if (ds.notes) put('desc', String(ds.notes).slice(0, 1000));
    }
    previewUrl = 'preview.html?' + q.toString();
    if (kind) {
      buttons += `<a class="res-btn res-preview" href="${esc(previewUrl)}" target="_blank" rel="noopener" data-format="${esc(formatOf(r))}" data-kind="${esc(kind)}">プレビュー</a>`;
    }
    buttons += `<a class="res-btn res-download" href="${esc(downloadUrl)}" download data-format="${esc(formatOf(r))}">ダウンロード</a>`;
  }
  /* リソース名クリックは公開先ファイルではなくプレビュー画面を開く
     （伊藤さん指示 2026-12-16：ダウンロードは望んでいない） */
  const head = url
    ? `<a class="res-name" href="${esc(previewUrl)}" target="_blank" rel="noopener" title="${esc(name)}" data-format="${esc(formatOf(r))}" data-kind="${esc(kind || '')}">${esc(name)}</a>`
    : `<span class="res-name" title="${esc(name)}">${esc(name)}</span>`;
  const rowAttrs = url
    ? ` data-preview="${esc(previewUrl)}" data-format="${esc(formatOf(r))}" data-kind="${esc(kind || '')}" title="クリックでプレビュー画面を開きます"`
    : '';
  /* 表示順：容量、更新日（スラッシュ表記）、プレビュー、ダウンロード
     （伊藤さん指示 2026-12-16。スマホ2行表示でも同じ順序） */
  return `<li class="res-item"${rowAttrs}>
<span class="fresh-left">${freshBadgeHtml(resourceTime(r), fmtDate(r.last_modified || r.created))}</span><span class="badge">${esc(formatOf(r))}</span><span class="res-info"><span class="res-name-wrap">${head}</span>${desc}</span><span class="res-meta">${esc(meta)}</span><span class="res-buttons">${buttons}</span>
  </li>`;
}

/* 30件ずつの遅延表示（件数対策。階層の分割はしない） */
function renderLazy(container, items, renderItem) {
  let shown = 0;
  const more = document.createElement('button');
  more.type = 'button';
  more.className = 'catalog-more';
  const step = () => {
    const next = items.slice(shown, shown + PAGE_RENDER);
    for (const item of next) container.insertBefore(renderItem(item), more);
    shown += next.length;
    if (shown >= items.length) more.remove();
    else more.textContent = `もっと見る（残り${items.length - shown}件）`;
  };
  more.addEventListener('click', step);
  container.appendChild(more);
  step();
}

/* 最小単位＝同じデータを示す別ファイル形式のリソースの集まり。
   別データのファイルを形式（PDF等）でまとめることはしない。
   同じデータかは、拡張子と形式名を取り除いた名前の一致で判定する。
   系列データ（年度別ファイル等）が1データセットに入っている場合は
   ファイル単位で並べ、多い場合のみ年で分ける（年→ファイル）。 */
function resourceBaseKey(r) {
  let name = String(r.name || '');
  if (!name && r.url) {
    try { name = decodeURIComponent(new URL(r.url).pathname.split('/').pop() || ''); } catch (e) { name = ''; }
  }
  return name
    .replace(/\.[A-Za-z0-9]{2,5}$/, '')
    .replace(/[（(\[【]\s*(csv|tsv|pdf|xls|xlsx|geojson|json|xml|zip|shp|fgb|kml|txt|html?)\s*[）)\]】]/gi, '')
    .replace(/[\s　_\-・/／]+/g, '')
    .toLowerCase();
}
function renderResources(container, resources, datasetTitle, dsKey, ds) {
  const resList = (list) => (parent) => {
    const ul = document.createElement('ul');
    ul.className = 'res-list';
    parent.appendChild(ul);
    renderLazy(ul, list, (r) => {
      const li = document.createElement('template');
      li.innerHTML = resourceRow(r, datasetTitle, ds);
      return li.content.firstElementChild;
    });
  };
  // 同じデータ（最小単位）ごとにまとめ、単位内は形式順、単位間は名前順
  const units = new Map();
  for (const r of resources) {
    const k = resourceBaseKey(r) || String(r.id || r.url || Math.random());
    if (!units.has(k)) units.set(k, []);
    units.get(k).push(r);
  }
  const sorted = [...units.values()]
    .map((list) => list.sort((a, b) => formatOf(a).localeCompare(formatOf(b))))
    .sort((a, b) => String(a[0].name || '').localeCompare(String(b[0].name || ''), 'ja', { numeric: true }))
    .flat();
  const yearOf = (r) => {
    const m = String(r.name || r.description || '')
      .match(/(令和|平成|昭和)(元|\d{1,2})年|(\d{4})年/);
    return m ? m[0] : null;
  };
  if (sorted.length > PAGE_RENDER) {
    const byYear = new Map(); const noYear = [];
    for (const r of sorted) {
      const y = yearOf(r);
      if (y) {
        if (!byYear.has(y)) byYear.set(y, []);
        byYear.get(y).push(r);
      } else noYear.push(r);
    }
    if (byYear.size >= 2 && noYear.length < sorted.length / 2) {
      const years = [...byYear.entries()].sort((a, b) => a[0].localeCompare(b[0], 'ja', { numeric: true }));
      for (const [y, rs] of years) {
        container.appendChild(collapsibleSection('catalog-subgroup', y, rs.length + '件', resList(rs),
          (dsKey || datasetTitle) + '/year:' + y, freshDotOfResources(rs)));
      }
      if (noYear.length) resList(noYear)(container);
      return;
    }
  }
  resList(sorted)(container);
}

/* 更新頻度（CKAN extras の frequency / 更新頻度。無ければ出さない） */
function frequencyOf(ds) {
  if (ds.frequency) return String(ds.frequency).trim();
  for (const e of ds.extras || []) {
    if (e.key === 'frequency' || e.key === '更新頻度') return String(e.value || '').trim();
  }
  return '';
}
function datasetCard(ds) {
  const resources = ds.resources || [];
  const formats = [...new Set(resources.map(formatOf))];
  const key = datasetKey(ds);
  const latestRes = (resources || []).reduce((a, r) =>
    (resourceTime(r) > resourceTime(a || {}) ? r : a), null);
  const updatedDate = (latestRes && resourceTime(latestRes))
    ? fmtDate(latestRes.last_modified || latestRes.created)
    : fmtDate(ds.metadata_modified);
  const meta = [
    updatedDate ? '更新 ' + updatedDate : '',
    'ファイル ' + resources.length + '件',
  ].filter(Boolean).join('｜');
  const notes = ds.notes ? `<p class="ds-notes">${esc(ds.notes)}</p>` : '';
  /* ライセンス・更新頻度は詳細内に。メタデータに無いものは出さない */
  const licUrl = safeUrl(ds.license_url);
  const lic = ds.license_title
    ? 'ライセンス：' + (licUrl
      ? `<a href="${esc(licUrl)}" target="_blank" rel="noopener">${esc(ds.license_title)}</a>`
      : esc(ds.license_title))
    : '';
  const freq = frequencyOf(ds) ? '更新頻度：' + esc(frequencyOf(ds)) : '';
  const detailMeta = [lic, freq].filter(Boolean).join('｜');
  const officialUrl = safeUrl(ds.official_url) ||
    (CATALOG_DATASET_URL && ds.name ? CATALOG_DATASET_URL + encodeURIComponent(ds.name) : '');
  const official = officialUrl
    ? `<p class="ds-official"><a href="${esc(officialUrl)}" target="_blank" rel="noopener">公式カタログで詳細を見る</a></p>`
    : '';
  const card = document.createElement('article');
  card.className = 'catalog-card';
  card.dataset.key = key;
  card.innerHTML = `
    <button type="button" class="ds-head" aria-expanded="false">
      <span class="fresh-left">${freshBadgeOfDataset(ds)}</span>
      <span class="ds-title-text">${esc(ds.title || ds.name || '（名称なし）')}</span>
      <span class="ds-formats">${formats.map((f) => `<span class="badge">${esc(f)}</span>`).join('')}</span>
      <span class="ds-toggle" aria-hidden="true">▸</span>
    </button>
    <p class="ds-meta">${esc(meta)}</p>
    <div class="ds-body" hidden>
      ${detailMeta ? `<p class="ds-detail-meta">${detailMeta}</p>` : ''}
      ${notes}
      <div class="res-formats"></div>
      ${official}
    </div>`;
  const head = card.querySelector('.ds-head');
  const body = card.querySelector('.ds-body');
  let rendered = false;
  const setOpen = (open) => {
    if (open && !rendered) {
      const box = card.querySelector('.res-formats');
      if (resources.length) renderResources(box, resources, ds.title || ds.name || '', key, ds);
      else box.innerHTML = '<p class="ds-notes">ファイルがありません</p>';
      rendered = true;
    }
    body.hidden = !open;
    head.setAttribute('aria-expanded', String(open));
    card.classList.toggle('open', open);
  };
  card._setOpen = setOpen;
  head.addEventListener('click', () => {
    const open = body.hidden;
    setOpen(open);
    if (key) {
      if (open) openDatasets.add(key); else openDatasets.delete(key);
      syncUrl('push');
    }
  });
  if (key && openDatasets.has(key)) setOpen(true);
  return card;
}

/* 並び順をデータセット配列へ適用 */
function sortDatasets(list) {
  const arr = [...list];
  if (sortEl.value === 'title') {
    arr.sort((a, b) => String(a.title || '').localeCompare(String(b.title || ''), 'ja'));
  } else if (sortEl.value === 'title-desc') {
    arr.sort((a, b) => String(b.title || '').localeCompare(String(a.title || ''), 'ja'));
  } else if (sortEl.value === 'modified-asc') {
    arr.sort((a, b) => String(a.metadata_modified || '').localeCompare(String(b.metadata_modified || '')));
  } else {
    arr.sort((a, b) => String(b.metadata_modified || '').localeCompare(String(a.metadata_modified || '')));
  }
  return arr;
}

/* 折りたたみセクション（分野・シリーズ・年共通）。中身は初回展開時に描画。
   keyで開閉状態を保持し、再描画でも開いたままにする */
function collapsibleSection(className, title, countText, renderBody, key, markHtml) {
  const section = document.createElement('section');
  section.className = className;
  if (key) section.dataset.sectionKey = key;
  section.innerHTML = `
    <button type="button" class="sec-head" aria-expanded="false">
      ${markHtml || ''}<span class="sec-title">${esc(title)}</span>
      <span class="sec-count">${esc(countText)}</span>
      <span class="ds-toggle" aria-hidden="true">▸</span>
    </button>
    <div class="sec-body" hidden></div>`;
  const head = section.querySelector('.sec-head');
  const body = section.querySelector('.sec-body');
  let rendered = false;
  const setOpen = (open) => {
    if (open && !rendered) { renderBody(body); rendered = true; }
    body.hidden = !open;
    head.setAttribute('aria-expanded', String(open));
    section.classList.toggle('open', open);
    if (key) { if (open) openSections.add(key); else openSections.delete(key); }
  };
  section._setOpen = setOpen;
  head.addEventListener('click', () => setOpen(body.hidden));
  if (key && openSections.has(key)) setOpen(true);
  return section;
}

function renderNodes(container, nodes, parentKey) {
  renderLazy(container, nodes, (node) => {
    if (node.series) {
      return collapsibleSection(
        'catalog-series', node.series,
        `ファイル${fileCountOf(node.datasets)}件`,
        (body) => renderLazy(body, sortDatasets(node.datasets), datasetCard),
        `${parentKey}/series:${node.series}`, freshDotOfDatasets(node.datasets));
    }
    return datasetCard(node.datasets[0]);
  });
}

/* 階層表示。keep（絞り込み後のデータセット集合）が渡された場合は
   該当しない枝（分野・シリーズ・データセット）を隠し、件数表示も
   絞り込み後の件数に合わせる。形式・更新時期・大項目フィルタ中も
   フラット表示に切り替えない（伊藤さん指示 2026-12-16） */
function renderHierarchy(hierarchy, keep) {
  lastHierarchy = hierarchy || buildHierarchy(allDatasets);
  const total = lastHierarchy.total;
  const fields = lastHierarchy.fields
    .map((entry) => {
      const nodes = entry.nodes
        .map((node) => (keep
          ? { ...node, datasets: node.datasets.filter((ds) => keep.has(ds)) }
          : node))
        .filter((node) => node.datasets.length);
      const datasets = nodes.flatMap((n) => n.datasets);
      return {
        field: entry.field, nodes,
        count: datasets.length, files: fileCountOf(datasets),
      };
    })
    .filter((entry) => entry.nodes.length);
  const shownCount = fields.reduce((n, e) => n + e.count, 0);
  const files = fields.reduce((n, e) => n + e.files, 0);
  listEl.innerHTML = '';
  moreBtn.hidden = true;
  if (!shownCount) {
    countEl.textContent = '該当するデータセットがありません';
    return;
  }
  countEl.textContent = `ファイル${files}件`;
  for (const entry of fields) {
    const key = 'field:' + entry.field;
    listEl.appendChild(collapsibleSection(
      'catalog-field', entry.field, `ファイル${entry.files}件`,
      (body) => renderNodes(body, entry.nodes, key), key,
      freshDotOfDatasets(entry.nodes.flatMap((n) => n.datasets))));
  }
}

/* 一覧表示はグループ（分野・シリーズ）を出さず、最小単位を直接並べる */
function unitsOfDataset(ds) {
  const units = new Map();
  for (const r of ds.resources || []) {
    const k = resourceBaseKey(r) || String(r.id || r.url || Math.random());
    if (!units.has(k)) units.set(k, []);
    units.get(k).push(r);
  }
  return [...units.values()].map((list) => ({
    ds,
    resources: list.sort((a, b) => formatOf(a).localeCompare(formatOf(b))),
  }));
}
function unitCard(unit) {
  const card = document.createElement('article');
  card.className = 'catalog-card unit-card';
  card.dataset.key = datasetKey(unit.ds);
  const title = unit.ds.title || unit.ds.name || '';
  const ul = document.createElement('ul');
  ul.className = 'res-list';
  for (const r of unit.resources) {
    const li = document.createElement('template');
    li.innerHTML = resourceRow(r, title, unit.ds);
    ul.appendChild(li.content.firstElementChild);
  }
  const head = document.createElement('p');
  head.className = 'ds-meta unit-dataset';
  head.textContent = title;
  card.appendChild(head);
  card.appendChild(ul);
  return card;
}
function renderMore(count) {
  if (flatUnits) {
    const next = flatUnits.slice(shown, shown + (count || PAGE_RENDER));
    for (const unit of next) listEl.appendChild(unitCard(unit));
    shown += next.length;
    moreBtn.hidden = shown >= flatUnits.length;
    const unitFiles = flatUnits.reduce((n, u) => n + u.resources.length, 0);
    countEl.textContent = `ファイル${unitFiles}件`;
    return;
  }
  const next = filtered.slice(shown, shown + (count || PAGE_RENDER));
  for (const ds of next) listEl.appendChild(datasetCard(ds));
  shown += next.length;
  moreBtn.hidden = shown >= filtered.length;
  countEl.textContent = `ファイル${fileCountOf(filtered)}件`;
}

const findCard = (key) => [...listEl.querySelectorAll('.catalog-card')]
  .find((c) => c.dataset.key === key) || null;
const findSection = (key) => [...listEl.querySelectorAll('[data-section-key]')]
  .find((el) => el.dataset.sectionKey === key) || null;

/* URLで指定された（開いた）データセットまで階層・遅延表示を開いて見せる */
function revealDataset(key) {
  const ds = allDatasets.find((d) => datasetKey(d) === key);
  if (!ds) return false;
  /* フラット表示はキーワード検索中と一覧表示指定時のみ。
     形式・更新時期・大項目フィルタ中は階層表示のまま */
  const flat = searchEl.value.trim() || (viewEl && viewEl.value === 'flat');
  if (!filtered.includes(ds)) return false; // 絞り込みで除外されている
  let card = findCard(key);
  if (!card && lastHierarchy && !flat) {
    for (const entry of lastHierarchy.fields) {
      const node = entry.nodes.find((n) => n.datasets.includes(ds));
      if (!node) continue;
      const fieldSec = findSection('field:' + entry.field);
      if (fieldSec && fieldSec.querySelector('.sec-body').hidden) fieldSec._setOpen(true);
      if (node.series) {
        const seriesSec = findSection(`field:${entry.field}/series:${node.series}`);
        if (seriesSec && seriesSec.querySelector('.sec-body').hidden) seriesSec._setOpen(true);
      }
      break;
    }
    for (let i = 0; i < 500 && !card; i++) {
      const more = [...listEl.querySelectorAll('.catalog-more')]
        .find((b) => b.id !== 'catalogMore' && b.isConnected && !b.closest('[hidden]'));
      if (!more) break;
      more.click();
      card = findCard(key);
    }
  }
  while (!card && shown < (flatUnits ? flatUnits.length : filtered.length)) {
    renderMore();
    card = findCard(key);
  }
  if (!card) return false;
  const bodyEl = card.querySelector('.ds-body');
  if (bodyEl && bodyEl.hidden) card._setOpen(true);
  card.scrollIntoView({ block: 'start' });
  return true;
}

function applyFilter(opts) {
  const y = window.scrollY;
  const words = normalizeSearch(searchEl.value.trim()).split(/\s+/).filter(Boolean);
  const fDays = freshDays();
  /* 大項目（分野）の判定は階層のノード単位（シリーズは束ねた分野）に合わせる */
  const hierarchy = buildHierarchy(allDatasets);
  const fieldOfDataset = new Map();
  for (const entry of hierarchy.fields) {
    for (const node of entry.nodes) {
      for (const ds of node.datasets) fieldOfDataset.set(ds, entry.field);
    }
  }
  const matched = allDatasets.filter((ds) => {
    const o = overrideOf(ds);
    if (o && o.exclude) return false;
    if (selectedFormats.size
        && !(ds.resources || []).some((r) => selectedFormats.has(formatOf(r)))) return false;
    if (fDays) {
      const t = datasetLatestTime(ds);
      if (!t || Date.now() - t > fDays * DAY_MS) return false;
    }
    if (selectedFields.size && !selectedFields.has(fieldOfDataset.get(ds))) return false;
    if (!words.length) return true;
    if (!ds._searchHay) {
      ds._searchHay = normalizeSearch([ds.title, ds.notes,
        ...(ds.tags || []).map((t) => t.name),
        ...(ds.resources || []).map((r) => r.name)].join(' '));
    }
    return words.every((w) => ds._searchHay.includes(w));
  });
  /* 形式・更新時期・大項目フィルタでは階層表示のまま該当しない枝を隠す。
     フラット表示はキーワード検索中と一覧表示指定時のみ（従来どおり） */
  if (!words.length && (!viewEl || viewEl.value === 'hierarchy')) {
    filtered = matched;
    flatUnits = null;
    shown = 0;
    renderHierarchy(hierarchy, new Set(matched));
  } else {
    filtered = sortDatasets(matched);
    flatUnits = filtered.flatMap(unitsOfDataset);
    shown = 0;
    listEl.innerHTML = '';
    if (!filtered.length) {
      countEl.textContent = '該当するデータセットがありません';
      moreBtn.hidden = true;
    } else {
      // 開いているデータセットが初期表示範囲に入るまで広げる（開閉が飛ばないように）
      let initial = PAGE_RENDER;
      flatUnits.forEach((unit, i) => {
        if (openDatasets.has(datasetKey(unit.ds))) initial = Math.max(initial, i + 1);
      });
      renderMore(initial);
    }
  }
  // 再描画でスクロール位置が飛ばないように戻す
  if (!opts || !opts.noScrollRestore) window.scrollTo(0, y);
}

/* 左バーのデータ形式フィルタ（複数選択チェックボックス＋件数。件数の多い順。
   姫路市オープンデータカタログの左側フィルタ欄を参考） */
function buildFormatOptions(fmtCount) {
  if (!formatListEl) return;
  formatListEl.innerHTML = '';
  const clear = document.createElement('button');
  clear.type = 'button';
  clear.className = 'format-clear';
  clear.textContent = '選択を解除';
  clear.addEventListener('click', () => {
    if (!selectedFormats.size) return;
    selectedFormats.clear();
    syncFormatUi();
    applyFilter();
    syncUrl('push');
  });
  formatListEl.appendChild(clear);
  for (const [f, n] of [...fmtCount.entries()].sort((a, b) => b[1] - a[1])) {
    const label = document.createElement('label');
    label.className = 'format-option';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.value = f;
    cb.checked = selectedFormats.has(f);
    cb.addEventListener('change', () => {
      if (cb.checked) selectedFormats.add(f); else selectedFormats.delete(f);
      syncFormatUi();
      applyFilter();
      syncUrl('push');
    });
    label.appendChild(cb);
    const name = document.createElement('span');
    name.className = 'format-name';
    name.textContent = f;
    label.appendChild(name);
    const count = document.createElement('span');
    count.className = 'format-count';
    count.textContent = `${n}件`;
    label.appendChild(count);
    formatListEl.appendChild(label);
  }
  // URLで指定された未知の形式は落とす
  for (const f of [...selectedFormats]) if (!fmtCount.has(f)) selectedFormats.delete(f);
  syncFormatUi();
}

/* 左バーの大項目（分野）フィルタ（複数選択チェックボックス＋件数。
   統一11分類の表示順。件数は全データセット中の分野別件数） */
function buildFieldOptions(fieldCount) {
  if (!fieldListEl) return;
  fieldListEl.innerHTML = '';
  const clear = document.createElement('button');
  clear.type = 'button';
  clear.className = 'format-clear';
  clear.textContent = '選択を解除';
  clear.addEventListener('click', () => {
    if (!selectedFields.size) return;
    selectedFields.clear();
    syncFieldUi();
    applyFilter();
    syncUrl('push');
  });
  fieldListEl.appendChild(clear);
  for (const f of FIELD_ORDER) {
    const n = fieldCount.get(f) || 0;
    if (!n) continue;
    const label = document.createElement('label');
    label.className = 'format-option';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.value = f;
    cb.checked = selectedFields.has(f);
    cb.addEventListener('change', () => {
      if (cb.checked) selectedFields.add(f); else selectedFields.delete(f);
      syncFieldUi();
      applyFilter();
      syncUrl('push');
    });
    label.appendChild(cb);
    const name = document.createElement('span');
    name.className = 'format-name';
    name.textContent = f;
    label.appendChild(name);
    const count = document.createElement('span');
    count.className = 'format-count';
    count.textContent = `${n}件`;
    label.appendChild(count);
    fieldListEl.appendChild(label);
  }
  // その自治体に無い分野の選択は落とす
  for (const f of [...selectedFields]) if (!fieldCount.get(f)) selectedFields.delete(f);
  syncFieldUi();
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
  /* スマホでは左バーを初期は折りたたみ、一覧を圧迫しない（選択中は開く） */
  if (window.matchMedia && window.matchMedia('(max-width: 760px)').matches) {
    if (formatEl) formatEl.open = false;
    if (freshWrapEl) freshWrapEl.open = false;
    if (fieldEl) fieldEl.open = false;
  }
  readUrlState();
  if (formatEl && selectedFormats.size) formatEl.open = true;
  if (freshWrapEl && freshValue()) freshWrapEl.open = true;
  if (fieldEl && selectedFields.size) fieldEl.open = true;
  countEl.textContent = '取得中… 0件';
  try {
    const all = [];
    for (let start = 0; ; start += API_PAGE_SIZE) {
      const fq = SITE.catalogAllFq ? `&fq=${encodeURIComponent(SITE.catalogAllFq)}` : '';
      const q = SITE.catalogQ ? `&q=${encodeURIComponent(SITE.catalogQ)}` : '';
      const resp = await fetch(`${API_BASE}package_search?rows=${API_PAGE_SIZE}&start=${start}${fq}${q}`);
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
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
      countEl.textContent = `取得中… ${all.length}件` + (count > all.length ? `（全${count}件）` : '');
      if (!page.length || all.length >= count) break;
    }
    allDatasets = all.map(normalizeDataset).filter(orgMatches);
  } catch (e) {
    countEl.textContent = 'データセット一覧を取得できませんでした。通信環境を確認して再読み込みしてください。';
    return;
  }
  const fmtCount = new Map();
  for (const ds of allDatasets) {
    for (const f of new Set((ds.resources || []).map(formatOf))) {
      fmtCount.set(f, (fmtCount.get(f) || 0) + 1);
    }
  }
  buildFormatOptions(fmtCount);
  const fieldCount = new Map(
    buildHierarchy(allDatasets).fields.map((e) => [e.field, e.count]));
  buildFieldOptions(fieldCount);
  syncUrl('replace'); // 未知形式などを落としたURLに整える
  applyFilter({ noScrollRestore: true });
  const firstOpen = [...openDatasets][0];
  if (firstOpen) revealDataset(firstOpen);
}

let searchUrlTimer = null;
let searchGaTimer = null;
searchEl.addEventListener('input', () => {
  applyFilter();
  clearTimeout(searchUrlTimer);
  searchUrlTimer = setTimeout(() => syncUrl('replace'), 300);
  clearTimeout(searchGaTimer);
  searchGaTimer = setTimeout(() => {
    if (searchEl.value.trim()) {
      gaEvent('catalog_search', {
        result_count: filtered.length,
        format_count: selectedFormats.size,
        field_count: selectedFields.size,
        fresh: freshValue(),
        sort: sortEl.value,
      });
    }
  }, 800);
});
sortEl.addEventListener('change', () => { applyFilter(); syncUrl('push'); });
if (freshEl) freshEl.addEventListener('change', () => { syncFreshUi(); applyFilter(); syncUrl('push'); });
if (viewEl) viewEl.addEventListener('change', () => { applyFilter(); syncUrl('push'); });
moreBtn.addEventListener('click', () => renderMore());

/* 戻る/進む：URLから状態を復元する */
window.addEventListener('popstate', () => {
  applyingUrl = true;
  readUrlState();
  applyingUrl = false;
  applyFilter({ noScrollRestore: true });
  const firstOpen = [...openDatasets][0];
  if (firstOpen && !findCard(firstOpen)) revealDataset(firstOpen);
  else {
    const y = scrollByUrl.get(location.href);
    if (y != null) window.scrollTo(0, y);
  }
});

/* リソース行クリック＝プレビュー画面を開く（伊藤さん指示 2026-12-16。
   ダウンロードは開始しない）。リソース名・プレビュー／ダウンロード
   ボタンはリンク自体の動作に任せ、二重に開かない。
   GA：ダウンロード／プレビュー（形式・自治体キーのみ） */
listEl.addEventListener('click', (e) => {
  const closest = (sel) => (e.target.closest ? e.target.closest(sel) : null);
  const dl = closest('.res-download');
  const pv = closest('.res-preview') || closest('a.res-name');
  if (dl) { gaEvent('download', { format: dl.dataset.format || '' }); return; }
  if (pv) return; // preview_openはプレビュー画面側で1回だけ計上する
  if (closest('a, button')) return;
  const row = closest('.res-item[data-preview]');
  if (!row) return;
  // 文字選択中のクリックでは開かない
  const sel = window.getSelection ? String(window.getSelection()) : '';
  if (sel) return;
  window.open(row.dataset.preview, '_blank', 'noopener');
});

/* Esc：開いたデータセット詳細を閉じる（左バーは常設のため対象外） */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const body = e.target.closest ? e.target.closest('.ds-body') : null;
    if (body) {
      const card = body.closest('.catalog-card');
      if (card && card._setOpen) {
        card._setOpen(false);
        if (card.dataset.key) {
          openDatasets.delete(card.dataset.key);
          syncUrl('push');
        }
        card.querySelector('.ds-head').focus();
      }
    }
  }
});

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
