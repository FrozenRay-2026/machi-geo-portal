/* 日野町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 日野町オープンデータマップ データセット設定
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
    "id": "802f0c97-38aa-4ae0-9768-8ae704aee75d",
    "name": "塗分け用ポリゴンデータ",
    "size": 220183,
    "url": "https://data.bodik.jp/ja/dataset/371ae93e-398a-4aa2-b1e1-15d6e8b57017/resource/802f0c97-38aa-4ae0-9768-8ae704aee75d/download/253839_shiga_hino.geojson"
   }
  ]
 }
};
