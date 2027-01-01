### Author: Dan Bennett
### Version: v1
### Purpose: A tiny local HTTP server that bridges DanOS to your PlayStation Network account
### using the unofficial psnawp library.

#!/usr/bin/env python3

"""
DanOS PSN Server
================
A tiny local HTTP server that bridges DanOS to your PlayStation Network account
using the unofficial psnawp library.

HOW TO RUN:
  pip install psnawp
  python psn_server.py

The server starts on http://localhost:5757
DanOS will call it automatically when you connect your PSN account.

REQUIREMENTS:
  pip install psnawp
"""


# External Modules
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
import re
import sys
import threading
import traceback
from urllib.parse import urlparse, parse_qs

try:
    from psnawp_api import PSNAWP
    from psnawp_api.core.psnawp_exceptions import (PSNAWPAuthenticationError, PSNAWPError, PSNAWPInvalidTokenError,
        PSNAWPTooManyRequestsError, PSNAWPUnauthorizedError)
    from psnawp_api.models.trophies.trophy_constants import PlatformType
    from requests import RequestException
except ImportError:
    print("ERROR: psnawp not installed.")
    print("Run:  pip install psnawp")
    sys.exit(1)

# Internal Modules
from server_utils import (error_response, is_from_danos, json_response, parse_json_object, preflight_response,
    read_request_body)


# Global Variables
PORT = 5757
MAX_REQUEST_BYTES = 10 * 1024
GAME_ID_PATTERN = re.compile(r"[A-Za-z0-9_]{1,50}")  # a np_communication_id, e.g. NPWR12345_00
PLATFORMS = {
    "PS5": PlatformType.PS5, "PS4": PlatformType.PS4, "PS3": PlatformType.PS3, "VITA": PlatformType.PS_VITA,
}
EXPIRED_MESSAGE = "Your PSN sign-in has expired. Connect again with a new token."
SIGNED_OUT_ERRORS = (PSNAWPAuthenticationError, PSNAWPInvalidTokenError, PSNAWPUnauthorizedError)
# What a PSN call can fail with: PSN refusing it, no connection, or (KeyError, ValueError) a reply psnawp can't read
PSN_ERRORS = (PSNAWPError, RequestException, KeyError, ValueError)
_psnawp_client = None  # cached after first auth
_account = {}  # online_id and account_id, saved at sign-in so /status never has to ask PSN
_psn_lock = threading.Lock()  # one PSN call at a time, while /status can still answer during a sync


def psn_error_response(handler, error, signed_out_message=EXPIRED_MESSAGE):
    """
    Report a failed PSN call. The detail goes to this window, and DanOS gets a general message.
    Only a rejected sign-in signs you out, not a timeout or a rate limit.
    """
    global _psnawp_client
    traceback.print_exc()

    if isinstance(error, SIGNED_OUT_ERRORS):
        _psnawp_client = None
        error_response(handler, signed_out_message, 401)
    elif isinstance(error, PSNAWPTooManyRequestsError):
        error_response(handler, "PSN is getting too many requests. Wait a few minutes, then try again.", 429)
    else:
        error_response(handler, "Something went wrong talking to PSN. Try again in a moment.", 500)


def count_trophies(trophy_set):
    return {
        "platinum": trophy_set.platinum, "gold": trophy_set.gold, "silver": trophy_set.silver, "bronze": trophy_set.bronze,
    }


def to_danos_game(title):
    platform = next(iter(title.title_platform), PlatformType.PS4)  # a game can be on several, so take the first

    return {
        "np_communication_id": title.np_communication_id,
        "title": title.title_name,
        "platform": platform.name,
        "icon_url": title.title_icon_url,
        "progress": title.progress,
        "has_trophy_groups": title.has_trophy_groups,
        "last_updated": str(title.last_updated_datetime) if title.last_updated_datetime else None,
        "defined": count_trophies(title.defined_trophies),
        "earned": count_trophies(title.earned_trophies),
    }


def to_danos_trophy(trophy):
    return {
        "id": trophy.trophy_id,
        "name": trophy.trophy_name,
        "description": trophy.trophy_detail,
        "type": trophy.trophy_type.value if trophy.trophy_type else "bronze",
        "hidden": trophy.trophy_hidden or False,
        "icon_url": trophy.trophy_icon_url,
        "earned": trophy.earned or False,
        "earned_at": str(trophy.earned_date_time) if trophy.earned_date_time else None,
        "group_id": trophy.trophy_group_id,
    }


