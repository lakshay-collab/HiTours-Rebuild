// Ask HI's natural-language parser. Deterministic, dependency-free slot extraction against the
// site's own closed filter vocabulary (holidays/filterModel.js) — never calls an external AI
// service, and can never produce a filter value the listing pages don't already understand.
import { DURATIONS, PRICES } from '../holidays/filterModel';
import { resolveDestination, resolveComingSoon, resolveUnsupported } from './destinations';

const THEME_SYNONYMS = [
  ['Honeymoon', /honeymoon|romantic|romance|\bcouples?\b|anniversary/i],
  ['Family', /\bfamily\b|\bkids?\b|\bchildren\b/i],
  ['Luxury', /luxury|luxurious|premium|5[- ]?star|five[- ]?star/i],
  ['Beach', /\bbeach\b|coastal|seaside/i],
  ['Island hopping', /island[- ]?hop/i],
  ['Cruise holidays', /\bcruise\b/i],
  ['Theme parks', /theme park|disney|universal studios|water ?park/i],
  ['Culture & temples', /\bculture\b|heritage|\btemples?\b/i],
  ['Adventure', /adventure|\btrek(king)?\b|hiking|rafting|zipline/i],
  ['Nature & wildlife', /\bnature\b|wildlife|\bsafari\b|jungle|rainforest/i],
  ['City break', /city break|city trip|city escape/i],
  ['Nightlife & party', /nightlife|\bparty\b|clubbing/i],
  ['Food & markets', /food tour|street food|food trail|cooking class/i],
  ['Wellness & spa', /wellness|\bspa\b|ayurved/i],
  ['Shopping', /\bshopping\b/i],
  ['Multi-city tours', /multi[- ]?city|multi[- ]?country/i]
];

const DAYNIGHT_RE = /(\d{1,2})\s*d(?:ays?)?\s*[/-]?\s*(\d{1,2})\s*n(?:ights?)?/i;
const DAY_RE = /(\d{1,2})\s*[- ]?\s*days?\b/i;
const NIGHT_RE = /(\d{1,2})\s*[- ]?\s*nights?\b/i;

function extractTripDays(text) {
  let m = text.match(DAYNIGHT_RE);
  if (m) return parseInt(m[1], 10);
  m = text.match(DAY_RE);
  if (m) return parseInt(m[1], 10);
  m = text.match(NIGHT_RE);
  if (m) return parseInt(m[1], 10) + 1; // "4 nights" -> a 5-day trip
  return null;
}

const STAR_RE = /\b([345])\s?(?:★|-?\s?star)|\b(three|four|five)[- ]?star/i;
const STAR_WORD = { three: '3', four: '4', five: '5' };
function extractStars(text) {
  const m = text.match(STAR_RE);
  if (!m) return null;
  return m[1] || STAR_WORD[(m[2] || '').toLowerCase()] || null;
}

const BUDGET_PREFIXED_RE = /(?:₹|rs\.?|inr)\s*([\d,]+(?:\.\d+)?)\s*(k|thousand|l|lac|lakhs?)?/i;
const BUDGET_SUFFIXED_RE = /\b([\d,]+(?:\.\d+)?)\s*(k|thousand|l|lac|lakhs?)\b/i;
const BUDGET_WORD_RE = /budget\D{0,15}?([\d,]{3,}(?:\.\d+)?)\s*(k|thousand|l|lac|lakhs?)?/i;
function extractBudget(text) {
  const m = text.match(BUDGET_PREFIXED_RE) || text.match(BUDGET_SUFFIXED_RE) || text.match(BUDGET_WORD_RE);
  if (!m) return null;
  let n = parseFloat(m[1].replace(/,/g, ''));
  const unit = (m[2] || '').toLowerCase();
  if (unit.startsWith('k') || unit === 'thousand') n *= 1000;
  else if (unit.startsWith('l')) n *= 100000;
  return Math.round(n);
}

