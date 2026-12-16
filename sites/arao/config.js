/* 荒尾市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 荒尾市オープンデータマップ データセット設定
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
    "id": "9353d42d-dd5f-4f4f-94a4-e664cd43ac0f",
    "name": "塗分け用ポリゴンデータ",
    "size": 563424,
    "url": "https://data.bodik.jp/ja/dataset/62f1be28-870e-4b45-939f-74339b3954df/resource/9353d42d-dd5f-4f4f-94a4-e664cd43ac0f/download/432041_kumamoto_arao.geojson"
   }
  ]
 }
};
