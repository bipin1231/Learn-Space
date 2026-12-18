import type { CSSProperties } from 'react';
export default function Ring({ pct }: { pct: number }) {
  return (
    <div
      className="absolute top-5 right-5 grid size-16 shrink-0 place-items-center rounded-full bg-[conic-gradient(var(--color-accent)_calc(var(--p)*1%),#ffffff2e_0)] lg:static lg:size-30"
      style={{ '--p': pct } as CSSProperties}
      role="img"
      aria-label={`${pct}% complete`}
    >
      <b className="grid size-12 place-items-center rounded-full bg-ink text-sm lg:size-24 lg:text-xl">
        {pct}%
      </b>
    </div>
  );
}
