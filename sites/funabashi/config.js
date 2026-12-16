/* 船橋市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 船橋市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "cb71e57b-c9a0-4b7e-9282-429e94f7cbbe",
    "name": "塗分け用ポリゴンデータ",
    "size": 362741,
    "url": "https://data.bodik.jp/dataset/f97faeb4-b3a3-4409-a9f5-0a34d0980a9a/resource/cb71e57b-c9a0-4b7e-9282-429e94f7cbbe/download/122041_chiba_funabashi.geojson"
   }
  ]
 }
};
