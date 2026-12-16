/* 田川市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 田川市オープンデータマップ データセット設定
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
    "id": "9d1d5d85-07a2-4ba8-9e17-af3a7029798d",
    "name": "塗分け用ポリゴンデータ",
    "size": 382732,
    "url": "https://data.bodik.jp/dataset/b20e526e-00a0-48c4-93de-1d0f608a1754/resource/9d1d5d85-07a2-4ba8-9e17-af3a7029798d/download/402061fukuokatagawa.geojson"
   }
  ]
 }
};
