"""Checks for what AI agents may see and do (ai_privacy.py, the AI's rules and voice helpers in llm_api.py).
Run: python3 tests/test_ai_privacy.py   (Home Assistant itself is stood in for by small fakes.)"""
import asyncio, importlib.util, os, sys, types
from datetime import date, datetime, timedelta, timezone

base = os.path.join(os.path.dirname(__file__), "..", "custom_components", "ksh_family_hub")

# ---- small stand-ins for the parts of Home Assistant llm_api.py imports ------------------------------------------
def fake(name, **attrs):
    mod = types.ModuleType(name); mod.__dict__.update(attrs); sys.modules[name] = mod; return mod

class _Schema:
    def __init__(self, *a, **k): pass
class _Key(str):
    def __new__(cls, name, description=None): return str.__new__(cls, name)
fake("voluptuous", Schema=_Schema, Optional=_Key, Required=_Key)
fake("homeassistant"); fake("homeassistant.helpers"); fake("homeassistant.util")
fake("homeassistant.core", HomeAssistant=object)
fake("homeassistant.helpers.device_registry", DeviceEntry=object)
class Tool:
    pass
class API:
    def __init__(self, hass, id, name): self.hass, self.id, self.name = hass, id, name
fake("homeassistant.helpers.llm", Tool=Tool, API=API, ToolInput=object, LLMContext=object, APIInstance=object)
sys.modules["homeassistant.helpers"].device_registry = sys.modules["homeassistant.helpers.device_registry"]
sys.modules["homeassistant.helpers"].llm = sys.modules["homeassistant.helpers.llm"]
NOW = datetime(2026, 12, 7, 17, 0, tzinfo=timezone(timedelta(hours=13)))
fake("homeassistant.util.dt", now=lambda: NOW, utcnow=lambda: NOW, get_default_time_zone=lambda: NOW.tzinfo)
sys.modules["homeassistant.util"].dt = sys.modules["homeassistant.util.dt"]

# load the integration as a package so its relative imports work, without running its __init__
pkg = types.ModuleType("ksh_family_hub"); pkg.__path__ = [base]; sys.modules["ksh_family_hub"] = pkg
fake("ksh_family_hub.const", DOMAIN="ksh_family_hub", MODULE_CALENDAR="calendar", MODULE_CHORES="chores",
     MODULE_FINANCE="finance", MODULE_RECIPES="recipes")
def load(name):
    spec = importlib.util.spec_from_file_location(f"ksh_family_hub.{name}", os.path.join(base, *name.split(".")) + ".py")
    mod = importlib.util.module_from_spec(spec); sys.modules[spec.name] = mod; spec.loader.exec_module(mod); return mod
ai = load("ai_privacy"); assist = load("assist"); llm_api = load("llm_api")
chores = importlib.util.module_from_spec(importlib.util.spec_from_file_location("chores_logic", os.path.join(base, "chores", "logic.py")))
chores.__spec__.loader.exec_module(chores)
cal = importlib.util.module_from_spec(importlib.util.spec_from_file_location("cal_logic", os.path.join(base, "family_calendar", "logic.py")))
cal.__spec__.loader.exec_module(cal)

family = [
    {"id": "a", "name": "Jordan Demo", "preferred_name": "", "role": "adult"},
    {"id": "k1", "name": "Emma Demo", "preferred_name": "", "role": "child"},
    {"id": "k2", "name": "Elsie Demo", "preferred_name": "", "role": "child"},
    {"id": "k3", "name": "Sam Demo", "preferred_name": "Sammy", "role": "child"},
]

# ---- settings -------------------------------------------------------------------------------------------------------
assert ai.clean(None) == ai.DEFAULTS
assert ai.clean({"names": "nope", "money": "say", "points": "yes", "actions": False}) == \
    {**ai.DEFAULTS, "money": "say", "actions": False}

# ---- names ----------------------------------------------------------------------------------------------------------
assert ai.labels(family, "first") == {"a": "Jordan", "k1": "Emma", "k2": "Elsie", "k3": "Sammy"}
assert ai.labels(family, "initials") == {"a": "J.", "k1": "Em.", "k2": "El.", "k3": "S."}
assert ai.labels(family, "anonymous") == {"a": "Adult 1", "k1": "Child 1", "k2": "Child 2", "k3": "Child 3"}
people = ai.label_people(family, "anonymous")
assert assist.first_name(people["k2"]) == "Child 2"
assert assist.names(["k1", "a"], people) == "Child 1 and Adult 1"
# what someone says (or the AI passes on) finds the right person, by label or real name
assert ai.matches(people["k2"], "child 2") and ai.matches(people["k2"], "Elsie") and ai.matches(people["k2"], "elsie demo")
assert not ai.matches(people["k2"], "Emma") and not ai.matches(people["k2"], "")
assert ai.matches(ai.label_people(family, "initials")["k1"], "Em")

# ---- calendar detail ------------------------------------------------------------------------------------------------
tz = NOW.tzinfo
data = {"events": [{"id": "e1", "title": "Dentist", "emoji": "🦷", "category": "health", "people": ["k1"],
                    "date": "2026-12-07", "end_date": None, "all_day": False, "start_time": "09:30", "end_time": None,
                    "repeat": {"type": "none"}, "location": "Main St", "notes": "Bring the card"}]}
day = date(2026, 12, 7)
full = assist.calendar_events(data, day, day, people, cal.occurs_on, tz)[0]
assert full["summary"] == "🦷 Dentist" and full["location"] == "Main St" and "Bring the card" in full["description"]
assert "Child 1" in full["description"]
titles = assist.calendar_events(data, day, day, people, cal.occurs_on, tz, "titles")[0]
assert titles["location"] is None and "Bring the card" not in titles["description"] and "Child 1" in titles["description"]
busy = assist.calendar_events(data, day, day, people, cal.occurs_on, tz, "busy")[0]
assert busy["summary"] == "Busy" and busy["description"] is None and busy["location"] is None
assert assist.day_summary([busy]) == "09:30 Busy"

