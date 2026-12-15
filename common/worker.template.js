/* {{title}}  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* Cloudflare Pages の _worker.js（Advanced Mode）。
   カタログはCORSが開いていないため、同一オリジンで中継する。
     /proxy/api/<action>?...   -> https://{{apiHost}}/api/3/action/<action>?...
     /proxy/data?url=<encoded> -> データファイル（{{dataHostsText}} 配下のみ）
   中継先は上記ホストに限定し、それ以外のホストは403（オープンリレーにしない）。
   CSVプレビュー用に Range ヘッダを転送し、Content-Range 等を返す。
   通常のページ・静的ファイルは env.ASSETS へ素通しする。
   ローカルでindex.htmlを開いた場合はこの中継が無いため動作しない。 */

const API_HOST = '{{apiHost}}';
const DATA_HOSTS = {{dataHostsJson}};
const API_PREFIX = '/proxy/api/';
const DATA_PATH = '/proxy/data';

function corsHeaders(contentType) {
  return {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': contentType || 'application/octet-stream',
    'Cache-Control': 'public, max-age=300',
  };
}

async function relay(targetUrl, range, download) {
  const headers = { 'User-Agent': '{{userAgent}} (personal, non-official)' };
  if (range) headers.Range = range;
  const upstream = await fetch(targetUrl, { headers });
  const out = corsHeaders(upstream.headers.get('content-type'));
  for (const h of ['content-range', 'content-length', 'accept-ranges', 'content-disposition']) {
    const v = upstream.headers.get(h);
    if (v) out[h] = v;
  }
  if (download) {
    // ダウンロードボタン用：ブラウザに保存させる（ファイル名はURL末尾）
    let fname = 'download';
    try { fname = decodeURIComponent(new URL(targetUrl).pathname.split('/').pop()) || fname; } catch (e) {}
    out['content-disposition'] =
      `attachment; filename*=UTF-8''${encodeURIComponent(fname)}`;
  }
  return new Response(upstream.body, { status: upstream.status, headers: out });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith(API_PREFIX)) {
      if (request.method !== 'GET') return new Response('Method Not Allowed', { status: 405 });
      const action = url.pathname.slice(API_PREFIX.length);
      // action名は英数字とアンダースコアのみ（パス脱出防止）
      if (!/^[a-z0-9_]+$/i.test(action)) return new Response('Bad Request', { status: 400 });
      const target = `https://${API_HOST}/api/3/action/${action}${url.search}`;
      return relay(target);
    }

    if (url.pathname === DATA_PATH) {
      if (request.method !== 'GET') return new Response('Method Not Allowed', { status: 405 });
      const raw = url.searchParams.get('url');
      if (!raw) return new Response('Bad Request: url parameter is required', { status: 400 });
      let target;
      try {
        target = new URL(raw);
      } catch (e) {
        return new Response('Bad Request: invalid url', { status: 400 });
      }
      if (target.protocol !== 'https:' || !DATA_HOSTS.includes(target.hostname)) {
        return new Response('Forbidden: upstream host is not allowed', { status: 403 });
      }
      return relay(target.toString(), request.headers.get('range'), url.searchParams.get('download') === '1');
    }

    // 通常のページ・静的ファイルは素通し
    return env.ASSETS.fetch(request);
  },
};
