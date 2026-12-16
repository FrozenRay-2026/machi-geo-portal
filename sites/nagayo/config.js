/* 長与町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 長与町オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "オープンデータマップ用データセット（長与町）": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "7a110ee6-29e1-429b-9266-164ba0828eb1",
    "name": "塗分け用ポリゴンデータ（長与町）",
    "size": 450621,
    "url": "https://data.bodik.jp/ja/dataset/7cb96a12-11d0-4d5c-8f10-0abf2c8587ad/resource/7a110ee6-29e1-429b-9266-164ba0828eb1/download/423076nagasakinagayo.geojson"
   }
  ]
 }
};
