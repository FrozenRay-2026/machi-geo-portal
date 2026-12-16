/* 北九州市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 北九州市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "北九州市　小地域境界データ": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "S_NAME",
  "category": "CITY_NAME",
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "9eebed55-8e8e-4a74-8d08-2a5bb9f28b0a",
    "name": "小地域境界データ（2015.10.1現在）",
    "size": 7242428,
    "url": "https://data.bodik.jp/ja/dataset/8c9b14bf-63fb-4462-b225-1e11bcef3485/resource/9eebed55-8e8e-4a74-8d08-2a5bb9f28b0a/download/401005_kitakyushu_syoutiiki_20151001.geojson"
   }
  ],
  "popupHide": [
   "FID",
   "PREF",
   "CITY",
   "S_AREA",
   "KIGO_E",
   "HCODE",
   "AREA",
   "PERIMETER"
  ]
 },
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": "CSS_NAME",
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "1c18fcaf-de0b-41e3-9aa7-f7d9f5252d3d",
    "name": "塗分け用ポリゴンデータ",
    "size": 6120978,
    "url": "https://data.bodik.jp/ja/dataset/49580359-3a0d-4254-8980-3428102fa30e/resource/1c18fcaf-de0b-41e3-9aa7-f7d9f5252d3d/download/401005_fukuoka_kitakyushu.geojson"
   }
  ]
 }
};
