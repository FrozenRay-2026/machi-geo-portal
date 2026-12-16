/* 目黒区オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 目黒区オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "年齢3区分人口（国勢調査）": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "aec9757e-ff12-46aa-aa96-54446b281266",
    "name": "マップ用ポリゴンデータ",
    "size": 71290,
    "url": "https://data.bodik.jp/ja/dataset/1269cfb1-3feb-499d-9486-68f9b2355c3e/resource/aec9757e-ff12-46aa-aa96-54446b281266/download/131105_3kubun.geojson"
   }
  ]
 },
 "街区別人口": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "b3d00b93-906d-436c-9b08-ffbf757c9a61",
    "name": "塗分け用ポリゴンデータ",
    "size": 71290,
    "url": "https://data.bodik.jp/dataset/34f9a260-570c-4af0-b4c3-8f2e48c922dd/resource/b3d00b93-906d-436c-9b08-ffbf757c9a61/download/131105_tokyo_meguroku.geojson"
   }
  ]
 }
};
