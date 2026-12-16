/* 亀山市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 亀山市オープンデータマップ データセット設定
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
    "id": "df90944a-fd9f-413e-a8fa-734dab857c68",
    "name": "塗分け用ポリゴンデータ",
    "size": 287053,
    "url": "https://data.bodik.jp/ja/dataset/550aa92d-5b76-44ac-a120-9ffd67744a02/resource/df90944a-fd9f-413e-a8fa-734dab857c68/download/242101_mie_kameyama.geojson"
   }
  ]
 }
};
