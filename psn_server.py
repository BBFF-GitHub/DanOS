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
import json
import sys
import threading
import traceback
from urllib.parse import urlparse, parse_qs

try:
    from psnawp_api import PSNAWP
    from psnawp_api.core.psnawp_exceptions import (PSNAWPAuthenticationError, PSNAWPError, PSNAWPInvalidTokenError,
        PSNAWPTooManyRequestsError, PSNAWPUnauthorizedError)
    from psnawp_api.models.trophies.trophy_titles import TrophyTitle
    from requests import RequestException
except ImportError:
    print("ERROR: psnawp not installed.")
    print("Run:  pip install psnawp")
    sys.exit(1)

# Internal Modules
from server_utils import error_response, json_response, preflight_response


# Global Variables
PORT = 5757
EXPIRED_MESSAGE = "Your PSN sign-in has expired. Connect again with a new token."
SIGNED_OUT_ERRORS = (PSNAWPAuthenticationError, PSNAWPInvalidTokenError, PSNAWPUnauthorizedError)
# What a PSN call can fail with: PSN refusing it, no connection, or (KeyError, ValueError) a reply psnawp can't read
PSN_ERRORS = (PSNAWPError, RequestException, KeyError, ValueError)
_psnawp_client = None   # cached after first auth
_account = {}           # online_id and account_id, saved at sign-in so /status never has to ask PSN
_psn_lock = threading.Lock()   # one PSN call at a time, while /status can still answer during a sync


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
        parsed = urlparse(self.path)
        path = parsed.path

        length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(length)
        try:
            data = json.loads(body) if body else {}
        except json.JSONDecodeError:
            data = {}  # treated as having no token, which _auth() reports

        if path == "/auth":
            with _psn_lock:
                self._auth(data.get("npsso", "").strip())
        else:
            error_response(self, "Not found", 404)


    # ── Endpoints ──────────────────────────────────────────────────
    def _status(self):
        if _psnawp_client is None:
            json_response(self, {"connected": False})
        else:
            json_response(self, {"connected": True, **_account})


    def _auth(self, npsso):
        global _psnawp_client, _account
        if not npsso:
            error_response(self, "NPSSO token is required")
            return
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
                "earned": {
                    "platinum": summary.earned_trophies.platinum,
                    "gold": summary.earned_trophies.gold,
                    "silver": summary.earned_trophies.silver,
                    "bronze": summary.earned_trophies.bronze,
                },
            })
        except PSN_ERRORS as error:
            psn_error_response(self, error)


    def _games(self):
        if _psnawp_client is None:
            error_response(self, "Not authenticated", 401)
            return
        try:
            me = _psnawp_client.me()
            titles = me.trophy_titles(limit=None)
            games = []
            for t in titles:
                # Platform: take the first one from the frozenset
                platforms = list(t.title_platform) if t.title_platform else []
                platform = str(platforms[0]).replace("PlatformType.", "") if platforms else "PS4"

                games.append({
                    "np_communication_id": t.np_communication_id,
                    "title": t.title_name,
                    "platform": platform,
                    "icon_url": t.title_icon_url,
                    "progress": t.progress,
                    "has_trophy_groups": t.has_trophy_groups,
                    "last_updated": str(t.last_updated_datetime) if t.last_updated_datetime else None,
                    "defined": {
                        "platinum": t.defined_trophies.platinum,
                        "gold": t.defined_trophies.gold,
                        "silver": t.defined_trophies.silver,
                        "bronze": t.defined_trophies.bronze,
                    },
                    "earned": {
                        "platinum": t.earned_trophies.platinum,
                        "gold": t.earned_trophies.gold,
                        "silver": t.earned_trophies.silver,
                        "bronze": t.earned_trophies.bronze,
                    },
                })
            print(f"[PSN] Fetched {len(games)} games")
            json_response(self, {"games": games})
        except PSN_ERRORS as error:
            psn_error_response(self, error)


    def _trophies(self, np_communication_id, platform_str):
        if _psnawp_client is None:
            error_response(self, "Not authenticated", 401)
            return
        if not np_communication_id:
            error_response(self, "np_communication_id required")
            return
        try:
            from psnawp_api.models.trophies.trophy_constants import TrophyType, PlatformType

            # Map platform string to enum
            platform_map = {
                "PS5": PlatformType.PS5,
                "PS4": PlatformType.PS4,
                "PS3": PlatformType.PS3,
                "VITA": PlatformType.PS_VITA,
            }
            platform = platform_map.get(platform_str.upper(), PlatformType.PS4)

            me = _psnawp_client.me()
            trophies_iter = me.trophies(
                np_communication_id = np_communication_id,
                platform = platform,
                include_progress = True,
                trophy_group_id = "all",
            )

            trophies = []
            for t in trophies_iter:
                trophy_type_raw = t.trophy_type
                if trophy_type_raw is None:
                    trophy_type = "bronze"
                elif hasattr(trophy_type_raw, 'name'):
                    trophy_type = trophy_type_raw.name.lower()
                else:
                    trophy_type = str(trophy_type_raw).replace("TrophyType.", "").lower()
                trophies.append({
                    "id":  t.trophy_id,
                    "name": t.trophy_name,
                    "description": t.trophy_detail,
                    "type": trophy_type,
                    "hidden": t.trophy_hidden or False,
                    "icon_url": t.trophy_icon_url,
                    "earned": getattr(t, "earned", False) or False,
                    "earned_at": str(getattr(t, "earned_date_time", None)) if getattr(t, "earned_date_time", None) else None,
                    "group_id": t.trophy_group_id,
                })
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