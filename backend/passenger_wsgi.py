"""cPanel Phusion Passenger WSGI entrypoint for FastAPI."""
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from a2wsgi import ASGIMiddleware
from backend.main import app as asgi_app

_raw_wsgi = ASGIMiddleware(asgi_app)


def application(environ, start_response):
    # When cPanel mounts the Python app at /api, Passenger strips /api into SCRIPT_NAME.
    # Re-attach /api to PATH_INFO so FastAPI's /api/* routes match cleanly.
    script_name = environ.get("SCRIPT_NAME", "")
    path_info = environ.get("PATH_INFO", "")
    if script_name.rstrip("/") == "/api" and not path_info.startswith("/api"):
        environ["PATH_INFO"] = "/api" + (path_info if path_info.startswith("/") else "/" + path_info)
        environ["SCRIPT_NAME"] = ""
    return _raw_wsgi(environ, start_response)
