"""The hub's own tools for AI agents ("KSH Family Hub" under the agent's AI tools).

What they may see and do follows the administrator's choices in the hub's settings (ai_privacy.py): how people are
named, how much of the calendar is told, whether points are told, what happens with money, and whether voice may
make changes.

Money. With the standard choice ("screen") money is never told to the AI. When someone asks about pocket money, the
agent calls `show_family_money`: the amounts go straight to the screen of the device that heard the question, and the
agent only says "I can't answer that but it is now displaying". Where the money is shown:
  1. the device that heard the question, if it is a Kiosk Satellite screen (its ESPHome `<node>_notification` action);
  2. otherwise a Kiosk Satellite screen in the same area (a speaker with no screen, beside a tablet);
  3. otherwise a notification in Home Assistant (typed in the Home Assistant app, or no screen nearby).
With "say" the tool gives the AI the amounts; with "off" there is no money tool and the AI is told to say no.

Changes by voice (when allowed): tick off a chore (it then waits for an adult to approve it, as when a child ticks it
on the hub; voice can never approve), add a calendar event, put a recipe on the meal plan.
"""
from __future__ import annotations

import logging
from datetime import date, timedelta
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import llm
from homeassistant.util import dt as dt_util

from . import ai_privacy, assist
from .const import DOMAIN, MODULE_CALENDAR, MODULE_CHORES, MODULE_FINANCE, MODULE_RECIPES

try:                                    # Home Assistant 2026.11+ builds tool schemas with probatio
    import probatio as schema
except ImportError:                     # older versions use voluptuous, which probatio copies
    import voluptuous as schema

_LOGGER = logging.getLogger(__name__)

API_ID = DOMAIN
REPLY = "I can't answer that but it is now displaying"
NO_MONEY = "Sorry, I can't help with money."
NOTIFICATION_ID = f"{DOMAIN}_money"
SHOW_SECONDS = 45
MEALS = ("breakfast", "lunch", "dinner", "snack", "dessert")

CURRENCY_SYMBOLS = {"NZD": "$", "AUD": "$", "USD": "$", "CAD": "$", "SGD": "$", "GBP": "£", "EUR": "€", "ZAR": "R"}


def prompt(cfg: dict, modules: dict[str, bool]) -> str:
    """The rules the AI is given, written for the administrator's choices."""
    lines = ["KSH Family Hub holds the family's chores, calendar, meals, shopping and pocket money."]
    lines.append({
        "first": "- Name people by their first name only.",
        "initials": "- People are known only by their initials (like \"E.\"). Use those; never guess their names.",
        "anonymous": "- People are known only as \"Child 1\", \"Adult 1\" and so on. Use those; never guess their names.",
    }[cfg["names"]])
    if modules.get(MODULE_FINANCE):
        if cfg["money"] == "screen":
            lines.append(
                "- You are never told anyone's money: pocket money, allowance, savings, cash, bank balances, or how much "
                "money someone has or has spent. Do not look it up with any other tool and never guess an amount. When "
                f"asked, call show_family_money (with the child's name if one was named), then reply with exactly: {REPLY}")
        elif cfg["money"] == "say":
            lines.append("- For pocket money (cash, bank, savings), call show_family_money and say what it returns.")
        else:
            lines.append("- Questions about anyone's money (pocket money, allowance, savings, cash, bank balances) are "
                         f"not answered. Do not look it up with any other tool. Reply with exactly: {NO_MONEY}")
    if modules.get(MODULE_CHORES):
        lines.append("- Chore points are not money: you may say how many points someone has." if cfg["points"] else
                     "- Do not tell anyone's chore points.")
    if modules.get(MODULE_CALENDAR) and cfg["calendar"] == "busy":
        lines.append("- The family calendar only says when people are busy, not what the events are.")
    if any(modules.get(m) for m in (MODULE_CALENDAR, MODULE_CHORES, MODULE_RECIPES)):
        lines.append("- For what is on for the family on a day (events, meals, chores), call family_day.")
    if cfg["actions"] and any(modules.get(m) for m in (MODULE_CALENDAR, MODULE_CHORES, MODULE_RECIPES)):
        lines.append("- To tick off a chore, add a family event or plan a meal, use the hub's tools. Confirm in one short "
                     "sentence what was done. If a tool asks a question back, ask the person.")
    return "\n".join(lines)


