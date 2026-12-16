/* 八女市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 八女市オープンデータマップ データセット設定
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
    "id": "31a015f1-2663-4e1c-810a-e9958251523a",
    "name": "塗分け用ポリゴンデータ",
    "size": 2218526,
    "url": "https://data.bodik.jp/ja/dataset/1823b9ce-ff58-46f1-88a9-5c41ab63d229/resource/31a015f1-2663-4e1c-810a-e9958251523a/download/402109fukuokayame.geojson"
   }
  ]
 }
};
