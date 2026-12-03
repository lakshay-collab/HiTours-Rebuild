import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { parse } from './nlu';
import { DESTINATIONS } from './destinations';
import { matchCount, blockingGroups, GROUP_PHRASE } from './results';
import { nextQuestion, destinationChips, FLEXIBLE } from './guide';

// Bumped so any conversation persisted under the old chatbot design (long welcome message, teal
// header, or the pre-guided-discovery reply shape) is discarded rather than resurfacing broken.
const STORAGE_KEY = 'askhi-conversation-v3';
const FILTER_GROUPS = ['theme', 'days', 'price', 'stars', 'experience'];
const SHOW_RESULTS_RE = /\b(show me|just show|see (the )?(options|packages|holidays)|that'?s (it|all|enough)|stop asking|no more questions)\b/i;

const emptySlots = () => ({ destinationName: null, theme: undefined, days: undefined, price: undefined, stars: undefined, experience: undefined, adults: undefined, children: undefined, sort: undefined });

// No default message: the panel shows its own centered welcome screen (heading + starters)
// whenever there are no messages yet, instead of a scripted chatbot greeting.
const routeFor = (name) => DESTINATIONS.find((d) => d.name === name)?.route || null;

function loadInitial() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.messages) && parsed.slots) return parsed;
  } catch { /* ignore corrupt/unavailable storage */ }
  return null;
}

const AskHiCtx = createContext(null);