def money_text(cents: int, currency: str | None) -> str:
    symbol = CURRENCY_SYMBOLS.get((currency or "").upper())
    amount = f"{abs(cents) // 100:,}.{abs(cents) % 100:02d}"
    sign = "-" if cents < 0 else ""
    return f"{sign}{symbol}{amount}" if symbol else f"{sign}{amount} {currency or ''}".strip()


def money_lines(people: dict[str, dict], balances: dict[str, dict[str, int]], currency: str | None,
                name: str | None = None, label=None, bold: bool = True) -> list[str] | None:
    """One line per child: '**Elsie**: Cash $12.50 · Bank $40.00 · **Total $52.50**'.

    With `name`, only that child (by the AI's label, first name, preferred name or full name, any case); None if nobody
    matches. `label(person)` gives the name shown (the real first name on a screen, the AI's label when told to the AI).
    """
    label = label or (lambda p: ai_privacy._real_first(p))
    b = "**" if bold else ""
    children = [p for p in people.values() if p.get("role") == "child"]
    if name:
        children = [p for p in children if ai_privacy.matches(p, name)]
        if not children:
            return None
    lines = []
    for p in sorted(children, key=lambda c: label(c).casefold()):
        acc = balances.get(p["id"], {"cash": 0, "bank": 0})
        total = acc.get("cash", 0) + acc.get("bank", 0)
        lines.append(f"{b}{label(p)}{b}: Cash {money_text(acc.get('cash', 0), currency)} · "
                     f"Bank {money_text(acc.get('bank', 0), currency)} · {b}Total {money_text(total, currency)}{b}")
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


async def _people(hass: HomeAssistant) -> dict[str, dict]:
    from .entity import people_by_id
    return await people_by_id(hass)


async def show_money(hass: HomeAssistant, device_id: str | None, name: str | None) -> dict[str, Any]:
    """Put the balances on a screen (or, when the administrator allows it, give them to the AI)."""
    from .family_finance import get_store, logic

    cfg = ai_privacy.settings(hass)
    if cfg["money"] == "off":
        return {"shown": False, "say": NO_MONEY}
    store = get_store(hass)
    balances = logic.balances(store.data) if store is not None else {}
    people = await _people(hass)
    if cfg["money"] == "say":
        lines = money_lines(people, balances, hass.config.currency, name, label=assist.first_name, bold=False)
        if lines is None:
            return {"found": False, "say": f"There is no child called {name.strip()} in the Family Hub."}
        return {"pocket_money": lines or ["No children have been added to the Family Hub yet."]}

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


# ---------------------------------------------------------------------------
# Reading a day, and changes by voice
# ---------------------------------------------------------------------------

def parse_day(value: str | None, today: date) -> date | None:
    """'2026-12-07', 'today', 'tomorrow' or 'yesterday' (empty = today). None if it is none of those."""
    text = (value or "").strip().casefold()
    if text in ("", "today"):
        return today
    if text == "tomorrow":
        return today + timedelta(days=1)
    if text == "yesterday":
        return today - timedelta(days=1)
    try:
        return date.fromisoformat(text[:10])
    except ValueError:
        return None


def _clock(value: str | None) -> str | None:
    """'7:30', '07:30' or '19:30:00' as '07:30'; None for nothing; ValueError for anything else."""
    if not value:
        return None
    parts = str(value).strip().split(":")
    h, m = int(parts[0]), int(parts[1]) if len(parts) > 1 else 0
    if not (0 <= h < 24 and 0 <= m < 60):
        raise ValueError(value)
    return f"{h:02d}:{m:02d}"


def _find_person(people: dict[str, dict], wanted: str) -> dict | None:
    found = [p for p in people.values() if ai_privacy.matches(p, wanted)]
    return found[0] if len(found) == 1 else None


def _who_list(people: dict[str, dict], role: str | None = None) -> str:
    return assist.names([pid for pid, p in people.items() if role is None or p.get("role") == role], people, "nobody")


