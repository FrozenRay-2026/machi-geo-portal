/* まちジオポータル（hub）  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later
   自治体が増えたら SITES 配列に1件追加するだけでよい（key=自治体キー、code=市町村コード6桁、pref=都道府県）。
   表示は都道府県グループ別・市町村コード順（都道府県自体はコード順で先頭）。 */
'use strict';

const SITES = [
  {
    name: '大分県',
    key: 'oita',
    code: '440001',
    pref: '大分県',
    url: 'https://oita-open-data-map.pages.dev',
    datasets: 26,
    summary: '生活系＋自然・環境。食品営業許可施設、介護保険指定事業所、AED、公共施設、湿地・藻場分布など',
    catalog: '大分県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/440001'
  },
  {
    name: '港区',
    key: 'minato',
    code: '131032',
    pref: '東京都',
    url: 'https://minato-open-data-map.pages.dev',
    datasets: 17,
    summary: '生活系。防災情報、AED、子育て施設、薬局・診療所、公共施設、住宅宿泊事業、大使館など',
    catalog: '東京都オープンデータカタログ',
    catalogUrl: 'https://catalog.data.metro.tokyo.lg.jp/organization/t131032'
  },
  {
    name: '真鶴町',
    key: 'manazuru',
    code: '143839',
    pref: '神奈川県',
    url: 'https://manazuru-open-data-map.pages.dev',
    datasets: 20,
    summary: '生活系。避難場所、消火栓・防火水槽、カーブミラー、バス停、観光スポット、自治会区域など',
    catalog: '真鶴町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/143839'
  },
  {
    name: '茅野市',
    key: 'chino',
    code: '202142',
    pref: '長野県',
    url: 'https://chino-open-data-map.pages.dev',
    datasets: 17,
    summary: '防災系。洪水浸水想定区域、土砂災害警戒区域、液状化危険度分布、避難場所など',
    catalog: '茅野市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/202142'
  },
  {
    name: '高松市',
    key: 'takamatsu',
    code: '372013',
    pref: '香川県',
    url: 'https://takamatsu-open-data-map.pages.dev',
    datasets: 78,
    summary: '生活系。AED、避難場所、公園、病院、公衆トイレ、学校・保育・福祉施設、投票所など',
    catalog: '高松市オープンデータ',
    catalogUrl: 'https://opendata.smartcity-takamatsu.jp/ckan/organization/takamatsu'
  },
  {
    name: '和歌山県',
    key: 'wakayama',
    code: '300004',
    pref: '和歌山県',
    url: 'https://wakayama-open-data-map.pages.dev',
    datasets: 10,
    summary: '福祉のまちづくりマップ公共施設、福祉避難所、道路規制情報、埋蔵文化財包蔵地、環境保全図など',
    catalog: '和歌山県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/300004'
  },
  {
    name: '佐世保市',
    key: 'sasebo',
    code: '422029',
    pref: '長崎県',
    url: 'https://sasebo-open-data-map.pages.dev',
    datasets: 8,
    summary: '生活系。給水スポット、認知症カフェ、公園、投票所、町内会区域など',
    catalog: '佐世保市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/422029'
  },
  {
    name: '玉名市',
    key: 'tamana',
    code: '432067',
    pref: '熊本県',
    url: 'https://tamana-open-data-map.pages.dev',
    datasets: 10,
    summary: '生活系。指定緊急避難場所、小中学校校区、鉄道・駅、公園、ランドマークなど',
    catalog: '玉名市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/432067'
  },
  {
    name: '竹田市',
    key: 'taketa',
    code: '442089',
    pref: '大分県',
    url: 'https://taketa-open-data-map.pages.dev',
    datasets: 6,
    summary: '街区別人口データマップ（国勢調査・塗分け用ポリゴン）',
    catalog: '竹田市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/442089'
  },
  {
    name: '宇城市',
    key: 'uki',
    code: '432130',
    pref: '熊本県',
    url: 'https://uki-open-data-map.pages.dev',
    datasets: 5,
    summary: '行政区・町別人口、用途地域、都市計画区域など',
    catalog: '宇城市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/432130'
  },
  {
    name: '飯塚市',
    key: 'iizuka',
    code: '402052',
    pref: '福岡県',
    url: 'https://iizuka-open-data-map.pages.dev',
    datasets: 4,
    summary: '都市計画区域、都市機能誘導区域、居住誘導区域、塗分け用ポリゴンなど',
    catalog: '飯塚市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402052'
  },
  {
    name: '豊中市',
    key: 'toyonaka',
    code: '272035',
    pref: '大阪府',
    url: 'https://toyonaka-open-data-map.pages.dev',
    datasets: 4,
    summary: '自治会エリア、投票区、小中学校区など',
    catalog: '豊中市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272035'
  },
  {
    name: '豊岡市',
    key: 'toyooka',
    code: '282090',
    pref: '兵庫県',
    url: 'https://toyooka-open-data-map.pages.dev',
    datasets: 3,
    summary: '小中学校区、行政区、塗分け用ポリゴンなど',
    catalog: '豊岡市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/282090'
  },
  {
    name: '福崎町',
    key: 'fukusaki',
    code: '284432',
    pref: '兵庫県',
    url: 'https://fukusaki-open-data-map.pages.dev',
    datasets: 3,
    summary: '小地域人口、洪水浸水想定区域、塗分け用ポリゴン',
    catalog: '福崎町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/284432'
  },
  {
    name: '松原市',
    key: 'matsubara',
    code: '272175',
    pref: '大阪府',
    url: 'https://matsubara-open-data-map.pages.dev',
    datasets: 3,
    summary: '地域・年齢別人口、国勢調査人口（塗分け用ポリゴン）',
    catalog: '松原市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272175'
  },
  {
    name: '福岡県',
    key: 'fukuoka',
    code: '400009',
    pref: '福岡県',
    url: 'https://fukuoka-open-data-map.pages.dev',
    datasets: 3,
    summary: '市町村別・15圏域の塗分け用ポリゴン',
    catalog: '福岡県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/400009'
  },
  {
    name: '鹿児島県',
    key: 'kagoshima',
    code: '460001',
    pref: '鹿児島県',
    url: 'https://kagoshima-open-data-map.pages.dev',
    datasets: 2,
    summary: '市町村別塗分け用ポリゴン、用途地域（テスト）',
    catalog: '鹿児島県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/460001'
  },
  {
    name: '香美町',
    key: 'kami',
    code: '285854',
    pref: '兵庫県',
    url: 'https://kami-open-data-map.pages.dev',
    datasets: 2,
    summary: '洪水浸水想定区域、塗分け用ポリゴン',
    catalog: '香美町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/285854'
  },
  {
    name: '長崎県',
    key: 'nagasaki',
    code: '420000',
    pref: '長崎県',
    url: 'https://nagasaki-open-data-map.pages.dev',
    datasets: 2,
    summary: '森林計画図（市町別）、市町村別塗分け用ポリゴン',
    catalog: '長崎県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/420000'
  },
  {
    name: '真岡市',
    key: 'moka',
    code: '092096',
    pref: '栃木県',
    url: 'https://moka-open-data-map.pages.dev',
    datasets: 2,
    summary: '都市機能誘導区域、塗分け用ポリゴン',
    catalog: '真岡市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/092096'
  },
  {
    name: '目黒区',
    key: 'meguro',
    code: '131105',
    pref: '東京都',
    url: 'https://meguro-open-data-map.pages.dev',
    datasets: 2,
    summary: '年齢3区分人口、街区別人口（塗分け用ポリゴン）',
    catalog: '目黒区オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/131105'
  },
  {
    name: '広川町',
    key: 'hirokawa',
    code: '405442',
    pref: '福岡県',
    url: 'https://hirokawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（避難場所データは実体がExcelのため地図対象外）',
    catalog: '広川町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/405442'
  },
  {
    name: '四日市市',
    key: 'yokkaichi',
    code: '242021',
    pref: '三重県',
    url: 'https://yokkaichi-open-data-map.pages.dev',
    datasets: 2,
    summary: '地区別階層別人口（地区界）、塗分け用ポリゴン',
    catalog: '四日市市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/242021'
  },
  {
    name: '和歌山市',
    key: 'wakayamashi',
    code: '302015',
    pref: '和歌山県',
    url: 'https://wakayamashi-open-data-map.pages.dev',
    datasets: 2,
    summary: '42地区概略ポリゴン、塗分け用ポリゴン',
    catalog: '和歌山市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/302015'
  },
  {
    name: '古賀市',
    key: 'koga',
    code: '402231',
    pref: '福岡県',
    url: 'https://koga-open-data-map.pages.dev',
    datasets: 2,
    summary: 'ゆれやすさマップ、塗分け用ポリゴン',
    catalog: '古賀市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402231'
  },
  {
    name: '厚木市',
    key: 'atsugi',
    code: '142123',
    pref: '神奈川県',
    url: 'https://atsugi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（公共基準点は平面直角座標のため地図対象外）',
    catalog: '厚木市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/142123'
  },
  {
    name: '南九州市',
    key: 'minamikyushu',
    code: '462233',
    pref: '鹿児島県',
    url: 'https://minamikyushu-open-data-map.pages.dev',
    datasets: 2,
    summary: '市道一覧、塗分け用ポリゴン',
    catalog: '南九州市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/462233'
  },
  {
    name: '北九州市',
    key: 'kitakyushu',
    code: '401005',
    pref: '福岡県',
    url: 'https://kitakyushu-open-data-map.pages.dev',
    datasets: 2,
    summary: '小地域境界データ、塗分け用ポリゴン',
    catalog: '北九州市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/401005'
  },
  {
    name: '京都府',
    key: 'kyoto',
    code: '260002',
    pref: '京都府',
    url: 'https://kyoto-open-data-map.pages.dev',
    datasets: 2,
    summary: '市町村別塗分け用ポリゴン',
    catalog: '京都府オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/260002'
  },
  {
    name: '船橋市',
    key: 'funabashi',
    code: '122041',
    pref: '千葉県',
    url: 'https://funabashi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全606件）',
    catalog: '船橋市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/122041'
  },
  {
    name: '石垣市',
    key: 'ishigaki',
    code: '472077',
    pref: '沖縄県',
    url: 'https://ishigaki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全560件）',
    catalog: '石垣市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/472077'
  },
  {
    name: '佐賀県',
    key: 'saga',
    code: '410004',
    pref: '佐賀県',
    url: 'https://saga-open-data-map.pages.dev',
    datasets: 1,
    summary: '市町村別塗分け用ポリゴン（カタログ全526件）',
    catalog: '佐賀県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/410004'
  },
  {
    name: '福岡市',
    key: 'fukuokashi',
    code: '401307',
    pref: '福岡県',
    url: 'https://fukuokashi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全500件）',
    catalog: '福岡市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/401307'
  },
  {
    name: '都城市',
    key: 'miyakonojo',
    code: '452025',
    pref: '宮崎県',
    url: 'https://miyakonojo-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全495件）',
    catalog: '都城市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/452025'
  },
  {
    name: '宮崎県',
    key: 'miyazaki',
    code: '450006',
    pref: '宮崎県',
    url: 'https://miyazaki-open-data-map.pages.dev',
    datasets: 1,
    summary: '市町村別塗分け用ポリゴン（カタログ全486件）',
    catalog: '宮崎県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/450006'
  },
  {
    name: '生駒市',
    key: 'ikoma',
    code: '292095',
    pref: '奈良県',
    url: 'https://ikoma-open-data-map.pages.dev',
    datasets: 1,
    summary: '健康ウォーキングコース24本（カタログ全437件）',
    catalog: '生駒市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/292095'
  },
  {
    name: '日進市',
    key: 'nisshin',
    code: '232301',
    pref: '愛知県',
    url: 'https://nisshin-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全334件）',
    catalog: '日進市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/232301'
  },
  {
    name: '栃木県',
    key: 'tochigi',
    code: '090000',
    pref: '栃木県',
    url: 'https://tochigi-open-data-map.pages.dev',
    datasets: 1,
    summary: '市町村別塗分け用ポリゴン（カタログ全293件）',
    catalog: '栃木県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/090000'
  },
  {
    name: '福知山市',
    key: 'fukuchiyama',
    code: '262013',
    pref: '京都府',
    url: 'https://fukuchiyama-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全260件）',
    catalog: '福知山市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/262013'
  },
  {
    name: '沖縄市',
    key: 'okinawashi',
    code: '472115',
    pref: '沖縄県',
    url: 'https://okinawashi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全258件）',
    catalog: '沖縄市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/472115'
  },
  {
    name: '三田市',
    key: 'sanda',
    code: '282197',
    pref: '兵庫県',
    url: 'https://sanda-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全238件）',
    catalog: '三田市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/282197'
  },
  {
    name: '久留米市',
    key: 'kurume',
    code: '402036',
    pref: '福岡県',
    url: 'https://kurume-open-data-map.pages.dev',
    datasets: 1,
    summary: '小学校区ポリゴン（カタログ全212件）',
    catalog: '久留米市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402036'
  },
  {
    name: '大分市',
    key: 'oitashi',
    code: '442011',
    pref: '大分県',
    url: 'https://oitashi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全207件）',
    catalog: '大分市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/442011'
  },
  {
    name: '泉佐野市',
    key: 'izumisano',
    code: '272132',
    pref: '大阪府',
    url: 'https://izumisano-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全177件）',
    catalog: '泉佐野市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272132'
  },
  {
    name: '長崎市',
    key: 'nagasakishi',
    code: '422011',
    pref: '長崎県',
    url: 'https://nagasakishi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全155件）',
    catalog: '長崎市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/422011'
  },
  {
    name: '日向市',
    key: 'hyuga',
    code: '452068',
    pref: '宮崎県',
    url: 'https://hyuga-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全144件）',
    catalog: '日向市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/452068'
  },
  {
    name: '沖縄県',
    key: 'okinawa',
    code: '470007',
    pref: '沖縄県',
    url: 'https://okinawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '市町村別塗分け用ポリゴン（カタログ全142件）',
    catalog: '沖縄県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/470007'
  },
  {
    name: '宮崎市',
    key: 'miyazakishi',
    code: '452017',
    pref: '宮崎県',
    url: 'https://miyazakishi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全140件）',
    catalog: '宮崎市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/452017'
  },
  {
    name: '草津市',
    key: 'kusatsu',
    code: '252069',
    pref: '滋賀県',
    url: 'https://kusatsu-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全138件）',
    catalog: '草津市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/252069'
  },
  {
    name: '茨木市',
    key: 'ibaraki',
    code: '272116',
    pref: '大阪府',
    url: 'https://ibaraki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全137件）',
    catalog: '茨木市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272116'
  },
  {
    name: '浦安市',
    key: 'urayasu',
    code: '122271',
    pref: '千葉県',
    url: 'https://urayasu-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全132件）',
    catalog: '浦安市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/122271'
  },
  {
    name: '四條畷市',
    key: 'shijonawate',
    code: '272299',
    pref: '大阪府',
    url: 'https://shijonawate-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全112件）',
    catalog: '四條畷市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272299'
  },
  {
    name: '精華町',
    key: 'seika',
    code: '263664',
    pref: '京都府',
    url: 'https://seika-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全99件）',
    catalog: '精華町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/263664'
  },
  {
    name: '鹿角市',
    key: 'kazuno',
    code: '052094',
    pref: '秋田県',
    url: 'https://kazuno-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全91件）',
    catalog: '鹿角市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/052094'
  },
  {
    name: '桑名市',
    key: 'kuwana',
    code: '242055',
    pref: '三重県',
    url: 'https://kuwana-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全83件）',
    catalog: '桑名市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/242055'
  },
  {
    name: '大阪府',
    key: 'osaka',
    code: '270008',
    pref: '大阪府',
    url: 'https://osaka-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全82件）',
    catalog: '大阪府オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/270008'
  },
  {
    name: '延岡市',
    key: 'nobeoka',
    code: '452033',
    pref: '宮崎県',
    url: 'https://nobeoka-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全80件）',
    catalog: '延岡市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/452033'
  },
  {
    name: '亀山市',
    key: 'kameyama',
    code: '242101',
    pref: '三重県',
    url: 'https://kameyama-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全80件）',
    catalog: '亀山市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/242101'
  },
  {
    name: '寝屋川市',
    key: 'neyagawa',
    code: '272159',
    pref: '大阪府',
    url: 'https://neyagawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全74件）',
    catalog: '寝屋川市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272159'
  },
  {
    name: '水巻町',
    key: 'mizumaki',
    code: '403822',
    pref: '福岡県',
    url: 'https://mizumaki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全72件）',
    catalog: '水巻町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/403822'
  },
  {
    name: '日野町',
    key: 'hino',
    code: '253839',
    pref: '滋賀県',
    url: 'https://hino-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全59件）',
    catalog: '日野町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/253839'
  },
  {
    name: '佐賀市',
    key: 'sagashi',
    code: '412015',
    pref: '佐賀県',
    url: 'https://sagashi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全58件）',
    catalog: '佐賀市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/412015'
  },
  {
    name: '堺市',
    key: 'sakai',
    code: '271403',
    pref: '大阪府',
    url: 'https://sakai-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全56件）',
    catalog: '堺市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/271403'
  },
  {
    name: '須賀川市',
    key: 'sukagawa',
    code: '072079',
    pref: '福島県',
    url: 'https://sukagawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全53件）',
    catalog: '須賀川市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/072079'
  },
  {
    name: '高千穂町',
    key: 'takachiho',
    code: '454419',
    pref: '宮崎県',
    url: 'https://takachiho-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全50件）',
    catalog: '高千穂町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/454419'
  },
  {
    name: '海南市',
    key: 'kainan',
    code: '302023',
    pref: '和歌山県',
    url: 'https://kainan-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全44件）',
    catalog: '海南市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/302023'
  },
  {
    name: '日南市',
    key: 'nichinan',
    code: '452041',
    pref: '宮崎県',
    url: 'https://nichinan-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全44件）',
    catalog: '日南市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/452041'
  },
  {
    name: '彦根市',
    key: 'hikone',
    code: '252026',
    pref: '滋賀県',
    url: 'https://hikone-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全42件）',
    catalog: '彦根市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/252026'
  },
  {
    name: '亀岡市',
    key: 'kameoka',
    code: '262064',
    pref: '京都府',
    url: 'https://kameoka-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全40件）',
    catalog: '亀岡市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/262064'
  },
  {
    name: '那覇市',
    key: 'naha',
    code: '472018',
    pref: '沖縄県',
    url: 'https://naha-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全39件）',
    catalog: '那覇市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/472018'
  },
  {
    name: '舞鶴市',
    key: 'maizuru',
    code: '262021',
    pref: '京都府',
    url: 'https://maizuru-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全30件）',
    catalog: '舞鶴市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/262021'
  },
  {
    name: '田川市',
    key: 'tagawa',
    code: '402061',
    pref: '福岡県',
    url: 'https://tagawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全30件）',
    catalog: '田川市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402061'
  },
  {
    name: '前橋市',
    key: 'maebashi',
    code: '102016',
    pref: '群馬県',
    url: 'https://maebashi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全29件）',
    catalog: '前橋市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/102016'
  },
  {
    name: '高槻市',
    key: 'takatsuki',
    code: '272078',
    pref: '大阪府',
    url: 'https://takatsuki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全28件）',
    catalog: '高槻市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272078'
  },
  {
    name: '長岡京市',
    key: 'nagaokakyo',
    code: '262099',
    pref: '京都府',
    url: 'https://nagaokakyo-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全27件）',
    catalog: '長岡京市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/262099'
  },
  {
    name: '武雄市',
    key: 'takeo',
    code: '412066',
    pref: '佐賀県',
    url: 'https://takeo-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全27件）',
    catalog: '武雄市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/412066'
  },
  {
    name: '久万高原町',
    key: 'kumakogen',
    code: '383864',
    pref: '愛媛県',
    url: 'https://kumakogen-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全27件）',
    catalog: '久万高原町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/383864'
  },
  {
    name: '高島市',
    key: 'takashima',
    code: '252123',
    pref: '滋賀県',
    url: 'https://takashima-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全25件）',
    catalog: '高島市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/252123'
  },
  {
    name: '貝塚市',
    key: 'kaizuka',
    code: '272086',
    pref: '大阪府',
    url: 'https://kaizuka-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全25件）',
    catalog: '貝塚市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272086'
  },
  {
    name: '松浦市',
    key: 'matsuura',
    code: '422088',
    pref: '長崎県',
    url: 'https://matsuura-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全25件）',
    catalog: '松浦市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/422088'
  },
  {
    name: '小郡市',
    key: 'ogori',
    code: '402168',
    pref: '福岡県',
    url: 'https://ogori-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全25件）',
    catalog: '小郡市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402168'
  },
  {
    name: '大東市',
    key: 'daito',
    code: '272183',
    pref: '大阪府',
    url: 'https://daito-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全25件）',
    catalog: '大東市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272183'
  },
  {
    name: '都農町',
    key: 'tsuno',
    code: '454061',
    pref: '宮崎県',
    url: 'https://tsuno-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全24件）',
    catalog: '都農町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/454061'
  },
  {
    name: '読谷村',
    key: 'yomitan',
    code: '473243',
    pref: '沖縄県',
    url: 'https://yomitan-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全24件）',
    catalog: '読谷村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473243'
  },
  {
    name: '西海市',
    key: 'saikai',
    code: '422126',
    pref: '長崎県',
    url: 'https://saikai-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全24件）',
    catalog: '西海市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/422126'
  },
  {
    name: '大牟田市',
    key: 'omuta',
    code: '402028',
    pref: '福岡県',
    url: 'https://omuta-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全24件）',
    catalog: '大牟田市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402028'
  },
  {
    name: '砥部町',
    key: 'tobe',
    code: '384020',
    pref: '愛媛県',
    url: 'https://tobe-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全22件）',
    catalog: '砥部町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/384020'
  },
  {
    name: '島原市',
    key: 'shimabara',
    code: '422037',
    pref: '長崎県',
    url: 'https://shimabara-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全21件）',
    catalog: '島原市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/422037'
  },
  {
    name: '天草市',
    key: 'amakusa',
    code: '432156',
    pref: '熊本県',
    url: 'https://amakusa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全21件）',
    catalog: '天草市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/432156'
  },
  {
    name: '三郷町',
    key: 'sango',
    code: '293431',
    pref: '奈良県',
    url: 'https://sango-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全21件）',
    catalog: '三郷町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/293431'
  },
  {
    name: '箕面市',
    key: 'minoh',
    code: '272205',
    pref: '大阪府',
    url: 'https://minoh-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全20件）',
    catalog: '箕面市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272205'
  },
  {
    name: '春日市',
    key: 'kasuga',
    code: '402184',
    pref: '福岡県',
    url: 'https://kasuga-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全20件）',
    catalog: '春日市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402184'
  },
  {
    name: 'うきは市',
    key: 'ukiha',
    code: '402257',
    pref: '福岡県',
    url: 'https://ukiha-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全20件）',
    catalog: 'うきは市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402257'
  },
  {
    name: '知名町',
    key: 'china',
    code: '465348',
    pref: '鹿児島県',
    url: 'https://china-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全19件）',
    catalog: '知名町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/465348'
  },
  {
    name: '東員町',
    key: 'toin',
    code: '243248',
    pref: '三重県',
    url: 'https://toin-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全19件）',
    catalog: '東員町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/243248'
  },
  {
    name: '宇治市',
    key: 'uji',
    code: '262048',
    pref: '京都府',
    url: 'https://uji-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全19件）',
    catalog: '宇治市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/262048'
  },
  {
    name: '大川市',
    key: 'ookawa',
    code: '402125',
    pref: '福岡県',
    url: 'https://ookawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全19件）',
    catalog: '大川市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402125'
  },
  {
    name: '山鹿市',
    key: 'yamaga',
    code: '432083',
    pref: '熊本県',
    url: 'https://yamaga-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全19件）',
    catalog: '山鹿市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/432083'
  },
  {
    name: '五島市',
    key: 'goto',
    code: '422118',
    pref: '長崎県',
    url: 'https://goto-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全19件）',
    catalog: '五島市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/422118'
  },
  {
    name: '富田林市',
    key: 'tondabayashi',
    code: '272141',
    pref: '大阪府',
    url: 'https://tondabayashi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全18件）',
    catalog: '富田林市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272141'
  },
  {
    name: '大木町',
    key: 'oki',
    code: '405221',
    pref: '福岡県',
    url: 'https://oki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全18件）',
    catalog: '大木町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/405221'
  },
  {
    name: '南風原町',
    key: 'haebara',
    code: '473502',
    pref: '沖縄県',
    url: 'https://haebara-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全18件）',
    catalog: '南風原町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473502'
  },
  {
    name: '門真市',
    key: 'kadoma',
    code: '272230',
    pref: '大阪府',
    url: 'https://kadoma-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全17件）',
    catalog: '門真市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272230'
  },
  {
    name: '紀美野町',
    key: 'kimino',
    code: '303046',
    pref: '和歌山県',
    url: 'https://kimino-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全17件）',
    catalog: '紀美野町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/303046'
  },
  {
    name: '長与町',
    key: 'nagayo',
    code: '423076',
    pref: '長崎県',
    url: 'https://nagayo-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全17件）',
    catalog: '長与町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/423076'
  },
  {
    name: '京丹後市',
    key: 'kyotango',
    code: '262129',
    pref: '京都府',
    url: 'https://kyotango-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全17件）',
    catalog: '京丹後市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/262129'
  },
  {
    name: '阿蘇市',
    key: 'aso',
    code: '432148',
    pref: '熊本県',
    url: 'https://aso-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全16件）',
    catalog: '阿蘇市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/432148'
  },
  {
    name: '時津町',
    key: 'tokitsu',
    code: '423084',
    pref: '長崎県',
    url: 'https://tokitsu-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全16件）',
    catalog: '時津町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/423084'
  },
  {
    name: '志布志市',
    key: 'shibushi',
    code: '462217',
    pref: '鹿児島県',
    url: 'https://shibushi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全16件）',
    catalog: '志布志市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/462217'
  },
  {
    name: '肝付町',
    key: 'kimotsuki',
    code: '464929',
    pref: '鹿児島県',
    url: 'https://kimotsuki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全16件）',
    catalog: '肝付町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/464929'
  },
  {
    name: '山都町',
    key: 'yamato',
    code: '434477',
    pref: '熊本県',
    url: 'https://yamato-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全16件）',
    catalog: '山都町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/434477'
  },
  {
    name: '上天草市',
    key: 'kamiamakusa',
    code: '432121',
    pref: '熊本県',
    url: 'https://kamiamakusa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全16件）',
    catalog: '上天草市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/432121'
  },
  {
    name: 'うるま市',
    key: 'uruma',
    code: '472131',
    pref: '沖縄県',
    url: 'https://uruma-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全16件）',
    catalog: 'うるま市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/472131'
  },
  {
    name: '対馬市',
    key: 'tsushima',
    code: '422096',
    pref: '長崎県',
    url: 'https://tsushima-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全16件）',
    catalog: '対馬市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/422096'
  },
  {
    name: '近江八幡市',
    key: 'omihachiman',
    code: '252042',
    pref: '滋賀県',
    url: 'https://omihachiman-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全15件）',
    catalog: '近江八幡市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/252042'
  },
  {
    name: '高森町',
    key: 'takamori',
    code: '434281',
    pref: '熊本県',
    url: 'https://takamori-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全15件）',
    catalog: '高森町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/434281'
  },
  {
    name: '玄海町',
    key: 'genkai',
    code: '413879',
    pref: '佐賀県',
    url: 'https://genkai-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全15件）',
    catalog: '玄海町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/413879'
  },
  {
    name: '柳川市',
    key: 'yanagawa',
    code: '402079',
    pref: '福岡県',
    url: 'https://yanagawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全15件）',
    catalog: '柳川市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402079'
  },
  {
    name: '熊野市',
    key: 'kumano',
    code: '242128',
    pref: '三重県',
    url: 'https://kumano-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全15件）',
    catalog: '熊野市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/242128'
  },
  {
    name: '南阿蘇村',
    key: 'minamiaso',
    code: '434337',
    pref: '熊本県',
    url: 'https://minamiaso-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全15件）',
    catalog: '南阿蘇村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/434337'
  },
  {
    name: '大宜味村',
    key: 'oogimi',
    code: '473022',
    pref: '沖縄県',
    url: 'https://oogimi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全15件）',
    catalog: '大宜味村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473022'
  },
  {
    name: '多久市',
    key: 'taku',
    code: '412040',
    pref: '佐賀県',
    url: 'https://taku-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全15件）',
    catalog: '多久市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/412040'
  },
  {
    name: '和水町',
    key: 'nagomi',
    code: '433691',
    pref: '熊本県',
    url: 'https://nagomi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全15件）',
    catalog: '和水町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/433691'
  },
  {
    name: '垂水市',
    key: 'tarumizu',
    code: '462144',
    pref: '鹿児島県',
    url: 'https://tarumizu-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全15件）',
    catalog: '垂水市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/462144'
  },
  {
    name: '丹波市',
    key: 'tanba',
    code: '282235',
    pref: '兵庫県',
    url: 'https://tanba-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全15件）',
    catalog: '丹波市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/282235'
  },
  {
    name: '新上五島町',
    key: 'shinkamigoto',
    code: '424111',
    pref: '長崎県',
    url: 'https://shinkamigoto-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全15件）',
    catalog: '新上五島町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/424111'
  },
  {
    name: '八代市',
    key: 'yatsushiro',
    code: '432024',
    pref: '熊本県',
    url: 'https://yatsushiro-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全15件）',
    catalog: '八代市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/432024'
  },
  {
    name: '伊賀市',
    key: 'iga',
    code: '242161',
    pref: '三重県',
    url: 'https://iga-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全15件）',
    catalog: '伊賀市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/242161'
  },
  {
    name: '益城町',
    key: 'mashiki',
    code: '434434',
    pref: '熊本県',
    url: 'https://mashiki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全14件）',
    catalog: '益城町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/434434'
  },
  {
    name: '芦北町',
    key: 'ashikita',
    code: '434825',
    pref: '熊本県',
    url: 'https://ashikita-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全14件）',
    catalog: '芦北町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/434825'
  },
  {
    name: '美里町',
    key: 'misato',
    code: '433489',
    pref: '熊本県',
    url: 'https://misato-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全14件）',
    catalog: '美里町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/433489'
  },
  {
    name: '松阪市',
    key: 'matsusaka',
    code: '242047',
    pref: '三重県',
    url: 'https://matsusaka-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全14件）',
    catalog: '松阪市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/242047'
  },
  {
    name: '久山町',
    key: 'hisayama',
    code: '403482',
    pref: '福岡県',
    url: 'https://hisayama-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全14件）',
    catalog: '久山町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/403482'
  },
  {
    name: '川棚町',
    key: 'kawatana',
    code: '423220',
    pref: '長崎県',
    url: 'https://kawatana-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全14件）',
    catalog: '川棚町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/423220'
  },
  {
    name: '荒尾市',
    key: 'arao',
    code: '432041',
    pref: '熊本県',
    url: 'https://arao-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全13件）',
    catalog: '荒尾市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/432041'
  },
  {
    name: '北谷町',
    key: 'chatan',
    code: '473260',
    pref: '沖縄県',
    url: 'https://chatan-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全13件）',
    catalog: '北谷町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473260'
  },
  {
    name: '大刀洗町',
    key: 'tachiarai',
    code: '405035',
    pref: '福岡県',
    url: 'https://tachiarai-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全13件）',
    catalog: '大刀洗町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/405035'
  },
  {
    name: '上砂川町',
    key: 'kamisunagawa',
    code: '014257',
    pref: '北海道',
    url: 'https://kamisunagawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全13件）',
    catalog: '上砂川町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/014257'
  },
  {
    name: '多良木町',
    key: 'taragi',
    code: '435058',
    pref: '熊本県',
    url: 'https://taragi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全13件）',
    catalog: '多良木町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/435058'
  },
  {
    name: '竹富町',
    key: 'taketomi',
    code: '473812',
    pref: '沖縄県',
    url: 'https://taketomi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全13件）',
    catalog: '竹富町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473812'
  },
  {
    name: '海士町',
    key: 'ama',
    code: '325252',
    pref: '島根県',
    url: 'https://ama-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全12件）',
    catalog: '海士町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/325252'
  },
  {
    name: '霧島市',
    key: 'kirishima',
    code: '462187',
    pref: '鹿児島県',
    url: 'https://kirishima-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全12件）',
    catalog: '霧島市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/462187'
  },
  {
    name: '氷川町',
    key: 'hikawa',
    code: '434680',
    pref: '熊本県',
    url: 'https://hikawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全12件）',
    catalog: '氷川町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/434680'
  },
  {
    name: '津奈木町',
    key: 'tsunagi',
    code: '434841',
    pref: '熊本県',
    url: 'https://tsunagi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全12件）',
    catalog: '津奈木町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/434841'
  },
  {
    name: '京田辺市',
    key: 'kyotanabe',
    code: '262111',
    pref: '京都府',
    url: 'https://kyotanabe-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全12件）',
    catalog: '京田辺市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/262111'
  },
  {
    name: '南大東村',
    key: 'minamidaito',
    code: '473570',
    pref: '沖縄県',
    url: 'https://minamidaito-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全12件）',
    catalog: '南大東村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473570'
  },
  {
    name: '小城市',
    key: 'ogi',
    code: '412082',
    pref: '佐賀県',
    url: 'https://ogi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全12件）',
    catalog: '小城市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/412082'
  },
  {
    name: '八幡市',
    key: 'yawata',
    code: '262102',
    pref: '京都府',
    url: 'https://yawata-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全12件）',
    catalog: '八幡市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/262102'
  },
  {
    name: '高鍋町',
    key: 'takanabe',
    code: '454010',
    pref: '宮崎県',
    url: 'https://takanabe-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全11件）',
    catalog: '高鍋町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/454010'
  },
  {
    name: '玖珠町',
    key: 'kusu',
    code: '444626',
    pref: '大分県',
    url: 'https://kusu-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全11件）',
    catalog: '玖珠町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/444626'
  },
  {
    name: '熊取町',
    key: 'kumatori',
    code: '273619',
    pref: '大阪府',
    url: 'https://kumatori-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全11件）',
    catalog: '熊取町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/273619'
  },
  {
    name: '御坊市',
    key: 'gobo',
    code: '302058',
    pref: '和歌山県',
    url: 'https://gobo-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全11件）',
    catalog: '御坊市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/302058'
  },
  {
    name: '城陽市',
    key: 'joyo',
    code: '262072',
    pref: '京都府',
    url: 'https://joyo-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全11件）',
    catalog: '城陽市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/262072'
  },
  {
    name: '新富町',
    key: 'shintomi',
    code: '454028',
    pref: '宮崎県',
    url: 'https://shintomi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全11件）',
    catalog: '新富町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/454028'
  },
  {
    name: '向日市',
    key: 'muko',
    code: '262081',
    pref: '京都府',
    url: 'https://muko-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全11件）',
    catalog: '向日市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/262081'
  },
  {
    name: '姶良市',
    key: 'aira',
    code: '462250',
    pref: '鹿児島県',
    url: 'https://aira-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全11件）',
    catalog: '姶良市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/462250'
  },
  {
    name: '宗像市',
    key: 'munakata',
    code: '402206',
    pref: '福岡県',
    url: 'https://munakata-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全11件）',
    catalog: '宗像市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402206'
  },
  {
    name: '菊陽町',
    key: 'kikuyo',
    code: '434043',
    pref: '熊本県',
    url: 'https://kikuyo-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全10件）',
    catalog: '菊陽町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/434043'
  },
  {
    name: '綾部市',
    key: 'ayabe',
    code: '262030',
    pref: '京都府',
    url: 'https://ayabe-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全10件）',
    catalog: '綾部市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/262030'
  },
  {
    name: '島本町',
    key: 'shimamoto',
    code: '273015',
    pref: '大阪府',
    url: 'https://shimamoto-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全10件）',
    catalog: '島本町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/273015'
  },
  {
    name: '紀の川市',
    key: 'kinokawa',
    code: '302082',
    pref: '和歌山県',
    url: 'https://kinokawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全10件）',
    catalog: '紀の川市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/302082'
  },
  {
    name: '北中城村',
    key: 'kitanakagusuku',
    code: '473278',
    pref: '沖縄県',
    url: 'https://kitanakagusuku-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全10件）',
    catalog: '北中城村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473278'
  },
  {
    name: '中津市',
    key: 'nakatsu',
    code: '442038',
    pref: '大分県',
    url: 'https://nakatsu-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全10件）',
    catalog: '中津市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/442038'
  },
  {
    name: '由布市',
    key: 'yufu',
    code: '442135',
    pref: '大分県',
    url: 'https://yufu-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全10件）',
    catalog: '由布市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/442135'
  },
  {
    name: '波佐見町',
    key: 'hasami',
    code: '423238',
    pref: '長崎県',
    url: 'https://hasami-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全9件）',
    catalog: '波佐見町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/423238'
  },
  {
    name: '福津市',
    key: 'fukutsu',
    code: '402249',
    pref: '福岡県',
    url: 'https://fukutsu-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全9件）',
    catalog: '福津市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402249'
  },
  {
    name: '小値賀町',
    key: 'ojika',
    code: '423831',
    pref: '長崎県',
    url: 'https://ojika-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全9件）',
    catalog: '小値賀町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/423831'
  },
  {
    name: '鹿屋市',
    key: 'kanoya',
    code: '462039',
    pref: '鹿児島県',
    url: 'https://kanoya-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全9件）',
    catalog: '鹿屋市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/462039'
  },
  {
    name: '大津町',
    key: 'ootsu',
    code: '434035',
    pref: '熊本県',
    url: 'https://ootsu-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全9件）',
    catalog: '大津町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/434035'
  },
  {
    name: '平戸市',
    key: 'hirado',
    code: '422070',
    pref: '長崎県',
    url: 'https://hirado-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全9件）',
    catalog: '平戸市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/422070'
  },
  {
    name: '長野県',
    key: 'nagano',
    code: '200000',
    pref: '長野県',
    url: 'https://nagano-open-data-map.pages.dev',
    datasets: 1,
    summary: '市町村別塗分け用ポリゴン（カタログ全8件）',
    catalog: '長野県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/200000'
  },
  {
    name: '西都市',
    key: 'saito',
    code: '452084',
    pref: '宮崎県',
    url: 'https://saito-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全8件）',
    catalog: '西都市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/452084'
  },
  {
    name: '東彼杵町',
    key: 'higashisonogi',
    code: '423211',
    pref: '長崎県',
    url: 'https://higashisonogi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全8件）',
    catalog: '東彼杵町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/423211'
  },
  {
    name: '佐々町',
    key: 'sassa',
    code: '423912',
    pref: '長崎県',
    url: 'https://sassa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全8件）',
    catalog: '佐々町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/423912'
  },
  {
    name: '壱岐市',
    key: 'iki',
    code: '422100',
    pref: '長崎県',
    url: 'https://iki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全8件）',
    catalog: '壱岐市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/422100'
  },
  {
    name: '国東市',
    key: 'kunisaki',
    code: '442143',
    pref: '大分県',
    url: 'https://kunisaki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全8件）',
    catalog: '国東市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/442143'
  },
  {
    name: '八女市',
    key: 'yame',
    code: '402109',
    pref: '福岡県',
    url: 'https://yame-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全8件）',
    catalog: '八女市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402109'
  },
  {
    name: 'みやこ町',
    key: 'miyako',
    code: '406252',
    pref: '福岡県',
    url: 'https://miyako-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全8件）',
    catalog: 'みやこ町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/406252'
  },
  {
    name: '南種子町',
    key: 'minamitane',
    code: '465020',
    pref: '鹿児島県',
    url: 'https://minamitane-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全8件）',
    catalog: '南種子町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/465020'
  },
  {
    name: '養父市',
    key: 'yabu',
    code: '282227',
    pref: '兵庫県',
    url: 'https://yabu-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全7件）',
    catalog: '養父市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/282227'
  },
  {
    name: '玉東町',
    key: 'gyokuto',
    code: '433641',
    pref: '熊本県',
    url: 'https://gyokuto-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全7件）',
    catalog: '玉東町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/433641'
  },
  {
    name: '雲仙市',
    key: 'unzen',
    code: '422134',
    pref: '長崎県',
    url: 'https://unzen-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全7件）',
    catalog: '雲仙市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/422134'
  },
  {
    name: '津久見市',
    key: 'tsukumi',
    code: '442071',
    pref: '大分県',
    url: 'https://tsukumi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全7件）',
    catalog: '津久見市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/442071'
  },
  {
    name: '甲賀市',
    key: 'koka',
    code: '252093',
    pref: '滋賀県',
    url: 'https://koka-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全7件）',
    catalog: '甲賀市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/252093'
  },
  {
    name: '筑紫野市',
    key: 'chikushino',
    code: '402176',
    pref: '福岡県',
    url: 'https://chikushino-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全7件）',
    catalog: '筑紫野市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402176'
  },
  {
    name: '小国町',
    key: 'oguni',
    code: '434248',
    pref: '熊本県',
    url: 'https://oguni-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全7件）',
    catalog: '小国町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/434248'
  },
  {
    name: '木津川市',
    key: 'kizugawa',
    code: '262145',
    pref: '京都府',
    url: 'https://kizugawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全7件）',
    catalog: '木津川市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/262145'
  },
  {
    name: '大野城市',
    key: 'oonojo',
    code: '402192',
    pref: '福岡県',
    url: 'https://oonojo-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全7件）',
    catalog: '大野城市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402192'
  },
  {
    name: '南城市',
    key: 'nanjo',
    code: '472158',
    pref: '沖縄県',
    url: 'https://nanjo-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全7件）',
    catalog: '南城市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/472158'
  },
  {
    name: '南関町',
    key: 'nankan',
    code: '433675',
    pref: '熊本県',
    url: 'https://nankan-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全7件）',
    catalog: '南関町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/433675'
  },
  {
    name: '函館市',
    key: 'hakodate',
    code: '012025',
    pref: '北海道',
    url: 'https://hakodate-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全7件）',
    catalog: '函館市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/012025'
  },
  {
    name: '串間市',
    key: 'kushima',
    code: '452076',
    pref: '宮崎県',
    url: 'https://kushima-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全7件）',
    catalog: '串間市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/452076'
  },
  {
    name: '加古川市',
    key: 'kakogawa',
    code: '282103',
    pref: '兵庫県',
    url: 'https://kakogawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全7件）',
    catalog: '加古川市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/282103'
  },
  {
    name: '人吉市',
    key: 'hitoyoshi',
    code: '432032',
    pref: '熊本県',
    url: 'https://hitoyoshi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全7件）',
    catalog: '人吉市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/432032'
  },
  {
    name: '須恵町',
    key: 'sue',
    code: '403440',
    pref: '福岡県',
    url: 'https://sue-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '須恵町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/403440'
  },
  {
    name: '錦町',
    key: 'nishiki',
    code: '435015',
    pref: '熊本県',
    url: 'https://nishiki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '錦町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/435015'
  },
  {
    name: '西原村',
    key: 'nishihara',
    code: '434329',
    pref: '熊本県',
    url: 'https://nishihara-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '西原村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/434329'
  },
  {
    name: '芦屋町',
    key: 'ashiya',
    code: '403814',
    pref: '福岡県',
    url: 'https://ashiya-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '芦屋町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/403814'
  },
  {
    name: '栗東市',
    key: 'ritto',
    code: '252085',
    pref: '滋賀県',
    url: 'https://ritto-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '栗東市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/252085'
  },
  {
    name: '菊池市',
    key: 'kikuchi',
    code: '432105',
    pref: '熊本県',
    url: 'https://kikuchi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '菊池市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/432105'
  },
  {
    name: '甲佐町',
    key: 'kosa',
    code: '434442',
    pref: '熊本県',
    url: 'https://kosa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '甲佐町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/434442'
  },
  {
    name: '新宮町',
    key: 'shingumachi',
    code: '403458',
    pref: '福岡県',
    url: 'https://shingumachi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '新宮町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/403458'
  },
  {
    name: '糸島市',
    key: 'itoshima',
    code: '402303',
    pref: '福岡県',
    url: 'https://itoshima-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '糸島市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402303'
  },
  {
    name: '川南町',
    key: 'kawaminami',
    code: '454052',
    pref: '宮崎県',
    url: 'https://kawaminami-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '川南町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/454052'
  },
  {
    name: '岡垣町',
    key: 'okagaki',
    code: '403831',
    pref: '福岡県',
    url: 'https://okagaki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '岡垣町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/403831'
  },
  {
    name: '姫島村',
    key: 'himejima',
    code: '443221',
    pref: '大分県',
    url: 'https://himejima-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '姫島村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/443221'
  },
  {
    name: '宮若市',
    key: 'miyawaka',
    code: '402265',
    pref: '福岡県',
    url: 'https://miyawaka-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '宮若市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402265'
  },
  {
    name: '宜野座村',
    key: 'ginoza',
    code: '473138',
    pref: '沖縄県',
    url: 'https://ginoza-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '宜野座村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473138'
  },
  {
    name: '吉野ヶ里町',
    key: 'yoshinogari',
    code: '413275',
    pref: '佐賀県',
    url: 'https://yoshinogari-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '吉野ヶ里町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/413275'
  },
  {
    name: '嘉麻市',
    key: 'kama',
    code: '402273',
    pref: '福岡県',
    url: 'https://kama-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '嘉麻市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402273'
  },
  {
    name: '名護市',
    key: 'nago',
    code: '472093',
    pref: '沖縄県',
    url: 'https://nago-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '名護市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/472093'
  },
  {
    name: '南島原市',
    key: 'minamishimabara',
    code: '422142',
    pref: '長崎県',
    url: 'https://minamishimabara-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '南島原市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/422142'
  },
  {
    name: '京丹波町',
    key: 'kyotanba',
    code: '264075',
    pref: '京都府',
    url: 'https://kyotanba-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '京丹波町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/264075'
  },
  {
    name: '九重町',
    key: 'kokonoe',
    code: '444618',
    pref: '大分県',
    url: 'https://kokonoe-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全6件）',
    catalog: '九重町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/444618'
  },
  {
    name: '西原町',
    key: 'nishiharamachi',
    code: '473294',
    pref: '沖縄県',
    url: 'https://nishiharamachi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全5件）',
    catalog: '西原町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473294'
  },
  {
    name: '泉南市',
    key: 'sennan',
    code: '272281',
    pref: '大阪府',
    url: 'https://sennan-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全5件）',
    catalog: '泉南市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272281'
  },
  {
    name: '築上町',
    key: 'chikujo',
    code: '406473',
    pref: '福岡県',
    url: 'https://chikujo-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全5件）',
    catalog: '築上町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/406473'
  },
  {
    name: '那珂川市',
    key: 'nakagawa',
    code: '403059',
    pref: '福岡県',
    url: 'https://nakagawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全5件）',
    catalog: '那珂川市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/403059'
  },
  {
    name: '氷見市',
    key: 'himi',
    code: '162051',
    pref: '富山県',
    url: 'https://himi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全5件）',
    catalog: '氷見市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/162051'
  },
  {
    name: '宮津市',
    key: 'miyazu',
    code: '262056',
    pref: '京都府',
    url: 'https://miyazu-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全5件）',
    catalog: '宮津市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/262056'
  },
  {
    name: '大阪狭山市',
    key: 'oosakasayama',
    code: '272311',
    pref: '大阪府',
    url: 'https://oosakasayama-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全5件）',
    catalog: '大阪狭山市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272311'
  },
  {
    name: '大崎町',
    key: 'oosaki',
    code: '464686',
    pref: '鹿児島県',
    url: 'https://oosaki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全5件）',
    catalog: '大崎町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/464686'
  },
  {
    name: 'えびの市',
    key: 'ebino',
    code: '452092',
    pref: '宮崎県',
    url: 'https://ebino-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全5件）',
    catalog: 'えびの市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/452092'
  },
  {
    name: '佐伯市',
    key: 'saeki',
    code: '442054',
    pref: '大分県',
    url: 'https://saeki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全5件）',
    catalog: '佐伯市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/442054'
  },
  {
    name: '鞍手町',
    key: 'kurate',
    code: '404021',
    pref: '福岡県',
    url: 'https://kurate-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全4件）',
    catalog: '鞍手町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/404021'
  },
  {
    name: '阿波市',
    key: 'awa',
    code: '362069',
    pref: '徳島県',
    url: 'https://awa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全4件）',
    catalog: '阿波市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/362069'
  },
  {
    name: '豊見城市',
    key: 'tomigusuku',
    code: '472123',
    pref: '沖縄県',
    url: 'https://tomigusuku-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全4件）',
    catalog: '豊見城市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/472123'
  },
  {
    name: '野洲市',
    key: 'yasu',
    code: '252107',
    pref: '滋賀県',
    url: 'https://yasu-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全4件）',
    catalog: '野洲市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/252107'
  },
  {
    name: '筑後市',
    key: 'chikugo',
    code: '402117',
    pref: '福岡県',
    url: 'https://chikugo-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全4件）',
    catalog: '筑後市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402117'
  },
  {
    name: '紀北町',
    key: 'kihoku',
    code: '245437',
    pref: '三重県',
    url: 'https://kihoku-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全4件）',
    catalog: '紀北町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/245437'
  },
  {
    name: '白石町',
    key: 'shiroishi',
    code: '414255',
    pref: '佐賀県',
    url: 'https://shiroishi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全4件）',
    catalog: '白石町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/414255'
  },
  {
    name: '岬町',
    key: 'misaki',
    code: '273660',
    pref: '大阪府',
    url: 'https://misaki-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全4件）',
    catalog: '岬町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/273660'
  },
  {
    name: '宇土市',
    key: 'uto',
    code: '432113',
    pref: '熊本県',
    url: 'https://uto-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全4件）',
    catalog: '宇土市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/432113'
  },
  {
    name: '曽於市',
    key: 'soo',
    code: '462179',
    pref: '鹿児島県',
    url: 'https://soo-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全4件）',
    catalog: '曽於市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/462179'
  },
  {
    name: '新宮市',
    key: 'shingushi',
    code: '302074',
    pref: '和歌山県',
    url: 'https://shingushi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全4件）',
    catalog: '新宮市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/302074'
  },
  {
    name: '兵庫県',
    key: 'hyogo',
    code: '280003',
    pref: '兵庫県',
    url: 'https://hyogo-open-data-map.pages.dev',
    datasets: 1,
    summary: '市町村別塗分け用ポリゴン（カタログ全4件）',
    catalog: '兵庫県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/280003'
  },
  {
    name: '出水市',
    key: 'izumi',
    code: '462080',
    pref: '鹿児島県',
    url: 'https://izumi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全4件）',
    catalog: '出水市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/462080'
  },
  {
    name: '南さつま市',
    key: 'minamisatsuma',
    code: '462209',
    pref: '鹿児島県',
    url: 'https://minamisatsuma-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全4件）',
    catalog: '南さつま市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/462209'
  },
  {
    name: 'みやま市',
    key: 'miyama',
    code: '402290',
    pref: '福岡県',
    url: 'https://miyama-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全4件）',
    catalog: 'みやま市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402290'
  },
  {
    name: '香春町',
    key: 'kawara',
    code: '406015',
    pref: '福岡県',
    url: 'https://kawara-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '香春町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/406015'
  },
  {
    name: '錦江町',
    key: 'kinko',
    code: '464902',
    pref: '鹿児島県',
    url: 'https://kinko-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '錦江町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/464902'
  },
  {
    name: '金武町',
    key: 'kin',
    code: '473146',
    pref: '沖縄県',
    url: 'https://kin-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '金武町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473146'
  },
  {
    name: '糸満市',
    key: 'itoman',
    code: '472107',
    pref: '沖縄県',
    url: 'https://itoman-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '糸満市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/472107'
  },
  {
    name: '篠栗町',
    key: 'sasaguri',
    code: '403423',
    pref: '福岡県',
    url: 'https://sasaguri-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '篠栗町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/403423'
  },
  {
    name: '玉城町',
    key: 'tamaki',
    code: '244619',
    pref: '三重県',
    url: 'https://tamaki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '玉城町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/244619'
  },
  {
    name: '浦添市',
    key: 'urasoe',
    code: '472085',
    pref: '沖縄県',
    url: 'https://urasoe-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '浦添市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/472085'
  },
  {
    name: '東村',
    key: 'higashi',
    code: '473031',
    pref: '沖縄県',
    url: 'https://higashi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '東村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473031'
  },
  {
    name: '東串良町',
    key: 'higashikushira',
    code: '464821',
    pref: '鹿児島県',
    url: 'https://higashikushira-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '東串良町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/464821'
  },
  {
    name: '本部町',
    key: 'honbu',
    code: '473081',
    pref: '沖縄県',
    url: 'https://honbu-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '本部町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473081'
  },
  {
    name: '津市',
    key: 'tsu',
    code: '242012',
    pref: '三重県',
    url: 'https://tsu-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '津市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/242012'
  },
  {
    name: '日置市',
    key: 'hioki',
    code: '462161',
    pref: '鹿児島県',
    url: 'https://hioki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '日置市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/462161'
  },
  {
    name: '御浜町',
    key: 'mihama',
    code: '245615',
    pref: '三重県',
    url: 'https://mihama-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '御浜町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/245615'
  },
  {
    name: '明和町',
    key: 'meiwa',
    code: '244422',
    pref: '三重県',
    url: 'https://meiwa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '明和町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/244422'
  },
  {
    name: '徳之島町',
    key: 'tokunoshima',
    code: '465305',
    pref: '鹿児島県',
    url: 'https://tokunoshima-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '徳之島町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/465305'
  },
  {
    name: '宮古島市',
    key: 'miyakojima',
    code: '472140',
    pref: '沖縄県',
    url: 'https://miyakojima-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '宮古島市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/472140'
  },
  {
    name: '宇治田原町',
    key: 'ujitawara',
    code: '263443',
    pref: '京都府',
    url: 'https://ujitawara-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '宇治田原町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/263443'
  },
  {
    name: '宇美町',
    key: 'umi',
    code: '403415',
    pref: '福岡県',
    url: 'https://umi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '宇美町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/403415'
  },
  {
    name: '大紀町',
    key: 'taiki',
    code: '244716',
    pref: '三重県',
    url: 'https://taiki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '大紀町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/244716'
  },
  {
    name: '南山城村',
    key: 'minamiyamashiro',
    code: '263672',
    pref: '京都府',
    url: 'https://minamiyamashiro-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '南山城村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/263672'
  },
  {
    name: '大江町',
    key: 'oe',
    code: '063240',
    pref: '山形県',
    url: 'https://oe-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '大江町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/063240'
  },
  {
    name: '天城町',
    key: 'amagi',
    code: '465313',
    pref: '鹿児島県',
    url: 'https://amagi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '天城町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/465313'
  },
  {
    name: '伊根町',
    key: 'ine',
    code: '264636',
    pref: '京都府',
    url: 'https://ine-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '伊根町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/264636'
  },
  {
    name: '中間市',
    key: 'nakama',
    code: '402150',
    pref: '福岡県',
    url: 'https://nakama-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '中間市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402150'
  },
  {
    name: '与那原町',
    key: 'yonabaru',
    code: '473481',
    pref: '沖縄県',
    url: 'https://yonabaru-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '与那原町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473481'
  },
  {
    name: '中城村',
    key: 'nakagusuku',
    code: '473286',
    pref: '沖縄県',
    url: 'https://nakagusuku-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全3件）',
    catalog: '中城村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473286'
  },
  {
    name: '遠賀町',
    key: 'onga',
    code: '403849',
    pref: '福岡県',
    url: 'https://onga-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '遠賀町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/403849'
  },
  {
    name: '長島町',
    key: 'nagashima',
    code: '464040',
    pref: '鹿児島県',
    url: 'https://nagashima-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '長島町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/464040'
  },
  {
    name: '門川町',
    key: 'kadogawa',
    code: '454214',
    pref: '宮崎県',
    url: 'https://kadogawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '門川町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/454214'
  },
  {
    name: '豊前市',
    key: 'buzen',
    code: '402141',
    pref: '福岡県',
    url: 'https://buzen-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '豊前市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402141'
  },
  {
    name: '行橋市',
    key: 'yukuhashi',
    code: '402133',
    pref: '福岡県',
    url: 'https://yukuhashi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '行橋市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402133'
  },
  {
    name: '筑前町',
    key: 'chikuzen',
    code: '404471',
    pref: '福岡県',
    url: 'https://chikuzen-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '筑前町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/404471'
  },
  {
    name: '笠置町',
    key: 'kasagi',
    code: '263648',
    pref: '京都府',
    url: 'https://kasagi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '笠置町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/263648'
  },
  {
    name: '粟国村',
    key: 'aguni',
    code: '473553',
    pref: '沖縄県',
    url: 'https://aguni-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '粟国村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473553'
  },
  {
    name: '竜王町',
    key: 'ryuo',
    code: '253847',
    pref: '滋賀県',
    url: 'https://ryuo-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '竜王町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/253847'
  },
  {
    name: '福智町',
    key: 'fukuchi',
    code: '406104',
    pref: '福岡県',
    url: 'https://fukuchi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '福智町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/406104'
  },
  {
    name: '渡嘉敷村',
    key: 'tokashiki',
    code: '473537',
    pref: '沖縄県',
    url: 'https://tokashiki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '渡嘉敷村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473537'
  },
  {
    name: '渡名喜村',
    key: 'tonaki',
    code: '473561',
    pref: '沖縄県',
    url: 'https://tonaki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '渡名喜村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473561'
  },
  {
    name: '桂川町',
    key: 'katsuragawa',
    code: '404217',
    pref: '福岡県',
    url: 'https://katsuragawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '桂川町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/404217'
  },
  {
    name: '朝倉市',
    key: 'asakura',
    code: '402281',
    pref: '福岡県',
    url: 'https://asakura-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '朝倉市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402281'
  },
  {
    name: '愛荘町',
    key: 'aisho',
    code: '254258',
    pref: '滋賀県',
    url: 'https://aisho-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '愛荘町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/254258'
  },
  {
    name: '座間味村',
    key: 'zamami',
    code: '473545',
    pref: '沖縄県',
    url: 'https://zamami-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '座間味村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473545'
  },
  {
    name: '小竹町',
    key: 'kotake',
    code: '404012',
    pref: '福岡県',
    url: 'https://kotake-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '小竹町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/404012'
  },
  {
    name: '川崎町',
    key: 'kawasakimachi',
    code: '406058',
    pref: '福岡県',
    url: 'https://kawasakimachi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '川崎町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/406058'
  },
  {
    name: '多良間村',
    key: 'tarama',
    code: '473758',
    pref: '沖縄県',
    url: 'https://tarama-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '多良間村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473758'
  },
  {
    name: '大山崎町',
    key: 'ooyamazaki',
    code: '263036',
    pref: '京都府',
    url: 'https://ooyamazaki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '大山崎町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/263036'
  },
  {
    name: '恩納村',
    key: 'onna',
    code: '473111',
    pref: '沖縄県',
    url: 'https://onna-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '恩納村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473111'
  },
  {
    name: '大任町',
    key: 'oto',
    code: '406082',
    pref: '福岡県',
    url: 'https://oto-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '大任町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/406082'
  },
  {
    name: '北大東村',
    key: 'kitadaito',
    code: '473588',
    pref: '沖縄県',
    url: 'https://kitadaito-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '北大東村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473588'
  },
  {
    name: '和束町',
    key: 'wazuka',
    code: '263656',
    pref: '京都府',
    url: 'https://wazuka-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '和束町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/263656'
  },
  {
    name: '南丹市',
    key: 'nantan',
    code: '262137',
    pref: '京都府',
    url: 'https://nantan-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '南丹市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/262137'
  },
  {
    name: '多気町',
    key: 'taki',
    code: '244414',
    pref: '三重県',
    url: 'https://taki-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '多気町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/244414'
  },
  {
    name: '国頭村',
    key: 'kunigami',
    code: '473014',
    pref: '沖縄県',
    url: 'https://kunigami-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '国頭村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473014'
  },
  {
    name: '伊平屋村',
    key: 'iheya',
    code: '473596',
    pref: '沖縄県',
    url: 'https://iheya-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '伊平屋村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473596'
  },
  {
    name: '伊佐市',
    key: 'isa',
    code: '462241',
    pref: '鹿児島県',
    url: 'https://isa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '伊佐市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/462241'
  },
  {
    name: '伊是名村',
    key: 'izena',
    code: '473600',
    pref: '沖縄県',
    url: 'https://izena-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '伊是名村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473600'
  },
  {
    name: '久御山町',
    key: 'kumiyama',
    code: '263222',
    pref: '京都府',
    url: 'https://kumiyama-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '久御山町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/263222'
  },
  {
    name: '久米島町',
    key: 'kumeshima',
    code: '473618',
    pref: '沖縄県',
    url: 'https://kumeshima-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '久米島町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473618'
  },
  {
    name: '井手町',
    key: 'ide',
    code: '263435',
    pref: '京都府',
    url: 'https://ide-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '井手町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/263435'
  },
  {
    name: '与謝野町',
    key: 'yosano',
    code: '264652',
    pref: '京都府',
    url: 'https://yosano-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '与謝野町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/264652'
  },
  {
    name: '与那国町',
    key: 'yonakuni',
    code: '473821',
    pref: '沖縄県',
    url: 'https://yonakuni-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '与那国町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473821'
  },
  {
    name: '上毛町',
    key: 'koge',
    code: '406465',
    pref: '福岡県',
    url: 'https://koge-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全2件）',
    catalog: '上毛町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/406465'
  },
  {
    name: '高石市',
    key: 'takaishi',
    code: '272256',
    pref: '大阪府',
    url: 'https://takaishi-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全1件）',
    catalog: '高石市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272256'
  },
  {
    name: '阿久根市',
    key: 'akune',
    code: '462063',
    pref: '鹿児島県',
    url: 'https://akune-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '阿久根市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/462063'
  },
  {
    name: '豊能町',
    key: 'toyono',
    code: '273210',
    pref: '大阪府',
    url: 'https://toyono-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全1件）',
    catalog: '豊能町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/273210'
  },
  {
    name: '豊郷町',
    key: 'toyosato',
    code: '254410',
    pref: '滋賀県',
    url: 'https://toyosato-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '豊郷町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/254410'
  },
  {
    name: '能勢町',
    key: 'nose',
    code: '273228',
    pref: '大阪府',
    url: 'https://nose-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全1件）',
    catalog: '能勢町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/273228'
  },
  {
    name: '西米良村',
    key: 'nishimera',
    code: '454036',
    pref: '宮崎県',
    url: 'https://nishimera-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '西米良村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/454036'
  },
  {
    name: '甲良町',
    key: 'kora',
    code: '254428',
    pref: '滋賀県',
    url: 'https://kora-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '甲良町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/254428'
  },
  {
    name: '綾町',
    key: 'aya',
    code: '453838',
    pref: '宮崎県',
    url: 'https://aya-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '綾町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/453838'
  },
  {
    name: '美郷町',
    key: 'misatomachi',
    code: '454311',
    pref: '宮崎県',
    url: 'https://misatomachi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '美郷町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/454311'
  },
  {
    name: '田尻町',
    key: 'tajiri',
    code: '273627',
    pref: '大阪府',
    url: 'https://tajiri-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全1件）',
    catalog: '田尻町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/273627'
  },
  {
    name: '白鷹町',
    key: 'shirataka',
    code: '064025',
    pref: '山形県',
    url: 'https://shirataka-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '白鷹町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/064025'
  },
  {
    name: '潟上市',
    key: 'katagami',
    code: '052116',
    pref: '秋田県',
    url: 'https://katagami-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '潟上市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/052116'
  },
  {
    name: '河南町',
    key: 'kanan',
    code: '273821',
    pref: '大阪府',
    url: 'https://kanan-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全1件）',
    catalog: '河南町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/273821'
  },
  {
    name: '橋本市',
    key: 'hashimoto',
    code: '302031',
    pref: '和歌山県',
    url: 'https://hashimoto-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '橋本市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/302031'
  },
  {
    name: '木城町',
    key: 'kijo',
    code: '454044',
    pref: '宮崎県',
    url: 'https://kijo-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '木城町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/454044'
  },
  {
    name: '柏原市',
    key: 'kashiwabara',
    code: '272213',
    pref: '大阪府',
    url: 'https://kashiwabara-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全1件）',
    catalog: '柏原市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272213'
  },
  {
    name: '有田市',
    key: 'arida',
    code: '302040',
    pref: '和歌山県',
    url: 'https://arida-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '有田市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/302040'
  },
  {
    name: '新庄市',
    key: 'shinjo',
    code: '062057',
    pref: '山形県',
    url: 'https://shinjo-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '新庄市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/062057'
  },
  {
    name: '枚方市',
    key: 'hirakata',
    code: '272108',
    pref: '大阪府',
    url: 'https://hirakata-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全1件）',
    catalog: '枚方市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272108'
  },
  {
    name: '忠岡町',
    key: 'tadaoka',
    code: '273414',
    pref: '大阪府',
    url: 'https://tadaoka-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全1件）',
    catalog: '忠岡町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/273414'
  },
  {
    name: '戸沢村',
    key: 'tozawa',
    code: '063673',
    pref: '山形県',
    url: 'https://tozawa-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '戸沢村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/063673'
  },
  {
    name: '宜野湾市',
    key: 'ginowan',
    code: '472051',
    pref: '沖縄県',
    url: 'https://ginowan-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '宜野湾市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/472051'
  },
  {
    name: '太子町',
    key: 'taishi',
    code: '273813',
    pref: '大阪府',
    url: 'https://taishi-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全1件）',
    catalog: '太子町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/273813'
  },
  {
    name: '嘉手納町',
    key: 'kadena',
    code: '473251',
    pref: '沖縄県',
    url: 'https://kadena-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '嘉手納町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473251'
  },
  {
    name: '多賀町',
    key: 'taga',
    code: '254436',
    pref: '滋賀県',
    url: 'https://taga-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '多賀町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/254436'
  },
  {
    name: '合志市',
    key: 'koshi',
    code: '432164',
    pref: '熊本県',
    url: 'https://koshi-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '合志市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/432164'
  },
  {
    name: '千早赤阪村',
    key: 'chihayaakasaka',
    code: '273830',
    pref: '大阪府',
    url: 'https://chihayaakasaka-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全1件）',
    catalog: '千早赤阪村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/273830'
  },
  {
    name: '和泉市',
    key: 'izumishi',
    code: '272191',
    pref: '大阪府',
    url: 'https://izumishi-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全1件）',
    catalog: '和泉市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272191'
  },
  {
    name: '今帰仁村',
    key: 'nakijin',
    code: '473065',
    pref: '沖縄県',
    url: 'https://nakijin-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '今帰仁村オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/473065'
  },
  {
    name: '交野市',
    key: 'katano',
    code: '272302',
    pref: '大阪府',
    url: 'https://katano-open-data-map.pages.dev',
    datasets: 1,
    summary: '国勢調査人口ポリゴン（カタログ全1件）',
    catalog: '交野市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272302'
  },
  {
    name: '唐津市',
    key: 'karatsu',
    code: '412023',
    pref: '佐賀県',
    url: 'https://karatsu-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '唐津市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/412023'
  },
  {
    name: '五ヶ瀬町',
    key: 'gokase',
    code: '454435',
    pref: '宮崎県',
    url: 'https://gokase-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全1件）',
    catalog: '五ヶ瀬町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/454435'
  },
  {
    name: '名古屋市',
    key: 'nagoya',
    code: '231002',
    pref: '愛知県',
    url: 'https://nagoya-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全623件）',
    catalog: '名古屋市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/231002'
  },
  {
    name: '大津市',
    key: 'otsu',
    code: '252018',
    pref: '滋賀県',
    url: 'https://otsu-open-data-map.pages.dev',
    datasets: 13,
    summary: '防災系SHAPEデータ（浸水想定・土砂災害警戒区域・活断層・避難場所など）（カタログ全524件）',
    catalog: '大津市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/252018'
  },
  {
    name: '熊本県',
    key: 'kumamotoken',
    code: '430005',
    pref: '熊本県',
    url: 'https://kumamotoken-open-data-map.pages.dev',
    datasets: 2,
    summary: '県有林小班界・津波浸水想定区域図（SHAPE）（カタログ全428件）',
    catalog: '熊本県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/430005'
  },
  {
    name: '横須賀市',
    key: 'yokosuka',
    code: '142018',
    pref: '神奈川県',
    url: 'https://yokosuka-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全346件）',
    catalog: '横須賀市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/142018'
  },
  {
    name: '豊田市',
    key: 'toyota',
    code: '232114',
    pref: '愛知県',
    url: 'https://toyota-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全331件）',
    catalog: '豊田市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/232114'
  },
  {
    name: '静岡市',
    key: 'shizuoka',
    code: '221007',
    pref: '静岡県',
    url: 'https://shizuoka-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全235件）',
    catalog: '静岡市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/221007'
  },
  {
    name: '東近江市',
    key: 'higashiomi',
    code: '252131',
    pref: '滋賀県',
    url: 'https://higashiomi-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全153件）',
    catalog: '東近江市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/252131'
  },
  {
    name: '三重県',
    key: 'mie',
    code: '240001',
    pref: '三重県',
    url: 'https://mie-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全126件）',
    catalog: '三重県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/240001'
  },
  {
    name: '鹿児島市',
    key: 'kagoshimashi',
    code: '462012',
    pref: '鹿児島県',
    url: 'https://kagoshimashi-open-data-map.pages.dev',
    datasets: 12,
    summary: 'SHPデータ（小中学校区・市道網図・騒音/振動/悪臭規制区域など）（カタログ全118件）',
    catalog: '鹿児島市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/462012'
  },
  {
    name: '長浜市',
    key: 'nagahama',
    code: '252034',
    pref: '滋賀県',
    url: 'https://nagahama-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全117件）',
    catalog: '長浜市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/252034'
  },
  {
    name: '粕屋町',
    key: 'kasuya',
    code: '403491',
    pref: '福岡県',
    url: 'https://kasuya-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全110件）',
    catalog: '粕屋町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/403491'
  },
  {
    name: '岸和田市',
    key: 'kishiwada',
    code: '272027',
    pref: '大阪府',
    url: 'https://kishiwada-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全102件）',
    catalog: '岸和田市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272027'
  },
  {
    name: '熊本市',
    key: 'kumamotoshi',
    code: '431001',
    pref: '熊本県',
    url: 'https://kumamotoshi-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全85件）',
    catalog: '熊本市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/431001'
  },
  {
    name: '杵築市',
    key: 'kitsuki',
    code: '442101',
    pref: '大分県',
    url: 'https://kitsuki-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全75件）',
    catalog: '杵築市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/442101'
  },
  {
    name: '直方市',
    key: 'nogata',
    code: '402044',
    pref: '福岡県',
    url: 'https://nogata-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全72件）',
    catalog: '直方市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402044'
  },
  {
    name: '別府市',
    key: 'beppu',
    code: '442020',
    pref: '大分県',
    url: 'https://beppu-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全28件）',
    catalog: '別府市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/442020'
  },
  {
    name: '東大阪市',
    key: 'higashiosaka',
    code: '272272',
    pref: '大阪府',
    url: 'https://higashiosaka-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全27件）',
    catalog: '東大阪市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272272'
  },
  {
    name: '滋賀県',
    key: 'shiga',
    code: '250007',
    pref: '滋賀県',
    url: 'https://shiga-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全25件）',
    catalog: '滋賀県オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/250007'
  },
  {
    name: '湖南市',
    key: 'konan',
    code: '252115',
    pref: '滋賀県',
    url: 'https://konan-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全24件）',
    catalog: '湖南市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/252115'
  },
  {
    name: '摂津市',
    key: 'settsu',
    code: '272248',
    pref: '大阪府',
    url: 'https://settsu-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全23件）',
    catalog: '摂津市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272248'
  },
  {
    name: '橿原市',
    key: 'kashihara',
    code: '292052',
    pref: '奈良県',
    url: 'https://kashihara-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全19件）',
    catalog: '橿原市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/292052'
  },
  {
    name: '奄美市',
    key: 'amami',
    code: '462225',
    pref: '鹿児島県',
    url: 'https://amami-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全19件）',
    catalog: '奄美市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/462225'
  },
  {
    name: '宇佐市',
    key: 'usa',
    code: '442119',
    pref: '大分県',
    url: 'https://usa-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全16件）',
    catalog: '宇佐市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/442119'
  },
  {
    name: '阪南市',
    key: 'hannan',
    code: '272329',
    pref: '大阪府',
    url: 'https://hannan-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全12件）',
    catalog: '阪南市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272329'
  },
  {
    name: '朝来市',
    key: 'asago',
    code: '282251',
    pref: '兵庫県',
    url: 'https://asago-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全12件）',
    catalog: '朝来市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/282251'
  },
  {
    name: '京都市',
    key: 'kyotoshi',
    code: '261009',
    pref: '京都府',
    url: 'https://kyotoshi-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全12件）',
    catalog: '京都市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/261009'
  },
  {
    name: '薩摩川内市',
    key: 'satsumasendai',
    code: '462152',
    pref: '鹿児島県',
    url: 'https://satsumasendai-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全11件）',
    catalog: '薩摩川内市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/462152'
  },
  {
    name: '岡崎市',
    key: 'okazaki',
    code: '232025',
    pref: '愛知県',
    url: 'https://okazaki-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全11件）',
    catalog: '岡崎市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/232025'
  },
  {
    name: '大村市',
    key: 'omura',
    code: '422053',
    pref: '長崎県',
    url: 'https://omura-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全10件）',
    catalog: '大村市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/422053'
  },
  {
    name: '日出町',
    key: 'hiji',
    code: '443417',
    pref: '大分県',
    url: 'https://hiji-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全8件）',
    catalog: '日出町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/443417'
  },
  {
    name: '諫早市',
    key: 'isahaya',
    code: '422045',
    pref: '長崎県',
    url: 'https://isahaya-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全6件）',
    catalog: '諫早市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/422045'
  },
  {
    name: '米原市',
    key: 'maibara',
    code: '252140',
    pref: '滋賀県',
    url: 'https://maibara-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全6件）',
    catalog: '米原市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/252140'
  },
  {
    name: '日田市',
    key: 'hita',
    code: '442046',
    pref: '大分県',
    url: 'https://hita-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全6件）',
    catalog: '日田市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/442046'
  },
  {
    name: '太宰府市',
    key: 'dazaifu',
    code: '402214',
    pref: '福岡県',
    url: 'https://dazaifu-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全6件）',
    catalog: '太宰府市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402214'
  },
  {
    name: '豊後高田市',
    key: 'bungotakada',
    code: '442097',
    pref: '大分県',
    url: 'https://bungotakada-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全4件）',
    catalog: '豊後高田市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/442097'
  },
  {
    name: '豊後大野市',
    key: 'bungoono',
    code: '442127',
    pref: '大分県',
    url: 'https://bungoono-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全4件）',
    catalog: '豊後大野市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/442127'
  },
  {
    name: '臼杵市',
    key: 'usuki',
    code: '442062',
    pref: '大分県',
    url: 'https://usuki-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全4件）',
    catalog: '臼杵市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/442062'
  },
  {
    name: '岩出市',
    key: 'iwade',
    code: '302091',
    pref: '和歌山県',
    url: 'https://iwade-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全4件）',
    catalog: '岩出市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/302091'
  },
  {
    name: '南大隅町',
    key: 'minamiosumi',
    code: '464911',
    pref: '鹿児島県',
    url: 'https://minamiosumi-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全4件）',
    catalog: '南大隅町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/464911'
  },
  {
    name: '中種子町',
    key: 'nakatane',
    code: '465011',
    pref: '鹿児島県',
    url: 'https://nakatane-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全4件）',
    catalog: '中種子町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/465011'
  },
  {
    name: '苅田町',
    key: 'kanda',
    code: '406210',
    pref: '福岡県',
    url: 'https://kanda-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全3件）',
    catalog: '苅田町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/406210'
  },
  {
    name: '志免町',
    key: 'shime',
    code: '403431',
    pref: '福岡県',
    url: 'https://shime-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全2件）',
    catalog: '志免町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/403431'
  },
  {
    name: '小林市',
    key: 'kobayashi',
    code: '452050',
    pref: '宮崎県',
    url: 'https://kobayashi-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全2件）',
    catalog: '小林市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/452050'
  },
  {
    name: '古座川町',
    key: 'kozagawa',
    code: '304247',
    pref: '和歌山県',
    url: 'https://kozagawa-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全2件）',
    catalog: '古座川町オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/304247'
  },
  {
    name: '羽曳野市',
    key: 'habikino',
    code: '272221',
    pref: '大阪府',
    url: 'https://habikino-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全1件）',
    catalog: '羽曳野市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/272221'
  },
  {
    name: '守山市',
    key: 'moriyama',
    code: '252077',
    pref: '滋賀県',
    url: 'https://moriyama-open-data-map.pages.dev',
    datasets: 0,
    summary: '地図データなし（カタログのみ・全1件）',
    catalog: '守山市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/252077'
  },
  {
    name: '播磨町',
    key: 'harima',
    code: '283827',
    pref: '兵庫県',
    url: 'https://harima-open-data-map.pages.dev',
    datasets: 2,
    summary: '幼稚園・こども園、学校（町立）（カタログ全2件）',
    catalog: '姫路市・播磨圏域連携中枢都市圏オープンデータカタログ',
    catalogUrl: 'https://city.himeji.gkan.jp/gkan/organization/test06'
  },
  {
    name: '高砂市',
    key: 'takasago',
    code: '282162',
    pref: '兵庫県',
    url: 'https://takasago-open-data-map.pages.dev',
    datasets: 12,
    summary: '生活系。投票所・ポスター掲示場、消防水利、公共施設、避難場所、観光施設、文化財、AED、公園など（カタログ全21件）',
    catalog: '姫路市・播磨圏域連携中枢都市圏オープンデータカタログ',
    catalogUrl: 'https://city.himeji.gkan.jp/gkan/organization/takasago'
  }
];

