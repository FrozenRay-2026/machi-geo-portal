/* まちジオポータル（統合版） Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* Cloudflare Pages の _worker.js（Advanced Mode）。統合版用。
   トップ=hub、各自治体は /<key>/ 配下。カタログはCORSが開いていないため
   同一オリジンで中継する。パス先頭の自治体キーで中継先を切り替える。
     /<key>/proxy/api/<action>?...   -> https://<apiHost>/api/3/action/<action>?...（apiPath指定時はその経路。dataeye系はckan_api）
     /<key>/proxy/data?url=<encoded> -> データファイル（自治体ごとの許可ホストのみ）
   中継先は自治体ごとの許可ホストに限定し、それ以外は403（オープンリレーにしない）。
   CSVプレビュー用に Range ヘッダを転送し、Content-Range 等を返す。
   通常のページ・静的ファイルは env.ASSETS へ素通しする。 */

const SITES = {{sitesJson}};

function corsHeaders(contentType) {
  return {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': contentType || 'application/octet-stream',
    'Cache-Control': 'public, max-age=300',
  };
}

async function relay(site, targetUrl, range, download) {
  const headers = { 'User-Agent': site.userAgent + ' (personal, non-official)' };
  if (range) headers.Range = range;
  const upstream = await fetch(targetUrl, { headers });
  const out = corsHeaders(upstream.headers.get('content-type'));
  for (const h of ['content-range', 'content-length', 'accept-ranges', 'content-disposition']) {
    const v = upstream.headers.get(h);
    if (v) out[h] = v;
  }
  if (download) {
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
    const m = url.pathname.match(/^\/([a-z]+)\/proxy\/(api\/([a-z0-9_]+)|data)$/i);
    if (m) {
      const site = SITES[m[1]];
      if (!site) return new Response('Not Found', { status: 404 });
      if (request.method !== 'GET') return new Response('Method Not Allowed', { status: 405 });
      if (m[3]) {
        /* apiFile指定時（DCAT data.json等）はactionによらずそのファイルを返す。
           {startindex} を含む場合はクライアントの start（0始まり）を
           ArcGIS Hub の startindex（1始まり）に変換してページングする */
        const target = site.apiFile
          ? `${site.apiScheme || 'https'}://${site.apiHost}/${site.apiFile.replace('{startindex}', String((parseInt(url.searchParams.get('start'), 10) || 0) + 1))}`
          : `${site.apiScheme || 'https'}://${site.apiHost}/${site.apiPath || 'api/3/action'}/${m[3]}${site.apiSuffix || ''}${url.search}`;
        return relay(site, target);
      }
      const raw = url.searchParams.get('url');
      if (!raw) return new Response('Bad Request: url parameter is required', { status: 400 });
      let target;
      try {
        target = new URL(raw);
      } catch (e) {
        return new Response('Bad Request: invalid url', { status: 400 });
      }
      if (target.protocol !== 'https:' || !site.dataHosts.includes(target.hostname)) {
        return new Response('Forbidden: upstream host is not allowed', { status: 403 });
      }
      return relay(site, target.toString(), request.headers.get('range'), url.searchParams.get('download') === '1');
    }
    return env.ASSETS.fetch(request);
  },
};
