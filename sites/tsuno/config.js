/* 都農町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 都農町オープンデータマップ データセット設定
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
    "id": "ed89b6c0-968e-45ad-8d39-cb19cfbd2755",
    "name": "塗分け用ポリゴンデータ",
    "size": 336194,
    "url": "https://data.bodik.jp/ja/dataset/a35a1fbb-c2d6-4c8f-b276-1c83cff4117a/resource/ed89b6c0-968e-45ad-8d39-cb19cfbd2755/download/454061_miyazaki_tsuno.geojson"
   }
  ]
 }
};
