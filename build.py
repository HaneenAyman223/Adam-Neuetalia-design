#!/usr/bin/env python3
"""Joins assets/{art,store,pages,main}.js into assets/app.js. With an output path, also writes a one-file preview."""
import base64, pathlib, re, sys
root = pathlib.Path(__file__).parent
a = root / 'assets'
js = '\n'.join((a / f'{n}.js').read_text() for n in ('art', 'store', 'pages', 'main'))
(a / 'app.js').write_text(js)
if len(sys.argv) > 1:
    uri = lambda p, m: f'data:{m};base64,' + base64.b64encode(p.read_bytes()).decode()
    css = re.sub(r'url\(fonts/([\w-]+\.woff2)\)', lambda m: f'url({uri(a / "fonts" / m[1], "font/woff2")})', (a / 'app.css').read_text())
    h = (root / 'customer.html').read_text()
    h = re.sub(r'<link rel="preload"[^>]*>\n', '', h)
    h = h.replace('<link rel="stylesheet" href="assets/app.css">', f'<style>{css}</style>')
    h = h.replace('<script src="assets/app.js"></script>', f'<script>window.LOGO="{uri(a / "logo-light.webp", "image/webp")}";\n{js}</script>')
    pathlib.Path(sys.argv[1]).write_text(h)
