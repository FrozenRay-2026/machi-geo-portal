/* 白石町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 白石町オープンデータマップ データセット設定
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
    "id": "3f7175a9-2a28-45f4-8a65-f97fd2ac6dc8",
    "name": "塗分け用ポリゴンデータ",
    "size": 467262,
    "url": "https://data.bodik.jp/ja/dataset/5519d194-2463-4b1a-92d4-835d17980b93/resource/3f7175a9-2a28-45f4-8a65-f97fd2ac6dc8/download/414255_saga_shiroishi.geojson"
   }
  ]
 }
};
