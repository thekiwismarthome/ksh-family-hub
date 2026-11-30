// Home and garden jobs by time of year. Edit this list freely: add a line, change its months, or remove it.
//
// `months` are for the southern hemisphere (New Zealand); homes north of the equator see them six months later.
// An id is what remembers that a family added or skipped a job, so keep ids unchanged when rewording.
const J = (id, emoji, name, months, hint = '') => ({ id, emoji, name, months, hint });

export const SEASONAL_JOBS = [
  // spring
  J('plant-potatoes', '🥔', 'Plant potatoes', [9], 'Planted now, they are ready around Christmas time'),
  J('sow-tomatoes', '🍅', 'Sow tomato and capsicum seeds indoors', [9]),
  J('plant-tomatoes', '🍅', 'Plant tomatoes outside', [10, 11], 'Once frosts are over (in New Zealand, around Labour Weekend)'),
  J('feed-citrus-sep', '🍋', 'Feed the citrus trees', [9]),
  J('prune-citrus', '✂️', 'Prune the citrus trees', [9, 10], 'After picking, once frosts have passed'),
  J('lawn-spring', '🌱', 'Feed, sow or repair the lawn', [9, 10]),
  J('trim-hedges-spring', '🌳', 'Trim the hedges', [10, 11]),
  J('slugs-aphids', '🐌', 'Check for slugs and aphids', [10]),
  J('mulch', '🍂', 'Mulch the gardens', [11], 'Keeps the soil damp over summer'),
  J('service-mower', '🚜', 'Service the lawnmower', [9]),
  J('smoke-alarms-spring', '🔔', 'Test the smoke alarms', [9], 'A good habit when the clocks change'),
  J('wash-outside', '🪟', 'Wash windows, deck and paths', [10]),
  // summer
  J('watering', '💧', 'Check hoses and the watering system', [12]),
  J('tomato-care', '🍅', 'Tie up, trim and feed the tomatoes', [12, 1, 2]),
  J('harvest-garlic', '🧄', 'Harvest the garlic', [12, 1], 'Around the longest day'),
  J('feed-citrus-dec', '🍋', 'Feed the citrus trees', [12]),
  J('deadhead', '🌹', 'Remove spent roses and flowers', [12, 1]),
  J('prune-stonefruit', '🍑', 'Prune plum, peach and apricot trees', [1, 2, 3], 'After harvest, on a dry day'),
  J('winter-veg', '🥦', 'Plant winter vegetables', [2]),
  J('fire-safety', '🔥', 'Clear dry grass and check fire rules', [12]),
  J('clean-bbq', '🍖', 'Clean the barbecue', [12]),
  J('flea-treatment', '🐾', 'Check the pets’ flea treatment', [1]),
  // autumn
  J('lawn-autumn', '🌱', 'Sow or patch the lawn', [3, 4]),
  J('trim-hedges-autumn', '🌳', 'Trim the hedges again', [3]),
  J('feed-citrus-mar', '🍋', 'Feed the citrus trees', [3]),
  J('spring-bulbs', '🌷', 'Plant spring bulbs', [4, 5]),
  J('broad-beans', '🫘', 'Sow broad beans or a cover crop', [4, 5]),
  J('rake-leaves', '🍁', 'Rake leaves into the compost', [4, 5]),
  J('gutters', '🏠', 'Clear the gutters', [5]),
  J('chimney', '🧹', 'Sweep the chimney', [3, 4], 'Before the fire is needed'),
  J('heatpump-filters', '♨️', 'Clean the heat pump filters', [3]),
  J('smoke-alarms-autumn', '🔔', 'Test the smoke alarms', [4], 'A good habit when the clocks change'),
  J('copper-leaf-fall', '🍎', 'Copper spray the fruit trees', [5], 'As the leaves fall'),
  // winter
  J('plant-garlic', '🧄', 'Plant garlic', [6], 'Around the shortest day'),
  J('plant-strawberries', '🍓', 'Plant strawberries', [6, 7]),
  J('bare-root', '🌳', 'Plant bare-root fruit trees and roses', [6, 7]),
  J('prune-apples', '🍐', 'Prune apple and pear trees', [6, 7, 8], 'While they are dormant'),
  J('prune-grapes', '🍇', 'Prune the grapevines', [6, 7]),
  J('prune-roses', '🌹', 'Prune roses and hydrangeas', [7]),
  J('sprout-potatoes', '🥔', 'Sprout seed potatoes', [7]),
  J('frost-cover', '❄️', 'Cover frost-tender plants', [6]),
  J('damp-mould', '💨', 'Check for damp and mould', [6]),
  J('garden-tools', '🛠️', 'Clean and sharpen the garden tools', [7]),
  J('spray-buds', '🍑', 'Spray fruit trees before the buds open', [8]),
];

export const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** A job that was added or skipped stays away this long: past the rest of its time, and back for the next one. */
export const QUIET_DAYS = 240;
export const SEASONAL_POINTS = 3;

const shift = (month, north) => (north ? ((month + 5) % 12) + 1 : month);

/** The job with its months as they apply to this home. */
export const jobsFor = north => SEASONAL_JOBS.map(j => ({ ...j, months: j.months.map(m => shift(m, north)) }));

export function seasonOf(month, north) {
  const south = north ? shift(month, true) : month;      // shifting by six months works both ways
  return ['Summer', 'Summer', 'Autumn', 'Autumn', 'Autumn', 'Winter', 'Winter', 'Winter', 'Spring', 'Spring', 'Spring', 'Summer'][south - 1];
}

export const monthsText = months => (months.length === 1 ? MONTH_NAMES[months[0] - 1]
  : `${MONTH_NAMES[months[0] - 1]}–${MONTH_NAMES[months.at(-1) - 1]}`);

const dayNumber = iso => Math.round(Date.parse(`${iso}T00:00:00Z`) / 86400000);

/** "added", "skipped" or null: what the family did with this job this time round. */
export function jobState(handled, id, today) {
  const rec = handled?.[id];
  return rec && dayNumber(today) - dayNumber(rec.on) < QUIET_DAYS ? rec.how : null;
}

/** The jobs to suggest today: in season and not yet added or skipped. */
export function suggestions(handled, today, north) {
  const month = Number(today.slice(5, 7));
  return jobsFor(north).filter(j => j.months.includes(month) && !jobState(handled, j.id, today));
}

/** Everything, grouped by season, starting with the current one. */
export function bySeason(today, north) {
  const order = ['Spring', 'Summer', 'Autumn', 'Winter'];
  const now = order.indexOf(seasonOf(Number(today.slice(5, 7)), north));
  const jobs = jobsFor(north);
  return order.map((_, i) => order[(now + i) % 4]).map(season => ({ season, jobs: jobs.filter(j => seasonOf(j.months[0], north) === season) }));
}

/** The coming Saturday (today, on a weekend). */
export function comingWeekend(today) {
  const d = new Date(`${today}T00:00:00Z`);
  const weekday = (d.getUTCDay() + 6) % 7;               // 0 = Monday
  if (weekday < 5) d.setUTCDate(d.getUTCDate() + (5 - weekday));
  return d.toISOString().slice(0, 10);
}

/** When a job added now is due: this coming weekend if it is in season, else the first weekend of its next month. */
export function nextDate(months, today) {
  const [year, month] = today.split('-').map(Number);
  if (months.includes(month)) return comingWeekend(today);
  const ahead = Math.min(...months.map(m => (m - month + 12) % 12));
  return comingWeekend(new Date(Date.UTC(year, month - 1 + ahead, 1)).toISOString().slice(0, 10));
}
