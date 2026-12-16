/* 大江町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 大江町オープンデータマップ データセット設定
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
    "id": "99f076a4-74e8-4a4a-833f-42d52d43f9ea",
    "name": "塗分け用ポリゴンデータ",
    "size": 99619,
    "url": "https://data.bodik.jp/dataset/c468d8aa-2eb0-4443-a947-ec197e5b5568/resource/99f076a4-74e8-4a4a-833f-42d52d43f9ea/download/063240_yamagata_oetown.geojson"
   }
  ]
 }
};
