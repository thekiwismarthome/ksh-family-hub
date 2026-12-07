// Home Assistant (2026.12+) "timer list" entities: one per voice satellite (Voice Preview Edition, Kiosk Satellite
// and other ESPHome satellites). A timer made on one rings on that satellite, exactly like a timer set by voice.
// Everything here is plain Home Assistant: the entities are read from hass.states and the timers are read and
// changed with the timer_list actions, so it needs no backend of its own and does nothing on older versions.

const PREFIX = 'timer_list.';

/** Entity ids of every timer list this Home Assistant has (empty before 2026.12 or with no satellites). */
export function timerListIds(states) {
  return Object.keys(states || {}).filter(id => id.startsWith(PREFIX)).sort();
}

/** "Kitchen Tablet Timers" -> "Kitchen Tablet". */
export function timerListName(states, id) {
  const name = states?.[id]?.attributes?.friendly_name || id.slice(PREFIX.length).replace(/_/g, ' ');
  return String(name).replace(/\s+timers?$/i, '').trim() || String(name);
}

/** [{ id, name }] for a chooser. */
export function timerDevices(states) {
  return timerListIds(states).map(id => ({ id, name: timerListName(states, id) }));
}

/** Changes whenever a list gains or loses a timer, so the card knows when to read them again. */
export function timerListSignature(states) {
  return timerListIds(states).map(id => `${id}:${states[id]?.state}:${states[id]?.last_updated}`).join('|');
}

const hms = seconds => {
  const s = Math.max(1, Math.round(seconds));
  const p = n => String(n).padStart(2, '0');
  return `${p(Math.floor(s / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`;
};

/**
 * The running and paused timers of the given lists, in the shape the card draws:
 * { id, entityId, timerId, label, sub, total, remaining, running, finished, source: 'timer_list' }.
 * `unnamed(seconds)` makes the label for a timer set by voice, which has no name.
 */
export async function fetchTimerLists(hass, states, ids, unnamed) {
  if (!ids.length) return [];
  const res = await hass.callWS({
    type: 'call_service', domain: 'timer_list', service: 'get_timers',
    target: { entity_id: ids }, service_data: { status: ['active', 'paused'] }, return_response: true,
  });
  const out = [];
  for (const [entityId, list] of Object.entries(res?.response ?? {})) {
    for (const t of list?.timers ?? []) {
      if (t.status !== 'active' && t.status !== 'paused') continue;
      const running = t.status === 'active';
      const total = Number(t.total_duration) || Number(t.created_duration) || 1;
      out.push({
        id: `tl-${t.timer_id}`,
        entityId,
        timerId: t.timer_id,
        label: (t.name && String(t.name).trim()) || unnamed(total),
        sub: timerListName(states, entityId),
        total,
        // An active timer ends at a fixed time, so the card counts down on its own between reads.
        endsAt: running && t.finishes_at ? Date.parse(t.finishes_at) : null,
        remaining: running ? Math.max(0, Number(t.remaining) || 0) : Math.max(0, Number(t.paused_remaining ?? t.remaining) || 0),
        running,
        finished: false,
        source: 'timer_list',
      });
    }
  }
  return out;
}

const call = (hass, service, entityId, data = {}) => hass.callService('timer_list', service, data, { entity_id: entityId });

/** Start a timer that rings on the satellite. Returns the timer id (or null). */
export async function createTimer(hass, entityId, seconds, name) {
  const res = await hass.callWS({
    type: 'call_service', domain: 'timer_list', service: 'create_timer',
    target: { entity_id: entityId }, service_data: { duration: hms(seconds), ...(name ? { name } : {}) }, return_response: true,
  });
  return res?.response?.[entityId]?.timer_id ?? null;
}

export const pauseTimer = (hass, t) => call(hass, 'pause_timer', t.entityId, { timer_id: t.timerId });
export const resumeTimer = (hass, t) => call(hass, 'unpause_timer', t.entityId, { timer_id: t.timerId });
export const cancelTimer = (hass, t) => call(hass, 'cancel_timer', t.entityId, { timer_id: t.timerId });
export const addTimerTime = (hass, t, seconds) => call(hass, 'add_time', t.entityId, { timer_id: t.timerId, duration: hms(seconds) });