const ADULTS_RE = /(\d{1,2})\s*(adults?|people|persons?|pax|travell?ers?)\b/i;
const CHILDREN_RE = /(\d{1,2})\s*(child(?:ren)?|kids?)\b/i;
const REMOVING_RE = /\b(remove|clear|drop|without|no longer|get rid of)\b/i;
const CHEAPER_RE = /\bcheaper\b|lower budget|less expensive|reduce (the )?budget/i;
const ONLY_RE = /\bonly\b/i;

/**
 * parse(text, slots) -> { patch, notes, dest }
 * slots: { destinationName, theme: [], days: [], price: [], stars: [], adults, children }
 * patch: partial slots to merge in. notes: human-readable list of what changed, for the reply.
 */
export function parse(text, slots) {
  const lower = text.toLowerCase();
  const patch = {};
  const notes = [];
  const removing = REMOVING_RE.test(lower);

  const dest = resolveDestination(text);
  let comingSoon = null;
  let unsupported = null;
  if (dest && dest.name !== slots.destinationName) {
    patch.destinationName = dest.name;
    notes.push(`Destination: ${dest.name}`);
  } else if (!dest) {
    comingSoon = resolveComingSoon(text);
    if (!comingSoon) unsupported = resolveUnsupported(text);
  }

  let themeHit = null;
  for (const [label, re] of THEME_SYNONYMS) { if (re.test(lower)) { themeHit = label; break; } }
  if (themeHit) {
    if (removing) { patch.theme = (slots.theme || []).filter((t) => t !== themeHit); notes.push(`Removed "${themeHit}" filter`); }
    else if (ONLY_RE.test(lower)) { patch.theme = [themeHit]; notes.push(`Showing only "${themeHit}" packages`); }
    else { patch.theme = [...new Set([...(slots.theme || []), themeHit])]; notes.push(`Added "${themeHit}" filter`); }
  } else if (removing && /\btheme|style\b/.test(lower)) {
    patch.theme = []; notes.push('Cleared holiday-type filter');
  }

  const starsHit = extractStars(lower);
  if (starsHit) {
    if (removing) { patch.stars = (slots.stars || []).filter((s) => s !== starsHit); notes.push(`Removed ${starsHit}★ filter`); }
    else { patch.stars = [starsHit]; notes.push(`Hotel category: ${starsHit}★`); }
  } else if (removing && /\bstar|hotel category\b/.test(lower)) {
    patch.stars = []; notes.push('Cleared hotel-category filter');
  }

  const days = extractTripDays(lower);
  if (days) {
    const bucket = DURATIONS.find((d) => days >= d.min && days <= d.max);
    if (bucket) { patch.days = [bucket.key]; notes.push(`Duration: ${bucket.label}`); }
  } else if (removing && /\bday|night|duration\b/.test(lower)) {
    patch.days = []; notes.push('Cleared duration filter');
  }

  if (removing && /\bbudget|price\b/.test(lower)) {
    patch.price = []; notes.push('Cleared budget filter');
  } else {
    const amt = extractBudget(lower);
    if (amt != null) {
      const bucket = PRICES.find((p) => amt >= p.min && amt <= p.max);
      if (bucket) { patch.price = [bucket.key]; notes.push(`Budget: ${bucket.label}`); }
    } else if (CHEAPER_RE.test(lower)) {
      const curKey = slots.price?.[0];
      const idx = PRICES.findIndex((p) => p.key === curKey);
      if (idx > 0) { patch.price = [PRICES[idx - 1].key]; notes.push(`Lowered budget to ${PRICES[idx - 1].label}`); }
      else { patch.sort = 'price-asc'; notes.push('Sorted by lowest price first'); }
    }
  }

  const adultsM = lower.match(ADULTS_RE);
  if (adultsM) { patch.adults = parseInt(adultsM[1], 10); notes.push(`Travellers: ${patch.adults} adults${slots.children ? ` + ${slots.children} children` : ''}`); }
  const childM = lower.match(CHILDREN_RE);
  if (childM) { patch.children = parseInt(childM[1], 10); notes.push(`Children: ${patch.children}`); }

  return { patch, notes, dest, comingSoon, unsupported };
}
