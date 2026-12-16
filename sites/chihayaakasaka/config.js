/* 千早赤阪村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 千早赤阪村オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "男女別人口総数及び世帯総数（平成27年国勢調査）": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "798261cf-0f2e-4ddc-bf1c-4d960f9f576c",
    "name": "塗分け用ポリゴンデータ（千早赤阪村）",
    "size": 70349,
    "url": "https://data.bodik.jp/dataset/a807637e-0697-4e17-a9f4-9889d4573b7e/resource/798261cf-0f2e-4ddc-bf1c-4d960f9f576c/download/mappolygon_chihayaakasaka-mura.geojson"
   }
  ]
 }
};
