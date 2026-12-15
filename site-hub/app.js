/* まちジオポータル（hub）  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later
   自治体が増えたら SITES 配列に1件追加するだけでよい。 */
'use strict';

const SITES = [
  {
    name: '大分県',
    url: 'https://oita-open-data-map.pages.dev',
    datasets: 26,
    summary: '生活系＋自然・環境。食品営業許可施設、介護保険指定事業所、AED、公共施設、湿地・藻場分布など',
    catalog: '大分県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/440001'
  },
  {
    name: '港区',
    url: 'https://minato-open-data-map.pages.dev',
    datasets: 17,
    summary: '生活系。防災情報、AED、子育て施設、薬局・診療所、公共施設、住宅宿泊事業、大使館など',
    catalog: '東京都オープンデータカタログ',
    catalogUrl: 'https://catalog.data.metro.tokyo.lg.jp/organization/t131032'
  },
  {
    name: '真鶴町',
    url: 'https://manazuru-open-data-map.pages.dev',
    datasets: 20,
    summary: '生活系。避難場所、消火栓・防火水槽、カーブミラー、バス停、観光スポット、自治会区域など',
    catalog: '真鶴町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/143839'
  },
  {
    name: '茅野市',
    url: 'https://chino-open-data-map.pages.dev',
    datasets: 17,
    summary: '防災系。洪水浸水想定区域、土砂災害警戒区域、液状化危険度分布、避難場所など',
    catalog: '茅野市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/202142'
  },
  {
    name: '高松市',
    url: 'https://takamatsu-open-data-map.pages.dev',
    datasets: 78,
    summary: '生活系。AED、避難場所、公園、病院、公衆トイレ、学校・保育・福祉施設、投票所など',
    catalog: '高松市オープンデータ',
    catalogUrl: 'https://opendata.smartcity-takamatsu.jp/ckan/organization/takamatsu'
  },
  {
    name: '和歌山県',
    url: 'https://wakayama-open-data-map.pages.dev',
    datasets: 10,
    summary: '福祉のまちづくりマップ公共施設、福祉避難所、道路規制情報、埋蔵文化財包蔵地、環境保全図など',
    catalog: '和歌山県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/300004'
  },
  {
    name: '佐世保市',
    url: 'https://sasebo-open-data-map.pages.dev',
    datasets: 8,
    summary: '生活系。給水スポット、認知症カフェ、公園、投票所、町内会区域など',
    catalog: '佐世保市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/422029'
  },
  {
    name: '玉名市',
    url: 'https://tamana-open-data-map.pages.dev',
    datasets: 10,
    summary: '生活系。指定緊急避難場所、小中学校校区、鉄道・駅、公園、ランドマークなど',
    catalog: '玉名市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/432067'
  },
  {
    name: '竹田市',
    url: 'https://taketa-open-data-map.pages.dev',
    datasets: 6,
    summary: '街区別人口データマップ（国勢調査・塗分け用ポリゴン）',
    catalog: '竹田市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/442089'
  },
  {
    name: '宇城市',
    url: 'https://uki-open-data-map.pages.dev',
    datasets: 5,
    summary: '行政区・町別人口、用途地域、都市計画区域など',
    catalog: '宇城市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/432130'
  },
  {
    name: '飯塚市',
    url: 'https://iizuka-open-data-map.pages.dev',
    datasets: 4,
    summary: '都市計画区域、都市機能誘導区域、居住誘導区域、塗分け用ポリゴンなど',
    catalog: '飯塚市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402052'
  },
  {
    name: '豊中市',
    url: 'https://toyonaka-open-data-map.pages.dev',
    datasets: 4,
    summary: '自治会エリア、投票区、小中学校区など',
    catalog: '豊中市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272035'
  },
  {
    name: '豊岡市',
    url: 'https://toyooka-open-data-map.pages.dev',
    datasets: 3,
    summary: '小中学校区、行政区、塗分け用ポリゴンなど',
    catalog: '豊岡市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/282090'
  },
  {
    name: '福崎町',
    url: 'https://fukusaki-open-data-map.pages.dev',
    datasets: 3,
    summary: '小地域人口、洪水浸水想定区域、塗分け用ポリゴン',
    catalog: '福崎町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/284432'
  },
  {
    name: '松原市',
    url: 'https://matsubara-open-data-map.pages.dev',
    datasets: 3,
    summary: '地域・年齢別人口、国勢調査人口（塗分け用ポリゴン）',
    catalog: '松原市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272175'
  },
  {
    name: '福岡県',
    url: 'https://fukuoka-open-data-map.pages.dev',
    datasets: 3,
    summary: '市町村別・15圏域の塗分け用ポリゴン',
    catalog: '福岡県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/400009'
  },
  {
    name: '鹿児島県',
    url: 'https://kagoshima-open-data-map.pages.dev',
    datasets: 2,
    summary: '市町村別塗分け用ポリゴン、用途地域（テスト）',
    catalog: '鹿児島県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/460001'
  },
  {
    name: '香美町',
    url: 'https://kami-open-data-map.pages.dev',
    datasets: 2,
    summary: '洪水浸水想定区域、塗分け用ポリゴン',
    catalog: '香美町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/285854'
  },
  {
    name: '長崎県',
    url: 'https://nagasaki-open-data-map.pages.dev',
    datasets: 2,
    summary: '森林計画図（市町別）、市町村別塗分け用ポリゴン',
    catalog: '長崎県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/420000'
  },
  {
    name: '真岡市',
    url: 'https://moka-open-data-map.pages.dev',
    datasets: 2,
    summary: '都市機能誘導区域、塗分け用ポリゴン',
    catalog: '真岡市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/092096'
  },
  {
    name: '目黒区',
    url: 'https://meguro-open-data-map.pages.dev',
    datasets: 2,
    summary: '年齢3区分人口、街区別人口（塗分け用ポリゴン）',
    catalog: '目黒区オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/131105'
  },
  {
    name: '広川町',
    url: 'https://hirokawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（避難場所データは実体がExcelのため地図対象外）',
    catalog: '広川町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/405442'
  },
  {
    name: '四日市市',
    url: 'https://yokkaichi-open-data-map.pages.dev',
    datasets: 2,
    summary: '地区別階層別人口（地区界）、塗分け用ポリゴン',
    catalog: '四日市市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/242021'
  },
  {
    name: '和歌山市',
    url: 'https://wakayamashi-open-data-map.pages.dev',
    datasets: 2,
    summary: '42地区概略ポリゴン、塗分け用ポリゴン',
    catalog: '和歌山市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/302015'
  },
  {
    name: '古賀市',
    url: 'https://koga-open-data-map.pages.dev',
    datasets: 2,
    summary: 'ゆれやすさマップ、塗分け用ポリゴン',
    catalog: '古賀市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402231'
  },
  {
    name: '厚木市',
    url: 'https://atsugi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（公共基準点は平面直角座標のため地図対象外）',
    catalog: '厚木市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/142123'
  },
  {
    name: '南九州市',
    url: 'https://minamikyushu-open-data-map.pages.dev',
    datasets: 2,
    summary: '市道一覧、塗分け用ポリゴン',
    catalog: '南九州市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/462233'
  },
  {
    name: '北九州市',
    url: 'https://kitakyushu-open-data-map.pages.dev',
    datasets: 2,
    summary: '小地域境界データ、塗分け用ポリゴン',
    catalog: '北九州市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/401005'
  },
  {
    name: '京都府',
    url: 'https://kyoto-open-data-map.pages.dev',
    datasets: 2,
    summary: '市町村別塗分け用ポリゴン',
    catalog: '京都府オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/260002'
  }
];