// 都道府県の並び（コード順＝北から南）
const PREF_ORDER = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];

// 原則、市町村コード順（都道府県自体は xx000x で県内先頭）
const SORTED_SITES = SITES.slice().sort(function (a, b) {
  return a.code < b.code ? -1 : (a.code > b.code ? 1 : 0);
});

function trackClick(site, linkType) {
  if (typeof gtag === 'function') {
    gtag('event', 'hub_click', {
      site_key: site.key,
      site_name: site.name,
      prefecture: site.pref,
      link_type: linkType
    });
  }
}

function buildCard(s) {
  const card = document.createElement('article');
  card.className = 'card';

  const h = document.createElement('h3');
  const a = document.createElement('a');
  a.href = s.url;
  a.textContent = s.name + 'オープンデータマップ';
  a.addEventListener('click', function () { trackClick(s, 'map'); });
  h.appendChild(a);
  card.appendChild(h);

  const meta = document.createElement('p');
  meta.className = 'card-meta';
  const badge = document.createElement('span');
  badge.className = 'badge';
  badge.textContent = 'データセット ' + s.datasets + '件';
  meta.appendChild(badge);
  const pref = document.createElement('span');
  pref.className = 'pref';
  pref.textContent = s.pref;
  meta.appendChild(pref);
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
  card.appendChild(cat);
  cat.appendChild(ca);

  const actions = document.createElement('div');
  actions.className = 'card-actions';

  const open = document.createElement('a');
  open.className = 'card-open';
  open.href = s.url;
  open.textContent = 'マップを開く';
  open.addEventListener('click', function () { trackClick(s, 'map'); });
  actions.appendChild(open);

  const catOpen = document.createElement('a');
  catOpen.className = 'card-catalog-open';
  catOpen.href = s.url + '/catalog.html';
  catOpen.textContent = 'カタログを開く';
  catOpen.addEventListener('click', function () { trackClick(s, 'catalog'); });
  actions.appendChild(catOpen);

  card.appendChild(actions);
  return card;
}

