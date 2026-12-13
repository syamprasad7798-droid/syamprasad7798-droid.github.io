// Icons and hand-drawn scribbles used on more than one page.
const stroke = {fill:'none', stroke:'currentColor', strokeWidth:'1.5', strokeLinecap:'round', strokeLinejoin:'round', 'aria-hidden':'true'};

// Inline icons sit next to link text at a fixed 24px; card icons are sized by CSS.
const inline = {
  arrowRight: <path d="M3 12h17m-7-7 7 7-7 7" />,
  arrowDown: <path d="M12 3v17m-7-7 7 7 7-7" />,
  arrowUpRight: <path d="M5 19 19 5M6 5h13v13" />,
  arrowOut: <path d="M5 19 19 5M5 5H19V19" />,
};
const card = {
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 11h18" /></>,
  book: <path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v14" />,
  people: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2m0-15a3 3 0 0 1 0 6m3 3c2 1 3 3 3 6" /></>,
  rocket: <><path d="M9 15c1-7 6-11 12-12 0 6-4 11-11 13l-2-2m2-6H6l-3 5 5-1m6 4-1 5 5-3v-4M6 17l-3 4 4-2" /><circle cx="16" cy="8" r="1.5" /></>,
  growth: <path d="M3 19h18M5 16l5-5 4 2 6-8m-5 0h5v5" />,
};

export function Icon({name}) {
  if (inline[name]) return <svg viewBox="0 0 24 24" width="24" height="24" {...stroke}>{inline[name]}</svg>;
  return <svg viewBox="0 0 24 24" {...stroke}>{card[name]}</svg>;
}

const scribbles = {
  underline: 'M4 37 Q89 8 292 31 Q140 27 48 55',
  swoop: 'M6 8 C88 73 142 5 111 5 C70 5 137 89 289 33 M260 27 Q277 31 293 31 Q277 43 269 58',
  loop: 'M219 7 C85 -6 2 19 3 39 S140 82 253 53 S231 3 98 11',
};

export function Scribble({kind}) {
  return <svg aria-hidden="true" className={kind} preserveAspectRatio="none" viewBox="0 0 300 70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path pathLength="1" d={scribbles[kind]} /></svg>;
}
