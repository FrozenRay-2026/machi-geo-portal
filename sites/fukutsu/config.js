/* 福津市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 福津市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "福津市　オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "9df8a0ce-953a-4e1f-920d-502e52960950",
    "name": "塗分け用ポリゴンデータ",
    "size": 926388,
    "url": "https://data.bodik.jp/dataset/338b7272-4d74-409c-afe4-366c80b06cc6/resource/9df8a0ce-953a-4e1f-920d-502e52960950/download/402249fukuokafukutsu.geojson"
   }
  ]
 }
};
