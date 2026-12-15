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
| 大分県 | https://oita-open-data-map.pages.dev |
| 港区 | https://minato-open-data-map.pages.dev |
| 真鶴町 | https://manazuru-open-data-map.pages.dev |
| 茅野市 | https://chino-open-data-map.pages.dev |
| 高松市 | https://takamatsu-open-data-map.pages.dev |
| 和歌山県 | https://wakayama-open-data-map.pages.dev |
| 佐世保市 | https://sasebo-open-data-map.pages.dev |
| 玉名市 | https://tamana-open-data-map.pages.dev |
| 竹田市 | https://taketa-open-data-map.pages.dev |
| 宇城市 | https://uki-open-data-map.pages.dev |
| 飯塚市 | https://iizuka-open-data-map.pages.dev |
| 豊中市 | https://toyonaka-open-data-map.pages.dev |
| 豊岡市 | https://toyooka-open-data-map.pages.dev |
| 福崎町 | https://fukusaki-open-data-map.pages.dev |
| 松原市 | https://matsubara-open-data-map.pages.dev |
| 福岡県 | https://fukuoka-open-data-map.pages.dev |
| 鹿児島県 | https://kagoshima-open-data-map.pages.dev |
| 香美町 | https://kami-open-data-map.pages.dev |
| 長崎県 | https://nagasaki-open-data-map.pages.dev |
| 真岡市 | https://moka-open-data-map.pages.dev |
| 目黒区 | https://meguro-open-data-map.pages.dev |
| 広川町 | https://hirokawa-open-data-map.pages.dev |
| 四日市市 | https://yokkaichi-open-data-map.pages.dev |
| 和歌山市 | https://wakayamashi-open-data-map.pages.dev |
| 古賀市 | https://koga-open-data-map.pages.dev |
| 厚木市 | https://atsugi-open-data-map.pages.dev |
| 南九州市 | https://minamikyushu-open-data-map.pages.dev |
| 北九州市 | https://kitakyushu-open-data-map.pages.dev |
| 京都府 | https://kyoto-open-data-map.pages.dev |

hub掲載は上記29自治体です。各マップサイトには地図ページ（index.html）、カタログページ（catalog.html、全データセット一覧）、プレビューページ（preview.html）があります。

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
```

生成物は `site-<key>/` フォルダとデプロイ用ZIPです（リポジトリには含めていません）。生成物を直接編集せず、`common/` または `sites/<key>/` を編集して再生成してください。hubは `site-hub/` をそのままZIP化します。

公開は Cloudflare Pages への direct upload です。手順と注意事項は [HANDOVER.md](HANDOVER.md) を参照してください。

## ライセンス

GPL-3.0（[LICENSE](LICENSE)）。連絡先： chaton.rw@gmail.com
