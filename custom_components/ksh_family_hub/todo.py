"""To-do lists for Home Assistant: today's chores and routines, and the shopping lists shared with everyone.

Today's chores are read only: ticking a chore off needs to know who did it, which is done in the hub. Shopping lists
can be added to, ticked off and cleared from Assist ("add milk to the shopping list"). Private lists are not shown.
"""
from __future__ import annotations

import logging

from homeassistant.components.todo import TodoItem, TodoItemStatus, TodoListEntity, TodoListEntityFeature
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.util import dt as dt_util

from . import assist
from .const import DOMAIN, MODULE_CHORES, MODULE_SHOPPING
from .entity import HubEntity, people_by_id

_LOGGER = logging.getLogger(__name__)


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    modules = hass.data.get(DOMAIN, {}).get("modules", {})
    if modules.get(MODULE_CHORES):
        async_add_entities([ChoresToday(entry)])
    if modules.get(MODULE_SHOPPING):
        _setup_shopping(hass, entry, async_add_entities)


# ---------------------------------------------------------------------------
# Chores
# ---------------------------------------------------------------------------

class ChoresToday(HubEntity, TodoListEntity):
    """Today's chores and routines, with chores still not done from earlier days first. The state is how many are left."""

    _attr_name = "Chores today"
    _attr_icon = "mdi:broom"
    _attr_supported_features = TodoListEntityFeature(0)
    daily = True

    def __init__(self, entry: ConfigEntry) -> None:
        super().__init__(entry, "chores_today")
        from .chores.const import EVENT_UPDATED
        self.events = (EVENT_UPDATED,)
        self._attr_todo_items = []

    async def async_reload_data(self) -> None:
        from .chores import logic
        from .chores.const import DOMAIN as CHORES
        store = self.hass.data.get(CHORES, {}).get("store")
        if store is None:
            self._attr_todo_items = []
            return
        now = dt_util.now()
        items = assist.chore_items(store.data, now.date(), now, await people_by_id(self.hass), logic)
        self._attr_todo_items = [
            TodoItem(summary=i["summary"], uid=i["uid"], description=i["description"], due=i["due"],
                     status=TodoItemStatus.COMPLETED if i["done"] else TodoItemStatus.NEEDS_ACTION)
            for i in items
        ]


# ---------------------------------------------------------------------------
# Shopping
# ---------------------------------------------------------------------------

def _shopping_storage(hass: HomeAssistant):
    from .shopping import DATA_STORAGE
    from .shopping.const import DOMAIN as SHOPPING
    return hass.data.get(SHOPPING, {}).get(DATA_STORAGE)


def _shared(lst) -> bool:
    return lst.owner_id is None


