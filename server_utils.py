### Author: Dan Bennett
### Version: v1
### Purpose: Request and response helpers shared by the Strava, PSN and My Grounds servers.

# External Modules
import json

# Global Variables
DANOS_ORIGIN = 'http://localhost:5173'  # the only site whose pages may read the servers' answers
CHUNK_BYTES = 64 * 1024


def send_cors_headers(handler):
    handler.send_header('Access-Control-Allow-Origin', DANOS_ORIGIN)
    handler.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    handler.send_header('Access-Control-Allow-Headers', 'Content-Type')


def preflight_response(handler):
    """Answer the check a browser makes before it sends a request with JSON in it."""
    handler.send_response(200)
    send_cors_headers(handler)
    handler.end_headers()


def json_response(handler, data, status=200):
    body = json.dumps(data, default=str).encode('utf-8')

    handler.send_response(status)
    send_cors_headers(handler)
    handler.send_header('Content-Type', 'application/json')
    handler.send_header('Content-Length', str(len(body)))
    handler.end_headers()
    handler.wfile.write(body)


def error_response(handler, message, status=400):
    json_response(handler, {'error': message}, status)


def is_from_danos(handler):
    """Browsers say which site a request came from. Refuse other sites, but allow tools that don't send an Origin."""
    return handler.headers.get('Origin', DANOS_ORIGIN) == DANOS_ORIGIN


def discard_request_body(handler, length):
    """Read a refused body without keeping it. Leaving it unread can drop the connection before the error arrives."""
    while length > 0:
        chunk = handler.rfile.read(min(length, CHUNK_BYTES))
        if not chunk: break

        length -= len(chunk)


def read_request_body(handler, max_bytes, too_big_message='That request is too big.'):
    """Read the request body. If its length is missing or over the limit, this sends the error and returns None."""
    length = handler.headers.get('Content-Length', '')

    if not length.isdecimal():
        error_response(handler, 'Content-Length must be a whole number.')
        return None

    if int(length) > max_bytes:
        discard_request_body(handler, int(length))
        error_response(handler, too_big_message, 413)
        return None

    return handler.rfile.read(int(length))


def parse_json_object(body):
    """Return the JSON object in a request body, or None if it isn't one."""
    try:
        parsed = json.loads(body)
    except ValueError:  # not JSON, or not readable text
        return None

    return parsed if isinstance(parsed, dict) else None
