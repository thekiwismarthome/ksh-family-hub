"""The hub's own tools for AI agents ("KSH Family Hub" under the agent's AI tools).

Money is never told to the AI. When someone asks about pocket money, the agent calls `show_family_money`: the amounts
go straight to the screen of the device that heard the question, and the agent only says
"I can't answer that but it is now displaying". The tool's answer to the AI carries no amounts.

Where the money is shown:
  1. the device that heard the question, if it is a Kiosk Satellite screen (its ESPHome `<node>_notification` action);
  2. otherwise a Kiosk Satellite screen in the same area (a speaker with no screen, beside a tablet);
  3. otherwise a notification in Home Assistant (typed in the Home Assistant app, or no screen nearby).
"""
from __future__ import annotations

import logging
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import llm

from . import assist
from .const import DOMAIN

try:                                    # Home Assistant 2026.11+ builds tool schemas with probatio
    import probatio as schema
except ImportError:                     # older versions use voluptuous, which probatio copies
    import voluptuous as schema

_LOGGER = logging.getLogger(__name__)

API_ID = DOMAIN
REPLY = "I can't answer that but it is now displaying"
NOTIFICATION_ID = f"{DOMAIN}_money"
SHOW_SECONDS = 45

PROMPT = (
    "KSH Family Hub holds the family's chores, calendar, meals, shopping and pocket money.\n"
    "- Name people by their first name only.\n"
    "- You are never told anyone's money: pocket money, allowance, savings, cash, bank balances, or how much money "
    "someone has or has spent. Do not look it up with any other tool and never guess an amount. When asked, call "
    f"show_family_money (with the child's first name if one was named), then reply with exactly: {REPLY}\n"
    "- Chore points are not money: you may say how many points someone has."
)

CURRENCY_SYMBOLS = {"NZD": "$", "AUD": "$", "USD": "$", "CAD": "$", "SGD": "$", "GBP": "£", "EUR": "€", "ZAR": "R"}


def money_text(cents: int, currency: str | None) -> str:
    symbol = CURRENCY_SYMBOLS.get((currency or "").upper())
    amount = f"{abs(cents) // 100:,}.{abs(cents) % 100:02d}"
    sign = "-" if cents < 0 else ""
    return f"{sign}{symbol}{amount}" if symbol else f"{sign}{amount} {currency or ''}".strip()


def money_lines(people: dict[str, dict], balances: dict[str, dict[str, int]], currency: str | None,
                name: str | None = None) -> list[str] | None:
    """One Markdown line per child: '**Ella**: Cash $12.50 · Bank $40.00 · **Total $52.50**'.

    With `name`, only that child (by first name, preferred name or full name, any case); None if nobody matches.
    """
    children = [p for p in people.values() if p.get("role") == "child"]
    if name:
        wanted = name.strip().casefold()
        children = [p for p in children if wanted in {
            assist.first_name(p).casefold(), (p.get("preferred_name") or "").strip().casefold(),
            (p.get("name") or "").strip().casefold(), ((p.get("name") or "").split() or [""])[0].casefold()}]
        if not children:
            return None
    lines = []
    for p in sorted(children, key=lambda c: assist.first_name(c).casefold()):
        acc = balances.get(p["id"], {"cash": 0, "bank": 0})
        total = acc.get("cash", 0) + acc.get("bank", 0)
        lines.append(f"**{assist.first_name(p)}**: Cash {money_text(acc.get('cash', 0), currency)} · "
                     f"Bank {money_text(acc.get('bank', 0), currency)} · **Total {money_text(total, currency)}**")
    return lines


def _entry_ids(device: dr.DeviceEntry) -> set[str]:
    """The config entries a device belongs to. Since 2026.12 a device has one (config_entry_id); asking for
    config_entries is deprecated then, except on devices that still have several, and gone in 2027.10."""
    entry_id = getattr(device, "config_entry_id", None)
    if entry_id and not getattr(device, "is_composite_device", False):
        return {entry_id}
    return set(device.config_entries)


