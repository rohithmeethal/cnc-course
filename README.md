# CNC router course for the HTMCNC MK2

An interactive, beginner-to-advanced course on building, using and maintaining a DIY CNC router. It is written around the HTMCNC 3DP MK2 with a 1220 × 1220 mm work area, but most of it applies to any ball-screw, linear-rail gantry router.

**Live course: <https://cnc.rohu.in>**

The course has 32 lessons in 6 parts. Almost every lesson has something to play with: a 3D model of the whole machine, 3D benches for ball screws, rails, steppers, driver switches, backlash, racking, homing, setting zero, collets and tool changing, a G-code simulator that carves a 3D board, a wiring map, calculators and quizzes. Jargon is explained on first use, and dotted words open a short definition when tapped.

Every lesson has its own address, for example <https://cnc.rohu.in/lessons/ballscrews/>, and a plain Markdown copy at <https://cnc.rohu.in/lessons/ballscrews.md>. AI agents can start from <https://cnc.rohu.in/llms.txt>.

## Run it locally

The course is a plain static site with nothing to install.

```bash
git clone https://github.com/rohithmeethal/cnc-course.git
cd cnc-course
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Any static file server works, for example `npx serve` or `php -S localhost:8000`.

You need an internet connection the first time, because three.js (r128) and the fonts load from public CDNs.

## How the code is laid out

| File | What it holds |
| --- | --- |
| `index.html` | Page shell and the first lesson. Loads the scripts in order; the order matters. |
| `course.css` | All styles, with light and dark themes driven by CSS variables. |
| `js/core.js` | Router, lesson and widget registry, quizzes, progress, shared helpers. |
| `js/gloss.js` | Glossary (`CNC.GLOSS`) behind the tap-to-explain words. |
| `js/kit3d.js` | The single source of 3D parts (`CNC.kit`) and the full machine (`CNC.assemble`). `CNC.GEO` holds the machine's main dimensions, taken from the maker's published CAD model. |
| `js/model3d.js` | The main 3D machine model (`CNC.Model`), the close-up stage used by the benches (`CNC.Mini`) and the helpers every 3D widget starts from (`stage3d`, `mini3d`, `model3d`). |
| `js/w-*.js` | Interactive widgets (simulators, calculators, charts). `w-3d.js` and `w-bench.js` hold the 3D benches. |
| `js/l-*.js` | Lesson text, one file per part of the course. |
| `tools/build-pages.js` | Writes the generated files listed below. Needs Node.js, no packages. |
| `lessons/`, `llms.txt`, `llms-full.txt`, `sitemap.xml`, `robots.txt` | **Generated, do not edit by hand.** One static page and one Markdown copy per lesson, plus the files search engines and AI agents look for. |
| `og.png`, `favicon.svg` | Share picture (made from `tools/og-card.html`) and site icon. |
| `deploy/build_worker.py` | Helper that bundles the site into one Cloudflare Pages `_worker.js`. |

### Lesson pages and search engines

The lesson text lives only in `js/l-*.js`. So that search engines and AI agents can read it without running JavaScript, `tools/build-pages.js` copies each lesson into a static page at `lessons/<id>/index.html` (the first lesson goes into `index.html`, between the `<!--page:...-->` markers), with its own title, description, share tags and schema.org data. In the browser the scripts take over and switch lessons without reloading. Old links of the form `/#ballscrews` still open the right lesson.

After changing a lesson, the glossary, a checklist or `index.html`, run:

```bash
node tools/build-pages.js
```

and commit the files it changes. `node tools/build-pages.js --check` tells you whether anything is out of date. If you host your own copy, change `SITE` at the top of that script first.

A lesson is registered with `L({ id, title, level, mins, lede, html })` and places widgets with `<div data-w="widget-name"></div>`. A widget is registered with `W('widget-name', function (host) { ... })`.

## Contributing

Corrections, clearer explanations, new lessons and new simulations are all welcome.

1. Fork the repository and create a branch.
2. Make your change and check it in a browser, in both light and dark themes and on a phone-sized screen.
3. Open a pull request that says what changed and why. A screenshot helps for anything visual.

A few rules keep the course consistent:

- **Write for a complete beginner.** Do not assume a term is known. Define it on first use and add it to `js/gloss.js`.
- **Keep lesson ids stable.** Links and saved progress depend on them. Progress is stored in the browser under the key `htmcnc-course-v1`, so do not rename that key.
- **Reuse the shared 3D parts.** Add or change a part in `js/kit3d.js`, never inside a single widget, so every model shows the same detail. Take machine positions from `CNC.GEO` and do not type them in again.
- **Start a 3D widget from the helpers.** `stage3d` lays out the frame, `mini3d` builds a close-up and `model3d` the whole machine. They handle labels (one size on screen everywhere), phone screens, the missing-3D message and pausing off screen, so a widget only describes its parts.
- **Prefer 3D for anything physical.** Charts, the G-code top view, the wiring map and the calculators are 2D on purpose.
- **Keep the machine assumptions consistent**: 1/8 microstepping at 320 steps/mm, a 36 V 10 A supply with DM542 drivers, grblHAL or FluidNC, a fourth limit switch for Y auto-squaring, a 65 mm spindle mount, and a fixed tool setter as the realistic tool-change target.
- **Rebuild the lesson pages.** Run `node tools/build-pages.js` before you commit, so the static pages match the lesson text.
- **No frameworks or packages.** Plain HTML, CSS and JavaScript, with three.js r128 from the CDN.
- Prices in rupees are rough ranges, not quotes. If you update one, say where the number came from in the pull request.

Found a mistake but do not want to write code? Open an issue and name the lesson.

## Deploying

The live site runs on Cloudflare Pages. `deploy/build_worker.py` packs the site files into a single `_worker.js` that serves them from memory, with the right content type for each. Run it from the repository root:

```bash
node tools/build-pages.js
python3 deploy/build_worker.py . /tmp/out/_worker.js
```

The worker also redirects addresses without a trailing slash, answers a request for `text/markdown` on a lesson page with the Markdown copy, and tells search engines not to index the `pages.dev` copy of the site. The script adds the Cloudflare Web Analytics beacon for cnc.rohu.in to every page. Change or remove the `BEACON` line if you deploy your own copy. Because it is a static site, you can also host the files as they are on GitHub Pages, Netlify or any web server.

Deploys to cnc.rohu.in are done by the maintainer. No credentials are kept in this repository.

## Safety

A CNC router can injure you and start fires. This course is educational material written by a hobbyist, not professional engineering or electrical advice. Check anything safety-critical, especially mains wiring, against the manuals for your own parts.

## Licence

Released under the [MIT License](LICENSE). By contributing, you agree that your contribution is released under the same licence.
