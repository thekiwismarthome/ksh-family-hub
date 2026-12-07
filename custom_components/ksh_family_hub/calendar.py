"""Calendars for Home Assistant: the family calendar and the meal plan.

Read only. Assist and AI agents can ask them for events ("what's on this week", "what's for dinner on Friday").
People are named by first name only (or as ai_privacy says), and the family calendar gives as much detail as it allows.
"""
from __future__ import annotations

from datetime import date, datetime, timedelta

from homeassistant.components.calendar import CalendarEntity, CalendarEvent
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.util import dt as dt_util

from . import assist
from .const import DOMAIN, MODULE_CALENDAR, MODULE_RECIPES
from .entity import HubEntity, people_by_id

LOOK_AHEAD_DAYS = 60     # how far ahead the "next event" is looked for
MAX_SPAN_DAYS = 400      # the longest range one request can ask for


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    modules = hass.data.get(DOMAIN, {}).get("modules", {})
    entities: list[CalendarEntity] = []
    if modules.get(MODULE_CALENDAR):
        entities.append(FamilyCalendar(entry))
    if modules.get(MODULE_RECIPES):
        entities.append(MealPlanCalendar(entry))
    async_add_entities(entities)


def _to_event(e: dict) -> CalendarEvent:
    return CalendarEvent(start=e["start"], end=e["end"], summary=e["summary"], description=e["description"] or None,
                         location=e["location"], uid=e["uid"])


def _window(start: datetime, end: datetime) -> tuple[date, date]:
    first = dt_util.as_local(start).date()
    last = dt_util.as_local(end).date()
    return first, min(last, first + timedelta(days=MAX_SPAN_DAYS))


def _overlaps(e: CalendarEvent, start: datetime, end: datetime) -> bool:
    return e.start_datetime_local < end and e.end_datetime_local > start


class _HubCalendar(HubEntity, CalendarEntity):
    daily = True

    def __init__(self, entry: ConfigEntry, key: str) -> None:
        super().__init__(entry, key)
        self._next: CalendarEvent | None = None

    @property
    def event(self) -> CalendarEvent | None:
        return self._next

    async def _events(self, start: date, end: date) -> list[dict]:
        raise NotImplementedError

    async def async_reload_data(self) -> None:
        now = dt_util.now()
        upcoming = [_to_event(e) for e in await self._events(now.date(), now.date() + timedelta(days=LOOK_AHEAD_DAYS))]
        self._next = next((e for e in upcoming if e.end_datetime_local > now), None)

    async def async_get_events(self, hass: HomeAssistant, start_date: datetime, end_date: datetime) -> list[CalendarEvent]:
        first, last = _window(start_date, end_date)
        found = [_to_event(e) for e in await self._events(first, last)]
        return [e for e in found if _overlaps(e, start_date, end_date)]


class FamilyCalendar(_HubCalendar):
    _attr_name = "Family calendar"
    _attr_icon = "mdi:calendar-heart"

    def __init__(self, entry: ConfigEntry) -> None:
        super().__init__(entry, "family_calendar")
        from .family_calendar.const import EVENT_UPDATED
        self.events = (EVENT_UPDATED,)

    async def _events(self, start: date, end: date) -> list[dict]:
        from .family_calendar import logic
        from .family_calendar.const import DOMAIN as CALENDAR
        store = self.hass.data.get(CALENDAR, {}).get("store")
        if store is None:
            return []
        from . import ai_privacy
        return assist.calendar_events(store.data, start, end, await people_by_id(self.hass),
                                      logic.occurs_on, dt_util.get_default_time_zone(),
                                      ai_privacy.settings(self.hass)["calendar"])


class MealPlanCalendar(_HubCalendar):
    _attr_name = "Meal plan"
    _attr_icon = "mdi:silverware-fork-knife"

    def __init__(self, entry: ConfigEntry) -> None:
        super().__init__(entry, "meal_plan")
        from .recipes.const import EVENT_MEAL_PLAN_UPDATED, EVENT_RECIPE_DELETED, EVENT_RECIPE_UPDATED
        self.events = (EVENT_MEAL_PLAN_UPDATED, EVENT_RECIPE_UPDATED, EVENT_RECIPE_DELETED)

    async def _events(self, start: date, end: date) -> list[dict]:
        storage = _recipe_storage(self.hass)
        if storage is None:
            return []
        return assist.meal_events(storage.get_meal_plan_entries(), start, end, storage._recipes,
                                  dt_util.get_default_time_zone())


def _recipe_storage(hass: HomeAssistant):
    from .recipes import DATA_STORAGE
    from .recipes.const import DOMAIN as RECIPES
    return hass.data.get(RECIPES, {}).get(DATA_STORAGE)
