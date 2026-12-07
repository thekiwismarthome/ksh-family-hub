"""What the hub tells Home Assistant (and so Assist and any AI agent using it) about the family's day.

Plain functions with no Home Assistant code in them, so they can be tested on their own. The entity platforms
(calendar.py, todo.py, sensor.py) turn their results into entities.

Two rules hold everywhere in here:
  * people are named by their first name only (their preferred name, or the first word of their name), or by the
    label ai_privacy gave them (`ai_name`: initials, or "Child 1") when an administrator chose that;
  * nothing about money (pocket money, finance) is ever returned.
"""
from __future__ import annotations

from datetime import date, datetime, time, timedelta
from typing import Any, Callable


def first_name(person: dict | None) -> str:
    if not person:
        return "someone"
    if person.get("ai_name"):
        return person["ai_name"]
    preferred = (person.get("preferred_name") or "").strip()
    if preferred:
        return preferred.split()[0]
    words = (person.get("name") or "").split()
    return words[0] if words else "someone"


def names(ids: list[str], people: dict[str, dict], everyone: str = "everyone") -> str:
    """'Sam', 'Sam and Alex', 'Sam, Alex and Jo', or `everyone` for an empty list."""
    found = [first_name(people[i]) for i in ids if i in people]
    if not found:
        return everyone
    return found[0] if len(found) == 1 else f"{', '.join(found[:-1])} and {found[-1]}"


def _label(emoji: str | None, text: str) -> str:
    return f"{emoji} {text}".strip() if emoji and emoji != "📌" else text


def _day(d: date) -> str:
    return f"{d:%A} {d.day} {d:%B}"


# ---------------------------------------------------------------------------
# Chores
# ---------------------------------------------------------------------------

def chore_items(data: dict, today: date, now: datetime, people: dict[str, dict], logic: Any) -> list[dict]:
    """Today's chores and routines as to-do items: {uid, summary, done, description, due}.

    `logic` is chores.logic (passed in so this module needs no package imports). Chores left over from earlier days
    come first, marked as late.
    """
    chores = {c["id"]: c for c in data.get("chores", [])}
    out: list[dict] = []

    def add_chore(item: dict, late: bool, earlier: int = 0) -> None:
        chore = chores.get(item["chore_id"])
        if chore is None:
            return
        who = names(chore.get("assignees") or [], people, everyone="anyone")
        summary = f"{_label(chore.get('emoji'), chore['name'])} ({who})"
        status = item["status"]
        if status == "approved":
            note = f"Done by {names([item['done_by']], people, 'someone')}" if item.get("done_by") else "Done"
        elif status == "done":
            note = (f"Done by {names([item['done_by']], people, 'someone')}" if item.get("done_by") else "Done") + \
                   ", waiting for an adult to approve it"
        elif status == "rejected":
            note = "Sent back to be done again" + (f": {item['note']}" if item.get("note") else "")
        else:
            note = "Not done yet"
        if late:
            more = f" (and {earlier} earlier day{'s' if earlier > 1 else ''})" if earlier else ""
            note = f"Late, it was due on {_day(date.fromisoformat(item['date']))}{more}. {note}"
        if item.get("until") and not late and item["until"] != item["date"]:
            note += f". Can be done any day until {date.fromisoformat(item['until']):%A}"
        if chore.get("points"):
            note += f". Worth {chore['points']} points"
        due = None
        if chore.get("due_time") and not late:
            hh, mm = (int(x) for x in chore["due_time"].split(":"))
            due = datetime.combine(today, time(hh, mm), tzinfo=now.tzinfo)
        out.append({"uid": f"chore:{item['chore_id']}:{item['date']}", "summary": summary,
                    "done": status in ("done", "approved"), "description": note, "due": due, "late": late})

    late: dict[str, list[dict]] = {}          # one line per chore, however many days it was missed
    for item in logic.overdue_items(data, today, now):
        late.setdefault(item["chore_id"], []).append(item)
    for missed in late.values():
        missed.sort(key=lambda i: i["date"], reverse=True)
        add_chore(missed[0], late=True, earlier=len(missed) - 1)
    for item in logic.day_items(data, today):
        add_chore(item, late=False)

    runs = logic.day_runs(data, today)
    for routine in data.get("routines", []):
        if not routine.get("active", True):
            continue
        steps = logic.steps_for_day(routine, today)
        if not steps:
            continue
        assignees = routine.get("assignees") or [pid for pid, p in people.items() if p.get("role") == "child"]
        for pid in assignees:
            if pid not in people:
                continue
            run = runs.get(f"{routine['id']}:{pid}") or {"steps": [], "completed": False}
            ticked = len([s for s in steps if s["id"] in run["steps"]])
            left = [s["text"] for s in steps if s["id"] not in run["steps"]]
            note = "All steps done" if run["completed"] else \
                f"{ticked} of {len(steps)} steps done. Still to do: {', '.join(left)}"
            out.append({"uid": f"routine:{routine['id']}:{pid}:{today.isoformat()}",
                        "summary": f"{_label(routine.get('emoji'), routine['name'])} ({first_name(people[pid])})",
                        "done": bool(run["completed"]), "description": note, "due": None, "late": False})
    return out