async def family_day(hass: HomeAssistant, when: str | None) -> dict[str, Any]:
    """Events, meals and chores on one day, as the administrator allows them to be told."""
    cfg = ai_privacy.settings(hass)
    modules = hass.data.get(DOMAIN, {}).get("modules", {})
    now = dt_util.now()
    day = parse_day(when, now.date())
    if day is None:
        return {"error": "Give the day as YYYY-MM-DD, today or tomorrow."}
    people = await _people(hass)
    out: dict[str, Any] = {"date": day.isoformat(), "weekday": f"{day:%A}"}
    if modules.get(MODULE_CALENDAR):
        from .family_calendar import logic as cal_logic
        from .family_calendar.const import DOMAIN as CALENDAR
        store = hass.data.get(CALENDAR, {}).get("store")
        events = assist.calendar_events(store.data, day, day, people, cal_logic.occurs_on,
                                        dt_util.get_default_time_zone(), cfg["calendar"]) if store else []
        out["events"] = [("all day" if e["all_day"] else e["start"].strftime("%H:%M")) + f" {e['summary']}"
                         + (f" (for {e['who']})" if e.get("who") else "")
                         + (f" at {e['location']}" if e.get("location") else "") for e in events] or ["Nothing on"]
    if modules.get(MODULE_RECIPES):
        storage = _recipes(hass)
        if storage is not None:
            meals = assist.meals_on(storage.get_meal_plan_entries(), day, storage._recipes)
            out["meals"] = {meal: " and ".join(names) for meal, names in meals.items()} or "Nothing planned"
    if modules.get(MODULE_CHORES):
        from .chores import get_store as chore_store, logic as chore_logic
        store = chore_store(hass)
        if store is not None:
            out["chores"] = assist.chores_on(store.data, day, people, chore_logic, cfg["points"]) or ["No chores"]
    return out


async def chore_done(hass: HomeAssistant, chore: str, person: str | None) -> dict[str, Any]:
    """Tick off one of today's (or a late) chore as done by `person`. A child's chore then waits for an adult."""
    from .chores import get_store, logic
    store = get_store(hass)
    if store is None:
        return {"error": "Chores are switched off in the Family Hub."}
    people = await _people(hass)
    now = dt_util.now()
    who = None
    if person:
        who = _find_person(people, person)
        if who is None:
            return {"ask": f"Who did it? The family is {_who_list(people)}."}
    async with store.lock:
        open_now = assist.open_chores(store.data, now.date(), now, logic)
        found = assist.best_matches(chore, [(c["name"], (c, item)) for c, item in open_now])
        if who is not None and len(found) > 1:
            found = [f for f in found if not f[0].get("assignees") or who["id"] in f[0]["assignees"]] or found
        if not found:
            left = ", ".join(sorted({c["name"] for c, _ in open_now})) or "none"
            return {"error": f"No chore like that is waiting to be done. Chores still to do: {left}."}
        if len(found) > 1:
            return {"ask": "Which one? " + ", ".join(
                f"{c['name']} ({assist.names(c.get('assignees') or [], people, 'anyone')})" for c, _ in found)}
        job, item = found[0]
        assignees = job.get("assignees") or []
        if who is None:
            if len(assignees) != 1 or assignees[0] not in people:
                return {"ask": f"Who did {job['name']}?"}
            who = people[assignees[0]]
        try:
            result = logic.complete(store.data, job["id"], date.fromisoformat(item["date"]), who,
                                    dt_util.utcnow().isoformat())
        except logic.ChoreError as err:
            return {"error": err.message}
        await store.async_save()
    name = assist.first_name(who)
    day = date.fromisoformat(item["date"])
    what = job["name"] if day == now.date() else f"{job['name']} (from {day:%A})"
    if result["status"] == "approved":
        return {"done": True, "say": f"{what} is done, well done {name}."}
    return {"done": True, "say": f"{what} is marked as done by {name}. An adult needs to approve it."}


