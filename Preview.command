#!/bin/zsh
set -e
cd "${0:A:h}"
python3 - <<'PY'
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
import webbrowser
with ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory='dist')) as server:
    webbrowser.open(f'http://127.0.0.1:{server.server_port}/')
    server.serve_forever()
PY
