#!/usr/bin/env python3
# Simple SPA static server: serves files, falls back to index.html for client-side routes.
import http.server, socketserver, os, sys
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class SPA(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        path = self.translate_path(self.path.split('?',1)[0])
        if not os.path.exists(path) or os.path.isdir(path) and not os.path.exists(os.path.join(path,'index.html')):
            self.path = '/index.html'
        return super().do_GET()

with socketserver.TCPServer(("", PORT), SPA) as httpd:
    print(f"ExamFlow prototype: http://localhost:{PORT}")
    httpd.serve_forever()
