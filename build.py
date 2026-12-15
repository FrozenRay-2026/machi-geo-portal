#!/usr/bin/env python3
"""オープンデータマップ5サイト（姫路・大分県・港区・真鶴町・茅野市）の生成スクリプト。

共通部分は common/ に1か所だけ置き、サイトごとの差分は sites/<key>/ の
site.json（タイトル・文面・初期表示・中継先・特殊処理オプション等）と
config.js（データセット一覧）、extra/（姫路のダッシュボード等）だけ。

使い方:
  python3 build.py            # 5サイト全部を生成（site-*/ とZIP）
  python3 build.py oita       # 指定サイトだけ生成

生成先は従来どおり site-<key>/ と各ZIP（姫路は from-drive/himeji-deploy.zip）。
公開（Cloudflareへのデプロイ）はこのスクリプトでは行わない。
"""
import json
import os
import shutil
import sys
import zipfile

BASE = os.path.dirname(os.path.abspath(__file__))
SITES = ['himeji', 'oita', 'minato', 'manazuru', 'chino', 'takamatsu', 'wakayama', 'sasebo', 'tamana',
         'taketa', 'uki', 'iizuka', 'toyonaka', 'toyooka',
         'fukusaki', 'matsubara', 'fukuoka', 'kagoshima', 'kami', 'nagasaki', 'moka', 'meguro', 'hirokawa', 'yokkaichi', 'wakayamashi', 'koga', 'atsugi', 'minamikyushu', 'kitakyushu', 'kyoto']

GA_TAG = """
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id={ga}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){{dataLayer.push(arguments);}}
  gtag('js', new Date());
  gtag('config', '{ga}');
</script>"""


def fill(template, values):
    out = template
    for key, val in values.items():
        out = out.replace('{{' + key + '}}', str(val))
    left = [w for w in out.split('{{')[1:]]
    if left:
        raise SystemExit(f'未置換のプレースホルダがあります: {left[:3]}')
    return out


def build(key):
    site_dir = os.path.join(BASE, 'sites', key)
    cfg = json.load(open(os.path.join(site_dir, 'site.json'), encoding='utf-8'))
    out_dir = os.path.join(BASE, f'site-{key}')
    os.makedirs(out_dir, exist_ok=True)
    # 生成対象ファイル以外（古い残骸）を消すため、いったん空にする
    for name in os.listdir(out_dir):
        path = os.path.join(out_dir, name)
        if os.path.isfile(path):
            os.remove(path)

    values = {k: v for k, v in cfg.items() if isinstance(v, str)}
    values['gaTag'] = GA_TAG.format(ga=cfg['ga']) if cfg.get('ga') else ''
    # カタログページの「ポータルに戻る」導線（hub掲載サイトのみ。姫路は非表示）
    values['portalLink'] = (f'<a id="portalLink" href="{cfg["portalUrl"]}">ポータルに戻る</a>'
                            if cfg.get('portalUrl') else '')
    # 中継（_worker.js）が許可するデータホスト。worker.dataHosts があればそれ、
    # なければ dataHost と apiHost のホスト部分。カタログのCSV/PDFプレビューも
    # 同じ許可リストで中継可否を判定するので SITE_CONFIG にも入れる
    app_cfg = dict(cfg['app'])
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
        with open(os.path.join(out_dir, name), 'wb') as f:
            f.write(content)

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
    if cfg.get('worker'):
        wv = dict(values)
        wv.update({k: v for k, v in cfg['worker'].items() if isinstance(v, str)})
        wv['dataHostsJson'] = json.dumps(data_hosts)
        wv['dataHostsText'] = '、'.join(data_hosts)
        put('_worker.js', fill(open(os.path.join(BASE, 'common', 'worker.template.js'), encoding='utf-8').read(), wv))
        put('README.md', fill(open(os.path.join(BASE, 'common', 'README.template.md'), encoding='utf-8').read(), values))
    # サイト固有
    put('config.js', open(os.path.join(site_dir, 'config.js'), 'rb').read())
    extra_dir = os.path.join(site_dir, 'extra')
    if os.path.isdir(extra_dir):
        for name in sorted(os.listdir(extra_dir)):
            put(name, open(os.path.join(extra_dir, name), 'rb').read())

    # ZIP（従来の名前・最上位配置を維持。姫路は index/app/config/style/LICENSE/dashboard の順）
    zip_path = os.path.join(BASE, cfg['zipPath'])
    os.makedirs(os.path.dirname(zip_path), exist_ok=True)
    order = ['index.html', 'app.js', 'config.js', 'style.css', 'LICENSE',
             'catalog.html', 'catalog.js', 'catalog.css', 'preview.html', 'preview.js', '_worker.js', 'README.md']
    names = [n for n in order if n in files] + [n for n in sorted(files) if n not in order]
    with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as z:
        for name in names:
            z.writestr(name, files[name])
    print(f"{key}: site-{key}/ ({len(files)}ファイル) + {cfg['zipPath']} ({os.path.getsize(zip_path):,}バイト)")


def main():
    keys = sys.argv[1:] or SITES
    for key in keys:
        if key not in SITES:
            raise SystemExit(f'不明なサイト: {key}（{", ".join(SITES)}）')
        build(key)


if __name__ == '__main__':
    main()
