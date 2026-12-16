/* 吉野ヶ里町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 吉野ヶ里町オープンデータマップ データセット設定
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
    "id": "bfcae989-6a22-4f38-ac46-64b50a510c54",
    "name": "塗分け用ポリゴンデータ",
    "size": 264658,
    "url": "https://data.bodik.jp/ja/dataset/d3d76e7e-1d13-4f46-ab4a-e2545874880e/resource/bfcae989-6a22-4f38-ac46-64b50a510c54/download/413275_saga_yoshinogari.geojson"
   }
  ]
 }
};
