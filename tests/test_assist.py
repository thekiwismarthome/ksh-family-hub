"""Checks for assist.py, the summaries the hub gives Home Assistant. Run: python3 tests/test_assist.py"""
import importlib.util, sys
from datetime import date, datetime, timedelta, timezone
from types import SimpleNamespace as NS
import os
base = os.path.join(os.path.dirname(__file__), "..", "custom_components", "ksh_family_hub") + "/"
def load(name, path):
    spec = importlib.util.spec_from_file_location(name, base + path); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m
assist = load("assist", "assist.py")
chores = load("chores_logic", "chores/logic.py")
cal = load("cal_logic", "family_calendar/logic.py")
tz = timezone(timedelta(hours=13))
people = {
  "a": {"id": "a", "name": "Jordan Demo Smith", "preferred_name": "", "role": "adult"},
  "k1": {"id": "k1", "name": "Samantha Demo", "preferred_name": "Sam", "role": "child"},
  "k2": {"id": "k2", "name": "Alex Demo", "preferred_name": "", "role": "child"},
}
assert assist.first_name(people["a"]) == "Jordan"
assert assist.first_name(people["k1"]) == "Sam"
assert assist.names(["k1","k2","a"], people) == "Sam, Alex and Jordan"
assert assist.names([], people) == "everyone"

today = date(2026, 12, 5); now = datetime(2026, 12, 5, 17, 0, tzinfo=tz)
data = chores.empty_data()
data["chores"] = [
  {"id": "c1", "name": "Feed the cat", "emoji": "🐱", "points": 2, "assignees": ["k1"], "recurrence": {"type": "daily", "start": "2026-11-01"}, "due_time": "18:00", "active": True},
  {"id": "c2", "name": "Empty bins", "emoji": "🗑️", "points": 3, "assignees": [], "recurrence": {"type": "daily", "start": "2026-11-01"}, "active": True},
]
data["instances"]["c2:2026-12-05"] = {"status": "done", "done_by": "k2", "points": 3}
data["routines"] = [{"id": "r1", "name": "Bedtime", "emoji": "🌙", "assignees": [], "active": True,
  "steps": [{"id": "s1", "text": "Brush teeth", "days": []}, {"id": "s2", "text": "Pyjamas", "days": []}]}]
data["runs"]["r1:2026-12-05:k1"] = {"steps": ["s1"], "completed_at": None}
data["ledger"] = [{"id": "x", "key": "k", "person_id": "k1", "points": 7, "reason": "", "at": "", "kind": "chore"}]
data["pocket"] = {"k1": {"enabled": True, "amount": 500}}
items = assist.chore_items(data, today, now, people, chores)

left = assist.chores_left_summary(items); print(left)
print(assist.points_by_child(data, people, chores))
assert "Jordan Demo" not in str(items) and "Samantha" not in str(items)
assert "500" not in str(items) and "pocket" not in str(items).lower()

cdata = cal.empty_data()
cdata["events"] = [
  cal.clean_event({"title": "Dentist", "emoji": "🦷", "people": ["k1"], "date": "2026-12-05", "all_day": False, "start_time": "09:30"}),
  cal.clean_event({"title": "Camp", "people": ["k2"], "date": "2026-12-04", "end_date": "2026-12-07", "all_day": True}),
  cal.clean_event({"title": "Swimming", "emoji": "🏊", "people": [], "date": "2026-11-01", "all_day": False, "start_time": "16:00", "end_time": "17:00", "repeat": {"type": "weekly", "days": [5]}}),
]
evs = assist.calendar_events(cdata, today, today + timedelta(days=13), people, cal.occurs_on, tz)

assert len([e for e in evs if "Camp" in e["summary"]]) == 1
assert len([e for e in evs if "Swim" in e["summary"]]) == 2
print(assist.day_summary(assist.calendar_events(cdata, today, today, people, cal.occurs_on, tz)))
entries = [NS(id="m1", recipe_id="r1", date="2026-12-05", meal_type="dinner", servings=4, notes=None),
           NS(id="m2", recipe_id="gone", date="2026-12-05", meal_type="lunch", servings=1, notes="leftovers")]
recipes = {"r1": NS(name="Lasagne")}
m = assist.meals_on(entries, today, recipes); print(m, assist.dinner_state(m))
print(assist.meal_events(entries, today, today, recipes, tz))
assert assist.shopping_details(NS(name="Milk", quantity=2, unit="litres", note="trim")) == "2 litres. trim"
assert assist.shopping_details(NS(name="Eggs", quantity=1, unit="units", note=None)) is None
assert assist.shopping_details(NS(name="Apples", quantity=6.0, unit="units", note="")) == "6"
print("OK")