def chores_left_summary(items: list[dict], limit: int = 255) -> str:
    """A sentence for a sensor state: how many are left, and what."""
    left = [("late: " if i.get("late") else "") + i["summary"] for i in items if not i["done"]]
    if not left:
        return "All done for today" if items else "No chores today"
    text = f"{len(left)} left: " + "; ".join(left)
    return text if len(text) <= limit else text[: limit - 1] + "…"


def points_by_child(data: dict, people: dict[str, dict], logic: Any) -> dict[str, int]:
    """{person id: points balance} for each child. Points, never money."""
    balances = logic.balances(data)
    return {pid: int(balances.get(pid, 0)) for pid, p in people.items() if p.get("role") == "child"}


# ---------------------------------------------------------------------------
# Calendar
# ---------------------------------------------------------------------------

def calendar_events(data: dict, start: date, end: date, people: dict[str, dict], occurs_on: Callable,
                    tz: Any, detail: str = "full") -> list[dict]:
    """The family's events that touch the days `start` to `end` (inclusive).

    `detail` (ai_privacy): "full"; "titles" leaves out notes and places; "busy" gives only "Busy" and the times.
    Returns {uid, summary, start, end, all_day, description, location}. For an all-day event `end` is the day after its
    last day (as calendars expect); a timed event without an end time lasts an hour. An event on several days that does
    not repeat is returned once, not once a day.
    """
    out: list[dict] = []
    for ev in data.get("events", []):
        repeat = (ev.get("repeat") or {}).get("type", "none")
        if repeat == "none":
            first = date.fromisoformat(ev["date"])
            last = date.fromisoformat(ev.get("end_date") or ev["date"])
            if last < start or first > end:
                continue
            days = [first]
        else:
            days = [start + timedelta(days=n) for n in range((end - start).days + 1)
                    if occurs_on(ev, start + timedelta(days=n))]
            last = None
        for day in days:
            out.append(_occurrence(ev, day, last, people, tz, uid=ev["id"] if repeat == "none" else f"{ev['id']}:{day}",
                                   detail=detail))
    out.sort(key=lambda e: (e["start"] if isinstance(e["start"], datetime) else
                            datetime.combine(e["start"], time.min, tzinfo=tz), e["summary"].lower()))
    return out


def _occurrence(ev: dict, day: date, last: date | None, people: dict[str, dict], tz: Any, uid: str,
                detail: str = "full") -> dict:
    last = last or day
    if ev.get("all_day", True) or not ev.get("start_time"):
        begin: date | datetime = day
        finish: date | datetime = last + timedelta(days=1)
        all_day = True
    else:
        h, m = (int(x) for x in ev["start_time"].split(":"))
        begin = datetime.combine(day, time(h, m), tzinfo=tz)
        if ev.get("end_time"):
            h, m = (int(x) for x in ev["end_time"].split(":"))
            finish = datetime.combine(last, time(h, m), tzinfo=tz)
        else:
            finish = datetime.combine(last, begin.timetz()) + timedelta(hours=1)
        if finish <= begin:
            finish = begin + timedelta(hours=1)
        all_day = False
    if detail == "busy":
        return {"uid": uid, "summary": "Busy", "start": begin, "end": finish, "all_day": all_day,
                "description": None, "location": None, "who": ""}
    who = names(ev.get("people") or [], people)
    parts = [f"For {who}"]
    if ev.get("category") and ev["category"] != "other":
        parts.append(f"Type: {ev['category']}")
    if ev.get("notes") and detail == "full":
        parts.append(ev["notes"])
    return {"uid": uid, "summary": _label(ev.get("emoji"), ev["title"]), "start": begin, "end": finish,
            "all_day": all_day, "description": ". ".join(parts),
            "location": (ev.get("location") or None) if detail == "full" else None, "who": who}


def day_summary(events: list[dict], limit: int = 255) -> str:
    """One line for a sensor state: '09:30 🦷 Dentist (for Sam); all day 🎂 Gran's birthday (for everyone)'."""
    if not events:
        return "Nothing on today"
    parts = []
    for e in events:
        when = "all day" if e["all_day"] else e["start"].strftime("%H:%M")
        parts.append(f"{when} {e['summary']}" + (f" (for {e['who']})" if e.get("who") else ""))
    text = "; ".join(parts)
    return text if len(text) <= limit else text[: limit - 1] + "…"


# ---------------------------------------------------------------------------
# Meals
# ---------------------------------------------------------------------------

MEAL_ORDER = ("breakfast", "lunch", "dinner", "snack", "dessert")
MEAL_TIMES = {"breakfast": (7, 0), "lunch": (12, 0), "dinner": (18, 0), "snack": (15, 0), "dessert": (19, 0)}


def meal_name(entry: Any, recipes: dict[str, Any]) -> str:
    recipe = recipes.get(entry.recipe_id)
    name = getattr(recipe, "name", None) or "a recipe that has been deleted"
    return name


