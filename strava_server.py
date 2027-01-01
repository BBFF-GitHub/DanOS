### Author: Dan Bennett
### Version: v1
### Purpose: Handles Strava OAuth and activity fetching for DanOS.

#!/usr/bin/env python3

"""
DanOS Strava Sync Server
=========================
Handles Strava OAuth and activity fetching for DanOS.

SETUP:
1. Go to https://www.strava.com/settings/api
2. Create an app (set Authorization Callback Domain to: localhost)
3. Copy your Client ID and Client Secret
4. Enter them in the DanOS Fitness page → Strava Connect
5. Run this server: python strava_server.py
6. Click "Connect Strava" in DanOS

This server runs on http://localhost:5858
"""

# External Modules
from datetime import datetime, timezone
from html import escape
from http.client import HTTPException
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
import re
import traceback
import urllib.error
import urllib.parse
import urllib.request


# Internal Modules
from server_utils import (error_response, is_from_danos, json_response, parse_json_object, preflight_response,
    read_request_body)


# Global Variables
PORT = 5858
TOKEN_FILE = os.path.join(os.path.dirname(__file__), '.strava_tokens.json')
STRAVA_AUTH_URL = 'https://www.strava.com/oauth/authorize'
STRAVA_TOKEN_URL = 'https://www.strava.com/oauth/token'
STRAVA_API_BASE = 'https://www.strava.com/api/v3'
REDIRECT_URI = f'http://localhost:{PORT}/callback'
MAX_REQUEST_BYTES = 10 * 1024
MAX_PER_PAGE = 200  # Strava's own limit
MAX_PAGE = 99999
MAX_TIMESTAMP = 9999999999  # in the year 2286
REFRESH_EARLY_SECONDS = 5 * 60  # so a token can't run out part way through a sync
# What a Strava call can fail with: Strava refusing it or no connection (both OSError), or a reply that can't be read
STRAVA_ERRORS = (OSError, HTTPException, KeyError, ValueError)
TYPE_MAP = {
    'Run': 'run',
    'VirtualRun': 'run',
    'TrailRun': 'run',
    'Walk': 'walk',
    'Hike': 'hike',
    'Ride': 'cycle',
    'VirtualRide': 'cycle',
    'MountainBikeRide': 'cycle',
    'GravelRide': 'cycle',
    'EBikeRide': 'cycle',
    'Swim': 'swim',
    'Yoga': 'yoga',
    'Workout': 'gym',
    'WeightTraining': 'gym',
    'Crossfit': 'hiit',
    'HighIntensityIntervalTraining': 'hiit',
    'Elliptical': 'gym',
    'StairStepper': 'gym',
    'Rowing': 'gym',
    'Kayaking': 'other',
    'Canoeing': 'other',
    'Surfing': 'other',
    'Skateboard': 'other',
    'Soccer': 'other',
    'Tennis': 'other',
    'Badminton': 'other',
    'Squash': 'other',
    'Golf': 'other',
    'Snowboard': 'other',
    'AlpineSki': 'other',
    'NordicSki': 'other',
    'IceSkate': 'other',
    'RockClimbing': 'other',
}


# Token persistence
def load_tokens():
    if not os.path.exists(TOKEN_FILE):
        return {}

    try:
        with open(TOKEN_FILE, encoding='utf-8') as f:
            return json.load(f)
    except (OSError, ValueError):
        print(f"[Strava] Could not read {TOKEN_FILE}, so Strava will show as not connected.")
        traceback.print_exc()
        return {}


def save_tokens(tokens):
    with open(TOKEN_FILE, 'w', encoding='utf-8') as f:
        json.dump(tokens, f)


def request_tokens(client_id, client_secret, grant):
    """Ask Strava for tokens. grant is what they are in exchange for: a sign-in code or a refresh token."""
    body = urllib.parse.urlencode({'client_id': client_id, 'client_secret': client_secret, **grant}).encode()
    req = urllib.request.Request(STRAVA_TOKEN_URL, data=body, method='POST')

    with urllib.request.urlopen(req) as r:
        return json.loads(r.read())


def get_valid_token():
    """Return a valid access token, refreshing if needed, or None if Strava isn't connected."""
    tokens = load_tokens()
    if not tokens.get('access_token'): return None

    if tokens.get('expires_at', 0) < datetime.now(timezone.utc).timestamp() + REFRESH_EARLY_SECONDS:
        grant = {'grant_type': 'refresh_token', 'refresh_token': tokens['refresh_token']}
        tokens.update(request_tokens(tokens.get('client_id', ''), tokens.get('client_secret', ''), grant))
        save_tokens(tokens)

    return tokens['access_token']


