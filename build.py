#!/usr/bin/env python3
"""オープンデータマップ5サイト（姫路・大分県・港区・真鶴町・茅野市）の生成スクリプト。

共通部分は common/ に1か所だけ置き、サイトごとの差分は sites/<key>/ の
site.json（タイトル・文面・初期表示・中継先・特殊処理オプション等）と
config.js（データセット一覧）、extra/（姫路のダッシュボード等）だけ。

使い方:
  python3 build.py            # 全サイト個別版を生成（site-*/ とZIP）
  python3 build.py oita       # 指定サイトだけ生成
  python3 build.py hub        # hub単体版を生成（open-data-map-hub.zip）
  python3 build.py unified    # 統合版を生成（site-unified/ と machi-geo-portal-unified.zip）
                              # トップ=hub、各自治体は /<key>/ 配下。姫路・相生は含めない。
                              # 共通CSS/JS・LICENSE・アイコンは /assets/ に1部だけ置く
                              # （2026-12-17集約。自治体フォルダはHTML3枚+config.js+manifestのみ）
                              # 公開先は既存 open-data-map-hub プロジェクト想定

生成先は従来どおり site-<key>/ と各ZIP（姫路は from-drive/himeji-deploy.zip）。
公開（Cloudflareへのデプロイ）はこのスクリプトでは行わない。
"""
import binascii
import hashlib
import datetime
import html as html_mod
import re
import json
import os
import struct
import shutil
import sys
import zipfile
import zlib

