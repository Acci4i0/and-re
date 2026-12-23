"""Anteprima locale: come http.server, ma serve anche gli .html senza estensione
(/work/fase -> work/fase.html), che e' quello che fa GitHub Pages online.

    python3 tools/anteprima.py [porta] [cartella]
"""
import os
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class Pagine(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        p = super().translate_path(path)
        return p + ".html" if not os.path.exists(p) and os.path.isfile(p + ".html") else p


if __name__ == "__main__":
    porta = int(sys.argv[1]) if len(sys.argv) > 1 else 8777
    radice = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
    ThreadingHTTPServer(("127.0.0.1", porta), partial(Pagine, directory=radice)).serve_forever()
