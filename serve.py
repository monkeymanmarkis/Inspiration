#!/usr/bin/env python3
"""Tiny static server for the Inspiration library.

    python3 serve.py            # serves on http://localhost:8010
    python3 serve.py 3000       # ...or any port you like

No dependencies. Ctrl-C to stop.
"""
import sys
import http.server
import socketserver

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8010


class Handler(http.server.SimpleHTTPRequestHandler):
    # Don't cache during local dev so edits show up on refresh.
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *args):
        pass


with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Inspiration library → http://localhost:{PORT}")
    print("Ctrl-C to stop.")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nbye.")
