import React, { useEffect, useRef, useState } from 'react';
import { SALE, salePrice, listPrice, saleBadgePercent, formatInr } from '../../sale';
import { themeOf } from './saleThemes';

const T = themeOf(SALE);
const OFF = saleBadgePercent();

const easeOut = (t) => 1 - Math.pow(1 - t, 3);

// The count-down is a one-off flourish: the first price that scrolls into view on a page load
// animates, every other price on the site renders its final value straight away.
let countOwner = null;

// Counts the displayed price down from the list price to the sale price when it scrolls into view.
const useCountDown = (from, to, duration = 1400) => {
  const [value, setValue] = useState(from);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || from === to) { setValue(to); return undefined; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setValue(to); return undefined; }
    if (countOwner && countOwner !== el) { setValue(to); return undefined; }
    countOwner = el;
    let raf = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / duration);
        setValue(Math.round(from + (to - from) * easeOut(p)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if (!('IntersectionObserver' in window)) { run(); return () => cancelAnimationFrame(raf); }
    const io = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) { io.disconnect(); run(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [from, to, duration]);
  return [ref, value];
};

// Props: price (number) · from/per labels · size: 'card' | 'detail' | 'bar'
// fixedDiscountPercent: a genuine, approved reference-price discount for a specific package (e.g. 10),
// independent of the site-wide merchandising calendar above. When set, the struck-through price is
// computed honestly as price / (1 - fixedDiscountPercent/100) and the badge reads that same percent;
// the displayed selling price itself is never changed.
export default function SalePrice({ price, fromLabel = 'From', perLabel = 'per person', size = 'card', testId = 'sale-price', className = '', noSale = false, fixedDiscountPercent = 0 }) {
  const fixed = fixedDiscountPercent > 0 && typeof price === 'number';
  const discounted = fixed ? price : (noSale ? price : salePrice(price));
  const struck = fixed ? Math.round(price / (1 - fixedDiscountPercent / 100)) : (noSale ? price : listPrice(price));
  const badgePercent = fixed ? fixedDiscountPercent : OFF;
  const [ref, shown] = useCountDown(struck, discounted);
  const priceCls = { card: 'eg-price', detail: 'eg-price', bar: 'eg-price !text-[20px] !leading-6 md:!text-[22px]' }[size];
  const labelCls = size === 'bar' ? 'eg-body-sm' : 'eg-body-md';

  if (!fixed && (!SALE || noSale || typeof price !== 'number')) {
    return (
      <p className={`flex items-baseline gap-1.5 text-[#6F777C] ${className}`} data-testid={testId}>
        <span className={labelCls}>{fromLabel}</span>
        <span className={`${priceCls} text-[#174358]`}>{typeof price === 'number' ? formatInr(price) : price}</span>
        <span className={labelCls}>{perLabel}</span>
      </p>
    );
  }

  return (
    <div ref={ref} className={`flex flex-col gap-0.5 ${className}`} data-testid={testId}>
      <span className="flex items-center gap-2 text-[#6F777C]">
        <span className={`${labelCls} line-through decoration-[1.5px] decoration-[#E03A3E]/70`} data-testid={`${testId}-original`}>{formatInr(struck)}</span>
        <span className="inline-flex items-center rounded-md px-1.5 h-5 text-[11px] leading-none font-semibold tracking-wide" style={{ background: T.inkSoft, color: T.ink }} data-testid={`${testId}-save`}>SAVE {badgePercent}%</span>
      </span>
      <span className="flex items-baseline gap-1.5 text-[#6F777C]">
        <span className={labelCls}>{fromLabel}</span>
        <span className={`${priceCls} text-[#174358] tabular-nums`} data-testid={`${testId}-value`}>{formatInr(shown)}</span>
        <span className={labelCls}>{perLabel}</span>
      </span>
    </div>
  );
}
