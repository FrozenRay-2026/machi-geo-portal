# まちジオポータル（MachiGeo Portal）

自治体のオープンデータカタログをリアルタイム参照する、個人運営・非公式の公開型Web GIS＋カタログサイトです。自治体とは無関係です。

- トップページ（hub）： https://open-data-map-hub.pages.dev
- 公開先は Cloudflare Pages。このリポジトリはソースのバックアップです

## 方針

- **データは複製・保存しません。** 地図データは表示のたびに自治体カタログからGeoJSONを直接取得します（CORSが無い自治体は同一オリジンの中継 `_worker.js` 経由）。ダウンロードも公開先データそのものです
- こちらが持つのはUIとメタデータ（データセット一覧・設定・分類ルール）だけです
- 自治体がオープンデータを公開するほど、公開データのメタデータを取得するだけでポータルが充実していく形を目指しています。ただしUIには妥協しません

## 公開サイト一覧

| サイト | URL |
|---|---|
| まちジオポータル（hub） | https://open-data-map-hub.pages.dev |
| 大分県 | https://open-data-map-hub.pages.dev/oita/ |
| 港区 | https://open-data-map-hub.pages.dev/minato/ |
| 真鶴町 | https://open-data-map-hub.pages.dev/manazuru/ |
| 茅野市 | https://open-data-map-hub.pages.dev/chino/ |
| 高松市 | https://open-data-map-hub.pages.dev/takamatsu/ |
| 和歌山県 | https://open-data-map-hub.pages.dev/wakayama/ |
| 佐世保市 | https://open-data-map-hub.pages.dev/sasebo/ |
| 玉名市 | https://open-data-map-hub.pages.dev/tamana/ |
| 竹田市 | https://open-data-map-hub.pages.dev/taketa/ |
| 宇城市 | https://open-data-map-hub.pages.dev/uki/ |
| 飯塚市 | https://open-data-map-hub.pages.dev/iizuka/ |
| 豊中市 | https://open-data-map-hub.pages.dev/toyonaka/ |
| 豊岡市 | https://open-data-map-hub.pages.dev/toyooka/ |
| 福崎町 | https://open-data-map-hub.pages.dev/fukusaki/ |
| 松原市 | https://open-data-map-hub.pages.dev/matsubara/ |
| 福岡県 | https://open-data-map-hub.pages.dev/fukuoka/ |
| 鹿児島県 | https://open-data-map-hub.pages.dev/kagoshima/ |
| 香美町 | https://open-data-map-hub.pages.dev/kami/ |
| 長崎県 | https://open-data-map-hub.pages.dev/nagasaki/ |
| 真岡市 | https://open-data-map-hub.pages.dev/moka/ |
| 目黒区 | https://open-data-map-hub.pages.dev/meguro/ |
| 広川町 | https://open-data-map-hub.pages.dev/hirokawa/ |
| 四日市市 | https://open-data-map-hub.pages.dev/yokkaichi/ |
| 和歌山市 | https://open-data-map-hub.pages.dev/wakayamashi/ |
| 古賀市 | https://open-data-map-hub.pages.dev/koga/ |
| 厚木市 | https://open-data-map-hub.pages.dev/atsugi/ |
| 南九州市 | https://open-data-map-hub.pages.dev/minamikyushu/ |
| 北九州市 | https://open-data-map-hub.pages.dev/kitakyushu/ |
| 京都府 | https://open-data-map-hub.pages.dev/kyoto/ |
| 船橋市 | https://open-data-map-hub.pages.dev/funabashi/ |
| 石垣市 | https://open-data-map-hub.pages.dev/ishigaki/ |
| 佐賀県 | https://open-data-map-hub.pages.dev/saga/ |
| 福岡市 | https://open-data-map-hub.pages.dev/fukuokashi/ |
| 都城市 | https://open-data-map-hub.pages.dev/miyakonojo/ |
| 宮崎県 | https://open-data-map-hub.pages.dev/miyazaki/ |
| 生駒市 | https://open-data-map-hub.pages.dev/ikoma/ |
| 日進市 | https://open-data-map-hub.pages.dev/nisshin/ |
| 栃木県 | https://open-data-map-hub.pages.dev/tochigi/ |
| 福知山市 | https://open-data-map-hub.pages.dev/fukuchiyama/ |
| 沖縄市 | https://open-data-map-hub.pages.dev/okinawashi/ |
| 三田市 | https://open-data-map-hub.pages.dev/sanda/ |
| 久留米市 | https://open-data-map-hub.pages.dev/kurume/ |
| 大分市 | https://open-data-map-hub.pages.dev/oitashi/ |
| 泉佐野市 | https://open-data-map-hub.pages.dev/izumisano/ |
| 長崎市 | https://open-data-map-hub.pages.dev/nagasakishi/ |
| 日向市 | https://open-data-map-hub.pages.dev/hyuga/ |
| 沖縄県 | https://open-data-map-hub.pages.dev/okinawa/ |
| 宮崎市 | https://open-data-map-hub.pages.dev/miyazakishi/ |
| 草津市 | https://open-data-map-hub.pages.dev/kusatsu/ |
| 茨木市 | https://open-data-map-hub.pages.dev/ibaraki/ |
| 浦安市 | https://open-data-map-hub.pages.dev/urayasu/ |
| 四條畷市 | https://open-data-map-hub.pages.dev/shijonawate/ |
| 精華町 | https://open-data-map-hub.pages.dev/seika/ |
| 鹿角市 | https://open-data-map-hub.pages.dev/kazuno/ |
| 桑名市 | https://open-data-map-hub.pages.dev/kuwana/ |
| 大阪府 | https://open-data-map-hub.pages.dev/osaka/ |
| 延岡市 | https://open-data-map-hub.pages.dev/nobeoka/ |
| 亀山市 | https://open-data-map-hub.pages.dev/kameyama/ |
| 寝屋川市 | https://open-data-map-hub.pages.dev/neyagawa/ |
| 水巻町 | https://open-data-map-hub.pages.dev/mizumaki/ |
| 日野町 | https://open-data-map-hub.pages.dev/hino/ |
| 佐賀市 | https://open-data-map-hub.pages.dev/sagashi/ |
| 堺市 | https://open-data-map-hub.pages.dev/sakai/ |
| 須賀川市 | https://open-data-map-hub.pages.dev/sukagawa/ |
| 高千穂町 | https://open-data-map-hub.pages.dev/takachiho/ |
| 海南市 | https://open-data-map-hub.pages.dev/kainan/ |
| 日南市 | https://open-data-map-hub.pages.dev/nichinan/ |
| 彦根市 | https://open-data-map-hub.pages.dev/hikone/ |
| 亀岡市 | https://open-data-map-hub.pages.dev/kameoka/ |
| 那覇市 | https://open-data-map-hub.pages.dev/naha/ |
| 舞鶴市 | https://open-data-map-hub.pages.dev/maizuru/ |
| 田川市 | https://open-data-map-hub.pages.dev/tagawa/ |
| 前橋市 | https://open-data-map-hub.pages.dev/maebashi/ |
| 高槻市 | https://open-data-map-hub.pages.dev/takatsuki/ |
| 長岡京市 | https://open-data-map-hub.pages.dev/nagaokakyo/ |
| 武雄市 | https://open-data-map-hub.pages.dev/takeo/ |
| 久万高原町 | https://open-data-map-hub.pages.dev/kumakogen/ |
| 高島市 | https://open-data-map-hub.pages.dev/takashima/ |
| 貝塚市 | https://open-data-map-hub.pages.dev/kaizuka/ |
| 松浦市 | https://open-data-map-hub.pages.dev/matsuura/ |
| 小郡市 | https://open-data-map-hub.pages.dev/ogori/ |
| 大東市 | https://open-data-map-hub.pages.dev/daito/ |
| 都農町 | https://open-data-map-hub.pages.dev/tsuno/ |
| 読谷村 | https://open-data-map-hub.pages.dev/yomitan/ |
| 西海市 | https://open-data-map-hub.pages.dev/saikai/ |
| 大牟田市 | https://open-data-map-hub.pages.dev/omuta/ |
| 砥部町 | https://open-data-map-hub.pages.dev/tobe/ |
| 島原市 | https://open-data-map-hub.pages.dev/shimabara/ |
| 天草市 | https://open-data-map-hub.pages.dev/amakusa/ |
| 三郷町 | https://open-data-map-hub.pages.dev/sango/ |
| 箕面市 | https://open-data-map-hub.pages.dev/minoh/ |
| 春日市 | https://open-data-map-hub.pages.dev/kasuga/ |
| うきは市 | https://open-data-map-hub.pages.dev/ukiha/ |