export function AskHiProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [state, setState] = useState(() => loadInitial() || { messages: [], slots: emptySlots(), open: false, lastZero: false, skipped: [] });
  const stateRef = useRef(state);
  useEffect(() => { stateRef.current = state; }, [state]);

  useEffect(() => {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* storage may be unavailable (private mode) */ }
  }, [state]);

  const navigateForSlots = useCallback((slots) => {
    const route = routeFor(slots.destinationName);
    if (!route) return;
    const onSameDestination = location.pathname === route.path || location.pathname.startsWith(`${route.path}/`);
    const q = new URLSearchParams(onSameDestination ? location.search : '');
    Object.entries(route.forceParams).forEach(([k, v]) => q.set(k, v));
    FILTER_GROUPS.forEach((g) => {
      if (slots[g] === undefined) return; // Ask HI never touched this dimension: leave any existing page filter alone
      if (slots[g].length) q.set(g, slots[g].join(',')); else q.delete(g);
    });
    if (slots.sort) q.set('sort', slots.sort);
    const qs = q.toString();
    navigate(`${route.path}${qs ? `?${qs}` : ''}`);
  }, [navigate, location.pathname, location.search]);

  // Keeps the conversation in sync when the customer changes a filter by hand on the destination
  // page itself (its own filter bar, not Ask HI) — so a later chat turn's "found N" count and next
  // question reflect what's really on screen, not a stale copy of what the chat last set.
  useEffect(() => {
    const slots = stateRef.current.slots;
    const destName = slots.destinationName;
    if (!destName) return;
    const route = routeFor(destName);
    if (!route) return;
    const onRoute = location.pathname === route.path || location.pathname.startsWith(`${route.path}/`);
    if (!onRoute) return;
    const q = new URLSearchParams(location.search);
    const patch = {};
    let changed = false;
    FILTER_GROUPS.forEach((g) => {
      const raw = q.get(g);
      const urlVal = raw ? raw.split(',') : [];
      const slotVal = slots[g] || [];
      const same = urlVal.length === slotVal.length && urlVal.every((v) => slotVal.includes(v));
      if (!same) { patch[g] = urlVal.length ? urlVal : undefined; changed = true; }
    });
    if (changed) setState((p) => ({ ...p, slots: { ...p.slots, ...patch } }));
    // Only location drives this: it reconciles slots to whatever the URL says right now.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.search]);

  // The one place a customer turn — free text or a clicked answer chip — becomes a new pair of
  // chat bubbles, a slot update and (when the destination is known) a navigation. `patch`/`notes`
  // describe what this turn recognized; `skipGroup` marks a dimension the customer waved past
  // ("I'm flexible", or a "just show me the options" moment) so the guide won't ask it again.
  const runTurn = useCallback((userText, patch, notes, skipGroup) => {
    const prev = stateRef.current;
    const userMsg = { id: `u${Date.now()}`, role: 'user', text: userText };
    const nextSlots = { ...prev.slots, ...patch };
    const nextSkipped = skipGroup
      ? [...new Set([...(prev.skipped || []), ...(Array.isArray(skipGroup) ? skipGroup : [skipGroup])])]
      : (prev.skipped || []);

    const destName = nextSlots.destinationName;
    const isFirstPick = Boolean(patch.destinationName) && !prev.slots.destinationName;
    const isSwitch = Boolean(patch.destinationName) && Boolean(prev.slots.destinationName) && patch.destinationName !== prev.slots.destinationName;
    const hasFilters = ['theme', 'days', 'price', 'stars', 'experience'].some((g) => nextSlots[g]?.length);
    const count = destName ? matchCount(destName, nextSlots) : null;
    const isZero = Boolean(destName) && hasFilters && count === 0;
    const recognized = notes.length > 0 || Boolean(skipGroup);

    const zeroReply = () => {
      const groups = blockingGroups(destName, nextSlots);
      const hint = groups.length === 1
        ? ` It looks like the ${GROUP_PHRASE[groups[0]]} is the tight part — want me to loosen that?`
        : groups.length > 1 ? ' Want me to loosen one of your preferences a little?' : '';
      return `We don't have an exact match for your preferences just yet. Would you like to explore similar holidays?${hint}`;
    };

    const question = isZero ? null : nextQuestion(nextSlots, nextSkipped);

    let reply;
    if (isZero) {
      reply = zeroReply();
    } else if (!recognized) {
      // Nothing new was recognized this turn. If the last thing we told them was "no matches", a
      // vague follow-up ("you don't have packages for that?") is almost certainly about that, not
      // an unrelated request — so don't ask them to rephrase. Otherwise, re-offer whatever we were
      // already asking rather than a generic "didn't catch that".
      reply = prev.lastZero
        ? "We don't have an exact match for your preferences just yet. Would you like to explore similar holidays?"
        : question ? question.prompt : "I'd love to help. Could you tell me a little more about your ideal trip?";
    } else {
      // An opening acknowledgement only makes sense right when the destination is first chosen or
      // changed — brand-voiced for a honeymoon/romantic search, plain otherwise. Any other turn
      // (a filter answered, a chip skipped) moves straight to the next question with no preamble,
      // and once there's nothing left to ask we always state the real, current result count rather
      // than a vague "narrowed down" line.
      let ack = '';
      if (isFirstPick) {
        ack = nextSlots.theme?.includes('Honeymoon')
          ? `${destName} is a wonderful choice for a romantic getaway!`
          : `${destName} sounds wonderful! Let's explore your options.`;
      } else if (isSwitch) {
        ack = hasFilters ? `Of course! Let's explore ${destName} with those preferences.` : `Of course! Let's explore ${destName} instead.`;
      }
      if (question) {
        reply = ack ? `${ack} ${question.prompt}` : question.prompt;
      } else if (destName) {
        reply = `I've found ${count} beautiful ${destName} holiday${count === 1 ? '' : 's'} that match${count === 1 ? 'es' : ''} your preferences. Take a look and let me know if you'd like to refine your search.`;
      } else {
        reply = ack || "Which destination would you like — e.g. Bali, Vietnam, Thailand, Egypt?";
      }
    }

    const assistantMsg = { id: `a${Date.now()}`, role: 'assistant', text: reply, chips: question?.chips, chipGroup: question?.group };
    const nextState = { ...prev, messages: [...prev.messages, userMsg, assistantMsg], slots: nextSlots, skipped: nextSkipped, lastZero: Boolean(isZero) };
    stateRef.current = nextState;
    setState(nextState);
    if (destName) navigateForSlots(nextSlots);
  }, [navigateForSlots]);

  // A reply that only adds chat bubbles — used when the customer named a destination we don't
  // (yet) have, so nothing about their slots, the live page or the guide's progress changes.
  const respondWithoutChange = useCallback((userText, replyText, chips, chipGroup) => {
    const prev = stateRef.current;
    const userMsg = { id: `u${Date.now()}`, role: 'user', text: userText };
    const assistantMsg = { id: `a${Date.now()}`, role: 'assistant', text: replyText, chips, chipGroup };
    const nextState = { ...prev, messages: [...prev.messages, userMsg, assistantMsg] };
    stateRef.current = nextState;
    setState(nextState);
  }, []);

  const sendMessage = useCallback((text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const prev = stateRef.current;
    const { patch, notes, comingSoon, unsupported } = parse(trimmed, prev.slots);
    if (!patch.destinationName && (comingSoon || unsupported)) {
      // Acknowledge what they actually asked for — never a bare repeat of the destination
      // question — and offer real, inventory-backed alternatives instead. Slots (and whatever
      // destination/preferences were already set) are left exactly as they were.
      const reply = comingSoon
        ? `${comingSoon.display} is in the works! In the meantime, let's explore these beautiful destinations.`
        : `${unsupported} isn't a destination we offer just yet. Here are some beautiful holidays we do have:`;
      respondWithoutChange(trimmed, reply, destinationChips(prev.slots), 'destinationName');
      return;
    }
    const wantsResults = Boolean(prev.slots.destinationName) && SHOW_RESULTS_RE.test(trimmed.toLowerCase());
    runTurn(trimmed, patch, notes, wantsResults ? ['destinationName', 'price', 'stars', 'days', 'experience'] : null);
  }, [runTurn, respondWithoutChange]);

  // A clicked answer chip. `value === FLEXIBLE` means "I'm flexible" — skip this dimension rather
  // than set it — otherwise it's set directly, bypassing free-text parsing entirely so it always
  // lands on the exact bucket key the chip was built from.
  const answer = useCallback((group, value, label) => {
    const patch = {};
    const notes = [];
    let skipGroup = null;
    if (value === FLEXIBLE) {
      skipGroup = group;
    } else if (group === 'destinationName') {
      patch.destinationName = value;
      notes.push('destination');
    } else {
      patch[group] = [value];
      notes.push(group);
    }
    runTurn(label, patch, notes, skipGroup);
  }, [runTurn]);

  const show = useCallback(() => setState((p) => ({ ...p, open: true })), []);
  const close = useCallback(() => setState((p) => ({ ...p, open: false })), []);
  const toggle = useCallback(() => setState((p) => ({ ...p, open: !p.open })), []);
  const reset = useCallback(() => {
    const prev = stateRef.current;
    const route = routeFor(prev.slots.destinationName);
    if (route) {
      const onRoute = location.pathname === route.path || location.pathname.startsWith(`${route.path}/`);
      if (onRoute) {
        const q = new URLSearchParams(location.search);
        FILTER_GROUPS.forEach((g) => q.delete(g));
        q.delete('sort');
        const qs = q.toString();
        navigate(`${route.path}${qs ? `?${qs}` : ''}`);
      }
    }
    setState((p) => ({ ...p, messages: [], slots: emptySlots(), lastZero: false, skipped: [] }));
  }, [navigate, location.pathname, location.search]);

  const value = useMemo(() => ({ ...state, sendMessage, answer, show, close, toggle, reset }), [state, sendMessage, answer, show, close, toggle, reset]);

  return <AskHiCtx.Provider value={value}>{children}</AskHiCtx.Provider>;
}

export const useAskHi = () => {
  const ctx = useContext(AskHiCtx);
  if (!ctx) throw new Error('useAskHi must be used within AskHiProvider');
  return ctx;
};