def fetch_activities(access_token, query):
    req = urllib.request.Request(
        f'{STRAVA_API_BASE}/athlete/activities?{urllib.parse.urlencode(query)}',
        headers={'Authorization': f'Bearer {access_token}'})

    with urllib.request.urlopen(req) as r:
        return [strava_to_danos(a) for a in json.loads(r.read())]


def get_athlete_name(tokens):
    athlete = tokens.get('athlete') or {}

    return f"{athlete.get('firstname', '')} {athlete.get('lastname', '')}".strip()


# Strava type → DanOS type mapping
def strava_to_danos(activity):
    """Convert a Strava activity object to DanOS activity format."""
    activity_type = TYPE_MAP.get(activity.get('sport_type') or activity.get('type',''), 'other')
    duration_secs = activity.get('moving_time') or activity.get('elapsed_time') or 0
    distance_m = activity.get('distance') or 0
    start_date = activity.get('start_date_local') or activity.get('start_date') or ''
    date_str = start_date[:10] if start_date else ''

    return {
        'id': f"strava_{activity['id']}",
        'stravaId': activity['id'],
        'type': activity_type,
        'stravaType': activity.get('sport_type') or activity.get('type',''),
        'name': activity.get('name',''),
        'date': date_str,
        'duration': round(duration_secs / 60),  # minutes
        'distance': round(distance_m / 1000, 2),  # km
        'distanceUnit': 'km',
        'calories': activity.get('calories') or activity.get('kilojoules') or None,
        'effort': None,
        'notes': activity.get('description') or '',
        'avgHR': activity.get('average_heartrate'),
        'maxHR': activity.get('max_heartrate'),
        'avgPace': None,  # computed client-side
        'elevation': activity.get('total_elevation_gain'),
        'source': 'strava',
    }


# HTTP Server
def parse_whole_number(text, lowest, highest):
    """Return text as a number, or None if it isn't a whole number in range."""
    if not text.isdecimal() or len(text) > len(str(highest)): return None

    number = int(text)

    return number if lowest <= number <= highest else None


def build_activities_query(params):
    """Check the paging values DanOS sent. Returns what to send on to Strava, or None if any aren't valid."""
    query = {
        'per_page': parse_whole_number(params.get('per_page', str(MAX_PER_PAGE)), 1, MAX_PER_PAGE),
        'page': parse_whole_number(params.get('page', '1'), 1, MAX_PAGE),
    }

    if params.get('after'):  # unix timestamp to fetch only new ones
        query['after'] = parse_whole_number(params['after'], 0, MAX_TIMESTAMP)

    return None if None in query.values() else query


def strava_error_response(handler, error):
    """Report a failed Strava call. The detail goes to this window, and DanOS gets a general message."""
    status = error.code if isinstance(error, urllib.error.HTTPError) else None
    traceback.print_exc()

    if status in (400, 401):  # an expired or withdrawn sign-in: 400 when refreshing it, 401 when using it
        error_response(handler, 'Your Strava sign-in has expired. Disconnect, then connect again.', 401)
    elif status == 429:
        error_response(handler, 'Strava is getting too many requests. Wait 15 minutes, then try again.', 429)
    else:
        error_response(handler, 'Something went wrong talking to Strava. Try again in a moment.', 500)