def meals_on(entries: list[Any], day: date, recipes: dict[str, Any]) -> dict[str, list[str]]:
    """{meal type: [recipe names]} for one day, in meal order."""
    out: dict[str, list[str]] = {}
    todays = [e for e in entries if e.date == day.isoformat()]
    todays.sort(key=lambda e: MEAL_ORDER.index(e.meal_type) if e.meal_type in MEAL_ORDER else len(MEAL_ORDER))
    for e in todays:
        out.setdefault(e.meal_type, []).append(meal_name(e, recipes))
    return out


def meal_events(entries: list[Any], start: date, end: date, recipes: dict[str, Any], tz: Any) -> list[dict]:
    """Meal plan entries as half-hour calendar events at the usual time of that meal."""
    out = []
    for e in entries:
        try:
            day = date.fromisoformat(e.date)
        except ValueError:
            continue
        if not start <= day <= end:
            continue
        h, m = MEAL_TIMES.get(e.meal_type, (18, 0))
        begin = datetime.combine(day, time(h, m), tzinfo=tz)
        out.append({"uid": e.id, "summary": f"{e.meal_type.capitalize()}: {meal_name(e, recipes)}",
                    "start": begin, "end": begin + timedelta(minutes=30), "all_day": False,
                    "description": " ".join(x for x in ((e.notes or "").strip(), f"Serves {e.servings}." if e.servings else "") if x),
                    "location": None})
    out.sort(key=lambda x: x["start"])
    return out


def dinner_state(meals_today: dict[str, list[str]]) -> str:
    dinner = meals_today.get("dinner")
    return " and ".join(dinner)[:255] if dinner else "Nothing planned"


# ---------------------------------------------------------------------------
# Shopping
# ---------------------------------------------------------------------------

def shopping_details(item: Any) -> str | None:
    """The amount and note of a shopping item, e.g. '2 litres. Trim milk'. The name stays on its own so it can be
    ticked off by voice ("mark milk as done"). Prices are left out."""
    parts = []
    qty = getattr(item, "quantity", 1) or 1
    unit = getattr(item, "unit", "units") or "units"
    if not (qty == 1 and unit in ("units", "unit", "")):
        amount = int(qty) if float(qty).is_integer() else qty
        parts.append(f"{amount}{'' if unit in ('units', 'unit') else ' ' + unit}")
    if getattr(item, "note", None):
        parts.append(str(item.note).strip())
    return ". ".join(p for p in parts if p) or None


# ---------------------------------------------------------------------------
# Voice: finding what someone meant
# ---------------------------------------------------------------------------

_SMALL_WORDS = {"the", "and", "for", "with", "from", "into", "off", "all", "our", "your", "his", "her", "their", "its",
                "has", "have", "did", "done", "been"}


def _words(text: str) -> set[str]:
    return {w for w in "".join(c if c.isalnum() else " " for c in (text or "").casefold()).split()
            if len(w) > 2 and w not in _SMALL_WORDS}


def best_matches(wanted: str, options: list[tuple[str, Any]]) -> list[Any]:
    """The options whose name best matches what was said: the exact name, else names containing it (or contained in
    it), else names sharing the most words. Empty when nothing is close."""
    want = (wanted or "").strip().casefold()
    if not want:
        return []
    exact = [v for name, v in options if name.strip().casefold() == want]
    if exact:
        return exact
    inside = [v for name, v in options if want in name.casefold() or name.strip().casefold() in want]
    if inside:
        return inside
    said = _words(want)
    scored = [(len(said & _words(name)), v) for name, v in options]
    top = max((s for s, _ in scored), default=0)
    return [v for s, v in scored if s == top] if top else []


def chores_on(data: dict, day: date, people: dict[str, dict], logic: Any, with_points: bool = True) -> list[str]:
    """The chores due on one day, as lines: '🐱 Feed the cat (Sam), not done yet, 2 points'."""
    chores = {c["id"]: c for c in data.get("chores", [])}
    out = []
    for item in logic.day_items(data, day):
        chore = chores.get(item["chore_id"])
        if chore is None:
            continue
        status = {"approved": "done", "done": "done, waiting for an adult to approve it",
                  "rejected": "sent back to be done again"}.get(item["status"], "not done yet")
        line = f"{_label(chore.get('emoji'), chore['name'])} ({names(chore.get('assignees') or [], people, 'anyone')}), {status}"
        if with_points and chore.get("points"):
            line += f", {chore['points']} points"
        out.append(line)
    return out


def open_chores(data: dict, today: date, now: datetime, logic: Any) -> list[tuple[dict, dict]]:
    """(chore, item) for every chore that can still be ticked off today: today's and late ones not yet done."""
    chores = {c["id"]: c for c in data.get("chores", [])}
    found: dict[str, tuple[dict, dict]] = {}
    for item in [*logic.day_items(data, today), *logic.overdue_items(data, today, now)]:
        chore = chores.get(item["chore_id"])
        if chore and item["status"] in ("open", "rejected") and chore["id"] not in found:
            found[chore["id"]] = (chore, item)
    return list(found.values())