hub掲載は上記93自治体です（2026-12-16公開、統合版 `/<key>/` 配下。一部自治体は個別Pagesプロジェクトも存在しますが、正規の導線は統合版です）。各マップサイトには地図ページ（index.html）、カタログページ（catalog.html、全データセット一覧）、プレビューページ（preview.html）があります。

別扱い：

| サイト | 状態 |
|---|---|
| 姫路市 | https://himeji-open-data-map.pages.dev （hub非掲載。ソースは `sites/himeji/`） |
| 相生市 | 未公開（ソースは `aioi/`） |

## 構成

```
├── HANDOVER.md      … 引き継ぎ文書（保守・公開手順の正本。まずこれを読む）
├── build.py         … 生成スクリプト
├── common/          … 共通コア（地図・カタログ・中継のテンプレート）
├── sites/<key>/     … サイトごとの差分（site.json＋config.js）
├── site-hub/        … hub（トップページ）
├── aioi/            … 相生市版（未公開、独立構成）
└── docs/            … 要件定義書・カタログ階層ルール等
```

## ビルド方法

```bash
python3 build.py          # 全サイト生成
python3 build.py oita     # 1サイトだけ生成
python3 build.py unified  # 統合版（hub＋全自治体）生成
```

生成物は `site-<key>/` フォルダとデプロイ用ZIPです（リポジトリには含めていません）。生成物を直接編集せず、`common/` または `sites/<key>/` を編集して再生成してください。hubは `site-hub/` をそのままZIP化します。

公開は Cloudflare Pages への direct upload です。手順と注意事項は [HANDOVER.md](HANDOVER.md) を参照してください。

## ライセンス

GPL-3.0（[LICENSE](LICENSE)）。連絡先： chaton.rw@gmail.com
