#!/usr/bin/env python3
"""Lokale Vorschau für den Interconsulta-Prototyp.

Start:  python3 serve.py          (Port 8731)
        python3 serve.py 9000     (anderer Port)

Nur auf diesem Rechner erreichbar (127.0.0.1). Kein Caching, damit
Änderungen sofort sichtbar sind. Nichts wird veröffentlicht.
"""
import functools
import http.server
import os
import sys
import webbrowser

PORT = next((int(a) for a in sys.argv[1:] if a.isdigit()), 8731)
ROOT = os.path.dirname(os.path.abspath(__file__))


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        '.js': 'text/javascript',
        '.woff2': 'font/woff2',
    }

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_message(self, fmt, *args):
        pass


if __name__ == '__main__':
    handler = functools.partial(NoCacheHandler, directory=ROOT)
    with http.server.ThreadingHTTPServer(('127.0.0.1', PORT), handler) as httpd:
        url = f'http://127.0.0.1:{PORT}/'
        print(f'Vorschau läuft: {url}  (Beenden mit Ctrl+C)')
        if '--no-open' not in sys.argv:
            webbrowser.open(url)
        httpd.serve_forever()