BASE = os.path.dirname(os.path.abspath(__file__))
SITES = ['himeji', 'oita', 'minato', 'manazuru', 'chino', 'takamatsu', 'wakayama', 'sasebo', 'tamana',
         'taketa', 'uki', 'iizuka', 'toyonaka', 'toyooka',
         'fukusaki', 'matsubara', 'fukuoka', 'kagoshima', 'kami', 'nagasaki', 'moka', 'meguro', 'hirokawa', 'yokkaichi', 'wakayamashi', 'koga', 'atsugi', 'minamikyushu', 'kitakyushu', 'kyoto',
         'funabashi', 'ishigaki', 'saga', 'fukuokashi', 'miyakonojo', 'miyazaki',
         'ikoma', 'nisshin', 'tochigi', 'fukuchiyama', 'okinawashi', 'sanda',
         'kurume', 'oitashi', 'izumisano', 'nagasakishi', 'hyuga', 'okinawa',
         'miyazakishi', 'kusatsu', 'ibaraki', 'urayasu', 'shijonawate', 'seika',
         'kazuno', 'kuwana', 'osaka', 'nobeoka', 'kameyama', 'neyagawa',
         'mizumaki', 'hino', 'sagashi', 'sakai', 'sukagawa', 'takachiho',
         'kainan', 'nichinan', 'hikone', 'kameoka', 'naha', 'maizuru',
         'tagawa', 'maebashi', 'takatsuki', 'nagaokakyo', 'takeo', 'kumakogen',
         'takashima', 'kaizuka', 'matsuura', 'ogori', 'daito', 'tsuno',
         'yomitan', 'saikai', 'omuta', 'tobe', 'shimabara', 'amakusa',
         'sango', 'minoh', 'kasuga', 'ukiha',
         'china', 'toin', 'uji', 'ookawa', 'yamaga', 'goto',
         'tondabayashi', 'oki', 'haebara', 'kadoma', 'kimino', 'nagayo',
         'kyotango', 'aso', 'tokitsu', 'shibushi', 'kimotsuki', 'yamato',
         'kamiamakusa', 'uruma', 'tsushima', 'omihachiman', 'takamori', 'genkai',
         'yanagawa', 'kumano', 'minamiaso', 'oogimi', 'taku', 'nagomi',
         'tarumizu', 'tanba', 'shinkamigoto', 'yatsushiro', 'iga', 'mashiki',
         'ashikita', 'misato', 'matsusaka', 'hisayama', 'kawatana', 'arao',
         'chatan', 'tachiarai', 'kamisunagawa', 'taragi', 'taketomi', 'ama',
         'kirishima', 'hikawa', 'tsunagi', 'kyotanabe', 'minamidaito', 'ogi',
         'yawata', 'takanabe', 'kusu', 'kumatori', 'gobo', 'joyo',
         'shintomi', 'muko', 'aira', 'munakata', 'kikuyo', 'ayabe',
         'shimamoto', 'kinokawa', 'kitanakagusuku', 'nakatsu', 'yufu', 'hasami',
         'fukutsu', 'ojika', 'kanoya', 'ootsu', 'hirado', 'nagano',
         'saito', 'higashisonogi', 'sassa', 'iki', 'kunisaki', 'yame',
         'miyako', 'minamitane', 'yabu', 'gyokuto', 'unzen', 'tsukumi',
         'koka', 'chikushino', 'oguni', 'kizugawa', 'oonojo', 'nanjo',
         'nankan', 'hakodate', 'kushima', 'kakogawa', 'hitoyoshi', 'sue',
         'nishiki', 'nishihara', 'ashiya', 'ritto', 'kikuchi', 'kosa',
         'shingumachi', 'itoshima', 'kawaminami', 'okagaki', 'himejima', 'miyawaka',
         'ginoza', 'yoshinogari', 'kama', 'nago', 'minamishimabara', 'kyotanba',
         'kokonoe', 'nishiharamachi', 'sennan', 'chikujo', 'nakagawa', 'himi',
         'miyazu', 'oosakasayama', 'oosaki', 'ebino', 'saeki', 'kurate',
         'awa', 'tomigusuku', 'yasu', 'chikugo', 'kihoku', 'shiroishi',
         'misaki', 'uto', 'soo', 'shingushi', 'hyogo', 'izumi',
         'minamisatsuma', 'miyama', 'kawara', 'kinko', 'kin', 'itoman',
         'sasaguri', 'tamaki', 'urasoe', 'higashi', 'higashikushira', 'honbu',
         'tsu', 'hioki', 'mihama', 'meiwa', 'tokunoshima', 'miyakojima',
         'ujitawara', 'umi', 'taiki', 'minamiyamashiro', 'oe', 'amagi',
         'ine', 'nakama', 'yonabaru', 'nakagusuku', 'onga', 'nagashima',
         'kadogawa', 'buzen', 'yukuhashi', 'chikuzen', 'kasagi', 'aguni',
         'ryuo', 'fukuchi', 'tokashiki', 'tonaki', 'katsuragawa', 'asakura',
         'aisho', 'zamami', 'kotake', 'kawasakimachi', 'tarama', 'ooyamazaki',
         'onna', 'oto', 'kitadaito', 'wazuka', 'nantan', 'taki',
         'kunigami', 'iheya', 'isa', 'izena', 'kumiyama', 'kumeshima',
         'ide', 'yosano', 'yonakuni', 'koge', 'takaishi', 'akune',
         'toyono', 'toyosato', 'nose', 'nishimera', 'kora', 'aya',
         'misatomachi', 'tajiri', 'shirataka', 'katagami', 'kanan', 'hashimoto',
         'kijo', 'kashiwabara', 'arida', 'shinjo', 'hirakata', 'tadaoka',
         'tozawa', 'ginowan', 'taishi', 'kadena', 'taga', 'koshi',
         'chihayaakasaka', 'izumishi', 'nakijin', 'katano', 'karatsu', 'gokase',
         'nagoya', 'otsu', 'kumamotoken', 'yokosuka', 'toyota', 'shizuoka',
         'higashiomi', 'mie', 'kagoshimashi', 'nagahama', 'kasuya', 'kishiwada',
         'kumamotoshi', 'kitsuki', 'nogata', 'beppu', 'higashiosaka', 'shiga',
         'konan', 'settsu', 'kashihara', 'amami', 'usa', 'hannan',
         'asago', 'kyotoshi', 'satsumasendai', 'okazaki', 'omura', 'hiji',
         'isahaya', 'maibara', 'hita', 'dazaifu', 'bungotakada', 'bungoono',
         'usuki', 'iwade', 'minamiosumi', 'nakatane', 'kanda', 'shime',
         'kobayashi', 'kozagawa', 'habikino', 'moriyama', 'harima', 'takasago',
         'shinagawa', 'chofu', 'komae', 'ota', 'edogawa', 'itabashi', 'sumida', 'taito', 'nakano', 'shinjuku', 'machida', 'tachikawa',
         'suginami', 'koto', 'nerima', 'hachioji', 'kiyose', 'tama', 'bunkyo', 'ome', 'koganei', 'chuo', 'higashimurayama', 'nishitokyo', 'fuchu', 'arakawa', 'toshima',
         'katsushika', 'mitaka', 'hinoshi', 'kunitachi', 'chiyoda', 'hamura', 'kokubunji', 'setagaya', 'akiruno', 'musashino', 'higashiyamato', 'higashikurume', 'kodaira', 'akishima', 'inagi',
         'shibuya', 'musashimurayama', 'hachijo', 'fussa', 'hinode', 'adachi', 'mizuho', 'ogasawara', 'toshimamura', 'kita', 'niijima', 'mikurajima', 'okutama', 'hinohara', 'aogashima', 'oshima', 'miyake',
         'yokohama', 'toyama', 'gifuken', 'gifushi', 'ogaki', 'takayama', 'tajimi', 'seki', 'nakatsugawa', 'mino', 'mizunami', 'hashima', 'ena', 'minokamo', 'toki', 'kakamigahara', 'kani', 'yamagatashi', 'mizuhoshi', 'hida', 'motosu', 'gujo', 'gero', 'kaizu', 'ginan', 'kasamatsu', 'yoro', 'tarui', 'sekigahara', 'godo', 'wanouchi', 'anpachi', 'ibigawa', 'ono', 'ikeda', 'kitagata', 'sakahogi', 'tomika', 'kawabe', 'hichiso', 'yaotsu', 'shirakawa', 'higashishirakawa', 'mitake', 'shirakawamura',
         'miyagiken', 'sendai', 'ishinomaki', 'shiogama', 'kesennuma', 'shiroishishi', 'natori', 'kakuda', 'tagajo', 'iwanuma', 'tome', 'kurihara', 'higashimatsushima', 'osaki', 'tomiya', 'zao', 'shichikashuku', 'ogawara', 'murata', 'shibata', 'kawasakimiyagi', 'marumori', 'watari', 'yamamoto', 'matsushima', 'shichigahama', 'rifu', 'taiwa', 'osato', 'ohira', 'shikama', 'kamimachi', 'wakuya', 'misatomiyagi', 'onagawa', 'minamisanriku',
         'saitamaken', 'saitamashi', 'kawagoe', 'kumagaya', 'kawaguchi', 'gyoda', 'chichibu', 'tokorozawa', 'hanno', 'kazo', 'honjo', 'higashimatsuyama', 'kasukabe', 'sayama', 'hanyu', 'konosu', 'fukaya', 'ageo', 'soka', 'koshigaya', 'warabi', 'toda', 'iruma', 'asaka', 'shiki', 'wako', 'niiza', 'okegawa', 'kuki', 'kitamoto', 'yashio', 'fujimi', 'misatoshi', 'hasuda', 'sakado', 'satte', 'tsurugashima', 'hidaka', 'yoshikawa', 'fujimino', 'shiraoka', 'ina', 'miyoshi', 'moroyama', 'ogose', 'namegawa', 'ranzan', 'ogawamachi', 'kawajima', 'yoshimi', 'hatoyama', 'tokigawa', 'yokoze', 'minano', 'nagatoro', 'ogano', 'higashichichibu', 'misatosaitama', 'kamikawa', 'kamisato', 'yorii', 'miyashiro', 'sugito', 'matsubushi',
         'hiroshimaken', 'hiroshimashi', 'kure', 'takehara', 'mihara', 'onomichi', 'fukuyama', 'fuchuhiroshima', 'miyoshihiroshima', 'shobara', 'otake', 'higashihiroshima', 'hatsukaichi', 'akitakata', 'etajima', 'fuchucho', 'kaita', 'kumanohiroshima', 'sakahiroshima', 'akiota', 'kitahiroshima', 'osakikamijima', 'sera', 'iwakuni', 'yanai', 'suooshima', 'waki', 'kaminoseki', 'tabuse', 'hirao', 'hamada', 'izumo', 'masuda', 'iinan', 'kawamoto', 'misatoshimane', 'onan', 'yoshika',
         'okayamaken', 'okayamashi', 'kurashiki', 'tsuyama', 'tamano', 'kasaoka', 'ibara', 'soja', 'takahashi', 'niimi', 'setouchi', 'maniwa', 'asakuchi', 'hayashima', 'satosho', 'yakage', 'kagamino', 'shoo', 'nagi', 'nishiawakura', 'kumenan', 'misakiokayama', 'kibichuo',
         'shimaneken', 'matsue', 'ohda', 'yasugi', 'gotsu', 'unnan', 'okuizumo', 'tsuwano', 'nishinoshima', 'chibu', 'okinoshima',
         'chibaken', 'chibashi', 'choshi', 'ichikawa', 'tateyama', 'kisarazu', 'matsudo', 'noda', 'mobara', 'narita', 'sakura', 'asahi', 'narashino', 'kashiwa', 'katsuura', 'ichihara', 'nagareyama', 'yachiyo', 'abiko', 'kamogawa', 'kimitsu', 'futtsu', 'yotsukaido', 'sodegaura', 'yachimata', 'inzai', 'shiroi', 'tomisato', 'minamiboso', 'sosa', 'katori', 'sammu', 'isumi', 'oamishirasato', 'sakae', 'tako', 'tonosho', 'shibayama', 'yokoshibahikari', 'chonan', 'otaki', 'kyonan', 'tokyo',
         'shizuokaken', 'numazu', 'mishima', 'fujinomiya', 'shimada', 'fuji', 'iwata', 'yaizu', 'kakegawa', 'fujieda', 'gotemba', 'fukuroi', 'shimoda', 'susono', 'kosai', 'omaezaki', 'kikugawa', 'izunokuni', 'makinohara', 'kawazu', 'matsuzaki', 'nagaizumi', 'kawanehon', 'morishizuoka', 'kanagawaken', 'kobe',
         'aomoriken', 'kagawaken', 'ehimeken', 'tottoriken', 'tottorishi', 'chizu', 'tokushimaken', 'tokushimashi', 'miyoshitokushima', 'minami',
         'sapporo', 'chitose', 'ishikari', 'otaru', 'akitaken', 'kanazawa', 'tsubata', 'hakusan', 'uchinada', 'kahoku', 'nonoichi',
         'hokkaido', 'asahikawa', 'muroran', 'ashibetsu', 'mikasa', 'noboribetsu', 'matsumae', 'morihokkaido', 'yakumo', 'iwanai', 'minamifurano', 'horokanai', 'mashike', 'esashi', 'rebun', 'rishirifuji', 'shari', 'samani', 'memuro', 'niigatashi',
         'iwateken', 'morioka', 'miyakoshi', 'tono', 'kamaishi', 'ninohe', 'hachimantai', 'oshu', 'takizawa', 'yahaba', 'sumita', 'otsuchi', 'hirono', 'ichinohe',
         'fukuiken', 'fukuishi', 'tsuruga', 'obama', 'onofukui', 'katsuyama', 'sabae', 'awara', 'echizenshi', 'sakaifukui', 'eiheiji', 'ikedafukui', 'minamiechizen', 'echizencho', 'mihamafukui', 'takahama', 'ohi', 'wakasa', 'kamakura', 'toyohashi', 'anjo', 'owariasahi', 'nagakute', 'toyoyama', 'myoko', 'narashi', 'daisen',
         'yamanashiken', 'kofu', 'hokuto', 'nanbuyamanashi', 'ohtawara', 'nasushiobara', 'nasu', 'nakagawatochigi', 'utsunomiya', 'aizuwakamatsu',
         'shinshiro', 'gamagori', 'tahara', 'toyokawa', 'toei', 'toyone', 'shitara', 'happo',
         'futaba', 'yahiko', 'kashiwazaki',
         'okaya', 'sado',
         'furano', 'shimukappu', 'obihiro', 'kushirocho', 'numata', 'ikedahokkaido', 'nayoro', 'ashoro', 'akkeshi', 'hamanaka', 'teshikaga', 'setana', 'nemuro', 'toyokoro', 'kitahiroshimashi', 'eniwa', 'naie', 'kimobetsu']

