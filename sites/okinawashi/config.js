/* 沖縄市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 沖縄市オープンデータマップ データセット設定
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
    "id": "a936c9db-81b4-4427-a4c3-9e6c9ac9dcf7",
    "name": "塗分け用ポリゴンデータ",
    "size": 550705,
    "url": "https://data.bodik.jp/ja/dataset/6b9d73c0-802a-4795-b117-abff0499c727/resource/a936c9db-81b4-4427-a4c3-9e6c9ac9dcf7/download/472115_okinawacity_2020.json"
   }
  ]
 }
};
