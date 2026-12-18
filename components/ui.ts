// Shared class recipes, so repeated elements stay consistent.
const btn =
  'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border px-5 font-semibold';
export const btnPlain = `${btn} border-line bg-white text-ink`;
export const btnPrimary = `${btn} border-brand bg-brand text-white`;
export const btnAccent = `${btn} border-accent bg-accent text-white`;
export const card = 'rounded-[18px] border border-line bg-white p-5';
export const grid = 'grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4';
export const row =
  'flex min-h-12 items-center justify-between gap-3 rounded-xl px-2 py-1.5 hover:bg-soft aria-[current=page]:bg-soft';
export const hero =
  'relative flex flex-wrap items-center justify-between gap-6 rounded-[26px] p-6 text-white md:p-9';
