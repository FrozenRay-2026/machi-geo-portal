/* 古賀市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 古賀市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "ゆれやすさマップ": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": "KEY_CODE",
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "9db53a51-2abf-42e1-8752-e98d98f18e76",
    "name": "震度５強６弱６強",
    "size": 5677722,
    "url": "https://data.bodik.jp/ja/dataset/dea24fa9-d68b-42b0-8c85-54b38043edea/resource/9db53a51-2abf-42e1-8752-e98d98f18e76/download/intensity_merge.geojson"
   }
  ],
  "popupHide": [
   "gid"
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
    "id": "b67064cc-9b92-4b97-843c-e49e97184e0d",
    "name": "塗分け用ポリゴンデータ",
    "size": 437192,
    "url": "https://data.bodik.jp/ja/dataset/48b4fc78-8dd6-41d7-9470-348698919419/resource/b67064cc-9b92-4b97-843c-e49e97184e0d/download/402231fukuokakoga.geojson"
   }
  ]
 }
};
