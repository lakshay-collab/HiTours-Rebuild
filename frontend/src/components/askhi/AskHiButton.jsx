import React from 'react';
import { Sparkles } from 'lucide-react';
import { useAskHi } from '../../askhi/AskHiContext';

const TOOLTIP = 'Find your perfect holiday with AI.';

// Sits beside the hero search bar. Soft-ivory, deep-teal styling (no gradient) so it reads as a
// premium, minimal companion to the search bar rather than a second, competing call to action —
// same height/radius as SearchBar, a glassy surface tone instead of a flat fill, and a restrained
// hover (a 1px lift, like the search bar's own hover) instead of a scale/bounce.
export function AskHiInlineButton({ className = '' }) {
  const { show } = useAskHi();
  return (
    <button
      type="button"
      onClick={show}
      aria-label={TOOLTIP}
      title={TOOLTIP}
      data-testid="ask-hi-inline-button"
      className={`group shrink-0 h-14 sm:h-16 px-4 sm:px-5 rounded-full flex items-center gap-2 text-primary bg-surface/90 backdrop-blur-md border border-outline-variant/50 shadow-[0_1px_2px_rgba(0,33,49,0.06),0_6px_16px_rgba(0,33,49,0.10)] transition-all duration-300 hover:-translate-y-px hover:border-outline-variant hover:shadow-[0_2px_4px_rgba(0,33,49,0.08),0_10px_22px_rgba(0,33,49,0.14)] active:translate-y-0 ${className}`}
    >
      <Sparkles size={20} strokeWidth={1.75} className="text-primary/80 transition-colors duration-300 group-hover:text-primary" />
      <span className="hidden sm:inline t-body-lg font-medium whitespace-nowrap">Find My Trip</span>
    </button>
  );
}

// Site-wide entry point so the feature (and the conversation) stays reachable from destination
// pages too, mirroring how WhatsAppWidget is always on screen. Opposite corner so neither widget
// collides with the other's tap target. Solid deep-teal disc with a soft gold ring and a cream
// sparkle — a small, jewel-like badge rather than the ivory/teal material used elsewhere.
export function AskHiLauncher() {
  const { toggle, messages } = useAskHi();
  const hasHistory = messages.length > 0;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={hasHistory ? 'Reopen Find My Trip' : TOOLTIP}
      title={TOOLTIP}
      data-testid="ask-hi-launcher"
      className="fixed left-4 md:left-8 z-50 w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary border-[3px] border-[#C9A96A] shadow-[0_6px_18px_rgba(0,33,49,0.28)] flex items-center justify-center text-[#FBF3E3] transition-all duration-300 hover:-translate-y-px hover:shadow-[0_8px_22px_rgba(0,33,49,0.32)] active:translate-y-0"
      style={{ bottom: 'var(--wa-bottom)' }}
    >
      <Sparkles size={24} strokeWidth={1.75} fill="currentColor" />
    </button>
  );
}
