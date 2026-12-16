/* 阿蘇市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 阿蘇市オープンデータマップ データセット設定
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
    "id": "931fcb5f-049c-4705-9e8d-9db3d4b891f0",
    "name": "塗分け用ポリゴンデータ",
    "size": 765292,
    "url": "https://data.bodik.jp/ja/dataset/af5d7fd3-a67a-442d-8107-fb660fa0e42a/resource/931fcb5f-049c-4705-9e8d-9db3d4b891f0/download/432148_kumamoto_aso.geojson"
   }
  ]
 }
};
