/* 芦屋町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 芦屋町オープンデータマップ データセット設定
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
    "id": "07409bb6-6b96-4dbf-a80c-ebf9dcac0d99",
    "name": "塗分け用ポリゴンデータ",
    "size": 212782,
    "url": "https://data.bodik.jp/dataset/e62e2772-9a3d-4f5f-ad9b-27560c736c65/resource/07409bb6-6b96-4dbf-a80c-ebf9dcac0d99/download/403814fukuokaashiya.geojson"
   }
  ]
 }
};