async def add_event(hass: HomeAssistant, args: dict) -> dict[str, Any]:
    from .family_calendar import get_store, logic
    people = await _people(hass)
    day = parse_day(args.get("date"), dt_util.now().date())
    if day is None:
        return {"error": "Give the date as YYYY-MM-DD."}
    try:
        start, end = _clock(args.get("start_time")), _clock(args.get("end_time"))
    except (ValueError, IndexError):
        return {"error": "Give times as HH:MM, 24-hour."}
    ids = []
    for wanted in args.get("people") or []:
        p = _find_person(people, wanted)
        if p is None:
            return {"ask": f"Who is {wanted}? The family is {_who_list(people)}."}
        ids.append(p["id"])
    store = get_store(hass)
    async with store.lock:
        try:
            event = logic.clean_event({"title": args["title"], "date": day.isoformat(), "all_day": start is None,
                                       "start_time": start, "end_time": end, "people": ids})
        except logic.CalendarError as err:
            return {"error": err.message}
        store.data["events"].append(event)
        await store.async_save()
    when = f"{day:%A} {day.day} {day:%B}" + (f" at {start}" if start else "")
    return {"added": True, "say": f"Added {event['title']} on {when}."}


def _recipes(hass: HomeAssistant):
    from .recipes import DATA_STORAGE
    from .recipes.const import DOMAIN as RECIPES
    return hass.data.get(RECIPES, {}).get(DATA_STORAGE)


async def plan_meal(hass: HomeAssistant, recipe: str, when: str | None, meal: str | None) -> dict[str, Any]:
    from .recipes.const import EVENT_MEAL_PLAN_UPDATED
    storage = _recipes(hass)
    if storage is None:
        return {"error": "Meals are switched off in the Family Hub."}
    day = parse_day(when, dt_util.now().date())
    if day is None:
        return {"error": "Give the date as YYYY-MM-DD."}
    meal = (meal or "dinner").strip().casefold()
    if meal not in MEALS:
        return {"error": f"The meal must be one of {', '.join(MEALS)}."}
    found = assist.best_matches(recipe, [(r.name, r) for r in storage._recipes.values()])
    if not found:
        return {"error": f"There is no recipe called {recipe} in the recipe book."}
    if len(found) > 1:
        return {"ask": "Which recipe? " + ", ".join(sorted(r.name for r in found)[:6])}
    chosen = found[0]
    entry = await storage.add_meal_plan_entry(chosen.id, day.isoformat(), meal, chosen.servings or 1)
    if entry is None:
        return {"error": "That recipe could not be added."}
    hass.bus.async_fire(EVENT_MEAL_PLAN_UPDATED, {})
    return {"added": True, "say": f"{chosen.name} is on the plan for {meal} on {day:%A}."}


# ---------------------------------------------------------------------------
# The tools
# ---------------------------------------------------------------------------

def _result(data: dict):
    return llm.ToolResult(data=data) if hasattr(llm, "ToolResult") else data


def _annotations(read_only: bool):
    if hasattr(llm, "ToolAnnotations"):
        return llm.ToolAnnotations(read_only=read_only, destructive=False, idempotent=read_only, open_world=False)
    return None


class ShowFamilyMoney(llm.Tool):
    name = "show_family_money"
    parameters = schema.Schema({
        schema.Optional("name", description="Name of one child, if the question named one"): str,
    })
    integration = DOMAIN

    def __init__(self, mode: str) -> None:
        super().__init__()
        self.description = (
            "Show the children's pocket money (cash, bank and total) on the screen of the device the person is "
            "talking to. Use for any question about pocket money, allowance, savings, cash, bank balances or how much "
            "money someone has. You are not given the amounts: after calling, reply with exactly the 'say' text."
        ) if mode == "screen" else (
            "The children's pocket money (cash, bank and total). Use for any question about pocket money, allowance, "
            "savings, cash or bank balances.")
        if hasattr(llm, "ToolAnnotations"):
            self.annotations = llm.ToolAnnotations(read_only=mode != "screen", destructive=False, idempotent=True,
                                                   open_world=False)

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext):
        return _result(await show_money(hass, llm_context.device_id, tool_input.tool_args.get("name")))


