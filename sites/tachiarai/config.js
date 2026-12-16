/* 大刀洗町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 大刀洗町オープンデータマップ データセット設定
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
    "id": "40c209ce-7892-4962-869c-8844ac957a5f",
    "name": "ポリゴン",
    "size": 105933,
    "url": "https://data.bodik.jp/dataset/b0be2db8-4ddd-43db-a077-efb37646fa23/resource/40c209ce-7892-4962-869c-8844ac957a5f/download/405035fukuokatachiarai.geojson"
   }
  ]
 }
};
