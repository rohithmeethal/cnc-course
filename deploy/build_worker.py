import os, sys, json, hashlib
src, out = sys.argv[1], sys.argv[2]
types = {'.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8'}
files = {}
# Cloudflare Web Analytics beacon for the cnc-course Pages project (site token is public, it ships in the page)
BEACON = '''<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "57c3ea4fa8a142b1bbdfae1ae5de3d5c"}'></script>\n'''
for root, _, names in os.walk(src):
    for n in names:
        p = os.path.join(root, n)
        rel = '/' + os.path.relpath(p, src).replace(os.sep, '/')
        body = open(p, encoding='utf-8').read()
        if rel == '/index.html' and 'cloudflareinsights' not in body:
            body = body.replace('</body>', BEACON + '</body>')
        files[rel] = {'t': types[os.path.splitext(n)[1]], 'e': '"' + hashlib.sha256(body.encode()).hexdigest()[:16] + '"', 'b': body}
js = "const FILES = " + json.dumps(files, ensure_ascii=True).replace('\u2028','\\u2028').replace('\u2029','\\u2029') + """;
export default {
  async fetch(request) {
    const url = new URL(request.url);
    let path = decodeURIComponent(url.pathname);
    if (path === '/' || path === '') path = '/index.html';
    if (path === '/index') path = '/index.html';
    const f = FILES[path];
    if (!f) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405 });
    const headers = { 'content-type': f.t, 'etag': f.e, 'cache-control': 'public, max-age=300', 'x-content-type-options': 'nosniff' };
    if (request.headers.get('if-none-match') === f.e) return new Response(null, { status: 304, headers });
    return new Response(request.method === 'HEAD' ? null : f.b, { headers });
  }
};
"""
open(out, 'w', encoding='utf-8').write(js)
print(len(files), 'files', len(js), 'bytes')
