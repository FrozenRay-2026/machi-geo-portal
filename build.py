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
                              # 公開先は既存 open-data-map-hub プロジェクト想定

生成先は従来どおり site-<key>/ と各ZIP（姫路は from-drive/himeji-deploy.zip）。
公開（Cloudflareへのデプロイ）はこのスクリプトでは行わない。
"""
import binascii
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
         'shimaneken', 'matsue', 'ohda', 'yasugi', 'gotsu', 'unnan', 'okuizumo', 'tsuwano', 'nishinoshima', 'chibu', 'okinoshima']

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


def pwa_files(name, short_name, description):
    """manifest.webmanifest とアイコン2種を {ファイル名: bytes} で返す。
    start_url/scope は相対（"."）なので、個別版（ドメイン直下）でも
    統合版（/<key>/ 配下）でもそのまま効く。"""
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
            {'src': 'icon-192.png', 'sizes': '192x192', 'type': 'image/png',
             'purpose': 'any'},
            {'src': 'icon-512.png', 'sizes': '512x512', 'type': 'image/png',
             'purpose': 'any'},
            {'src': 'icon-512.png', 'sizes': '512x512', 'type': 'image/png',
             'purpose': 'maskable'},
        ],
    }
    return {
        'manifest.webmanifest': json.dumps(manifest, ensure_ascii=False, indent=1).encode('utf-8'),
        'icon-192.png': _icon_png(192),
        'icon-512.png': _icon_png(512),
    }


def hub_pwa_files():
    return pwa_files(
        'まちジオポータル', 'まちジオポータル',
        '自治体のオープンデータカタログのGeoJSONをリアルタイム参照して地図で見て、'
        'その場でダウンロードできる公開型GISの入口サイト。個人運営・非公式。')


def fill(template, values):
    out = template
    for key, val in values.items():
        out = out.replace('{{' + key + '}}', str(val))
    left = [w for w in out.split('{{')[1:]]
    if left:
        raise SystemExit(f'未置換のプレースホルダがあります: {left[:3]}')
    return out


def render_files(key, unified=False):
    site_dir = os.path.join(BASE, 'sites', key)
    cfg = json.load(open(os.path.join(site_dir, 'site.json'), encoding='utf-8'))
    values = {k: v for k, v in cfg.items() if isinstance(v, str)}
    values['gaTag'] = GA_TAG.format(ga=cfg['ga']) if cfg.get('ga') else ''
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

    files = {}

    def put(name, content):
        if isinstance(content, str):
            content = content.encode('utf-8')
        files[name] = content

    # 共通コア
    put('app.js', open(os.path.join(BASE, 'common', 'app.js'), 'rb').read())
    put('style.css', open(os.path.join(BASE, 'common', 'style.css'), 'rb').read())
    put('LICENSE', open(os.path.join(BASE, 'common', 'LICENSE'), 'rb').read())
    # テンプレート生成
    put('index.html', fill(open(os.path.join(BASE, 'common', 'index.template.html'), encoding='utf-8').read(), values))
    # カタログページ（全データセット一覧。hubの「カタログを開く」先）
    put('catalog.html', fill(open(os.path.join(BASE, 'common', 'catalog.template.html'), encoding='utf-8').read(), values))
    put('catalog.js', open(os.path.join(BASE, 'common', 'catalog.js'), 'rb').read())
    put('catalog.css', open(os.path.join(BASE, 'common', 'catalog.css'), 'rb').read())
    # ファイルプレビューページ（カタログのリソース行「プレビュー」先）
    put('preview.html', fill(open(os.path.join(BASE, 'common', 'preview.template.html'), encoding='utf-8').read(), values))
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
            f"{cfg['title']}。個人運営・非公式。").items():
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
    for name in ['index.html', 'app.js', 'style.css', 'LICENSE', 'README.md']:
        files[name] = open(os.path.join(BASE, 'site-hub', name), 'rb').read()
    files.update(hub_pwa_files())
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
    put('index.html', open(os.path.join(BASE, 'site-hub', 'index.html'), 'rb').read())
    put('app.js', hub_app)
    put('style.css', open(os.path.join(BASE, 'site-hub', 'style.css'), 'rb').read())
    put('LICENSE', open(os.path.join(BASE, 'common', 'LICENSE'), 'rb').read())
    for name, content in hub_pwa_files().items():
        put(name, content)

    # 各自治体
    worker_sites = {}
    for key in HUB_SITES:
        cfg, files, data_hosts = render_files(key, unified=True)
        for name, content in files.items():
            put(f'{key}/{name}', content)
        w = cfg['worker']
        worker_sites[key] = {'apiHost': w['apiHost'], 'dataHosts': data_hosts,
                             'userAgent': w['userAgent']}
        if w.get('apiPath'):
            worker_sites[key]['apiPath'] = w['apiPath']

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
