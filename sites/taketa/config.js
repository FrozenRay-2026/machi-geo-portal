/* 竹田市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 竹田市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   対象はGeoJSON保有6件全件。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "竹田市_街区別人口データマップ【R2国勢調査】": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "4c2783e5-405d-435c-b949-00bcd0cc4bf5",
    "name": "塗分け用ポリゴンデータ",
    "size": 1401893,
    "url": "https://data.bodik.jp/ja/dataset/478b0312-5802-4d1d-a647-1154e2bf7e95/resource/4c2783e5-405d-435c-b949-00bcd0cc4bf5/download/442089_oita_taketa.geojson"
   }
  ]
 },
 "竹田市_街区別人口データマップ【H27国勢調査】": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "79492a93-7d69-4c2b-9267-68b60f276039",
    "name": "塗分け用ポリゴンデータ",
    "size": 1401893,
    "url": "https://data.bodik.jp/ja/dataset/ad94540b-e742-4082-91de-4e46267798c3/resource/79492a93-7d69-4c2b-9267-68b60f276039/download/442089oitataketa.geojson"
   }
  ]
 },
 "竹田市_街区別人口データマップ【H22国勢調査】": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "803a211f-fd2f-461c-870a-9bde22810a01",
    "name": "塗分け用ポリゴンデータ",
    "size": 1401893,
    "url": "https://data.bodik.jp/ja/dataset/06fcc7bc-bb9a-49f5-9532-730cdfad4cc1/resource/803a211f-fd2f-461c-870a-9bde22810a01/download/442089_oita_taketa.geojson"
   }
  ]
 },
 "竹田市_街区別人口データマップ【H17国勢調査】": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "cf45e88a-9585-443c-bb00-1cbe77340c6d",
    "name": "塗分け用ポリゴンデータ",
    "size": 1401893,
    "url": "https://data.bodik.jp/ja/dataset/36d975dc-dc27-4d1f-84d5-6cc2628bf7e0/resource/cf45e88a-9585-443c-bb00-1cbe77340c6d/download/442089_oita_taketa.geojson"
   }
  ]
 },
 "竹田市_街区別人口データマップ【H12国勢調査】": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "53048666-5912-49a4-b0ff-9e6fb1c94daa",
    "name": "塗分け用ポリゴンデータ【合併前】",
    "size": 1401725,
    "url": "https://data.bodik.jp/dataset/017bd087-f5ca-47c0-acb2-ddcef0235f41/resource/53048666-5912-49a4-b0ff-9e6fb1c94daa/download/442089_oita_taketa_before_merger.geojson"
   }
  ]
 },
 "竹田市_街区別人口データマップ【H7国勢調査】": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "6c99a40d-724a-493a-a805-cba6c36a13ea",
    "name": "塗分け用ポリゴンデータ【合併前】",
    "size": 1401725,
    "url": "https://data.bodik.jp/dataset/08a3e239-afa9-4a83-a52a-a74adc89c3fa/resource/6c99a40d-724a-493a-a805-cba6c36a13ea/download/442089_oita_taketa_before_merger.geojson"
   }
  ]
 }
};
