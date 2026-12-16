/* 川棚町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 川棚町オープンデータマップ データセット設定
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
    "id": "414a13dd-94f2-4f26-a045-857591bf5875",
    "name": "塗分け用ポリゴンデータ",
    "size": 450551,
    "url": "https://data.bodik.jp/dataset/6d585d94-459e-4a1a-85ef-0a2f09626853/resource/414a13dd-94f2-4f26-a045-857591bf5875/download/423220nagasakikawatana.geojson"
   }
  ]
 }
};
