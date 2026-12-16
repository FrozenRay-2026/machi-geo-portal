/* 南九州市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 南九州市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "南九州市　市道一覧": {
  "kind": "facility",
  "group": "交通",
  "label": "市道名",
  "category": "道路種別",
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "c8c16143-0199-4612-97a0-6aee535e9be7",
    "name": "南九州市市道データ.geojson",
    "size": 3343081,
    "url": "https://data.bodik.jp/ja/dataset/7c439369-9684-4cce-bffa-77afdb3ca945/resource/c8c16143-0199-4612-97a0-6aee535e9be7/download/shidor07.geojson"
   }
  ]
 },
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "b18a874c-05cd-4644-8c8f-c2e495f3c8e1",
    "name": "塗分け用ポリゴンデータ",
    "size": 1167689,
    "url": "https://data.bodik.jp/ja/dataset/6814a6d1-e4eb-478a-acc7-9f7244da5f5a/resource/b18a874c-05cd-4644-8c8f-c2e495f3c8e1/download/462233_kagoshima_minamikyushu.geojson"
   }
  ]
 }
};
