/* 久留米市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 久留米市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "ダッシュボード用ポリゴンデータ": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "KEY_CODE",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "95f215d2-07f4-443a-9c04-2f8360f56273",
    "name": "小学校区のポリゴンデータ",
    "size": 575768,
    "url": "https://data.bodik.jp/ja/dataset/65481577-b1a7-4993-88f0-0ec33426cd44/resource/95f215d2-07f4-443a-9c04-2f8360f56273/download/kurume-school.geojson"
   }
  ]
 }
};
