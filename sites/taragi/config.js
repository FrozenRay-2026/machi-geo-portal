/* 多良木町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 多良木町オープンデータマップ データセット設定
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
    "id": "a19e474f-1be9-4354-acd7-a3aedfc600eb",
    "name": "塗分け用ポリゴンデータ",
    "size": 251787,
    "url": "https://data.bodik.jp/ja/dataset/3cd0a8e6-3340-4738-bc97-83ecf7663567/resource/a19e474f-1be9-4354-acd7-a3aedfc600eb/download/435058_kumamoto_taragi.geojson"
   }
  ]
 }
};
