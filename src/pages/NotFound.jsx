import {Icon} from '../Icons.jsx';

const links = [
  ['/', 'Home', 'Start from the forum’s homepage.'],
  ['/committees/', 'Committees', 'Browse the 11 industry committees.'],
  ['/membership/', 'Membership', 'See plans and join the forum.'],
  ['/events/', 'Events', 'The Annual Summit and committee-led events.'],
  ['/contact/', 'Contact', 'Ask us where to find what you need.'],
];

export function NotFound() {
  return (
<main id="main" tabIndex={-1}>
<section className="page-intro dark"><div className="wrap">
<p className="kicker">Error 404</p><h1>We couldn’t find that page.</h1><p>The link may be old, or the page may have moved. These pages are a good place to continue.</p><img className="interior" src="/assets/globe.webp" width="1200" height="800" fetchPriority="high" alt="" /></div></section>
<section className="pad"><div className="wrap">
<ul className="nf-links">{links.map(([href, title, text]) => <li key={href}><a href={href}><strong>{title}</strong><span>{text}</span><Icon name="arrowRight" /></a></li>)}</ul>
</div></section>
</main>
  );
}
