/* 宇治市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 宇治市オープンデータマップ データセット設定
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
    "id": "2202db7b-96bb-46bf-bcae-49deed2e055b",
    "name": "塗分け用ポリゴンデータ",
    "size": 523398,
    "url": "https://data.bodik.jp/dataset/12e902d8-7d13-4534-80fb-1c337fb45ba7/resource/2202db7b-96bb-46bf-bcae-49deed2e055b/download/262048_kyoto_uji.geojson"
   }
  ]
 }
};
