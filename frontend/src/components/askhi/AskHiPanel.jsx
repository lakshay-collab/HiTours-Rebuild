import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, X, RotateCcw, Minus, ArrowUp, ArrowUpRight, Heart, Flower2, Gift } from 'lucide-react';
import { useAskHi } from '../../askhi/AskHiContext';

// HI Tours is a honeymoon/romantic-holiday brand — every starter leads with that, and lets the
// guided conversation (not the starter itself) find the destination from actual inventory.
const STARTERS = [
  { text: 'Plan our dream honeymoon', icon: Heart },
  { text: 'A romantic escape for two', icon: Flower2 },
  { text: 'Celebrate our anniversary', icon: Gift }
];

const Bubble = ({ role, text }) => (
  <div className={`flex ${role === 'user' ? 'justify-end' : 'justify-start'}`}>
    <div
      className={`max-w-[82%] rounded-xl px-3.5 py-2 t-body-md whitespace-pre-wrap ${
        role === 'user' ? 'bg-primary text-white rounded-br-sm' : 'bg-surface-container text-onsurface rounded-bl-sm'
      }`}
    >
      {text}
    </div>
  </div>
);

// Compact, pill-shaped answer chips for the assistant's current guiding question — generated from
// actual inventory (see askhi/guide.js), never a fixed list, so they only ever offer options that
// would really narrow the search.
const ChipRow = ({ chips, onPick, disabled }) => (
  <div className="flex flex-wrap gap-2 pl-0.5 animate-in fade-in duration-200">
    {chips.map((c) => (
      <button
        key={c.value}
        type="button"
        onClick={() => onPick(c)}
        disabled={disabled}
        className="px-3.5 py-2 rounded-full border border-outline-variant/60 bg-white/80 text-onsurface t-body-sm transition-colors duration-200 hover:bg-white hover:border-primary/40 disabled:opacity-50"
      >
        {c.label}
      </button>
    ))}
  </div>
);

const Typing = () => (
  <div className="flex justify-start">
    <div className="bg-surface-container rounded-xl rounded-bl-sm px-3.5 py-2.5 flex gap-1" aria-label="Find My Trip is thinking">
      {[0, 1, 2].map((i) => (
        <span key={i} className="w-1.5 h-1.5 rounded-full bg-onsurface-variant/50 animate-bounce" style={{ animationDelay: `${i * 120}ms` }} />
      ))}
    </div>
  </div>
);

// Shown before the first message — a quiet, centered moment rather than a wall of chatbot copy,
// with a few real starting points (an existing destination, duration bucket and budget band) so
// the first tap already maps to filters the site actually has.
const Welcome = ({ onPick }) => (
  <div className="flex-1 flex flex-col items-center justify-center gap-6 px-6 py-8 text-center animate-in fade-in duration-300">
    <span className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center overflow-hidden">
      <img src="/icon-192.png" alt="Hi Tours" className="w-8 h-8 object-contain" draggable={false} />
    </span>
    <h2 className="t-headline-sm text-onsurface">Hi there! Where would you love to go?</h2>
    <div className="w-full flex flex-col gap-2.5">
      {STARTERS.map(({ text, icon: Icon }) => (
        <button
          key={text}
          type="button"
          onClick={() => onPick(text)}
          aria-label={text}
          className="w-full flex items-center gap-3 text-left px-4 py-3.5 rounded-2xl border border-outline-variant/50 bg-white/70 text-onsurface t-body-md transition-colors duration-200 hover:bg-white hover:border-outline-variant"
          data-testid="ask-hi-starter"
        >
          <Icon size={18} strokeWidth={1.75} className="text-primary/70 shrink-0" />
          <span className="flex-1 truncate">{text}</span>
          <ArrowUpRight size={16} strokeWidth={1.75} className="text-onsurface-variant/40 shrink-0" />
        </button>
      ))}
    </div>
  </div>
);