class StravaHandler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        # Leave out query strings, as Strava's sign-in code is in one
        print(f"[Strava] {re.sub(r'[?][^ ]*', '', fmt % args)}")

    def do_OPTIONS(self):
        preflight_response(self)

    def do_GET(self):
        self._run_endpoint({
            '/health': self._health,
            '/auth-url': self._auth_url,
            '/callback': self._callback,
            '/status': self._status,
            '/activities': self._activities,
        })

    def do_POST(self):
        if not is_from_danos(self):
            error_response(self, 'Only DanOS can do this', 403)
            return

        self._run_endpoint({'/credentials': self._save_credentials, '/disconnect': self._disconnect})

    def _run_endpoint(self, endpoints):
        endpoint = endpoints.get(urllib.parse.urlparse(self.path).path)

        if endpoint:
            endpoint()
        else:
            error_response(self, 'Not found', 404)

    def _get_params(self):
        return dict(urllib.parse.parse_qsl(urllib.parse.urlparse(self.path).query))

    # Endpoints
    def _health(self):
        json_response(self, {'status': 'ok', 'connected': bool(load_tokens().get('access_token'))})

    def _auth_url(self):
        """Return the OAuth URL for DanOS to redirect the user to."""
        client_id = self._get_params().get('client_id', '').strip()
        if not client_id:
            error_response(self, 'client_id required')
            return

        qs = urllib.parse.urlencode({
            'client_id': client_id,
            'redirect_uri': REDIRECT_URI,
            'response_type': 'code',
            'approval_prompt': 'auto',
            'scope': 'activity:read_all',
        })

        json_response(self, {'url': f'{STRAVA_AUTH_URL}?{qs}'})

    def _callback(self):
        """Strava redirects here after the user authorises."""
        params = self._get_params()
        code = params.get('code', '')
        error = params.get('error', '')
        if error or not code:
            self._html_page("❌ Strava auth failed", f"Error: {error or 'no code returned'}. Close this tab and try again.")
            return

        # We need client credentials, saved when they were entered in DanOS
        saved = load_tokens()
        credentials = {'client_id': saved.get('client_id', ''), 'client_secret': saved.get('client_secret', '')}
        if not all(credentials.values()):
            self._html_page("❌ Missing credentials", "Client ID/Secret not set. Enter them in DanOS first.")
            return

        try:
            tokens = request_tokens(**credentials, grant={'grant_type': 'authorization_code', 'code': code})
            save_tokens({**tokens, **credentials})
        except STRAVA_ERRORS:
            traceback.print_exc()
            self._html_page("❌ Could not connect", "Check your Client ID and Secret in DanOS, then close this tab and try again.")
            return

        self._html_page("✅ Connected!", f"Strava connected for {get_athlete_name(tokens) or 'athlete'}! Close this tab and return to DanOS to sync your activities.")

    def _status(self):
        tokens = load_tokens()
        if not tokens.get('access_token'):
            json_response(self, {'connected': False})
            return

        athlete = tokens.get('athlete') or {}

        json_response(self, {
            'connected': True,
            'athlete': {
                'name': get_athlete_name(tokens),
                'username': athlete.get('username', ''),
                'profile': athlete.get('profile_medium') or athlete.get('profile'),
            }
        })

    def _activities(self):
        query = build_activities_query(self._get_params())
        if query is None:
            error_response(self, f'per_page must be 1 to {MAX_PER_PAGE}, and page and after must be whole numbers.')
            return

        try:
            access_token = get_valid_token()
            activities = fetch_activities(access_token, query) if access_token else None
        except STRAVA_ERRORS as error:
            strava_error_response(self, error)
            return

        if activities is None:
            error_response(self, 'Not connected to Strava', 401)
        else:
            json_response(self, {'activities': activities, 'count': len(activities)})

    def _save_credentials(self):
        """Store client_id and client_secret (needed for the OAuth callback)."""
        body = read_request_body(self, MAX_REQUEST_BYTES)
        if body is None: return  # the error has already been sent

        sent = parse_json_object(body) or {}
        credentials = {name: str(sent.get(name) or '').strip() for name in ('client_id', 'client_secret')}
        if not all(credentials.values()):
            error_response(self, 'client_id and client_secret required')
            return

        save_tokens({**load_tokens(), **credentials})
        json_response(self, {'saved': True})

    def _disconnect(self):
        if os.path.exists(TOKEN_FILE):
            os.remove(TOKEN_FILE)

        json_response(self, {'disconnected': True})

    def _html_page(self, title, message):
        title, message = escape(title), escape(message)
        page = f"""<!DOCTYPE html><html><head><title>{title}</title>
<style>body{{font-family:sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;
margin:0;background:#111;color:#fff}}
h1{{font-size:2rem;margin-bottom:1rem}}p{{font-size:1.1rem;color:#aaa;max-width:500px;text-align:center}}</style></head>
<body><h1>{title}</h1><p>{message}</p></body></html>"""
        body = page.encode('utf-8')

        self.send_response(200)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)


def main():
    print(f"DanOS Strava Server running on http://localhost:{PORT}")
    print(f"Token file: {TOKEN_FILE}")
    print()
    print("SETUP:")
    print("  1. Go to https://www.strava.com/settings/api")
    print("  2. Create an app — set 'Authorization Callback Domain' to: localhost")
    print("  3. Enter your Client ID and Client Secret in DanOS → Fitness → Strava")
    print("  4. Click 'Connect Strava' — authorise in the browser that opens")
    print("  5. Return to DanOS and click 'Sync activities'")
    print()
    server = ThreadingHTTPServer(('localhost', PORT), StravaHandler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")


if __name__ == '__main__':
    main()