function normalize(text) {
  return text.toLowerCase().replace(/[\s　]+/g, '');
}

const PAGE_SIZE = 60;
let currentList = SORTED_SITES;
let shownCount = PAGE_SIZE;
const collapsedPrefs = new Set();

function render(list) {
  currentList = list;
  shownCount = PAGE_SIZE;
  collapsedPrefs.clear();
  drawCards();
}

function drawCards() {
  const wrap = document.getElementById('cards');
  wrap.textContent = '';
  const shown = currentList.slice(0, shownCount);
  // 都道府県グループ（コード順）ごとに階層表示
  PREF_ORDER.forEach(function (pref) {
    const groupAll = currentList.filter(function (s) { return s.pref === pref; });
    if (!groupAll.length) return;
    const groupShown = shown.filter(function (s) { return s.pref === pref; });
    if (!groupShown.length) return;

    const section = document.createElement('section');
    section.className = 'pref-group';
    section.dataset.pref = pref;

    const heading = document.createElement('h3');
    heading.className = 'pref-heading';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'pref-toggle';
    const collapsed = collapsedPrefs.has(pref);
    toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    toggle.textContent = (collapsed ? '▸ ' : '▾ ') + pref + '（' + groupAll.length + '件'
      + (groupShown.length < groupAll.length ? '中' + groupShown.length + '件表示' : '') + '）';
    toggle.addEventListener('click', function () {
      if (collapsedPrefs.has(pref)) collapsedPrefs.delete(pref);
      else collapsedPrefs.add(pref);
      drawCards();
    });
    heading.appendChild(toggle);
    section.appendChild(heading);

    if (!collapsed) {
      const grid = document.createElement('div');
      grid.className = 'cards';
      groupShown.forEach(function (s) { grid.appendChild(buildCard(s)); });
      section.appendChild(grid);
    }
    wrap.appendChild(section);
  });
  const count = document.getElementById('resultCount');
  if (count) {
    count.textContent = currentList.length === SITES.length
      ? '全' + SITES.length + '件'
      : currentList.length + '件 / 全' + SITES.length + '件';
  }
  const empty = document.getElementById('noResult');
  if (empty) empty.hidden = currentList.length !== 0;
  const more = document.getElementById('showMore');
  if (more) {
    more.hidden = shownCount >= currentList.length;
    more.textContent = 'もっと表示（残り' + (currentList.length - shownCount) + '件）';
  }
}

