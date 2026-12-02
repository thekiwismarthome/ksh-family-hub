"""Connecting the phone and tablet app by scanning a QR code.

An administrator asks for a pairing code on the hub's settings page (a websocket command). The page shows it as a QR
code. The app scans it and trades the code for its own access token at /api/ksh_family_hub/pair.

The code is the only thing in the QR code. It is random, works once, and stops working after five minutes, so a photo of
the screen taken later is useless. The token made for the app is an ordinary long-lived access token of the
administrator who asked for the code; it shows in their Home Assistant profile (Security) with the device's name and can
be deleted there at any time.
"""
from __future__ import annotations

from datetime import timedelta
import re
import secrets
import time
from urllib.parse import urlparse

from aiohttp import web
from homeassistant.components import websocket_api
from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant
import voluptuous as vol

from .const import DOMAIN

CODE_LIFETIME = 300          # seconds a code can be used
MAX_OPEN_CODES = 5           # per hub: asking again replaces the oldest
MAX_WRONG = 10               # wrong codes in WRONG_WINDOW seconds, then everything is refused until it passes
WRONG_WINDOW = 60
TOKEN_YEARS = 10
URL = "/api/ksh_family_hub/pair"


class PairingCodes:
    """The codes that are open right now. Held in memory only: a restart cancels them."""

    def __init__(self, clock=time.monotonic) -> None:
        self._clock = clock
        self._codes: dict[str, tuple[str, float]] = {}      # code -> (user id, expires at)
        self._wrong: list[float] = []

    def _purge(self) -> None:
        now = self._clock()
        for code in [c for c, (_, until) in self._codes.items() if until <= now]:
            del self._codes[code]
        self._wrong = [t for t in self._wrong if now - t < WRONG_WINDOW]

    def create(self, user_id: str) -> tuple[str, int]:
        self._purge()
        while len(self._codes) >= MAX_OPEN_CODES:
            del self._codes[next(iter(self._codes))]
        code = secrets.token_urlsafe(24)
        self._codes[code] = (user_id, self._clock() + CODE_LIFETIME)
        return code, CODE_LIFETIME

    def locked(self) -> bool:
        self._purge()
        return len(self._wrong) >= MAX_WRONG

    def redeem(self, code: object) -> str | None:
        """The user the code was made for, once; or None for a wrong, used or expired code."""
        self._purge()
        entry = self._codes.pop(code, None) if isinstance(code, str) else None
        if entry is None:
            self._wrong.append(self._clock())
            return None
        return entry[0]

    def cancel(self, user_id: str) -> None:
        self._codes = {c: v for c, v in self._codes.items() if v[0] != user_id}


def clean_addresses(urls: list[str | None]) -> list[str]:
    """Web addresses worth trying from the app: http(s) only, no paths, no duplicates, at most four."""
    out: list[str] = []
    for raw in urls:
        if not isinstance(raw, str):
            continue
        p = urlparse(raw.strip())
        if p.scheme not in ("http", "https") or not p.hostname or p.username or p.password:
            continue
        base = f"{p.scheme}://{p.netloc}"
        if base not in out:
            out.append(base)
    return out[:4]


def device_name(raw: object) -> str:
    """A tidy name for the token, from what the app says its device is called."""
    text = re.sub(r"[^\w .'()+-]", "", raw if isinstance(raw, str) else "").strip()[:40]
    return text or "device"


def codes(hass: HomeAssistant) -> PairingCodes:
    hub = hass.data.setdefault(DOMAIN, {})
    if "pairing" not in hub:
        hub["pairing"] = PairingCodes()
    return hub["pairing"]


def async_register(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, ws_create)
    websocket_api.async_register_command(hass, ws_cancel)
    # views stay registered when the integration is reloaded, and a second registration would be refused
    if not hass.data.get(f"{DOMAIN}_pair_view"):
        hass.data[f"{DOMAIN}_pair_view"] = True
        hass.http.register_view(PairView)


def _addresses(hass: HomeAssistant, origin: str | None) -> list[str]:
    return clean_addresses([hass.config.internal_url, hass.config.external_url, origin])


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/pairing/create", vol.Optional("origin"): vol.Any(None, str)})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_create(hass, connection, msg) -> None:
    """A one-time code for the app, and the addresses it can reach Home Assistant at (put in the QR code by the page)."""
    code, seconds = codes(hass).create(connection.user.id)
    connection.send_result(msg["id"], {"code": code, "expires_in": seconds, "addresses": _addresses(hass, msg.get("origin"))})


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/pairing/cancel"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_cancel(hass, connection, msg) -> None:
    """Close the page: the codes made for this login stop working."""
    codes(hass).cancel(connection.user.id)
    connection.send_result(msg["id"], {})


class PairView(HomeAssistantView):
    """The app trades a pairing code for its access token. No login is needed: the code is the proof."""

    url = URL
    name = f"api:{DOMAIN}:pair"
    requires_auth = False

    async def post(self, request: web.Request) -> web.Response:
        hass: HomeAssistant = request.app["hass"]
        pairing = codes(hass)
        if pairing.locked():
            return self.json_message("Too many wrong codes. Wait a minute and try again.", 429)
        try:
            body = await request.json()
        except ValueError:
            body = None
        if not isinstance(body, dict):
            return self.json_message("Send the code as JSON.", 400)
        user_id = pairing.redeem(body.get("code"))
        user = await hass.auth.async_get_user(user_id) if user_id else None
        if user is None or not user.is_active or not user.is_admin:
            return self.json_message("That code is not valid, or it has run out. Make a new one.", 403)

        from homeassistant.auth.models import TOKEN_TYPE_LONG_LIVED_ACCESS_TOKEN
        base = f"KSH Family Hub app: {device_name(body.get('device'))}"
        taken = {t.client_name for t in user.refresh_tokens.values() if t.token_type == TOKEN_TYPE_LONG_LIVED_ACCESS_TOKEN}
        name, n = base, 1
        while name in taken:
            n += 1
            name = f"{base} {n}"
        refresh = await hass.auth.async_create_refresh_token(
            user, client_name=name, token_type=TOKEN_TYPE_LONG_LIVED_ACCESS_TOKEN,
            access_token_expiration=timedelta(days=365 * TOKEN_YEARS),
        )
        return self.json({"token": hass.auth.async_create_access_token(refresh), "name": name})
