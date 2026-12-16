/* 伊根町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 伊根町オープンデータマップ データセット設定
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
    "id": "9fbf86ac-3374-4610-88ef-ba8f5bcf9433",
    "name": "塗分け用ポリゴンデータ",
    "size": 81162,
    "url": "https://data.bodik.jp/ja/dataset/ef2b16b6-0c9b-4c75-b2a8-813084355572/resource/9fbf86ac-3374-4610-88ef-ba8f5bcf9433/download/264636_kyoto_ine.geojson"
   }
  ]
 }
};
