/* 津市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 津市オープンデータマップ データセット設定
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
    "id": "ff90dbd0-9d2e-4bef-9fb4-47645aa1c50e",
    "name": "塗分け用ポリゴンデータ",
    "size": 970214,
    "url": "https://data.bodik.jp/ja/dataset/af9ff657-86f6-40a6-b2e0-95889d7001b5/resource/ff90dbd0-9d2e-4bef-9fb4-47645aa1c50e/download/242012_mie_tsucity.geojson"
   }
  ]
 }
};
