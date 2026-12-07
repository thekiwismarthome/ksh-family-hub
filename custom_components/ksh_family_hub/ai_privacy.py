"""What AI agents and voice assistants may see of the family, chosen by an administrator in the hub's settings.

It covers everything the hub hands to Home Assistant for Assist and AI agents: the entities (calendars, to-do lists,
sensors) and the hub's own AI tools (llm_api.py). It does not reach other integrations or tools that read Home
Assistant's files directly; the settings screen says so.

Settings (kept in the config entry's options under "ai"):
  names     "first"      first names (or the preferred name)
            "initials"   first letters, longer where two would be the same ("E." / "El." and "Em.")
            "anonymous"  "Child 1", "Adult 1", "Guest 1"
  money     "screen"     pocket money goes to the screen that was asked; the AI never sees amounts
            "say"        the AI is told the amounts and may say them
            "off"        the AI cannot ask for money at all
  calendar  "full"       titles, times, who, notes and places
            "titles"     titles, times and who; no notes or places
            "busy"       only that a time is taken ("Busy")
  points    True/False   points per child (sensors and in answers)
  actions   True/False   voice may make changes: tick chores, add events, plan meals
"""
from __future__ import annotations

from typing import Any

OPTION = "ai"
NAMES = ("first", "initials", "anonymous")
MONEY = ("screen", "say", "off")
CALENDAR = ("full", "titles", "busy")
DEFAULTS: dict[str, Any] = {"names": "first", "money": "screen", "calendar": "full", "points": True, "actions": True}
ROLE_WORDS = {"child": "Child", "adult": "Adult", "guest": "Guest"}


def clean(raw: dict | None) -> dict[str, Any]:
    """The settings with anything missing or unknown replaced by its default."""
    raw = raw or {}
    out = dict(DEFAULTS)
    for key, allowed in (("names", NAMES), ("money", MONEY), ("calendar", CALENDAR)):
        if raw.get(key) in allowed:
            out[key] = raw[key]
    for key in ("points", "actions"):
        if isinstance(raw.get(key), bool):
            out[key] = raw[key]
    return out


def settings(hass) -> dict[str, Any]:
    """The current settings (defaults when the hub is not set up)."""
    from .const import DOMAIN
    entries = hass.config_entries.async_entries(DOMAIN)
    return clean(entries[0].options.get(OPTION) if entries else None)


def _real_first(person: dict) -> str:
    preferred = (person.get("preferred_name") or "").strip()
    if preferred:
        return preferred.split()[0]
    words = (person.get("name") or "").split()
    return words[0] if words else "someone"


def labels(people: list[dict], mode: str) -> dict[str, str]:
    """{person id: the name the AI is given}. `people` in the hub's own order, which numbering follows."""
    if mode == "anonymous":
        count: dict[str, int] = {}
        out = {}
        for p in people:
            word = ROLE_WORDS.get(p.get("role"), "Person")
            count[word] = count.get(word, 0) + 1
            out[p["id"]] = f"{word} {count[word]}"
        return out
    firsts = {p["id"]: _real_first(p) for p in people}
    if mode != "initials":
        return firsts
    out = {}
    for pid, first in firsts.items():
        others = [f.casefold() for o, f in firsts.items() if o != pid]
        n = 1
        while n < len(first) and any(o.startswith(first[:n].casefold()) for o in others):
            n += 1
        out[pid] = f"{first[:n].capitalize()}."
    return out


def label_people(people: list[dict], mode: str) -> dict[str, dict]:
    """{id: person} where each person carries `ai_name`, the name assist.first_name gives the AI."""
    named = labels(people, mode)
    return {p["id"]: {**p, "ai_name": named[p["id"]]} for p in people}


def matches(person: dict, wanted: str) -> bool:
    """Does `wanted` (said by someone, or passed on by the AI) name this person? The AI's label, the first name,
    the preferred name or the full name, in any case."""
    wanted = (wanted or "").strip().casefold().rstrip(".")
    if not wanted:
        return False
    full = (person.get("name") or "").strip()
    options = {(person.get("ai_name") or "").casefold().rstrip("."), _real_first(person).casefold(),
               (person.get("preferred_name") or "").strip().casefold(), full.casefold(),
               ((full.split() or [""])[0]).casefold()}
    options.discard("")
    return wanted in options
