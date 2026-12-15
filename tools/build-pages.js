#!/usr/bin/env node
/* Writes the pages that make the course readable by search engines and AI agents.

   Run it after changing any lesson, the glossary or index.html:

       node tools/build-pages.js           write the files
       node tools/build-pages.js --check   exit with an error if the files are out of date

   It has no dependencies. It loads the lesson files the same way the browser does, then writes:

       index.html                 the first lesson, filled in between the <!--page:...--> markers
       lessons/<id>/index.html    one page per lesson, with its own title, description and metadata
       lessons/<id>.md            the same lesson as plain Markdown
       llms.txt, llms-full.txt    an index and a single-file copy of the course for AI agents
       sitemap.xml, robots.txt

   Change SITE below if you host your own copy. */
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');

var SITE = 'https://cnc.rohu.in';
var REPO = 'https://github.com/rohithmeethal/cnc-course';
var AUTHOR = { '@type': 'Person', name: 'Rohith', url: 'https://github.com/rohithmeethal' };
var DESC = 'A free, interactive, beginner-to-advanced course on building, using and maintaining a DIY CNC router, written around the HTMCNC 3DP MK2 with a 1220 × 1220 mm work area. It has 3D models you can turn, simulators for ball screws, steppers and homing, a G-code viewer, calculators and quizzes.';
var LESSON_FILES = ['l-basics', 'l-mech', 'l-elec', 'l-cut', 'l-build', 'l-adv'];
var LEVEL = { basic: ['Basics', 'Beginner'], core: ['Core', 'Intermediate'], adv: ['Advanced', 'Advanced'] };

var ROOT = path.join(__dirname, '..');
function read(f) { return fs.readFileSync(path.join(ROOT, f), 'utf8'); }

/* ---------- load the course the way the browser does ---------- */
var box = { window: {}, location: { pathname: '/', hash: '' }, localStorage: { getItem: function () { return null; }, setItem: function () {} }, console: console };
vm.createContext(box);
/* w-adv and w-ref are loaded for the checklist, fault and maintenance lists they keep on CNC. */
['core', 'gloss', 'w-adv', 'w-ref'].concat(LESSON_FILES).forEach(function (f) { vm.runInContext(read('js/' + f + '.js'), box, { filename: f + '.js' }); });
var CNC = box.CNC, lessons = CNC.lessons, N = lessons.length;
function partOf(i) { var n = ''; CNC.parts.forEach(function (p) { if (p.from <= i) n = p.name; }); return n; }

