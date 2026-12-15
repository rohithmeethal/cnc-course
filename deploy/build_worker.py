"""Bundle the site into one Cloudflare Pages _worker.js that serves every file from memory.

    node tools/build-pages.js                              # refresh the generated pages first
    python3 deploy/build_worker.py . /tmp/out/_worker.js   # run from the repository root

Text files are stored as they are and images as base64. Files that are not part of the site
(this folder, tools/, the README, dotfiles) are left out.
"""
import os, sys, json, hashlib, base64

src, out = sys.argv[1], sys.argv[2]
TEXT = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.md': 'text/markdown; charset=utf-8',
    '.svg': 'image/svg+xml; charset=utf-8', '.json': 'application/json; charset=utf-8',
}
BINARY = {'.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon'}
SKIP_DIRS = {'deploy', 'tools', 'node_modules'}
SKIP_FILES = {'README.md', 'LICENSE', '_worker.js'}

# Cloudflare Web Analytics beacon for the cnc-course Pages project (site token is public, it ships in the page).
# Change or remove it if you deploy your own copy.
BEACON = '''<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "57c3ea4fa8a142b1bbdfae1ae5de3d5c"}'></script>\n'''

files = {}
for root, dirs, names in os.walk(src):
    top = os.path.relpath(root, src) == '.'
    dirs[:] = sorted(d for d in dirs if not d.startswith('.') and not (top and d in SKIP_DIRS))
    for n in sorted(names):
        ext = os.path.splitext(n)[1].lower()
        if n.startswith('.') or (top and n in SKIP_FILES) or (ext not in TEXT and ext not in BINARY):
            continue
        p = os.path.join(root, n)
        rel = '/' + os.path.relpath(p, src).replace(os.sep, '/')
        raw = open(p, 'rb').read()
        if ext in BINARY:
            files[rel] = {'t': BINARY[ext], 'e': '"' + hashlib.sha256(raw).hexdigest()[:16] + '"', 'b': base64.b64encode(raw).decode(), 'x': 1}
            continue
        body = raw.decode('utf-8')
        if ext == '.html' and 'cloudflareinsights' not in body:
            body = body.replace('</body>', BEACON + '</body>')
        files[rel] = {'t': TEXT[ext], 'e': '"' + hashlib.sha256(body.encode()).hexdigest()[:16] + '"', 'b': body}

js = "const FILES = " + json.dumps(files, ensure_ascii=True).replace('\u2028', '\\u2028').replace('\u2029', '\\u2029') + """;
const FIRST = '/lessons/welcome';   // the first lesson lives at the site root
function bytes(b64) { const s = atob(b64), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
export default {
  async fetch(request) {
    const url = new URL(request.url);
    let path;
    try { path = decodeURIComponent(url.pathname); } catch (e) { path = url.pathname; }
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
    if (path === FIRST || path === FIRST + '/' || path === '/index' || path === '/index.html') return Response.redirect(url.origin + '/' + url.search, 301);
    if (path.endsWith('/index.html')) return Response.redirect(url.origin + path.slice(0, -10) + url.search, 301);
    if (!path.endsWith('/') && !FILES[path] && FILES[path + '/index.html']) return Response.redirect(url.origin + path + '/' + url.search, 301);
    let name = path.endsWith('/') ? path + 'index.html' : path;
    // An agent that asks for Markdown gets the Markdown copy of a lesson page.
    const page = FILES[name] && name.endsWith('/index.html');
    if (page && /text\\/markdown/i.test(request.headers.get('accept') || '')) {
      const md = name === '/index.html' ? '/llms.txt' : name.slice(0, -11) + '.md';
      if (FILES[md]) name = md;
    }
    const f = FILES[name];
    if (!f) return new Response('Not found. The list of lessons is at ' + url.origin + '/ and, as plain text, at ' + url.origin + '/llms.txt\\n', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    const headers = { 'content-type': f.t, 'etag': f.e, 'cache-control': 'public, max-age=300', 'x-content-type-options': 'nosniff' };
    if (page) headers['vary'] = 'Accept';
    if (/\\.(md|txt|xml)$/.test(name)) headers['access-control-allow-origin'] = '*';
    // Only the real domain should be indexed, not the pages.dev copies of it.
    if (url.hostname.endsWith('.pages.dev')) headers['x-robots-tag'] = 'noindex';
    if (request.headers.get('if-none-match') === f.e) return new Response(null, { status: 304, headers });
    return new Response(request.method === 'HEAD' ? null : (f.x ? bytes(f.b) : f.b), { headers });
  }
};
"""
os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
open(out, 'w', encoding='utf-8').write(js)
print(len(files), 'files', len(js), 'bytes')
