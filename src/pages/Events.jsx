import {Scribble} from '../Icons.jsx';
import {EventTimeline, past} from '../EventList.jsx';
export function Events() {
  return (
<main id="main" tabIndex={-1}>
<section className="page-intro dark"><div className="wrap">
<nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a></nav><h1><span className="pen">Events<Scribble kind="underline" /></span></h1><p>Explore the gatherings proposed for founders, investors, students and industry leaders.</p><img className="interior" src="/assets/globe.webp" width="1200" height="800" fetchPriority="high" alt="" /></div></section>
<section id="annual-summit" className="ivory pad" aria-labelledby="summit-title">
<div className="wrap about-grid">
<div>
<p className="kicker">The TGBF annual meetup</p>
<h2 id="summit-title">Annual Summit</h2>
<p>What does it take to find your first customers or enter a new market? At the forum’s planned Annual Summit, founders, students and investors would share what they’ve tried and work through questions like these together.</p>
<p><strong>Date and location to be announced.</strong></p>
<a className="text-link" href="/summit/">Explore the Annual Summit</a>
</div>
<div className="assembly" aria-hidden="true"><img className="gathering" src="/assets/event-1.jpg" width="720" height="480" alt="" loading="lazy" /><span className="portrait-tile part3" /><span className="portrait-tile part2" /><Scribble kind="swoop" /><div className="monogram"><img src="/assets/logo-small.webp" width="112" height="112" loading="lazy" alt="" /></div></div>
</div>
</section>
<section id="upcoming" className="pad ev-section"><div className="wrap"><p className="kicker">Our calendar</p>
<h2>Upcoming <span className="pen">events<Scribble kind="loop" /></span></h2>
<p className="ev-lede">TGBF plans eight events a year: the Annual Summit and seven events that any committees can come together to organize. Dates and details will be announced here.</p>
<EventTimeline />
</div></section>
<section id="past" className="pad ivory ev-section"><div className="wrap">
<h2>Past events</h2>
{past.length ? <ol className="ev-grid">{past.map(e => <li className="ev-card ev-open" key={e.name}><p className="ev-type">{e.type}</p><h3>{e.name}</h3><p className="ev-date">{e.date}</p></li>)}</ol>
 : <div className="ev-empty"><p><strong>No past events yet.</strong></p><p>Photos and recaps will appear here after the forum’s first gatherings.</p></div>}
</div></section>
<section className="invitation pad"><div className="depth" aria-hidden="true" /><div className="wrap"><p className="kicker">Event sponsorship</p><h2>Bring founders <em>together.</em></h2><a className="btn gold" href="/sponsorship/#events">Explore event sponsorship →</a></div></section>
</main>
  );
}
