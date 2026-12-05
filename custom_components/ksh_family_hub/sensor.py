"""Sensors: the recipe timers, and a few plain-language summaries of the family's day for Assist and AI agents.

Children are named by first name only. Points are shown; money (pocket money, finance) never is.
"""
from __future__ import annotations

import asyncio
from datetime import timedelta

from homeassistant.components.sensor import SensorEntity, SensorStateClass
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.util import dt as dt_util

from . import assist
from .const import DOMAIN, MODULE_CALENDAR, MODULE_CHORES, MODULE_RECIPES
from .entity import HubEntity, people_by_id


async def async_setup_entry(
    hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    modules = hass.data.get(DOMAIN, {}).get("modules", {})
    if modules.get(MODULE_RECIPES):
        from .recipes.sensor import async_setup_entry as setup_recipe_sensors

        await setup_recipe_sensors(hass, entry, async_add_entities)
        async_add_entities([DinnerTonight(entry)])
    if modules.get(MODULE_CALENDAR):
        async_add_entities([TodayInCalendar(entry)])
    if modules.get(MODULE_CHORES):
        async_add_entities([ChoresLeft(entry)])
        _setup_points(hass, entry, async_add_entities)


class DinnerTonight(HubEntity, SensorEntity):
    """What is planned for dinner today. Breakfast, lunch and tomorrow's dinner are in the attributes."""

    _attr_name = "Dinner tonight"
    _attr_icon = "mdi:silverware-fork-knife"
    daily = True

    def __init__(self, entry: ConfigEntry) -> None:
        super().__init__(entry, "dinner_tonight")
        from .recipes.const import EVENT_MEAL_PLAN_UPDATED, EVENT_RECIPE_DELETED, EVENT_RECIPE_UPDATED
        self.events = (EVENT_MEAL_PLAN_UPDATED, EVENT_RECIPE_UPDATED, EVENT_RECIPE_DELETED)

    async def async_reload_data(self) -> None:
        from .recipes import DATA_STORAGE
        from .recipes.const import DOMAIN as RECIPES
        storage = self.hass.data.get(RECIPES, {}).get(DATA_STORAGE)
        if storage is None:
            self._attr_native_value = None
            return
        today = dt_util.now().date()
        entries = storage.get_meal_plan_entries()
        meals = assist.meals_on(entries, today, storage._recipes)
        tomorrow = assist.meals_on(entries, today + timedelta(days=1), storage._recipes)
        self._attr_native_value = assist.dinner_state(meals)
        self._attr_extra_state_attributes = {
            "today": {meal: " and ".join(names) for meal, names in meals.items()},
            "dinner_tomorrow": assist.dinner_state(tomorrow),
        }


class TodayInCalendar(HubEntity, SensorEntity):
    """Today's family events in one line, e.g. '09:30 🦷 Dentist (Sam); 16:00 🏊 Swimming (Alex)'."""

    _attr_name = "Today in the calendar"
    _attr_icon = "mdi:calendar-today"
    daily = True

    def __init__(self, entry: ConfigEntry) -> None:
        super().__init__(entry, "calendar_today")
        from .family_calendar.const import EVENT_UPDATED
        self.events = (EVENT_UPDATED,)

    async def async_reload_data(self) -> None:
        from .family_calendar import logic
        from .family_calendar.const import DOMAIN as CALENDAR
        store = self.hass.data.get(CALENDAR, {}).get("store")
        if store is None:
            self._attr_native_value = None
            return
        today = dt_util.now().date()
        events = assist.calendar_events(store.data, today, today, await people_by_id(self.hass), logic.occurs_on,
                                        dt_util.get_default_time_zone())
        self._attr_native_value = assist.day_summary(events)


class ChoresLeft(HubEntity, SensorEntity):
    """How many of today's chores and routines are left, and which."""

    _attr_name = "Chores left today"
    _attr_icon = "mdi:broom"
    daily = True

    def __init__(self, entry: ConfigEntry) -> None:
        super().__init__(entry, "chores_left")
        from .chores.const import EVENT_UPDATED
        self.events = (EVENT_UPDATED,)

    async def async_reload_data(self) -> None:
        from .chores import logic
        from .chores.const import DOMAIN as CHORES
        store = self.hass.data.get(CHORES, {}).get("store")
        if store is None:
            self._attr_native_value = None
            return
        now = dt_util.now()
        items = assist.chore_items(store.data, now.date(), now, await people_by_id(self.hass), logic)
        self._attr_native_value = assist.chores_left_summary(items)
        self._attr_extra_state_attributes = {"left": len([i for i in items if not i["done"]]), "total": len(items)}


def _setup_points(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    """One points sensor per child. Children added later get one; a removed child's sensor goes."""
    from .people import EVENT_PEOPLE_UPDATED
    added: dict[str, ChildPoints] = {}
    lock = asyncio.Lock()

    async def sync() -> None:
        async with lock:
            await _sync()

    async def _sync() -> None:
        children = {pid: p for pid, p in (await people_by_id(hass)).items() if p.get("role") == "child"}
        new = [ChildPoints(entry, pid, assist.first_name(p)) for pid, p in children.items() if pid not in added]
        for ent in new:
            added[ent.person_id] = ent
        if new:
            async_add_entities(new)
        for pid in [pid for pid in added if pid not in children]:
            ent = added.pop(pid)
            registry = er.async_get(hass)
            if ent.entity_id and registry.async_get(ent.entity_id):
                registry.async_remove(ent.entity_id)
            elif ent.hass is not None:
                await ent.async_remove()

    @callback
    def on_people(_event: Event) -> None:
        hass.async_create_task(sync())

    hass.async_create_task(sync())
    entry.async_on_unload(hass.bus.async_listen(EVENT_PEOPLE_UPDATED, on_people))


class ChildPoints(HubEntity, SensorEntity):
    """A child's chore points (not money)."""

    _attr_icon = "mdi:star-circle"
    _attr_native_unit_of_measurement = "points"
    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, entry: ConfigEntry, person_id: str, first: str) -> None:
        super().__init__(entry, f"points_{person_id}")
        from .chores.const import EVENT_UPDATED
        self.events = (EVENT_UPDATED,)
        self.person_id = person_id
        self._attr_name = f"{first}'s points"

    async def async_reload_data(self) -> None:
        from .chores import logic
        from .chores.const import DOMAIN as CHORES
        store = self.hass.data.get(CHORES, {}).get("store")
        people = await people_by_id(self.hass)
        if self.person_id in people:
            self._attr_name = f"{assist.first_name(people[self.person_id])}'s points"
        if store is None:
            self._attr_native_value = None
            return
        self._attr_native_value = logic.balances(store.data).get(self.person_id, 0)
