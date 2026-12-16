/* 八幡市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 八幡市オープンデータマップ データセット設定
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
    "id": "7071901f-41ad-486d-acae-21992549d53a",
    "name": "塗分け用ポリゴンデータ",
    "size": 279260,
    "url": "https://data.bodik.jp/dataset/734c6edd-d6c6-4416-8d92-6522f48f894f/resource/7071901f-41ad-486d-acae-21992549d53a/download/262102_kyoto_yawata.geojson"
   }
  ]
 }
};