function applyFilter() {
  const q = normalize(document.getElementById('siteSearch').value);
  const pref = document.getElementById('prefFilter').value;
  const city = document.getElementById('cityFilter').value;
  const list = SORTED_SITES.filter(function (s) {
    if (pref && s.pref !== pref) return false;
    if (city && s.key !== city) return false;
    if (!q) return true;
    const haystack = normalize([s.name, s.pref, s.key, s.code, s.summary, s.catalog].join(' '));
    return haystack.indexOf(q) !== -1;
  });
  render(list);
}

// 都道府県フィルタ ≫ 市町村フィルタ：県を選ぶと、その県の市町村を選べる
function refreshCityFilter() {
  const pref = document.getElementById('prefFilter').value;
  const city = document.getElementById('cityFilter');
  const prev = city.value;
  city.textContent = '';
  const all = document.createElement('option');
  all.value = '';
  all.textContent = pref ? 'すべての市町村' : '都道府県を選んでください';
  city.appendChild(all);
  city.disabled = !pref;
  if (pref) {
    SORTED_SITES.filter(function (s) { return s.pref === pref; }).forEach(function (s) {
      const opt = document.createElement('option');
      opt.value = s.key;
      opt.textContent = s.name;
      city.appendChild(opt);
    });
    if (prev && SORTED_SITES.some(function (s) { return s.pref === pref && s.key === prev; })) {
      city.value = prev;
    }
  }
}

function initFilter() {
  const select = document.getElementById('prefFilter');
  const prefs = PREF_ORDER.filter(function (p) {
    return SITES.some(function (s) { return s.pref === p; });
  });
  prefs.forEach(function (p) {
    const opt = document.createElement('option');
    opt.value = p;
    opt.textContent = p + '（' + SITES.filter(function (s) { return s.pref === p; }).length + '）';
    select.appendChild(opt);
  });
  document.getElementById('siteSearch').addEventListener('input', applyFilter);
  select.addEventListener('change', function () {
    document.getElementById('cityFilter').value = '';
    refreshCityFilter();
    applyFilter();
  });
  document.getElementById('cityFilter').addEventListener('change', applyFilter);
  document.getElementById('filterClear').addEventListener('click', function () {
    document.getElementById('siteSearch').value = '';
    select.value = '';
    refreshCityFilter();
    applyFilter();
    document.getElementById('siteSearch').focus();
  });
  refreshCityFilter();
}

initFilter();
document.getElementById('showMore').addEventListener('click', function () {
  shownCount += PAGE_SIZE;
  drawCards();
});
render(SORTED_SITES);
