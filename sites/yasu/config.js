/* 野洲市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 野洲市オープンデータマップ データセット設定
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
    "id": "1d6b0417-fb58-445c-a24c-dace4eaea37e",
    "name": "塗分け用ポリゴンデータ",
    "size": 100211,
    "url": "https://data.bodik.jp/dataset/ee6236a8-d762-408e-b9fc-2c70ae2b4476/resource/1d6b0417-fb58-445c-a24c-dace4eaea37e/download/252107_shiga_yasu.geojson"
   }
  ]
 }
};
