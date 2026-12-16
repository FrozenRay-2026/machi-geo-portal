/* 中城村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 中城村オープンデータマップ データセット設定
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
    "id": "ccd41d38-8a0a-483c-864a-83b57e2c874b",
    "name": "塗分け用ポリゴンデータ",
    "size": 155872,
    "url": "https://data.bodik.jp/ja/dataset/8f69b08e-9991-44b4-b71a-a2c10f1a55fe/resource/ccd41d38-8a0a-483c-864a-83b57e2c874b/download/473286_okinawa_nakagusuku.geojson"
   }
  ]
 }
};
