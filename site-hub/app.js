/* まちジオポータル（hub）  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later
   自治体が増えたら SITES 配列に1件追加するだけでよい（key=自治体キー、pref=都道府県）。 */
'use strict';

const SITES = [
  {
    name: '大分県',
    key: 'oita',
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
    pref: '福岡県',
    url: 'https://ukiha-open-data-map.pages.dev',
    datasets: 1,
    summary: '塗分け用ポリゴン（町丁・字界）（カタログ全20件）',
    catalog: 'うきは市オープンデータカタログ（BODIK）',
    catalogUrl: 'https://data.bodik.jp/organization/402257'
  }
];

// 都道府県フィルタの並び（北から南）
const PREF_ORDER = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];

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

function render(list) {
  const wrap = document.getElementById('cards');
  wrap.textContent = '';
  list.forEach(function (s) { wrap.appendChild(buildCard(s)); });
  const count = document.getElementById('resultCount');
  if (count) {
    count.textContent = list.length === SITES.length
      ? '全' + SITES.length + '件'
      : list.length + '件 / 全' + SITES.length + '件';
  }
  const empty = document.getElementById('noResult');
  if (empty) empty.hidden = list.length !== 0;
}

function applyFilter() {
  const q = normalize(document.getElementById('siteSearch').value);
  const pref = document.getElementById('prefFilter').value;
  const list = SITES.filter(function (s) {
    if (pref && s.pref !== pref) return false;
    if (!q) return true;
    const haystack = normalize([s.name, s.pref, s.key, s.summary, s.catalog].join(' '));
    return haystack.indexOf(q) !== -1;
  });
  render(list);
}

function initFilter() {
  const select = document.getElementById('prefFilter');
  const prefs = PREF_ORDER.filter(function (p) {
    return SITES.some(function (s) { return s.pref === p; });
  });
  prefs.forEach(function (p) {
    const opt = document.createElement('option');
    opt.value = p;
    opt.textContent = p;
    select.appendChild(opt);
  });
  document.getElementById('siteSearch').addEventListener('input', applyFilter);
  select.addEventListener('change', applyFilter);
  document.getElementById('filterClear').addEventListener('click', function () {
    document.getElementById('siteSearch').value = '';
    select.value = '';
    applyFilter();
    document.getElementById('siteSearch').focus();
  });
}

initFilter();
render(SITES);
