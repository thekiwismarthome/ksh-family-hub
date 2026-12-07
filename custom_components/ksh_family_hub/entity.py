"""Shared plumbing for the hub's entities: one device, refresh on the hub's own events and just after midnight."""
from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity import Entity
from homeassistant.helpers.event import async_track_time_change

from .const import DOMAIN


def hub_device(entry: ConfigEntry) -> DeviceInfo:
    return DeviceInfo(identifiers={(DOMAIN, entry.entry_id)}, name="KSH Family Hub", entry_type=DeviceEntryType.SERVICE)


async def people_by_id(hass: HomeAssistant) -> dict[str, dict]:
    """The family, each carrying the name the AI is given (`ai_name`: first name, initials or "Child 1")."""
    from . import ai_privacy
    from . import people as people_mod
    return ai_privacy.label_people(await people_mod.store(hass).all(), ai_privacy.settings(hass)["names"])


class HubEntity(Entity):
    """Listens to `events` and refreshes itself; with `daily`, also refreshes at the start of each day."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    events: tuple[str, ...] = ()
    daily = False

    def __init__(self, entry: ConfigEntry, key: str) -> None:
        super().__init__()
        self._attr_unique_id = f"{entry.entry_id}_{key}"
        self._attr_device_info = hub_device(entry)

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        from .people import EVENT_PEOPLE_UPDATED
        for name in (*self.events, EVENT_PEOPLE_UPDATED):
            self.async_on_remove(self.hass.bus.async_listen(name, self._on_event))
        if self.daily:
            self.async_on_remove(async_track_time_change(self.hass, self._on_time, hour=0, minute=0, second=5))
        await self.async_reload_data()

    @callback
    def _on_event(self, _event: Event) -> None:
        self.hass.async_create_task(self._refresh_and_write())

    @callback
    def _on_time(self, _now) -> None:
        self.hass.async_create_task(self._refresh_and_write())

    async def _refresh_and_write(self) -> None:
        await self.async_reload_data()
        if self.hass is not None and self.entity_id:
            self.async_write_ha_state()

    async def async_reload_data(self) -> None:
        """Read the hub's data again. Subclasses fill this in."""