export default function AskHiPanel() {
  const { open, messages, close, reset, sendMessage, answer } = useAskHi();
  const [value, setValue] = useState('');
  const [thinking, setThinking] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, thinking]);

  if (!open) return null;

  // Small artificial delay so replies read as a considered answer, not an instant form submit —
  // shared by free-text, starter taps and answer-chip clicks alike.
  const respond = (fn) => {
    if (thinking) return;
    setThinking(true);
    setTimeout(() => { fn(); setThinking(false); }, 420);
  };

  const ask = (text) => { if (text.trim()) respond(() => sendMessage(text)); };
  const pick = (chip) => respond(() => answer(lastChipGroup, chip.value, chip.label));

  const submit = (e) => {
    e.preventDefault();
    const text = value.trim();
    if (!text) return;
    setValue('');
    ask(text);
  };

  const lastMsg = messages[messages.length - 1];
  const lastChipGroup = lastMsg?.chipGroup;
  const activeChips = !thinking && lastMsg?.role === 'assistant' ? lastMsg.chips : null;

  return (
    <>
      <div className="fixed inset-0 z-[90] bg-black/30 md:hidden" onClick={close} aria-hidden="true" />
      <div
        role="dialog"
        aria-label="Find My Trip conversational search"
        data-testid="ask-hi-panel"
        className="fixed z-[95] inset-x-0 bottom-0 md:inset-auto md:bottom-6 md:right-6 md:left-auto w-full md:w-[400px] h-[80vh] md:h-[600px] max-h-[80vh] bg-surface rounded-t-3xl md:rounded-3xl shadow-[0_24px_64px_-12px_rgba(0,33,49,0.35)] flex flex-col overflow-hidden border border-outline-variant/40"
      >
        <div className="shrink-0 flex items-center justify-between gap-3 px-5 py-3.5 bg-surface border-b border-outline-variant/40">
          <div className="flex items-center gap-2 min-w-0 text-onsurface">
            <Sparkles size={18} strokeWidth={1.75} className="text-primary shrink-0" />
            <span className="t-title-md font-semibold truncate">Find My Trip</span>
          </div>
          <div className="flex items-center gap-1 shrink-0 text-onsurface-variant">
            {messages.length > 0 && (
              <button type="button" onClick={reset} aria-label="Reset conversation" title="Reset" className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-onsurface/[0.06]" data-testid="ask-hi-reset"><RotateCcw size={15} /></button>
            )}
            <button type="button" onClick={close} aria-label="Minimize Find My Trip" title="Minimize" className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-onsurface/[0.06]" data-testid="ask-hi-minimize"><Minus size={17} /></button>
            <button type="button" onClick={close} aria-label="Close Find My Trip" title="Close" className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-onsurface/[0.06]" data-testid="ask-hi-close"><X size={17} /></button>
          </div>
        </div>

        {messages.length === 0 ? (
          <Welcome onPick={ask} />
        ) : (
          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-2.5 animate-in fade-in duration-300" data-testid="ask-hi-messages">
            {messages.map((m) => <Bubble key={m.id} role={m.role} text={m.text} />)}
            {thinking && <Typing />}
            {activeChips && <ChipRow chips={activeChips} onPick={pick} disabled={thinking} />}
          </div>
        )}

        <div className="shrink-0 border-t border-outline-variant/40 bg-surface">
          <form onSubmit={submit} className="flex items-center gap-2 px-3 pt-3">
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Describe your dream trip..."
              aria-label="Describe your trip"
              data-testid="ask-hi-input"
              className="flex-1 h-11 rounded-full border border-outline-variant/60 px-4 t-body-md text-onsurface bg-white outline-none focus:border-primary/60"
            />
            <button type="submit" aria-label="Send" disabled={!value.trim() || thinking} className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white bg-primary disabled:opacity-35 transition-opacity" data-testid="ask-hi-send">
              <ArrowUp size={18} />
            </button>
          </form>
          <p className="t-body-sm text-onsurface-variant/60 text-center py-2">Powered by AI</p>
        </div>
      </div>
    </>
  );
}
