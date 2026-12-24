/* 北海道オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 北海道オープンデータマップ データセット設定
   2026-12-24にカタログAPIで実測（件数・形式・ライセンス）して生成。
   地図レイヤは緯度経度確認済みのGeoJSONのみ登録。 */
window.DATASET_CONFIG = {
 "食中毒警報発令状況【北海道】": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "市町村名",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": 3460,
    "name": "hokkaido_hokenjyo_web_4612.geojson",
    "format": "GeoJSON",
    "size": 230867,
    "url": "https://www.harp.lg.jp/opendata/dataset/1225/resource/2930/hokkaido_hokenjyo_web_4612.geojson"
   }
  ]
 },
 "山地災害危険地区（GIS）【北海道】": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "地区名",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": null,
    "name": "地すべり危険地区（Geojson）",
    "format": "GeoJSON",
    "size": 718115,
    "url": "https://www.harp.lg.jp/opendata/dataset/1316/resource/2204/source-url"
   },
   {
    "id": null,
    "name": "崩壊土砂流出危険地区（Geojson）",
    "format": "GeoJSON",
    "size": 11170546,
    "url": "https://www.harp.lg.jp/opendata/dataset/1316/resource/2205/source-url"
   },
   {
    "id": null,
    "name": "山腹崩壊危険地区（Geojson）",
    "format": "GeoJSON",
    "size": 3356353,
    "url": "https://www.harp.lg.jp/opendata/dataset/1316/resource/2206/source-url"
   }
  ]
 },
 "2020(R2)アライグマ捕獲等情報【北海道】": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "市町村名",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": 6421,
    "name": "hokkaido_map_4612.geojson",
    "format": "GeoJSON",
    "size": 1513844,
    "url": "https://www.harp.lg.jp/opendata/dataset/1742/resource/5526/hokkaido_map_4612.geojson"
   },
   {
    "id": 5182,
    "name": "アライグマ捕獲等情報_5k_mesh.geojson",
    "format": "GeoJSON",
    "size": 983703,
    "url": "https://www.harp.lg.jp/opendata/dataset/1742/resource/4170/%E3%82%A2%E3%83%A9%E3%82%A4%E3%82%B0%E3%83%9E%E6%8D%95%E7%8D%B2%E7%AD%89%E6%83%85%E5%A0%B1_5k_mesh.geojson"
   },
   {
    "id": 5183,
    "name": "アライグマ成獣メス＆幼獣捕獲等情報_5km_mesh.geojson",
    "format": "GeoJSON",
    "size": 983703,
    "url": "https://www.harp.lg.jp/opendata/dataset/1742/resource/4171/%E3%82%A2%E3%83%A9%E3%82%A4%E3%82%B0%E3%83%9E%E6%88%90%E7%8D%A3%E3%83%A1%E3%82%B9%EF%BC%86%E5%B9%BC%E7%8D%A3%E6%8D%95%E7%8D%B2%E7%AD%89%E6%83%85%E5%A0%B1_5km_mesh.geojson"
   }
  ]
 },
 "宅地造成及び特定盛土等規制法（盛土規制法）規制区域ＧＩＳデータ【北海道】": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "地区名",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": 9185,
    "name": "（空知･石狩）宅地造成等工事規制区域",
    "format": "GeoJSON",
    "size": 882288,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7126/TZ_Sorachi%EF%BD%A5Ishikari.geojson"
   },
   {
    "id": 9186,
    "name": "（空知･石狩）特定盛土等規制区域",
    "format": "GeoJSON",
    "size": 964321,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7127/TM_Sorachi%EF%BD%A5Ishikari.geojson"
   },
   {
    "id": 9187,
    "name": "（後志）宅地造成等工事規制区域",
    "format": "GeoJSON",
    "size": 602203,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7128/TZ_Shiribeshi.geojson"
   },
   {
    "id": 9199,
    "name": "（後志）特定盛土等規制区域",
    "format": "GeoJSON",
    "size": 103982,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7140/TM_Shiribeshi.geojson"
   },
   {
    "id": 9189,
    "name": "（胆振･日高）宅地造成等工事規制区域",
    "format": "GeoJSON",
    "size": 2932921,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7130/TZ_Iburi%EF%BD%A5Hidaka.geojson"
   },
   {
    "id": 9190,
    "name": "（胆振･日高）特定盛土等規制区域",
    "format": "GeoJSON",
    "size": 3467262,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7131/TM_Iburi%EF%BD%A5Hidaka.geojson"
   },
   {
    "id": 9191,
    "name": "（渡島･檜山）宅地造成等工事規制区域",
    "format": "GeoJSON",
    "size": 2508783,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7132/TZ_Oshima%EF%BD%A5Hiyama.geojson"
   },
   {
    "id": 9192,
    "name": "（渡島･檜山）特定盛土等規制区域",
    "format": "GeoJSON",
    "size": 3587977,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7133/TM_Oshima%EF%BD%A5Hiyama.geojson"
   },
   {
    "id": 9193,
    "name": "（上川）宅地造成等工事規制区域",
    "format": "GeoJSON",
    "size": 155724,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7134/TZ_Kamikawa.geojson"
   },
   {
    "id": 9194,
    "name": "（上川）特定盛土等規制区域",
    "format": "GeoJSON",
    "size": 191479,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7135/TM_Kamikawa.geojson"
   },
   {
    "id": 9195,
    "name": "（オホーツク）宅地造成等工事規制区域",
    "format": "GeoJSON",
    "size": 1840736,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7136/TZ_Okhotsk.geojson"
   },
   {
    "id": 9196,
    "name": "（オホーツク）特定盛土等規制区域",
    "format": "GeoJSON",
    "size": 3367373,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7137/TM_Okhotsk.geojson"
   },
   {
    "id": 9197,
    "name": "（釧路･根室）宅地造成等工事規制区域",
    "format": "GeoJSON",
    "size": 2313823,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7138/TZ_Kushiro%EF%BD%A5Nemuro.geojson"
   },
   {
    "id": 9198,
    "name": "（釧路･根室）特定盛土等規制区域",
    "format": "GeoJSON",
    "size": 3714718,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7139/TM_Kushiro%EF%BD%A5Nemuro.geojson"
   },
   {
    "id": 9200,
    "name": "（留萌･宗谷）宅地造成等工事規制区域",
    "format": "GeoJSON",
    "size": 277696,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7141/TZ_Rumoi%EF%BD%A5Souya.geojson"
   },
   {
    "id": 9201,
    "name": "（留萌･宗谷）特定盛土等規制区域",
    "format": "GeoJSON",
    "size": 317334,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7142/TM_Rumoi%EF%BD%A5Souya.geojson"
   },
   {
    "id": 9202,
    "name": "（十勝）宅地造成等工事規制区域",
    "format": "GeoJSON",
    "size": 138873,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7143/TZ_Tokachi.geojson"
   },
   {
    "id": 9203,
    "name": "（十勝）特定盛土等規制区域",
    "format": "GeoJSON",
    "size": 112152,
    "url": "https://www.harp.lg.jp/opendata/dataset/2062/resource/7144/TM_Tokachi.geojson"
   }
  ]
 },
 "指定緊急避難場所データ_01北海道【北海道】【G空間情報センター】": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "指定緊急避難場所",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": null,
    "name": "G空間情報センター　指定緊急避難場所データ_01北海道（GeoJson）",
    "format": "GeoJSON",
    "size": 2748599,
    "url": "https://www.harp.lg.jp/opendata/dataset/689/resource/1604/source-url"
   }
  ]
 },
 "2次メッシュGeojsonポリゴン【北海道】": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "NAME",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": 1479,
    "name": "mesh2_hokkaido.geojson",
    "format": "GeoJSON",
    "size": 436118,
    "url": "https://www.harp.lg.jp/opendata/dataset/696/resource/1219/mesh2_hokkaido.geojson"
   }
  ]
 }
};