class PSNHandler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        # Suppress default request logging; we'll print our own
        pass

    def do_OPTIONS(self):
        preflight_response(self)

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/status":
            self._status()
        elif path == "/profile":
            with _psn_lock:
                self._profile()
        elif path == "/games":
            with _psn_lock:
                self._games()
        elif path == "/trophies":
            qs = parse_qs(parsed.query)
            comm_id = qs.get("np_communication_id", [None])[0]
            platform = qs.get("platform", ["PS4"])[0]
            with _psn_lock:
                self._trophies(comm_id, platform)
        else:
            error_response(self, "Not found", 404)

    def do_POST(self):
        if not is_from_danos(self):
            error_response(self, "Only DanOS can do this", 403)
            return

        if urlparse(self.path).path == "/auth":
            self._auth()
        else:
            error_response(self, "Not found", 404)

    # Endpoints
    def _status(self):
        if _psnawp_client is None:
            json_response(self, {"connected": False})
        else:
            json_response(self, {"connected": True, **_account})

    def _auth(self):
        body = read_request_body(self, MAX_REQUEST_BYTES)
        if body is None: return  # the error has already been sent

        npsso = (parse_json_object(body) or {}).get("npsso")

        if not isinstance(npsso, str) or not npsso.strip():
            error_response(self, "NPSSO token is required")
            return

        with _psn_lock:
            self._sign_in(npsso.strip())

    def _sign_in(self, npsso):
        global _psnawp_client, _account

        try:
            print("[PSN] Authenticating with NPSSO token...")
            client = PSNAWP(npsso)
            me = client.me()
            _account = {"online_id": me.online_id, "account_id": me.account_id}
            _psnawp_client = client
            print(f"[PSN] Authenticated as: {me.online_id}")
            json_response(self, {"success": True, **_account})
        except PSN_ERRORS as error:
            _psnawp_client = None
            psn_error_response(self, error, "PSN didn't accept that token.")

    def _profile(self):
        if _psnawp_client is None:
            error_response(self, "Not authenticated", 401)
            return
        try:
            me = _psnawp_client.me()
            summary = me.trophy_summary()
            json_response(self, {
                "online_id": me.online_id,
                "account_id": me.account_id,
                "trophy_level": summary.trophy_level,
                "progress": summary.progress,
                "tier": summary.tier,
                "earned": count_trophies(summary.earned_trophies),
            })
        except PSN_ERRORS as error:
            psn_error_response(self, error)

    def _games(self):
        if _psnawp_client is None:
            error_response(self, "Not authenticated", 401)
            return
        try:
            games = [to_danos_game(title) for title in _psnawp_client.me().trophy_titles(limit=None)]
            print(f"[PSN] Fetched {len(games)} games")
            json_response(self, {"games": games})
        except PSN_ERRORS as error:
            psn_error_response(self, error)

    def _trophies(self, np_communication_id, platform_name):
        if _psnawp_client is None:
            error_response(self, "Not authenticated", 401)
            return
        if not np_communication_id:
            error_response(self, "np_communication_id required")
            return
        if not GAME_ID_PATTERN.fullmatch(np_communication_id):
            error_response(self, "That np_communication_id isn't valid.")
            return

        platform = PLATFORMS.get(platform_name.upper(), PlatformType.PS4)
        try:
            earned_trophies = _psnawp_client.me().trophies(
                np_communication_id, platform, include_progress=True, trophy_group_id="all")
            trophies = [to_danos_trophy(trophy) for trophy in earned_trophies]
            print(f"[PSN] Fetched {len(trophies)} trophies for {np_communication_id}")
            json_response(self, {"trophies": trophies})
        except PSN_ERRORS as error:
            psn_error_response(self, error)


def main():
    print("=" * 55)
    print("  DanOS PSN Server")
    print(f"  Running on http://localhost:{PORT}")
    print("  Keep this window open while using DanOS")
    print("=" * 55)
    server = ThreadingHTTPServer(("localhost", PORT), PSNHandler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n[PSN] Server stopped.")


if __name__ == "__main__":
    main()