def _notify_action(hass: HomeAssistant, device: dr.DeviceEntry) -> str | None:
    """The Kiosk Satellite notification action of a device ('ks_office_tablet_notification'), if it has one."""
    for entry_id in _entry_ids(device):
        entry = hass.config_entries.async_get_entry(entry_id)
        if entry is None or entry.domain != "esphome":
            continue
        names = []
        info = getattr(getattr(entry, "runtime_data", None), "device_info", None)
        if getattr(info, "name", None):
            names.append(info.name)
        if entry.data.get("device_name"):
            names.append(entry.data["device_name"])
        for node in names:
            action = f"{node.replace('-', '_')}_notification"
            if hass.services.has_service("esphome", action):
                return action
    return None


def find_screen(hass: HomeAssistant, device_id: str | None) -> tuple[str, str] | None:
    """(notification action, screen name) for the device that heard the question, or a screen in its area."""
    if not device_id:
        return None
    registry = dr.async_get(hass)
    device = registry.async_get(device_id)
    if device is None:
        return None
    if action := _notify_action(hass, device):
        return action, device.name_by_user or device.name or "the screen"
    area = dr.async_get_effective_area_id(hass, device) if hasattr(dr, "async_get_effective_area_id") else device.area_id
    if not area:
        return None
    for other in dr.async_entries_for_area(registry, area):
        if other.id != device.id and (action := _notify_action(hass, other)):
            return action, other.name_by_user or other.name or "the screen"
    return None


async def show_money(hass: HomeAssistant, device_id: str | None, name: str | None) -> dict[str, Any]:
    """Put the balances on a screen. Returns what the AI may know: where it went, never the amounts."""
    from . import people as people_mod
    from .family_finance import get_store, logic

    store = get_store(hass)
    balances = logic.balances(store.data) if store is not None else {}
    people = {p["id"]: p for p in await people_mod.store(hass).all()}
    lines = money_lines(people, balances, hass.config.currency, name)
    if lines is None:
        return {"shown": False, "say": f"There is no child called {name.strip()} in the Family Hub."}
    message = "\n\n".join(lines) if lines else "No children have been added to the Family Hub yet."
    title = "💰 Pocket money"

    screen = find_screen(hass, device_id)
    if screen is not None:
        action, where = screen
        try:
            await hass.services.async_call("esphome", action, {
                "title": title, "message": message, "duration": SHOW_SECONDS, "type": "info", "chime": False,
                "scale": 1.6, "icon": "mdi:piggy-bank", "chime_file": "", "volume": 0, "image": "",
            }, blocking=True)
            return {"shown": True, "shown_on": where, "say": REPLY}
        except Exception:  # noqa: BLE001 - fall back to a notification in Home Assistant
            _LOGGER.warning("Could not show pocket money on %s", where, exc_info=True)

    from homeassistant.components import persistent_notification
    persistent_notification.async_create(hass, message, title=title, notification_id=NOTIFICATION_ID)
    return {"shown": True, "shown_on": "Home Assistant notifications", "say": REPLY}


class ShowFamilyMoney(llm.Tool):
    name = "show_family_money"
    description = (
        "Show the children's pocket money (cash, bank and total) on the screen of the device the person is talking "
        "to. Use for any question about pocket money, allowance, savings, cash, bank balances or how much money "
        "someone has. You are not given the amounts: after calling, reply with exactly the 'say' text."
    )
    parameters = schema.Schema({
        schema.Optional("name", description="First name of one child, if the question named one"): str,
    })
    integration = DOMAIN
    if hasattr(llm, "ToolAnnotations"):
        annotations = llm.ToolAnnotations(read_only=False, destructive=False, idempotent=True, open_world=False)

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext):
        data = await show_money(hass, llm_context.device_id, tool_input.tool_args.get("name"))
        return llm.ToolResult(data=data) if hasattr(llm, "ToolResult") else data


class FamilyHubAPI(llm.API):
    """The tools and rules the hub gives an AI agent that has "KSH Family Hub" ticked under its AI tools."""

    def __init__(self, hass: HomeAssistant) -> None:
        super().__init__(hass=hass, id=API_ID, name="KSH Family Hub")

    async def async_get_api_instance(self, llm_context: llm.LLMContext) -> llm.APIInstance:
        return llm.APIInstance(api=self, api_prompt=PROMPT, llm_context=llm_context, tools=[ShowFamilyMoney()])


def async_register(hass: HomeAssistant):
    """Register the API. Returns the function that removes it again (on unload)."""
    return llm.async_register_api(hass, FamilyHubAPI(hass))
