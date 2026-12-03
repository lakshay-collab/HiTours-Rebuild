// Turns Ask HI's slots into a real result count, using the exact same catalogue + filter engine
// the destination listing pages render with — so the assistant can never claim matches exist when
// the real page would show none.
import { catalog } from '../catalog';
import { applyFilters, emptySelection, themesOf } from '../holidays/filterModel';

const FILTER_GROUPS = ['theme', 'days', 'price', 'stars', 'experience'];

export const packagesFor = (destinationName) => catalog.filter((p) => p.destination === destinationName);

export const selectionFromSlots = (slots) => {
  const sel = emptySelection();
  FILTER_GROUPS.forEach((g) => { if (slots[g]?.length) sel[g] = slots[g]; });
  return sel;
};
const selectionFrom = selectionFromSlots;

export const matchCount = (destinationName, slots) => {
  if (!destinationName) return 0;
  return applyFilters(packagesFor(destinationName), selectionFrom(slots)).length;
};

// Which active filter groups, if dropped on their own, would bring back results — the groups
// actually responsible for a zero-match state, not just "something" to blame.
export const blockingGroups = (destinationName, slots) => {
  const pool = packagesFor(destinationName);
  const sel = selectionFrom(slots);
  return FILTER_GROUPS.filter((g) => sel[g].length && applyFilters(pool, sel, 'holidays', g).length > 0);
};

export const GROUP_PHRASE = { theme: 'holiday type', days: 'trip length', price: 'budget', stars: 'star rating', experience: 'experience preference' };

// Which published destinations actually have packages matching a theme (e.g. "Honeymoon"), ranked
// by how many — used to suggest real destinations for a holiday type, never an invented list.
export const topDestinationsForTheme = (themeLabel, limit = 5) => {
  const counts = {};
  catalog.forEach((p) => { if (themesOf(p).includes(themeLabel)) counts[p.destination] = (counts[p.destination] || 0) + 1; });
  return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, limit).map(([name]) => name);
};
