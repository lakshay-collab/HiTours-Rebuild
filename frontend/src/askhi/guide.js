// Decides Ask HI's next guiding question (if any) and the real, inventory-backed answer chips to
// show for it. Every chip comes from buildFacets()/topDestinationsForTheme() — the exact counts the
// destination page itself would show — so the assistant can never offer an option with no packages
// behind it, and never asks about a dimension that wouldn't actually narrow anything.
import { PRICES, STARS, DURATIONS, buildFacets } from '../holidays/filterModel';
import { packagesFor, topDestinationsForTheme, selectionFromSlots } from './results';

export const FLEXIBLE = '__flexible__';
export const GUIDE_GROUPS = ['destinationName', 'price', 'stars', 'days', 'experience'];
const MAX_CHIPS = 5;

const flexChip = { value: FLEXIBLE, label: "I'm flexible" };

const destinationPrompt = (slots) => (
  slots.theme?.includes('Honeymoon')
    ? 'Which destination sounds perfect for your honeymoon?'
    : 'Which destination would you love to explore?'
);

const PROMPTS = {
  destinationName: destinationPrompt,
  price: () => 'What budget do you have in mind per person?',
  stars: () => "Lovely! What kind of stay would you prefer?",
  days: () => 'How many days are you planning for?',
  experience: () => "Any experiences you'd love to include?"
};

// Also used to offer real alternatives when a customer names a destination we don't (yet) have —
// never an invented list, always the actual top destinations for whatever holiday type they're after.
export function destinationChips(slots) {
  const theme = slots.theme?.[0] || 'Honeymoon';
  return topDestinationsForTheme(theme, MAX_CHIPS).map((name) => ({ value: name, label: name }));
}

function facetChips(group, slots, destName) {
  const pool = packagesFor(destName);
  const sel = selectionFromSlots(slots);
  const facets = buildFacets(pool, sel);
  const defs = { price: PRICES, stars: STARS, days: DURATIONS, experience: null }[group];
  const list = facets[group].filter((f) => f.count > 0).slice(0, MAX_CHIPS);
  return list.map((f) => ({ value: f.value, label: defs ? (defs.find((d) => d.key === f.value)?.label || f.label) : f.label }));
}

// slots: the conversation's current slots. skipped: group names the customer chose "I'm flexible"
// (or that a "just show me" moment waved past) for this conversation.
export function nextQuestion(slots, skipped = []) {
  const destName = slots.destinationName;
  for (const group of GUIDE_GROUPS) {
    if (skipped.includes(group)) continue;
    if (group === 'destinationName') {
      if (destName) continue;
      const chips = destinationChips(slots);
      if (chips.length < 2) continue;
      return { group, prompt: PROMPTS[group](slots), chips, allowSkip: false };
    }
    if (!destName) return null; // nothing else can be asked before a destination is set
    if (slots[group]?.length) continue; // already answered
    const chips = facetChips(group, slots, destName);
    if (chips.length < 2) continue;
    return { group, prompt: PROMPTS[group](slots), chips: [...chips, flexChip], allowSkip: true };
  }
  return null;
}
