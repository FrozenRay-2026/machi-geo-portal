/* 綾町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 綾町オープンデータマップ データセット設定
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
    "id": "f5beec5f-85ee-4088-aaba-62de046d7409",
    "name": "塗分け用ポリゴンデータ",
    "size": 224966,
    "url": "https://data.bodik.jp/ja/dataset/f838d4de-742b-45b2-ab34-5b4763a7db24/resource/f5beec5f-85ee-4088-aaba-62de046d7409/download/453838miyazakiaya.geojson"
   }
  ]
 }
};
