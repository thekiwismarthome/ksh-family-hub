// Run: node tests/timer-lists.test.mjs
import assert from 'node:assert/strict';
import * as tl from '../src/modules/recipes/services/timer-lists.js';

const states = {
  'timer_list.kitchen_tablet_timers': { state: '1', last_updated: 'a', attributes: { friendly_name: 'Kitchen Tablet Timers' } },
  'timer_list.hall_panel_timers': { state: '0', last_updated: 'b', attributes: { friendly_name: 'Hall Panel Timers' } },
  'light.x': { state: 'on', attributes: {} },
};
assert.deepEqual(tl.timerListIds(states), ['timer_list.hall_panel_timers', 'timer_list.kitchen_tablet_timers']);
assert.deepEqual(tl.timerDevices(states).map(d => d.name), ['Hall Panel', 'Kitchen Tablet']);
assert.deepEqual(tl.timerListIds({ 'light.x': {} }), []);
assert.notEqual(tl.timerListSignature(states), tl.timerListSignature({ ...states, 'timer_list.hall_panel_timers': { ...states['timer_list.hall_panel_timers'], state: '1' } }));

const calls = [];
const hass = {
  callWS: async msg => {
    calls.push(msg);
    if (msg.service === 'get_timers') return { response: { 'timer_list.kitchen_tablet_timers': { timers: [
      { timer_id: 'A', name: null, status: 'active', created_duration: 420, total_duration: 420, finishes_at: '2026-12-07T04:22:36.239Z', remaining: 393.5 },
      { timer_id: 'B', name: 'Pasta', status: 'paused', created_duration: 600, total_duration: 600, finishes_at: null, paused_remaining: 250, remaining: 250 },
      { timer_id: 'C', name: 'Old', status: 'finished', total_duration: 60, remaining: 0 },
    ] }, 'timer_list.hall_panel_timers': { timers: [] } } };
    if (msg.service === 'create_timer') return { response: { [msg.target.entity_id]: { timer_id: 'NEW' } } };
  },
  callService: async (...a) => { calls.push(a); },
};
const list = await tl.fetchTimerLists(hass, states, tl.timerListIds(states), s => `${s / 60} min timer`);
assert.equal(list.length, 2);
assert.equal(list[0].label, '7 min timer');
assert.equal(list[0].sub, 'Kitchen Tablet');
assert.equal(list[0].running, true);
assert.equal(list[0].endsAt, Date.parse('2026-12-07T04:22:36.239Z'));
assert.equal(list[1].label, 'Pasta');
assert.equal(list[1].running, false);
assert.equal(list[1].remaining, 250);
assert.deepEqual(calls[0].service_data, { status: ['active', 'paused'] });

assert.equal(await tl.createTimer(hass, 'timer_list.hall_panel_timers', 90, 'Eggs'), 'NEW');
assert.deepEqual(calls.at(-1).service_data, { duration: '00:01:30', name: 'Eggs' });
assert.equal((await tl.createTimer(hass, 'timer_list.hall_panel_timers', 3725, '')), 'NEW');
assert.deepEqual(calls.at(-1).service_data, { duration: '01:02:05' });

await tl.addTimerTime(hass, list[0], 60);
assert.deepEqual(calls.at(-1), ['timer_list', 'add_time', { timer_id: 'A', duration: '00:01:00' }, { entity_id: 'timer_list.kitchen_tablet_timers' }]);
await tl.cancelTimer(hass, list[1]);
assert.equal(calls.at(-1)[1], 'cancel_timer');
assert.deepEqual(await tl.fetchTimerLists(hass, states, [], () => ''), []);
console.log('OK');