GA_TAG = """
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id={ga}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){{dataLayer.push(arguments);}}
  gtag('js', new Date());
  gtag('config', '{ga}');
</script>"""


# --- PWA（manifest + アイコン） -------------------------------------------
# アイコンは外部素材を使わず標準ライブラリだけでPNG生成する（青地に白い地図ピン）。
# サイズごとに1回だけ生成してキャッシュし、全サイトで共用する。
_ICON_CACHE = {}


def _icon_png(size):
    if size in _ICON_CACHE:
        return _ICON_CACHE[size]
    ss = 2  # アンチエイリアス用スーパーサンプリング
    top = (0x1F, 0x5F, 0xA8)
    bottom = (0x18, 0x4C, 0x86)
    white = (0xFF, 0xFF, 0xFF)
    orange = (0xE6, 0x7E, 0x22)

    def pixel(x, y):
        # 地図ピン：円（中心0.5,0.42 半径0.24）＋下向き三角の先端
        dx, dy = x - 0.5, y - 0.42
        if dx * dx + dy * dy <= 0.11 ** 2:
            return orange
        if dx * dx + dy * dy <= 0.24 ** 2:
            return white
        if 0.52 <= y <= 0.82 and abs(x - 0.5) <= 0.13 * (0.82 - y) / 0.30:
            return white
        t = y
        return tuple(round(top[i] + (bottom[i] - top[i]) * t) for i in range(3))

    rows = []
    for py in range(size):
        row = bytearray()
        for px in range(size):
            r = g = b = 0
            for sy in range(ss):
                for sx in range(ss):
                    c = pixel((px + (sx + 0.5) / ss) / size,
                              (py + (sy + 0.5) / ss) / size)
                    r += c[0]; g += c[1]; b += c[2]
            n = ss * ss
            row += bytes((r // n, g // n, b // n))
        rows.append(b'\x00' + bytes(row))
    raw = b''.join(rows)

    def chunk(tag, data):
        return (struct.pack('>I', len(data)) + tag + data
                + struct.pack('>I', binascii.crc32(tag + data) & 0xFFFFFFFF))

    png = (b'\x89PNG\r\n\x1a\n'
           + chunk(b'IHDR', struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0))
           + chunk(b'IDAT', zlib.compress(raw, 9))
           + chunk(b'IEND', b''))
    _ICON_CACHE[size] = png
    return png


def pwa_files(name, short_name, description, icon_prefix='', include_icons=True, shortcuts=False):
    """manifest.webmanifest とアイコン2種を {ファイル名: bytes} で返す。
    start_url/scope は相対（"."）なので、個別版（ドメイン直下）でも
    統合版（/<key>/ 配下）でもそのまま効く。統合版の自治体manifestは
    icon_prefix='../assets/' で共通アイコンを参照し、include_icons=False
    でアイコン本体を自治体フォルダに置かない。"""
    manifest = {
        'name': name,
        'short_name': short_name,
        'description': description,
        'lang': 'ja',
        'id': '.',
        'start_url': '.',
        'scope': '.',
        'display': 'standalone',
        'background_color': '#f7f7f5',
        'theme_color': '#1f5fa8',
        'categories': ['utilities'],
        'icons': [
            {'src': icon_prefix + 'icon-192.png', 'sizes': '192x192', 'type': 'image/png',
             'purpose': 'any'},
            {'src': icon_prefix + 'icon-512.png', 'sizes': '512x512', 'type': 'image/png',
             'purpose': 'any'},
            {'src': icon_prefix + 'icon-512.png', 'sizes': '512x512', 'type': 'image/png',
             'purpose': 'maskable'},
        ],
    }
    if shortcuts:
        manifest['shortcuts'] = [
            {'name': 'トップ', 'short_name': 'トップ', 'url': '.',
             'icons': [{'src': 'icon-192.png', 'sizes': '192x192', 'type': 'image/png'}]},
            {'name': 'このサイトについて', 'short_name': 'このサイトについて',
             'url': 'about.html',
             'icons': [{'src': 'icon-192.png', 'sizes': '192x192', 'type': 'image/png'}]},
            {'name': 'API仕様', 'short_name': 'API仕様', 'url': 'api.html',
             'icons': [{'src': 'icon-192.png', 'sizes': '192x192', 'type': 'image/png'}]},
        ]
    files = {'manifest.webmanifest': json.dumps(manifest, ensure_ascii=False, indent=1).encode('utf-8')}
    if include_icons:
        files['icon-192.png'] = _icon_png(192)
        files['icon-512.png'] = _icon_png(512)
    return files


def hub_pwa_files():
    return pwa_files(
        'まちジオポータル', 'まちジオポータル',
        '自治体のオープンデータカタログのGeoJSONをリアルタイム参照して地図で見て、'
        'その場でダウンロードできる公開型GISの入口サイト。個人運営・非公式。',
        shortcuts=True)


# --- PWA（Service Worker + インストール案内 + オフラインページ） ----------
# 統合版（とhub単体版）だけに入れる。個別版（姫路・大分等）は触らない。
# キャッシュするのは自サイトの画面骨組みだけ。データ本体・カタログAPI・
# プロキシ中継・タイル・外部ドメイン・ダウンロードはSWが素通しする
# （common/sw.template.js）。自治体ページもルートのmanifestを参照するので、
# どこからインストールしてもポータル全体（scope=/、start_url=/）のアプリになる。
PWA_SCRIPT_TAG = '<script src="pwa.js" defer></script>'
PWA_HEADERS = ('/sw.js\n'
               '  Cache-Control: no-cache\n'
               '  Service-Worker-Allowed: /\n'
               '/manifest.webmanifest\n'
               '  Content-Type: application/manifest+json; charset=utf-8\n')


def pwa_sw(precache, version_seed):
    """sw.js を生成する。バージョンは骨組み資産の内容ハッシュなので、
    資産が変われば自動でキャッシュが切り替わり、古いキャッシュは削除される。"""
    tmpl = open(os.path.join(BASE, 'common', 'sw.template.js'), encoding='utf-8').read()
    digest = hashlib.sha256()
    digest.update(tmpl.encode('utf-8'))
    for chunk in version_seed:
        digest.update(chunk if isinstance(chunk, bytes) else chunk.encode('utf-8'))
    return fill(tmpl, {'pwaVersion': digest.hexdigest()[:16],
                       'precacheJson': json.dumps(precache, ensure_ascii=False)})


def pwa_root_files(unified):
    """ルートに置くPWA一式 {ファイル名: bytes}。unified=Trueは統合版
    （/assets/ 集約あり）、Falseはhub単体版。"""
    pwa_js = open(os.path.join(BASE, 'common', 'pwa.js'), 'rb').read()
    precache = ['/', '/index.html', '/about.html', '/api.html', '/offline.html',
                '/manifest.webmanifest', '/icon-192.png', '/icon-512.png',
                '/app.js', '/style.css', '/pwa.js']
    seed = [pwa_js]
    for rel in ['site-hub/app.js', 'site-hub/style.css', 'site-hub/index.html',
                'site-hub/about.html', 'site-hub/api.html', 'site-hub/offline.html']:
        seed.append(open(os.path.join(BASE, rel), 'rb').read())
    if unified:
        precache += ['/assets/app.js', '/assets/catalog.js', '/assets/preview.js',
                     '/assets/style.css', '/assets/catalog.css', '/assets/pwa.js',
                     '/assets/icon-192.png', '/assets/icon-512.png']
        for name in ['app.js', 'catalog.js', 'preview.js', 'style.css', 'catalog.css']:
            seed.append(open(os.path.join(BASE, 'common', name), 'rb').read())
    return {
        'pwa.js': pwa_js,
        'sw.js': pwa_sw(precache, seed).encode('utf-8'),
        'offline.html': open(os.path.join(BASE, 'site-hub', 'offline.html'), 'rb').read(),
        '_headers': PWA_HEADERS.encode('utf-8'),
    }


# --- SEO（タイトル・説明文・OGP・canonical・構造化データ・sitemap） ---------
# 正規URLは統合版。自治体名・都道府県・カタログ総数は site-hub/app.js の
# SITES（カード表示用データ）から読むので、自治体追加時はカード追加だけで
# SEO側も自動追随する。
SITE_ORIGIN = 'https://open-data-map-hub.pages.dev'
HUB_TITLE = 'まちジオポータル｜自治体オープンデータを地図で見る・ダウンロードできる公開型GIS'


def hub_sites_data():
    """site-hub/app.js の SITES から name/key/code/pref/catalogTotal を読む。"""
    src = open(os.path.join(BASE, 'site-hub', 'app.js'), encoding='utf-8').read()
    pat = re.compile(
        r"name:\s*'([^']+)',\s*\n\s*key:\s*'([^']+)',\s*\n\s*code:\s*'([^']+)',"
        r"\s*\n\s*pref:\s*'([^']+)'.*?catalogTotal:\s*(\d+)", re.S)
    entries = [{'name': m[0], 'key': m[1], 'code': m[2], 'pref': m[3],
                'catalogTotal': int(m[4])} for m in pat.findall(src)]
    keys = [e['key'] for e in entries]
    if sorted(keys) != sorted(HUB_SITES):
        raise SystemExit('site-hub/app.js の SITES と build.py の HUB_SITES が一致しません')
    return entries


def _esc(text):
    return html_mod.escape(str(text), quote=True)


def _seo_head(title, description, url, json_ld):
    """meta description・canonical・OGP・構造化データのhead断片。
    url が None のときは canonical/og:url を出さない（姫路個別版等）。"""
    lines = [f'<meta name="description" content="{_esc(description)}">']
    if url:
        lines.append(f'<link rel="canonical" href="{_esc(url)}">')
    lines += [
        '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="まちジオポータル">',
        f'<meta property="og:title" content="{_esc(title)}">',
        f'<meta property="og:description" content="{_esc(description)}">',
    ]
    if url:
        lines.append(f'<meta property="og:url" content="{_esc(url)}">')
        lines.append(f'<meta property="og:image" content="{SITE_ORIGIN}/icon-192.png">')
    ld = json.dumps(json_ld, ensure_ascii=False).replace('</', '<\\/')
    lines.append(f'<script type="application/ld+json">{ld}</script>')
    return '\n'.join(lines)


def _breadcrumb(pref, org, url):
    items = [{'name': 'まちジオポータル', 'item': SITE_ORIGIN + '/'}]
    if pref and pref != org:
        items.append({'name': pref})
    items.append({'name': org, 'item': url})
    return {'@type': 'BreadcrumbList', 'itemListElement': [
        dict({'@type': 'ListItem', 'position': i + 1}, **it)
        for i, it in enumerate(items)]}


def seo_values(key, cfg, entry):
    """自治体ページ（マップ／カタログ）のタイトルとSEO head断片。
    entry は hub_sites_data() の1件。統合版に無い自治体（姫路）は
    従来タイトルのまま canonical なし。"""
    org = cfg.get('orgName') or cfg['title']
    if entry is None:
        desc = f"{cfg['title']}。個人運営・非公式。"
        head = _seo_head(cfg['title'], desc, None,
                         {'@context': 'https://schema.org', '@type': 'WebPage',
                          'name': cfg['title'], 'description': desc})
        return {'mapTitle': cfg['title'], 'catalogTitle': f'{org}データカタログ｜{cfg["title"]}',
                'seoHeadMap': head, 'seoHeadCatalog': head}
    total = f"{entry['catalogTotal']:,}"
    map_title = f'{org}オープンデータマップ｜まちジオポータル'
    map_desc = (f'{org}が公開するオープンデータ全{total}件を地図で表示・ダウンロード。'
                '公式カタログをリアルタイム参照。個人運営・非公式。')
    map_url = f"{SITE_ORIGIN}/{key}/"
    cat_title = f'{org}データカタログ｜まちジオポータル'
    cat_desc = (f'{org}が公開するオープンデータ全{total}件のデータセット一覧。'
                '検索・プレビュー・ダウンロードができ、公式カタログをリアルタイム参照。'
                '個人運営・非公式。')
    cat_url = f"{SITE_ORIGIN}/{key}/catalog.html"
    def ld(title, desc, url):
        return {'@context': 'https://schema.org', '@graph': [
            {'@type': 'WebPage', 'name': title, 'description': desc, 'url': url,
             'inLanguage': 'ja',
             'isPartOf': {'@type': 'WebSite', 'name': 'まちジオポータル',
                          'url': SITE_ORIGIN + '/'}},
            _breadcrumb(entry['pref'], org, url)]}
    return {'mapTitle': map_title, 'catalogTitle': cat_title,
            'seoHeadMap': _seo_head(map_title, map_desc, map_url, ld(map_title, map_desc, map_url)),
            'seoHeadCatalog': _seo_head(cat_title, cat_desc, cat_url, ld(cat_title, cat_desc, cat_url))}


def hub_seo_values(entries):
    """トップのSEO head断片。静的自治体一覧は伊藤さん指示
    （2026-12-17「静的html出力はいまの形であればやらないほうがまし」）で撤去。
    クローラー向け導線はsitemap.xmlで担う。"""
    n = len(entries)
    total = sum(e['catalogTotal'] for e in entries)
    desc = (f'全国{n}自治体のオープンデータ（全{total:,}データセット）を、公式カタログから'
            'リアルタイム参照して地図で見て、その場でダウンロードできる公開型GIS。'
            'データは複製せず公開先を直接参照。個人運営・非公式。')
    ld = {'@context': 'https://schema.org', '@type': 'WebSite',
          'name': 'まちジオポータル', 'url': SITE_ORIGIN + '/',
          'description': desc, 'inLanguage': 'ja'}
    return {'hubTitle': HUB_TITLE, 'pwaScript': PWA_SCRIPT_TAG,
            'seoHeadHub': _seo_head(HUB_TITLE, desc, SITE_ORIGIN + '/', ld)}


def hub_page_values(entries):
    """about.html / api.html のタイトル・SEO・件数（生成時に自動反映）。"""
    n = len(entries)
    total = sum(e['catalogTotal'] for e in entries)
    about_title = 'このサイトについて｜まちジオポータル'
    about_desc = (f'まちジオポータルの目的と方針、使い方、分類、対応自治体（{n}自治体・'
                  f'全{total:,}データセット）、API、更新履歴。個人運営・非公式。')
    api_title = 'API仕様｜まちジオポータル'
    api_desc = (f'全国{n}自治体・全{total:,}データセットのメタデータを、分野・シリーズの'
                '階層付きで検索できるAPIの仕様。自治体一覧・横断検索・CKAN互換。')
    def ld(title, desc, url):
        return {'@context': 'https://schema.org', '@graph': [
            {'@type': 'WebPage', 'name': title, 'description': desc, 'url': url,
             'inLanguage': 'ja',
             'isPartOf': {'@type': 'WebSite', 'name': 'まちジオポータル',
                          'url': SITE_ORIGIN + '/'}},
            _breadcrumb(None, title.split('｜')[0], url)]}
    return {'municipalityCount': f'{n:,}', 'datasetCount': f'{total:,}',
            'pwaScript': PWA_SCRIPT_TAG,
            'aboutTitle': about_title, 'apiTitle': api_title,
            'seoHeadAbout': _seo_head(about_title, about_desc,
                                      SITE_ORIGIN + '/about.html',
                                      ld(about_title, about_desc, SITE_ORIGIN + '/about.html')),
            'seoHeadApi': _seo_head(api_title, api_desc,
                                    SITE_ORIGIN + '/api.html',
                                    ld(api_title, api_desc, SITE_ORIGIN + '/api.html'))}


def hub_doc_pages(entries):
    """about.html / api.html を {ファイル名: bytes} で返す（統合版・hub単体版共通）。"""
    values = hub_page_values(entries)
    return {name: fill(open(os.path.join(BASE, 'site-hub', name), encoding='utf-8').read(),
                       values).encode('utf-8')
            for name in ['about.html', 'api.html']}


def sitemap_and_robots(entries):
    today = datetime.date.today().isoformat()
    urls = [SITE_ORIGIN + '/', SITE_ORIGIN + '/about.html', SITE_ORIGIN + '/api.html']
    for e in sorted(entries, key=lambda e: e['code']):
        urls.append(f"{SITE_ORIGIN}/{e['key']}/")
        urls.append(f"{SITE_ORIGIN}/{e['key']}/catalog.html")
    body = ['<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    body += [f'<url><loc>{u}</loc><lastmod>{today}</lastmod></url>' for u in urls]
    body.append('</urlset>')
    robots = ('User-agent: *\nAllow: /\n\n'
              f'Sitemap: {SITE_ORIGIN}/sitemap.xml\n')
    return '\n'.join(body) + '\n', robots


def fill(template, values):
    out = template
    for key, val in values.items():
        out = out.replace('{{' + key + '}}', str(val))
    left = [w for w in out.split('{{')[1:]]
    if left:
        raise SystemExit(f'未置換のプレースホルダがあります: {left[:3]}')
    return out


def render_files(key, unified=False, hub_entry=None):
    site_dir = os.path.join(BASE, 'sites', key)
    cfg = json.load(open(os.path.join(site_dir, 'site.json'), encoding='utf-8'))
    values = {k: v for k, v in cfg.items() if isinstance(v, str)}
    values['gaTag'] = GA_TAG.format(ga=cfg['ga']) if cfg.get('ga') else ''
    # 共通CSS/JSの参照先。統合版はルート /assets/ に集約（自治体ページは
    # /<key>/ 配下なので ../assets/）、個別版は従来どおり同フォルダ。
    # 自治体追加バッチで旧構成（自治体フォルダへ複製）に戻さないこと
    values['assetBase'] = '../assets/' if unified else ''
    # PWA: 統合版の自治体ページはルートのmanifest（scope=/）を参照し、
    # どこからインストールしてもポータル全体のアプリにする。SW登録は
    # /assets/pwa.js 経由。個別版は従来どおり自前manifest・SWなし。
    values['manifestHref'] = '../manifest.webmanifest' if unified else 'manifest.webmanifest'
    values['pwaScript'] = ('<script src="../assets/pwa.js" defer></script>'
                           if unified else '')
    # カタログページの「ポータルに戻る」導線（hub掲載サイトのみ。姫路は非表示）
    portal_href = '../' if unified else cfg.get('portalUrl')
    values['portalLink'] = (f'<a id="portalLink" href="{portal_href}">ポータルに戻る</a>'
                            if portal_href else '')
    # 中継（_worker.js）が許可するデータホスト。worker.dataHosts があればそれ、
    # なければ dataHost と apiHost のホスト部分。カタログのCSV/PDFプレビューも
    # 同じ許可リストで中継可否を判定するので SITE_CONFIG にも入れる
    app_cfg = dict(cfg['app'])
    # 中継パスは相対化する（個別版=/proxy/、統合版=/<key>/proxy/ の両方で効く）
    if isinstance(app_cfg.get('apiBase'), str) and app_cfg['apiBase'].startswith('/proxy/'):
        app_cfg['apiBase'] = app_cfg['apiBase'][1:]
    if cfg.get('worker'):
        w = cfg['worker']
        hosts = w.get('dataHosts') or [w['dataHost'], w['apiHost'].split('/')[0]]
        data_hosts = list(dict.fromkeys(hosts))
        app_cfg['dataHosts'] = data_hosts
    else:
        data_hosts = []
    values['siteConfigJson'] = json.dumps(app_cfg, ensure_ascii=False)
    values.update(seo_values(key, cfg, hub_entry))
    # 「このサイトについて」: 統合版は別ページ（トップ階層の about.html）への
    # リンクにし、モーダルは埋め込まない（伊藤さん指示 2026-12-18）。
    # 個別版（姫路・大分等）は従来どおり共通断片のモーダルをその場で開く。
    # 断片内の変数（aboutLead等）は site.json の文字列値で置換される
    values['aboutHref'] = '../about.html' if unified else '#about'
    values['aboutModal'] = '' if unified else fill(
        open(os.path.join(BASE, 'common', 'about.template.html'), encoding='utf-8').read(),
        values)

    files = {}

    def put(name, content):
        if isinstance(content, str):
            content = content.encode('utf-8')
        files[name] = content

    # 共通コア（統合版では /assets/ に1部だけ置くため自治体フォルダには入れない）
    if not unified:
        put('app.js', open(os.path.join(BASE, 'common', 'app.js'), 'rb').read())
        put('style.css', open(os.path.join(BASE, 'common', 'style.css'), 'rb').read())
        put('LICENSE', open(os.path.join(BASE, 'common', 'LICENSE'), 'rb').read())
    # テンプレート生成
    put('index.html', fill(open(os.path.join(BASE, 'common', 'index.template.html'), encoding='utf-8').read(), values))
    # カタログページ（全データセット一覧。hubの「カタログを開く」先）
    put('catalog.html', fill(open(os.path.join(BASE, 'common', 'catalog.template.html'), encoding='utf-8').read(), values))
    if not unified:
        put('catalog.js', open(os.path.join(BASE, 'common', 'catalog.js'), 'rb').read())
        put('catalog.css', open(os.path.join(BASE, 'common', 'catalog.css'), 'rb').read())
    # ファイルプレビューページ（カタログのリソース行「プレビュー」先）
    put('preview.html', fill(open(os.path.join(BASE, 'common', 'preview.template.html'), encoding='utf-8').read(), values))
    if not unified:
        put('preview.js', open(os.path.join(BASE, 'common', 'preview.js'), 'rb').read())
    if cfg.get('worker') and not unified:
        wv = dict(values)
        wv.update({k: v for k, v in cfg['worker'].items() if isinstance(v, str)})
        wv['dataHostsJson'] = json.dumps(data_hosts)
        wv['dataHostsText'] = '、'.join(data_hosts)
        put('_worker.js', fill(open(os.path.join(BASE, 'common', 'worker.template.js'), encoding='utf-8').read(), wv))
        put('README.md', fill(open(os.path.join(BASE, 'common', 'README.template.md'), encoding='utf-8').read(), values))
    # PWA（manifest + アイコン）。テンプレート側の <link rel="manifest"> 先
    org = cfg.get('orgName')
    for name, content in pwa_files(
            cfg['title'], f'{org}マップ' if org else cfg['title'],
            f"{cfg['title']}。個人運営・非公式。",
            icon_prefix='../assets/' if unified else '',
            include_icons=not unified).items():
        put(name, content)
    # サイト固有
    put('config.js', open(os.path.join(site_dir, 'config.js'), 'rb').read())
    extra_dir = os.path.join(site_dir, 'extra')
    if os.path.isdir(extra_dir):
        for name in sorted(os.listdir(extra_dir)):
            put(name, open(os.path.join(extra_dir, name), 'rb').read())

    return cfg, files, data_hosts


def build(key):
    cfg, files, _ = render_files(key)
    out_dir = os.path.join(BASE, f'site-{key}')
    os.makedirs(out_dir, exist_ok=True)
    for name in os.listdir(out_dir):
        path = os.path.join(out_dir, name)
        if os.path.isfile(path):
            os.remove(path)
    for name, content in files.items():
        with open(os.path.join(out_dir, name), 'wb') as f:
            f.write(content)
    zip_path = os.path.join(BASE, cfg['zipPath'])
    os.makedirs(os.path.dirname(zip_path), exist_ok=True)
    order = ['index.html', 'app.js', 'config.js', 'style.css', 'LICENSE',
             'catalog.html', 'catalog.js', 'catalog.css', 'preview.html', 'preview.js', '_worker.js', 'README.md',
             'manifest.webmanifest', 'icon-192.png', 'icon-512.png']
    names = [n for n in order if n in files] + [n for n in sorted(files) if n not in order]
    with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as z:
        for name in names:
            z.writestr(name, files[name])
    print(f"{key}: site-{key}/ ({len(files)}ファイル) + {cfg['zipPath']} ({os.path.getsize(zip_path):,}バイト)")


HUB_SITES = [k for k in SITES if k != 'himeji']


def build_hub():
    """hub単体版：site-hub/ のファイル＋PWA（manifest・アイコン）で
    open-data-map-hub.zip を生成する（従来の手動ZIP再生成を置き換え）。"""
    files = {}
    for name in ['app.js', 'style.css', 'LICENSE', 'README.md']:
        files[name] = open(os.path.join(BASE, 'site-hub', name), 'rb').read()
    entries = hub_sites_data()
    files['index.html'] = fill(
        open(os.path.join(BASE, 'site-hub', 'index.html'), encoding='utf-8').read(),
        hub_seo_values(entries)).encode('utf-8')
    files.update(hub_doc_pages(entries))
    sitemap, robots = sitemap_and_robots(entries)
    files['sitemap.xml'] = sitemap.encode('utf-8')
    files['robots.txt'] = robots.encode('utf-8')
    files.update(hub_pwa_files())
    files.update(pwa_root_files(unified=False))
    zip_path = os.path.join(BASE, 'open-data-map-hub.zip')
    with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as z:
        for name in sorted(files):
            z.writestr(name, files[name])
    print(f"hub: open-data-map-hub.zip ({len(files)}ファイル、{os.path.getsize(zip_path):,}バイト)")


def build_unified():
    """統合版：トップ=hub、/<key>/ に各自治体、単一 _worker.js。
    Cloudflare無料枠のプロジェクト上限（20件）対策。姫路・相生は含めない。"""
    out_dir = os.path.join(BASE, 'site-unified')
    if os.path.isdir(out_dir):
        shutil.rmtree(out_dir)
    os.makedirs(out_dir)
    all_files = {}

    def put(rel, content):
        if isinstance(content, str):
            content = content.encode('utf-8')
        all_files[rel] = content
        path = os.path.join(out_dir, rel)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, 'wb') as f:
            f.write(content)

    # hub（トップ）。カードのリンクを個別ドメインから相対パスへ書き換える
    hub_app = open(os.path.join(BASE, 'site-hub', 'app.js'), encoding='utf-8').read()
    for key in HUB_SITES:
        hub_app = hub_app.replace(f"https://{key}-open-data-map.pages.dev", key)
    if 'pages.dev' in hub_app:
        raise SystemExit('hub app.js に未置換の pages.dev リンクがあります')
    entries = hub_sites_data()
    entry_by_key = {e['key']: e for e in entries}
    put('index.html', fill(
        open(os.path.join(BASE, 'site-hub', 'index.html'), encoding='utf-8').read(),
        hub_seo_values(entries)))
    for name, content in hub_doc_pages(entries).items():
        put(name, content)
    sitemap, robots = sitemap_and_robots(entries)
    put('sitemap.xml', sitemap)
    put('robots.txt', robots)
    put('app.js', hub_app)
    put('style.css', open(os.path.join(BASE, 'site-hub', 'style.css'), 'rb').read())
    put('LICENSE', open(os.path.join(BASE, 'common', 'LICENSE'), 'rb').read())
    for name, content in hub_pwa_files().items():
        put(name, content)
    for name, content in pwa_root_files(unified=True).items():
        put(name, content)

    # 共通アセット（全自治体ページが ../assets/ で参照する。1部だけ置く）
    for name in ['app.js', 'catalog.js', 'preview.js', 'style.css', 'catalog.css', 'LICENSE']:
        put(f'assets/{name}', open(os.path.join(BASE, 'common', name), 'rb').read())
    put('assets/pwa.js', open(os.path.join(BASE, 'common', 'pwa.js'), 'rb').read())
    put('assets/icon-192.png', _icon_png(192))
    put('assets/icon-512.png', _icon_png(512))

    # 各自治体
    worker_sites = {}
    for key in HUB_SITES:
        cfg, files, data_hosts = render_files(key, unified=True, hub_entry=entry_by_key[key])
        for name, content in files.items():
            put(f'{key}/{name}', content)
        w = cfg['worker']
        worker_sites[key] = {'apiHost': w['apiHost'], 'dataHosts': data_hosts,
                             'userAgent': w['userAgent']}
        if w.get('apiPath'):
            worker_sites[key]['apiPath'] = w['apiPath']
        if w.get('apiSuffix'):
            worker_sites[key]['apiSuffix'] = w['apiSuffix']
        if w.get('apiScheme'):
            worker_sites[key]['apiScheme'] = w['apiScheme']
        if w.get('apiFile'):
            worker_sites[key]['apiFile'] = w['apiFile']

    # 単一ワーカー（パス先頭キーで自治体判別）
    tmpl = open(os.path.join(BASE, 'common', 'worker-unified.template.js'), encoding='utf-8').read()
    put('_worker.js', fill(tmpl, {'sitesJson': json.dumps(worker_sites, ensure_ascii=False, indent=1)}))

    zip_path = os.path.join(BASE, 'machi-geo-portal-unified.zip')
    with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as z:
        for name in sorted(all_files):
            z.writestr(name, all_files[name])
    print(f"unified: site-unified/ ({len(all_files)}ファイル、自治体{len(HUB_SITES)}件) + "
          f"machi-geo-portal-unified.zip ({os.path.getsize(zip_path):,}バイト)")


def main():
    keys = sys.argv[1:] or SITES
    for key in keys:
        if key == 'unified':
            build_unified()
        elif key == 'hub':
            build_hub()
        elif key not in SITES:
            raise SystemExit(f'不明なサイト: {key}（{", ".join(SITES)}, hub, unified）')
        else:
            build(key)


if __name__ == '__main__':
    main()