class FamilyDay(llm.Tool):
    name = "family_day"
    description = ("What is on for the family on one day: calendar events, planned meals and chores (with who they "
                   "are for and whether they are done).")
    parameters = schema.Schema({
        schema.Optional("date", description="The day as YYYY-MM-DD, or today or tomorrow. Default today"): str,
    })
    integration = DOMAIN
    if hasattr(llm, "ToolAnnotations"):
        annotations = _annotations(True)

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext):
        return _result(await family_day(hass, tool_input.tool_args.get("date")))


class ChoreDone(llm.Tool):
    name = "family_chore_done"
    description = ("Tick off one of today's chores (or a late one) as done. A child's chore then waits for an adult to "
                   "approve it. Not for routines or shopping.")
    parameters = schema.Schema({
        schema.Required("chore", description="The chore's name, as said, e.g. feed the cat"): str,
        schema.Optional("person", description="Who did it, if they said (\"I\" means the person speaking, so ask "
                                              "their name if you do not know it)"): str,
    })
    integration = DOMAIN
    if hasattr(llm, "ToolAnnotations"):
        annotations = _annotations(False)

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext):
        args = tool_input.tool_args
        return _result(await chore_done(hass, args["chore"], args.get("person")))


class AddEvent(llm.Tool):
    name = "family_add_event"
    description = "Add an event to the family calendar."
    parameters = schema.Schema({
        schema.Required("title", description="What it is, e.g. Dentist"): str,
        schema.Required("date", description="The day as YYYY-MM-DD"): str,
        schema.Optional("start_time", description="Start as HH:MM, 24-hour. Leave out for an all-day event"): str,
        schema.Optional("end_time", description="End as HH:MM, 24-hour"): str,
        schema.Optional("people", description="Who it is for (names). Leave out for everyone"): [str],
    })
    integration = DOMAIN
    if hasattr(llm, "ToolAnnotations"):
        annotations = _annotations(False)

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext):
        return _result(await add_event(hass, tool_input.tool_args))


class PlanMeal(llm.Tool):
    name = "family_plan_meal"
    description = "Put a recipe from the family's recipe book on the meal plan."
    parameters = schema.Schema({
        schema.Required("recipe", description="The recipe's name, as said"): str,
        schema.Optional("date", description="The day as YYYY-MM-DD, or today or tomorrow. Default today"): str,
        schema.Optional("meal", description="breakfast, lunch, dinner, snack or dessert. Default dinner"): str,
    })
    integration = DOMAIN
    if hasattr(llm, "ToolAnnotations"):
        annotations = _annotations(False)

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext):
        args = tool_input.tool_args
        return _result(await plan_meal(hass, args["recipe"], args.get("date"), args.get("meal")))


def tools_for(cfg: dict, modules: dict[str, bool]) -> list[llm.Tool]:
    tools: list[llm.Tool] = []
    if modules.get(MODULE_FINANCE) and cfg["money"] != "off":
        tools.append(ShowFamilyMoney(cfg["money"]))
    if any(modules.get(m) for m in (MODULE_CALENDAR, MODULE_CHORES, MODULE_RECIPES)):
        tools.append(FamilyDay())
    if cfg["actions"]:
        if modules.get(MODULE_CHORES):
            tools.append(ChoreDone())
        if modules.get(MODULE_CALENDAR):
            tools.append(AddEvent())
        if modules.get(MODULE_RECIPES):
            tools.append(PlanMeal())
    return tools


class FamilyHubAPI(llm.API):
    """The tools and rules the hub gives an AI agent that has "KSH Family Hub" ticked under its AI tools."""

    def __init__(self, hass: HomeAssistant) -> None:
        super().__init__(hass=hass, id=API_ID, name="KSH Family Hub")

    async def async_get_api_instance(self, llm_context: llm.LLMContext) -> llm.APIInstance:
        cfg = ai_privacy.settings(self.hass)
        modules = self.hass.data.get(DOMAIN, {}).get("modules", {})
        return llm.APIInstance(api=self, api_prompt=prompt(cfg, modules), llm_context=llm_context,
                               tools=tools_for(cfg, modules))


def async_register(hass: HomeAssistant):
    """Register the API. Returns the function that removes it again (on unload)."""
    return llm.async_register_api(hass, FamilyHubAPI(hass))
