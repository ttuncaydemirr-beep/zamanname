#!/usr/bin/env python3
"""dist/ için yerel sunucu: python3 -m http.server ile aynı, tek fark eksik adreste GitHub Pages gibi 404.html döndürmesi.
Kullanım: python3 kontrol/adim3/sunucu.py [port]"""
import http.server, functools, pathlib, sys
DIST = pathlib.Path(__file__).resolve().parents[2] / "dist"
class H(http.server.SimpleHTTPRequestHandler):
    def send_error(self, code, message=None, explain=None):
        if code == 404 and (DIST / "404.html").exists():
            body = (DIST / "404.html").read_bytes()
            self.send_response(404); self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body))); self.end_headers(); self.wfile.write(body); return
        super().send_error(code, message, explain)
    def log_message(self, *a): pass
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
http.server.ThreadingHTTPServer(("", port), functools.partial(H, directory=str(DIST))).serve_forever()
