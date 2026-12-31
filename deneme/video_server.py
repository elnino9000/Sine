"""Serve only the generated test video through an adb reverse tunnel."""
import re
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread


class Video(BaseHTTPRequestHandler):
    def do_HEAD(self):
        self.do_GET(head=True)

    def do_GET(self, head=False):
        if self.path != '/video.mp4':
            self.send_error(404)
            return
        size = Path('film.mp4').stat().st_size
        start, end = 0, size - 1
        span = self.headers.get('Range')
        if span:
            match = re.fullmatch(r'bytes=(\d+)-(\d*)', span)
            if not match:
                self.send_error(416)
                return
            start = int(match[1])
            end = min(int(match[2] or end), end)
            if not 0 <= start <= end:
                self.send_error(416)
                return
        self.send_response(206 if span else 200)
        self.send_header('Content-Type', 'video/mp4')
        self.send_header('Accept-Ranges', 'bytes')
        if span:
            self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.send_header('Content-Length', str(end-start+1))
        self.end_headers()
        if head:
            return
        with open('film.mp4', 'rb') as src:
            src.seek(start)
            while start <= end:
                chunk = src.read(min(32768, end-start+1))
                if not chunk:
                    break
                try:
                    self.wfile.write(chunk)
                except (BrokenPipeError, ConnectionResetError):
                    break
                start += len(chunk)


def serve():
    server = ThreadingHTTPServer(('127.0.0.1', 18771), Video)
    Thread(target=server.serve_forever, daemon=True).start()
    return server
