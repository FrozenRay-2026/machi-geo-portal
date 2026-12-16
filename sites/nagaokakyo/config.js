/* 長岡京市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 長岡京市オープンデータマップ データセット設定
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
    "id": "2f63c889-731f-41cd-9cf8-2f178dc0f1c3",
    "name": "塗分け用ポリゴンデータ",
    "size": 101293,
    "url": "https://data.bodik.jp/dataset/b7054cab-776c-4b4b-8a64-287164d9839d/resource/2f63c889-731f-41cd-9cf8-2f178dc0f1c3/download/262099_kyoto_nagaokakyo.geojson"
   }
  ]
 }
};