# ---- money ----------------------------------------------------------------------------------------------------------
balances = {"k1": {"cash": 1250, "bank": 4000}, "k2": {"cash": 0, "bank": 500}}
screen = llm_api.money_lines(people, balances, "NZD", "Elsie")
assert screen == ["**Elsie**: Cash $0.00 · Bank $5.00 · **Total $5.00**"], screen   # real names on a screen
told = llm_api.money_lines(people, balances, "NZD", "child 1", label=assist.first_name, bold=False)
assert told == ["Child 1: Cash $12.50 · Bank $40.00 · Total $52.50"], told         # the AI only gets the label
assert llm_api.money_lines(people, balances, "NZD", "Nobody") is None

# ---- the AI's rules -------------------------------------------------------------------------------------------------
mods = {"calendar": True, "chores": True, "finance": True, "recipes": True}
text = llm_api.prompt(ai.DEFAULTS, mods)
assert llm_api.REPLY in text and "first name only" in text and "you may say how many points" in text
text = llm_api.prompt({**ai.DEFAULTS, "names": "anonymous", "money": "off", "points": False, "calendar": "busy"}, mods)
assert "Child 1" in text and llm_api.NO_MONEY in text and "Do not tell anyone's chore points" in text and "busy" in text
assert "show_family_money" not in text
names_of = lambda cfg, m=mods: [t.name for t in llm_api.tools_for(cfg, m)]
assert names_of(ai.DEFAULTS) == ["show_family_money", "family_day", "family_chore_done", "family_add_event", "family_plan_meal"]
assert names_of({**ai.DEFAULTS, "money": "off", "actions": False}) == ["family_day"]
assert names_of(ai.DEFAULTS, {"finance": True}) == ["show_family_money"]

# ---- days and times -------------------------------------------------------------------------------------------------
assert llm_api.parse_day("tomorrow", day) == date(2026, 12, 8)
assert llm_api.parse_day("", day) == day and llm_api.parse_day("2026-12-25", day) == date(2026, 12, 25)
assert llm_api.parse_day("next blue moon", day) is None
assert llm_api._clock("7:30") == "07:30" and llm_api._clock(None) is None
try:
    llm_api._clock("25:00"); raise SystemExit("25:00 accepted")
except ValueError:
    pass

# ---- what was meant -------------------------------------------------------------------------------------------------
opts = [("Feed the cat", 1), ("Feed the dog", 2), ("Empty the bins", 3), ("Bins out", 4)]
assert assist.best_matches("feed the cat", opts) == [1]
assert assist.best_matches("cat", opts) == [1]
assert assist.best_matches("feed", opts) == [1, 2]
assert assist.best_matches("put the bins out", opts) == [4]
assert assist.best_matches("homework", opts) == []

# ---- ticking off a chore by voice -----------------------------------------------------------------------------------
class Store:
    def __init__(self, data): self.data, self.lock, self.saved = data, asyncio.Lock(), 0
    async def async_save(self): self.saved += 1
cdata = chores.empty_data()
cdata["chores"] = [
    {"id": "c1", "name": "Feed the cat", "emoji": "🐱", "points": 2, "assignees": ["k1"], "requires_approval": True,
     "start": "2026-12-07", "recurrence": {"type": "daily"}, "active": True},
    {"id": "c2", "name": "Empty the bins", "emoji": "🗑️", "points": 3, "assignees": [], "requires_approval": True,
     "start": "2026-12-07", "recurrence": {"type": "daily"}, "active": True},
]
store = Store(cdata)
fake("ksh_family_hub.chores", get_store=lambda hass: store, logic=chores)
async def labelled(hass): return people
fake("ksh_family_hub.entity", people_by_id=labelled)
ai.settings = lambda hass: dict(ai.DEFAULTS)
run = lambda coro: asyncio.run(coro)

r = run(llm_api.chore_done(None, "feed the cat", None))              # one person it is for: them
assert r["done"] and "Child 1" in r["say"] and "approve" in r["say"], r
assert cdata["instances"]["c1:2026-12-07"]["status"] == "done" and store.saved == 1
assert "error" in run(llm_api.chore_done(None, "feed the cat", None))   # already done: nothing open by that name
r = run(llm_api.chore_done(None, "bins", None))                      # anyone's chore: who?
assert "ask" in r and store.saved == 1, r
r = run(llm_api.chore_done(None, "bins", "Elsie"))                    # a real name works too
assert r["done"] and cdata["instances"]["c2:2026-12-07"]["done_by"] == "k2", r
assert "ask" in run(llm_api.chore_done(None, "homework", "Nobody"))
# a chore missed yesterday can still be ticked off, and the answer says which day it was for
cdata["chores"][0]["start"] = "2026-12-06"
r = run(llm_api.chore_done(None, "feed the cat", "Emma"))
assert r["done"] and "Sunday" in r["say"] and cdata["instances"]["c1:2026-12-06"]["status"] == "done", r

# ---- the day, as the AI is told it ----------------------------------------------------------------------------------
lines = assist.chores_on(cdata, day, people, chores, with_points=False)
assert lines == ["🐱 Feed the cat (Child 1), done, waiting for an adult to approve it",
                 "🗑️ Empty the bins (anyone), done, waiting for an adult to approve it"], lines
assert "points" in assist.chores_on(chores.empty_data() | {"chores": cdata["chores"], "instances": {}}, day, people, chores)[0]

print("OK")