/* Titles of the interactive parts, read from the widget files, for the no-JavaScript text. */
var WIDGET = {}, DETAIL = {};
(read('index.html').match(/src="js\/[^"]+"/g) || []).forEach(function (tag) {
  var src = read(tag.slice(5, -1)), re = /^W\('([^']+)'/gm, m, marks = [], STR = "'((?:[^'\\\\]|\\\\.)*)'";
  while ((m = re.exec(src))) marks.push([m[1], m.index]);
  marks.forEach(function (w, k) {
    var t = new RegExp('\\b(?:frame|stage3d)\\(\\s*\\w+,\\s*' + STR + '(?:,\\s*' + STR + ')?').exec(src.slice(w[1], k + 1 < marks.length ? marks[k + 1][1] : src.length));
    if (t) WIDGET[w[0]] = [t[1].replace(/\\'/g, "'"), (t[2] || '').replace(/\\'/g, "'")]; else delete WIDGET[w[0]];
  });
  re = new RegExp('(\\w+):\\s*\\{\\s*title:\\s*' + STR + ',\\s*sub:\\s*' + STR, 'g');
  while ((m = re.exec(src))) DETAIL[m[1]] = [m[2].replace(/\\'/g, "'"), m[3].replace(/\\'/g, "'")];
});

/* ---------- small helpers ---------- */
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function decode(s) { return s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'); }
function plain(html) { return decode(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim(); }
function rel(id) { return id === lessons[0].id ? '' : 'lessons/' + id + '/'; }          /* path from the site root */
function abs(id) { return SITE + '/' + rel(id); }
function title(i) { return box.pageTitle(i); }
function desc(i) { return i === 0 ? DESC : plain(lessons[i].lede); }
var DIAGRAM = { 'xsec:ybase': 'Cross-section of one Y base beam, to scale', 'xsec:gantry': 'Cross-section of the gantry I-beam, to scale' };
function stop(s) { return /[.?!]$/.test(s) ? s : s + '.'; }
function widgetText(name, attrs) {
  var dt = /data-title="([^"]*)"/.exec(attrs || ''), mode = /data-mode="([^"]*)"/.exec(attrs || ''), w = WIDGET[name] || mode && DETAIL[mode[1]] || [];
  var d = mode && DIAGRAM[name + ':' + mode[1]]; if (d) return 'Diagram: ' + d + '.';
  var t = dt ? dt[1] : w[0], sub = dt ? '' : w[1];
  return 'Interactive' + (t ? ': ' + stop(t) + (sub ? ' ' + stop(sub) : '') : ' part.');
}
/* The text that lives inside a widget and is worth reading without it: checklists, faults, maintenance jobs. */
function widgetData(name, attrs) {
  var set = /data-set="([^"]*)"/.exec(attrs || ''), li = function (x) { return '<li>' + x + '</li>'; };
  if (name === 'checklist' && set && CNC.CHECKS && CNC.CHECKS[set[1]]) return '<ul>' + CNC.CHECKS[set[1]].map(li).join('') + '</ul>';
  if (name === 'trouble' && CNC.FAULTS) return Object.keys(CNC.FAULTS).map(function (k) { return '<h3>' + k + '</h3><ol>' + CNC.FAULTS[k].map(li).join('') + '</ol>'; }).join('');
  if (name === 'maint' && CNC.MAINT) return Object.keys(CNC.MAINT).map(function (k) { var m = CNC.MAINT[k]; return '<h3>' + m[0] + '</h3><ul>' + m[2].map(function (j) { return '<li><b>' + j[0] + '.</b> ' + j[1] + '</li>'; }).join('') + '</ul>'; }).join('');
  return '';
}

/* ---------- static HTML for one lesson (mirrors show() in js/core.js) ---------- */
function bodyHtml(i, up) {
  var l = lessons[i];
  return l.html
    .replace(/href="#([a-z0-9-]+)"/g, function (m, id) { return box.hasLesson(id) ? 'href="' + (up + rel(id) || './') + '"' : m; })
    .replace(/<div data-w="([^"]+)"([^>]*)><\/div>/g, function (m, name, attrs) {
      if (name === 'glossary') return '<dl class="gloss">' + CNC.GLOSS.map(function (g) { return '<dt>' + g[0] + '</dt><dd>' + g[1] + '</dd>'; }).join('') + '</dl>';
      return '<div data-w="' + name + '"' + attrs + '><p class="cap">' + esc(widgetText(name, attrs)) + ' It appears when the page has loaded.</p>' + widgetData(name, attrs) + '</div>';
    });
}
function mainHtml(i, up) {
  var l = lessons[i], prev = lessons[i - 1], next = lessons[i + 1], h = '';
  h += '<article class="lesson"><div class="eyebrow"><span>' + partOf(i) + ' · Lesson ' + (i + 1) + ' of ' + N + '</span><span class="chip ' + l.level + '">' + LEVEL[l.level][0] + '</span><span>' + l.mins + ' min</span></div>';
  h += '<h1>' + l.title + '</h1><p class="lede">' + l.lede + '</p>' + bodyHtml(i, up);
  if (l.quiz) {
    h += '<section class="quiz"><h2>Check yourself</h2>';
    l.quiz.forEach(function (q, qi) {
      h += '<div class="q"><p>' + (qi + 1) + '. ' + q.q + '</p><ul>' + q.a.map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ul><p class="why">Answer: ' + q.a[q.c] + '. ' + q.why + '</p></div>';
    });
    h += '</section>';
  }
  h += '<div class="lnav">' + (prev ? '<a href="' + (up + rel(prev.id) || './') + '">Back: ' + prev.title + '</a>' : '<span></span>') + (next ? '<a class="next" href="' + up + rel(next.id) + '">Next: ' + next.title + '</a>' : '') + '</div></article>';
  return h;
}
function navHtml(cur, up) {
  var h = '';
  lessons.forEach(function (l, i) {
    CNC.parts.forEach(function (p) { if (p.from === i) h += '<h2>' + p.name + '</h2>'; });
    h += '<a href="' + (up + rel(l.id) || './') + '"' + (i === cur ? ' class="on" aria-current="page"' : '') + '><span class="n">' + (i + 1) + '</span><span>' + l.title + '</span><span class="ck"></span></a>';
  });
  return h;
}

/* ---------- head: title, description, social cards, structured data ---------- */
function iso(mins) { return 'PT' + (mins >= 60 ? Math.floor(mins / 60) + 'H' : '') + (mins % 60 ? (mins % 60) + 'M' : ''); }
function jsonLd(i) {
  var course = { '@type': 'Course', '@id': SITE + '/#course', name: CNC.site.name, url: SITE + '/' }, g;
  if (i === 0) {
    var total = lessons.reduce(function (s, l) { return s + l.mins; }, 0);
    Object.assign(course, {
      description: DESC, inLanguage: 'en', isAccessibleForFree: true, educationalLevel: 'Beginner', image: SITE + '/og.png',
      license: REPO + '/blob/main/LICENSE', provider: AUTHOR, author: AUTHOR,
      about: ['CNC router', 'DIY CNC machine', 'HTMCNC 3DP MK2', 'G-code', 'Ball screws', 'Stepper motors', 'grblHAL', 'FluidNC'],
      teaches: CNC.parts.map(function (p, k) { var to = (CNC.parts[k + 1] || { from: N }).from; return p.name + ': ' + lessons.slice(p.from, to).map(function (l) { return l.title; }).join('; '); }),
      offers: { '@type': 'Offer', category: 'Free', price: 0, priceCurrency: 'INR', url: SITE + '/' },
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: iso(total) },
      hasPart: lessons.map(function (l, k) { return { '@type': 'LearningResource', position: k + 1, name: l.title, url: abs(l.id), timeRequired: iso(l.mins), learningResourceType: 'Lesson' }; })
    });
    g = [{ '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: CNC.site.name, inLanguage: 'en' }, course];
  } else {
    var l = lessons[i];
    g = [
      { '@type': 'LearningResource', '@id': abs(l.id) + '#lesson', name: l.title, description: desc(i), url: abs(l.id), learningResourceType: 'Lesson', position: i + 1,
        timeRequired: iso(l.mins), educationalLevel: LEVEL[l.level][1], inLanguage: 'en', isAccessibleForFree: true, image: SITE + '/og.png', author: AUTHOR, isPartOf: course,
        encoding: { '@type': 'MediaObject', encodingFormat: 'text/markdown', contentUrl: SITE + '/lessons/' + l.id + '.md' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: CNC.site.name, item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: l.title, item: abs(l.id) }] }
    ];
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': g }).replace(/</g, '\\u003c');
}
function headHtml(i) {
  var l = lessons[i], t = esc(title(i)), d = esc(desc(i)), u = abs(l.id);
  return [
    '<title>' + t + '</title>',
    '<meta name="description" content="' + d + '">',
    '<link rel="canonical" href="' + u + '">',
    '<link rel="alternate" type="text/markdown" href="' + SITE + '/lessons/' + l.id + '.md" title="This lesson as Markdown">',
    '<meta property="og:type" content="' + (i ? 'article' : 'website') + '">',
    '<meta property="og:site_name" content="' + esc(CNC.site.name) + '">',
    '<meta property="og:title" content="' + esc(i ? l.title : CNC.site.name) + '">',
    '<meta property="og:description" content="' + d + '">',
    '<meta property="og:url" content="' + u + '">',
    '<meta property="og:image" content="' + SITE + '/og.png">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    i ? '' : '<meta name="claude:search" content="' + esc(DESC) + ' Sidebar of lessons on the left, lesson content on the right, light and dark themes.">',
    '<script type="application/ld+json">' + jsonLd(i) + '</script>'
  ].filter(Boolean).join('\n');
}

/* ---------- pages from the index.html template ---------- */
function fill(tpl, name, html) {
  var a = '<!--page:' + name + '-->', b = '<!--/page:' + name + '-->', x = tpl.indexOf(a), y = tpl.indexOf(b);
  if (x < 0 || y < x) throw new Error('index.html has lost its ' + a + ' marker');
  return tpl.slice(0, x + a.length) + (name === 'head' ? '\n' + html + '\n' : html) + tpl.slice(y);
}
function page(tpl, i) {
  var up = i ? '../../' : '', h = tpl;
  if (i) h = h.replace('href="course.css"', 'href="' + up + 'course.css"').replace('href="favicon.svg"', 'href="' + up + 'favicon.svg"').replace(/src="js\//g, 'src="' + up + 'js/').replace('<a class="brand" href="./">', '<a class="brand" href="' + up + '">');
  h = fill(h, 'head', headHtml(i));
  h = fill(h, 'nav', navHtml(i, up));
  return fill(h, 'main', mainHtml(i, up));
}

/* ---------- HTML to Markdown, for the small set of tags the lessons use ---------- */
var VOID = { br: 1, hr: 1, img: 1, input: 1 }, INLINE = { b: 1, strong: 1, i: 1, em: 1, code: 1, a: 1, span: 1, sub: 1, sup: 1, br: 1 };
function parse(html) {
  var rootNode = { tag: 'root', attrs: '', kids: [] }, stack = [rootNode], re = /<!--[\s\S]*?-->|<\/([a-zA-Z0-9]+)\s*>|<([a-zA-Z0-9]+)((?:"[^"]*"|'[^']*'|[^>"'])*)>|([^<]+)/g, m, used = 0;
  while ((m = re.exec(html))) {
    used += m[0].length;
    var top = stack[stack.length - 1];
    if (m[4] != null) top.kids.push({ text: m[4] });
    else if (m[2]) { var n = { tag: m[2].toLowerCase(), attrs: m[3] || '', kids: [] }; top.kids.push(n); if (!VOID[n.tag] && !/\/\s*$/.test(n.attrs)) stack.push(n); }
    else if (m[1]) { var t = m[1].toLowerCase(); for (var k = stack.length - 1; k > 0; k--) if (stack[k].tag === t) { stack.length = k; break; } }
  }
  if (used !== html.length) throw new Error('Could not read some lesson HTML (a stray "<" in the text?)');
  return rootNode;
}
function attr(n, k) { var m = new RegExp('\\b' + k + '="([^"]*)"').exec(n.attrs); return m ? decode(m[1]) : ''; }
function cls(n, c) { return (' ' + attr(n, 'class') + ' ').indexOf(' ' + c + ' ') >= 0; }
function textOf(n) { return n.text != null ? decode(n.text) : n.kids.map(textOf).join(''); }
function mdUrl(h) { var id = h.charAt(0) === '#' ? h.slice(1) : ''; return id && box.hasLesson(id) ? SITE + '/lessons/' + id + '.md' : h; }
function inl(nodes) {
  return nodes.map(function (n) {
    if (n.text != null) return decode(n.text).replace(/\s+/g, ' ').replace(/([*_`\\])/g, '\\$1');
    var s = inl(n.kids), t = s.trim(), pad = function (w) { return t ? (/^\s/.test(s) ? ' ' : '') + w + t + w + (/\s$/.test(s) ? ' ' : '') : ''; };
    if (n.tag === 'b' || n.tag === 'strong') return pad('**');
    if (n.tag === 'i' || n.tag === 'em') return pad('*');
    if (n.tag === 'code') return '`' + textOf(n).trim() + '`';
    if (n.tag === 'a') return '[' + t + '](' + mdUrl(attr(n, 'href')) + ')';
    if (n.tag === 'br') return ' ';
    if (n.tag === 'svg') return '';
    return s;
  }).join('');
}
function quote(s) { return s.split('\n').map(function (x) { return x ? '> ' + x : '>'; }).join('\n'); }
function indent(s) { return s.split('\n').map(function (x) { return x ? '  ' + x : x; }).join('\n'); }
function blocks(nodes) {
  var out = [], buf = [];
  function flush() { var s = inl(buf).trim(); buf = []; if (s) out.push(s); }
  nodes.forEach(function (n) {
    if (n.text != null || INLINE[n.tag] && !cls(n, 'card')) { buf.push(n); return; }
    flush();
    var t = n.tag, s = '';
    if (/^h[1-6]$/.test(t)) s = '#'.repeat(Math.min(6, +t[1] + 0)) + ' ' + inl(n.kids).trim();
    else if (t === 'p') { s = inl(n.kids).trim(); if (s && cls(n, 'cap')) s = '*' + s + '*'; }
    else if (t === 'ul' || t === 'ol') s = list(n);
    else if (t === 'table') s = table(n);
    else if (t === 'svg') s = '';
    else if (t === 'figure') {
      var svg = n.kids.filter(function (k) { return k.tag === 'svg'; })[0], cap = n.kids.filter(function (k) { return k.tag === 'figcaption'; })[0];
      s = '*Figure: ' + [svg ? attr(svg, 'aria-label') : '', cap ? inl(cap.kids).trim() : ''].filter(Boolean).map(function (x) { return x.replace(/\.?$/, '.'); }).join(' ') + '*';
    }
    else if (t === 'a' && cls(n, 'card')) {
      var h3 = n.kids.filter(function (k) { return k.tag === 'h3'; })[0], p = n.kids.filter(function (k) { return k.tag === 'p'; })[0];
      s = '- [' + (h3 ? inl(h3.kids).trim() : '') + '](' + mdUrl(attr(n, 'href')) + ')' + (p ? ': ' + inl(p.kids).trim() : '');
    }
    else if (t === 'div' && attr(n, 'data-w')) {
      var name = attr(n, 'data-w');
      if (name === 'glossary') s = CNC.GLOSS.map(function (g) { return '- **' + g[0] + '**: ' + inl(parse(g[1]).kids).trim(); }).join('\n');
      else { var data = widgetData(name, n.attrs); s = '> On the web page: ' + widgetText(name, n.attrs).replace(/([*_`\\])/g, '\\$1') + (data ? '\n\n' + blocks(parse(data).kids) : ''); }
    }
    else if (t === 'div' && (cls(n, 'note') || cls(n, 'take'))) s = quote(blocks(n.kids));
    else if (t === 'div' && cls(n, 'cards')) s = blocks(n.kids).replace(/\n\n(?=- )/g, '\n');
    else s = blocks(n.kids);
    if (s) out.push(s);
  });
  flush();
  return out.join('\n\n');
}
function list(n) {
  var k = 0, ol = n.tag === 'ol';
  return n.kids.filter(function (c) { return c.tag === 'li'; }).map(function (li) {
    var body = blocks(li.kids).split('\n\n'), mark = ol ? (++k) + '. ' : '- ';
    return mark + body[0] + body.slice(1).map(function (b) { return '\n' + indent(b); }).join('');
  }).join('\n');
}
function table(n) {
  var rows = [];
  (function walk(x) { x.kids.forEach(function (c) { if (c.tag === 'tr') rows.push({ head: x.tag === 'thead', cells: c.kids.filter(function (d) { return d.tag === 'td' || d.tag === 'th'; }).map(function (d) { return blocks(d.kids).replace(/\n+/g, ' ').replace(/\|/g, '\\|'); }) }); else if (c.kids) walk(c); }); })(n);
  if (!rows.length) return '';
  var w = Math.max.apply(null, rows.map(function (r) { return r.cells.length; }));
  if (!rows[0].head) rows.unshift({ head: true, cells: [] });
  function line(c) { var a = c.slice(); while (a.length < w) a.push(''); return '| ' + a.join(' | ') + ' |'; }
  return [line(rows[0].cells), line(Array(w).fill('---'))].concat(rows.slice(1).map(function (r) { return line(r.cells); })).join('\n');
}
function lessonMd(i, full) {
  var l = lessons[i], prev = lessons[i - 1], next = lessons[i + 1], H = full ? '##' : '#', md = '';
  md += H + ' ' + plain(l.title) + '\n\n';
  md += (full ? '' : 'Part of [' + CNC.site.name + '](' + SITE + '/llms.txt). ') + partOf(i) + ', lesson ' + (i + 1) + ' of ' + N + '. Level: ' + LEVEL[l.level][0].toLowerCase() + '. About ' + l.mins + ' minutes. Interactive version: ' + abs(l.id) + '\n\n';
  md += inl(parse(l.lede).kids).trim() + '\n\n';
  var body = blocks(parse(l.html).kids);
  if (full) body = body.replace(/^(#{1,5}) /gm, '#$1 ');
  md += body + '\n';
  if (l.quiz) {
    md += '\n' + H + '# Check yourself\n\n';
    l.quiz.forEach(function (q, qi) {
      md += (qi + 1) + '. ' + inl(parse(q.q).kids).trim() + '\n' + q.a.map(function (a, ai) { return '   - ' + 'abcdef'[ai] + ') ' + inl(parse(a).kids).trim(); }).join('\n') + '\n\n   Answer: ' + 'abcdef'[q.c] + '. ' + inl(parse(q.why).kids).trim() + '\n\n';
    });
  }
  if (!full) md += '\n---\n\n' + [prev ? 'Previous: [' + plain(prev.title) + '](' + SITE + '/lessons/' + prev.id + '.md)' : '', next ? 'Next: [' + plain(next.title) + '](' + SITE + '/lessons/' + next.id + '.md)' : '', 'All lessons: [llms.txt](' + SITE + '/llms.txt)'].filter(Boolean).join(' · ') + '\n';
  return md.replace(/\n{3,}/g, '\n\n');
}

/* ---------- llms.txt, sitemap, robots ---------- */
function llmsTxt() {
  var s = '# ' + CNC.site.name + '\n\n> ' + DESC + '\n\n';
  s += 'The course has ' + N + ' lessons in ' + CNC.parts.length + ' parts and is free to read and reuse under the MIT licence. Each lesson below links to a plain Markdown copy. The interactive version of a lesson is at ' + SITE + '/lessons/<id>/ and the whole course in one file is at ' + SITE + '/llms-full.txt.\n\n';
  s += 'Machine assumptions used throughout: SFU1605 ball screws (5 mm per turn), HGR15 linear rails, NEMA 23 steppers at 1/8 microstepping (320 steps per mm), a 36 V 10 A supply with DM542 drivers, grblHAL or FluidNC firmware, and a 65 mm spindle mount. Prices in rupees are rough ranges, not quotes.\n';
  CNC.parts.forEach(function (p, k) {
    s += '\n## ' + p.name + '\n\n';
    for (var i = p.from; i < (CNC.parts[k + 1] || { from: N }).from; i++) s += '- [' + plain(lessons[i].title) + '](' + SITE + '/lessons/' + lessons[i].id + '.md): ' + plain(lessons[i].lede) + '\n';
  });
  s += '\n## Optional\n\n- [Whole course in one file](' + SITE + '/llms-full.txt): every lesson, in order\n- [Source code](' + REPO + '): plain HTML, CSS and JavaScript, open to contributions\n- [Original HTMCNC design](https://howtomechatronics.com/cnc/diy-3d-printed-cnc-machine-can-cut-metal-complete-build-htmcnc/): the machine by How To Mechatronics that this independent course is written around\n';
  return s;
}
function llmsFull() {
  var s = '# ' + CNC.site.name + '\n\n> ' + DESC + '\n\nSource: ' + SITE + '/ · Licence: MIT · Index: ' + SITE + '/llms.txt\n';
  lessons.forEach(function (l, i) {
    CNC.parts.forEach(function (p) { if (p.from === i) s += '\n---\n\n# Part: ' + p.name + '\n'; });
    s += '\n' + lessonMd(i, true);
  });
  return s.replace(/\n{3,}/g, '\n\n');
}
function sitemap() {
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + lessons.map(function (l) { return '  <url><loc>' + abs(l.id) + '</loc></url>\n'; }).join('') + '</urlset>\n';
}
function robots() {
  var bots = ['Googlebot', 'Bingbot', 'DuckDuckBot', 'Applebot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Amazonbot', 'meta-externalagent', 'CCBot'];
  return '# Everyone is welcome to crawl, index and quote this course, AI crawlers and assistants included.\n# Plain-text copies for AI agents: ' + SITE + '/llms.txt\n\nUser-agent: *\nAllow: /\n\n' + bots.map(function (b) { return 'User-agent: ' + b + '\n'; }).join('') + 'Allow: /\n\nSitemap: ' + SITE + '/sitemap.xml\n';
}

/* ---------- write or check ---------- */
var tpl = read('index.html'), out = {};
lessons.forEach(function (l, i) {
  out[i ? 'lessons/' + l.id + '/index.html' : 'index.html'] = page(tpl, i);
  out['lessons/' + l.id + '.md'] = lessonMd(i);
});
out['llms.txt'] = llmsTxt(); out['llms-full.txt'] = llmsFull(); out['sitemap.xml'] = sitemap(); out['robots.txt'] = robots();

var check = process.argv.indexOf('--check') >= 0, stale = [];
Object.keys(out).forEach(function (f) {
  var p = path.join(ROOT, f), old = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
  if (old === out[f]) return;
  stale.push(f);
  if (!check) { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, out[f]); }
});
/* Lesson pages left over from a lesson that no longer exists. */
var dir = path.join(ROOT, 'lessons');
if (fs.existsSync(dir)) fs.readdirSync(dir).forEach(function (f) {
  var id = f.replace(/\.md$/, '');
  if (box.hasLesson(id)) return;
  stale.push('lessons/' + f + ' (no such lesson)');
  if (!check) fs.rmSync(path.join(dir, f), { recursive: true });
});
var missing = []; lessons.forEach(function (l) { (l.html.match(/data-w="([^"]+)"/g) || []).forEach(function (m) { var n = m.slice(8, -1); if (!/^(glossary|checklist|m3d-detail|xsec)$/.test(n) && !WIDGET[n] && missing.indexOf(n) < 0) missing.push(n); }); });
if (missing.length) console.log('No title found for: ' + missing.join(', '));
if (check && stale.length) { console.error('Out of date, run "node tools/build-pages.js":\n  ' + stale.join('\n  ')); process.exit(1); }
console.log(check ? 'Pages are up to date.' : N + ' lessons, ' + stale.length + ' file(s) written.');