function render() {
  const wrap = document.getElementById('cards');
  SITES.forEach(function (s) {
    const card = document.createElement('article');
    card.className = 'card';

    const h = document.createElement('h3');
    const a = document.createElement('a');
    a.href = s.url;
    a.textContent = s.name + 'オープンデータマップ';
    h.appendChild(a);
    card.appendChild(h);

    const meta = document.createElement('p');
    meta.className = 'card-meta';
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = 'データセット ' + s.datasets + '件';
    meta.appendChild(badge);
    card.appendChild(meta);

    const sum = document.createElement('p');
    sum.className = 'card-summary';
    sum.textContent = s.summary;
    card.appendChild(sum);

    const cat = document.createElement('p');
    cat.className = 'card-catalog';
    cat.appendChild(document.createTextNode('データ源：'));
    const ca = document.createElement('a');
    ca.href = s.catalogUrl;
    ca.target = '_blank';
    ca.rel = 'noopener';
    ca.textContent = s.catalog;
    cat.appendChild(ca);
    card.appendChild(cat);

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    const open = document.createElement('a');
    open.className = 'card-open';
    open.href = s.url;
    open.textContent = 'マップを開く';
    actions.appendChild(open);

    const catOpen = document.createElement('a');
    catOpen.className = 'card-catalog-open';
    catOpen.href = s.url + '/catalog.html';
    catOpen.textContent = 'カタログを開く';
    actions.appendChild(catOpen);

    card.appendChild(actions);

    wrap.appendChild(card);
  });
}

render();
