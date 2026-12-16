import committees from './committees.json';

const nodes = committees.map((committee, i) => {
  const angle = 2 * Math.PI * i / committees.length;
  const sideIndex = i <= 5 ? i : 11 - i;
  return {...committee, x:50 + 39 * Math.sin(angle), y:50 - 43 * Math.cos(angle),
    mx:i === 0 ? 50 : i <= 5 ? 79 : 21, my:i === 0 ? 5 : 12 + sideIndex * 15};
});

export function CommitteeWheel() {
  return <div className="wheel">
    {['full','compact'].map(layout => <svg key={layout} className={'spokes ' + layout} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {nodes.map(n => <line key={n.href} x1="50" y1="50" x2={layout === 'full' ? n.x : n.mx} y2={layout === 'full' ? n.y : n.my} vectorEffect="non-scaling-stroke"/>)}
    </svg>)}
    <a className="wheel-hub" href="/committees/" aria-label="Browse all committees"><picture><img className="emblem" src="/assets/logo.avif" width="720" height="720" loading="lazy" alt=""/></picture></a>
    <ul>{nodes.map(n => <li key={n.href} style={{'--x':n.x+'%','--y':n.y+'%','--mx':n.mx+'%','--my':n.my+'%'}}><a href={n.href}>{n.name}</a></li>)}</ul>
  </div>;
}
