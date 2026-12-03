// Ask HI destination resolver. Derives every destination's final /holidays route straight from
// COUNTRY_HREF (destinationsData.js) so this never drifts from the real routing table in App.js.
import { destinations, COUNTRY_HREF, isComingSoon } from '../destinationsData';

// Extra words/misspellings a destination should also match on, beyond its own name.
const ALIASES = {
  Bali: ['indonesia', 'ubud', 'seminyak', 'kuta', 'nusa penida', 'gili', 'baly', 'balli'],
  'Sri Lanka': ['srilanka', 'ceylon'],
  'South Korea': ['korea', 'skorea'],
  Vietnam: ['vietnaam', 'vietnan'],
  Thailand: ['thiland', 'thialand'],
  Egypt: ['cairo', 'luxor', 'giza', 'nile'],
  Europe: ['switzerland', 'swiss', 'france', 'paris', 'germany', 'netherlands', 'austria', 'belgium', 'rome', 'venice', 'amsterdam']
};

// name -> { path, forceParams } derived from COUNTRY_HREF ('/asia/bali' -> '/asia/bali/holidays',
// '/europe/holidays?country=Italy' -> path '/europe/holidays' + forceParams { country: 'Italy' }).
const ROUTES = {};
Object.entries(COUNTRY_HREF).forEach(([name, href]) => {
  const [base, qs] = href.split('?');
  const path = base.endsWith('/holidays') ? base : `${base}/holidays`;
  const forceParams = qs ? Object.fromEntries(new URLSearchParams(qs)) : {};
  ROUTES[name] = { path, forceParams };
});

export const DESTINATIONS = Object.keys(ROUTES).map((name) => ({
  name,
  route: ROUTES[name],
  aliases: ALIASES[name] || []
}));

const norm = (s) => s.toLowerCase().trim();

// Small edit-distance check so common typos ("baly" for "Bali") still resolve.
function levenshtein(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  const row = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= n; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[n];
}

const fuzzyHit = (word, target) => {
  if (word.length < 4) return word === target;
  const maxDist = target.length <= 5 ? 1 : 2;
  return levenshtein(word, target) <= maxDist;
};

// Resolves a free-text message to the single best-matching destination, or null.
export function resolveDestination(text) {
  const q = norm(text);
  const words = q.split(/[^a-z]+/).filter(Boolean);
  let best = null;
  let bestScore = 0;
  for (const d of DESTINATIONS) {
    const names = [d.name, ...d.aliases].map(norm);
    for (const n of names) {
      if (q.includes(n)) { if (n.length > bestScore) { bestScore = n.length; best = d; } continue; }
      const nWords = n.split(/\s+/);
      if (nWords.length === 1 && words.some((w) => fuzzyHit(w, n))) {
        if (n.length > bestScore - 0.5) { bestScore = Math.max(bestScore, n.length - 0.5); best = best || d; }
      }
    }
  }
  return best;
}

export const destinationExists = (name) => !!ROUTES[name];
export const allDestinationNames = () => Object.keys(ROUTES);

// Everywhere on the site (destinationsData.js, every region tab) is listed as a name even when
// it isn't bookable yet — isComingSoon() is exactly "shown on the site, no live inventory". A
// customer naming a word for a city rather than the country we list (Dubai -> UAE) still deserves
// the same honest "it's in the works" reply, keyed back to their own word for the message.
const COMING_SOON_NAMES = [...new Set(Object.values(destinations).flat().map((d) => d.name))].filter(isComingSoon);
const COMING_SOON_ALIASES = { dubai: 'UAE', 'abu dhabi': 'UAE' };
const titleCase = (s) => s.replace(/\b\w/g, (c) => c.toUpperCase());

export function resolveComingSoon(text) {
  const q = norm(text);
  for (const [alias, canonical] of Object.entries(COMING_SOON_ALIASES)) {
    if (q.includes(alias)) return { display: titleCase(alias), canonical };
  }
  for (const name of COMING_SOON_NAMES) {
    if (q.includes(norm(name))) return { display: name, canonical: name };
  }
  return null;
}

// Well-known holiday destinations customers ask for that aren't on the site's roadmap at all (not
// even listed as "coming soon") — these get a plain, honest "not currently offered" reply instead.
const OTHER_UNSUPPORTED = ['Maldives', 'Spain', 'Portugal', 'Turkey', 'Iceland'];
export function resolveUnsupported(text) {
  const q = norm(text);
  return OTHER_UNSUPPORTED.find((name) => q.includes(norm(name))) || null;
}
