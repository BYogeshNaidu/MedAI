"""Start the local MedAI server and open the default browser when ready."""
import argparse
import errno
import os
from pathlib import Path
import socket
import sys
from threading import Event, Thread
import webbrowser

import uvicorn


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--no-browser", action="store_true")
    args = parser.parse_args()

    backend = Path(__file__).resolve().parent / "backend"
    os.chdir(backend)
    if not (backend.parent / "frontend" / "dist" / "index.html").is_file():
        parser.exit(1, "The frontend build is missing. See SETUP_WINDOWS.md.\n")

    with socket.socket() as listener:
        if hasattr(socket, "SO_EXCLUSIVEADDRUSE"):
            listener.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        try:
            listener.bind(("127.0.0.1", 8000))
        except OSError as error:
            unavailable = (errno.EADDRINUSE, errno.EACCES)
            if error.errno not in unavailable and getattr(error, "winerror", None) not in (10048, 10013):
                raise
            listener.bind(("127.0.0.1", 0))
        port = listener.getsockname()[1]
        url = f"http://127.0.0.1:{port}"
        print(f"Starting MedAI at {url}. Startup may take a minute.", flush=True)
        print("Demo login: drsmith / radiologist123. Press Ctrl+C to stop.", flush=True)
        server = uvicorn.Server(
            uvicorn.Config("app.main:app", host="127.0.0.1", port=port)
        )
        # Uvicorn imports app.main by name from the backend directory.
        sys.path.insert(0, str(backend))

        finished = Event()

        def open_when_ready() -> None:
            while not finished.wait(0.2):
                if server.started:
                    webbrowser.open(url)
                    return

        if not args.no_browser:
            Thread(target=open_when_ready, daemon=True).start()
        try:
            server.run(sockets=[listener])
        except KeyboardInterrupt:
            return 0
        finally:
            finished.set()
        return 0 if server.started else 1


if __name__ == "__main__":
    raise SystemExit(main())
