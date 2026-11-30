# Kullanım: python3 kontrol/hiz/gzsunucu.py <dist-klasörü> <port>   (Lighthouse ölçümü için GitHub Pages benzeri sunucu)
# GitHub Pages benzeri: gzip (metin), Cache-Control max-age=600, eksikte 404.html
import http.server, functools, gzip, pathlib, sys, io
D = pathlib.Path(sys.argv[1]).resolve(); PORT = int(sys.argv[2])
METIN = (".html", ".css", ".js", ".json", ".xml", ".txt", ".svg", ".webmanifest")
class H(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        p = pathlib.Path(self.translate_path(self.path))
        if p.is_dir(): p = p / "index.html"
        if not p.exists():
            p = D / "404.html"; code = 404
        else: code = 200
        b = p.read_bytes(); ctype = self.guess_type(str(p))
        gz = p.suffix in METIN and "gzip" in self.headers.get("Accept-Encoding", "")
        if gz: b = gzip.compress(b, 6)
        self.send_response(code); self.send_header("Content-Type", ctype)
        if gz: self.send_header("Content-Encoding", "gzip")
        self.send_header("Content-Length", str(len(b))); self.send_header("Cache-Control", "max-age=600"); self.end_headers()
        return io.BytesIO(b)
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(("", PORT), functools.partial(H, directory=str(D))).serve_forever()
