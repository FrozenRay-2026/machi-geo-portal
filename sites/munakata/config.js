/* 宗像市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 宗像市オープンデータマップ データセット設定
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
    "id": "7874c1f2-445a-45a7-b554-65d295f30e04",
    "name": "塗分け用ポリゴンデータ",
    "size": 1720605,
    "url": "https://data.bodik.jp/ja/dataset/fccc1f6a-07f3-477c-86d5-a0de88cd7a1c/resource/7874c1f2-445a-45a7-b554-65d295f30e04/download/402206fukuokamunakata.geojson"
   }
  ]
 }
};
