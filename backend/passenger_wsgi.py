"""cPanel Phusion Passenger WSGI entrypoint for FastAPI."""
import os
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from a2wsgi import ASGIMiddleware
from backend.main import app as asgi_app

# If cPanel mounts the app at /api, strip prefix if needed via root_path or middleware
application = ASGIMiddleware(asgi_app)