def _setup_shopping(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    """One to-do list per shared shopping list. Lists made later get one too; a deleted list's entity goes."""
    from .shopping.const import EVENT_LIST_DELETED, EVENT_LIST_UPDATED
    added: dict[str, ShoppingTodo] = {}

    @callback
    def sync(_event: Event | None = None) -> None:
        storage = _shopping_storage(hass)
        if storage is None:
            return
        shared = {lst.id: lst for lst in storage.get_lists(is_admin=True) if _shared(lst)}
        new = [ShoppingTodo(entry, lst.id, lst.name) for lid, lst in shared.items() if lid not in added]
        for ent in new:
            added[ent.list_id] = ent
        if new:
            async_add_entities(new)
        for lid in [lid for lid in added if lid not in shared]:
            ent = added.pop(lid)
            registry = er.async_get(hass)
            if ent.entity_id and registry.async_get(ent.entity_id):
                registry.async_remove(ent.entity_id)
            elif ent.hass is not None:
                hass.async_create_task(ent.async_remove())

    sync()
    entry.async_on_unload(hass.bus.async_listen(EVENT_LIST_UPDATED, sync))
    entry.async_on_unload(hass.bus.async_listen(EVENT_LIST_DELETED, sync))


class ShoppingTodo(HubEntity, TodoListEntity):
    _attr_icon = "mdi:cart"
    _attr_supported_features = (
        TodoListEntityFeature.CREATE_TODO_ITEM
        | TodoListEntityFeature.UPDATE_TODO_ITEM
        | TodoListEntityFeature.DELETE_TODO_ITEM
    )

    def __init__(self, entry: ConfigEntry, list_id: str, name: str) -> None:
        super().__init__(entry, f"shopping_{list_id}")
        from .shopping import const
        self.events = (const.EVENT_ITEM_ADDED, const.EVENT_ITEM_UPDATED, const.EVENT_ITEM_CHECKED,
                       const.EVENT_ITEM_DELETED, const.EVENT_LIST_UPDATED)
        self.list_id = list_id
        self._attr_name = name
        self._attr_todo_items = []

    def _storage(self):
        storage = _shopping_storage(self.hass)
        if storage is None:
            raise HomeAssistantError("Shopping is not running")
        return storage

    async def async_reload_data(self) -> None:
        storage = _shopping_storage(self.hass)
        lst = storage.get_list(self.list_id) if storage else None
        if lst is None:
            self._attr_todo_items = []
            return
        self._attr_name = lst.name
        items = sorted(storage.get_items(self.list_id), key=lambda i: (i.checked, i.order_index))
        self._attr_todo_items = [
            TodoItem(summary=i.name, uid=i.id, description=assist.shopping_details(i),
                     status=TodoItemStatus.COMPLETED if i.checked else TodoItemStatus.NEEDS_ACTION)
            for i in items
        ]

    def _item(self, uid: str):
        item = next((i for i in self._storage().get_items(self.list_id) if i.id == uid), None)
        if item is None:
            raise HomeAssistantError("That item is not on the list")
        return item

    async def _changed(self) -> None:
        """Show a change at once, so a command straight after it (\"now tick it off\") finds the item."""
        await self.async_reload_data()
        self.async_write_ha_state()

    async def async_create_todo_item(self, item: TodoItem) -> None:
        from .shopping.const import EVENT_ITEM_ADDED
        storage = self._storage()
        name = (item.summary or "").strip()
        if not name:
            raise HomeAssistantError("Say what to add")
        fields = {"name": name[:1].upper() + name[1:], "category_id": "other"}
        try:
            match = next(iter(storage.search_products(name, limit=1)), None)
        except Exception:  # noqa: BLE001 - a search problem must not stop the item being added
            _LOGGER.debug("Product search failed for %s", name, exc_info=True)
            match = None
        if match is not None and match.name.casefold() == name.casefold():
            fields.update(name=match.name, category_id=match.category_id or "other", product_id=match.id)
        new = await storage.add_item(self.list_id, **fields)
        if new is None:
            raise HomeAssistantError("That list no longer exists")
        if item.status == TodoItemStatus.COMPLETED:
            await storage.check_item(new.id, True)
        self.hass.bus.async_fire(EVENT_ITEM_ADDED, {"list_id": self.list_id, "item_id": new.id, "item": new.to_dict()})
        await self._changed()

    async def async_update_todo_item(self, item: TodoItem) -> None:
        """Rename, tick or untick. The description (amount and note) is not changed from here."""
        from .shopping.const import EVENT_ITEM_CHECKED, EVENT_ITEM_UPDATED
        storage = self._storage()
        current = self._item(item.uid)
        name = (item.summary or "").strip()
        if name and name != current.name:
            await storage.update_item(current.id, name=name)
            self.hass.bus.async_fire(EVENT_ITEM_UPDATED, {"list_id": self.list_id, "item_id": current.id,
                                                          "item": current.to_dict()})
        checked = item.status == TodoItemStatus.COMPLETED
        if item.status is not None and checked != current.checked:
            await storage.check_item(current.id, checked)
            self.hass.bus.async_fire(EVENT_ITEM_CHECKED, {"list_id": self.list_id, "item_id": current.id,
                                                          "checked": checked})
        await self._changed()

    async def async_delete_todo_items(self, uids: list[str]) -> None:
        from .shopping.const import EVENT_ITEM_DELETED
        storage = self._storage()
        for uid in uids:
            self._item(uid)
            if await storage.delete_item(uid):
                self.hass.bus.async_fire(EVENT_ITEM_DELETED, {"item_id": uid})
        await self._changed()
