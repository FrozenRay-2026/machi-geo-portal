/* 豊後大野市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 豊後大野市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIで形式分布を実測。GeoJSONは無く、地図形式（FGB/SHP/KML等）も無いため空設定。カタログページで全件閲覧できる。
   label: ポップアップ見出しに使う属性（配列の場合は最初に値があるもの）
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   resources[].format: カタログ上の形式（GeoJSON / SHAPE / SHP等。地図形式判定に使う）
   url: カタログ上の実URL。 */
window.DATASET_CONFIG = {};
