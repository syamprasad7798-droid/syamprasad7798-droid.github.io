import {Icon, Scribble} from '../Icons.jsx';
import {ForumPurpose} from "../ForumPurpose.jsx";
import {FindYourPath} from "../FindYourPath.jsx";
import {CommitteeWheel} from "../CommitteeWheel.jsx";
import { Hero } from "../Hero.jsx";
import { SponsorShowcase } from "../Shared.jsx";
import { WomenSpotlight } from "../Shared.jsx";
export function Home() {
  return (
<main id="main">
<Hero />
<FindYourPath />
<section id="about" className="ivory pad"><div className="wrap"><div className="summary"><div><p className="kicker">About the forum</p>
<h2>A global network,<br /><em>built for <span className="pen">business.<Scribble kind="underline" /></span></em></h2></div><div><p>TGBF is a proposed global nonprofit built around business growth, uniting the people who create, fund and scale enterprises across the Telugu diaspora.</p><a href="/about/" className="inline">About the forum <Icon name="arrowDown" /></a></div></div></div></section>
<ForumPurpose />
<SponsorShowcase />
<section id="committees" className="ecosystem pad" aria-labelledby="ecosystem-heading"><div className="wrap">
<p className="kicker">Our committees</p><h2 id="ecosystem-heading">One Ecosystem, <span className="pen">Many<Scribble kind="loop" /></span> Committees</h2>
<CommitteeWheel />
<a className="text-link" href="/committees/">Explore the committee directory</a>
</div></section>
<WomenSpotlight />
<section id="annual-summit" className="ivory pad" aria-labelledby="summit-title">
<div className="wrap about-grid">
<div>
<p className="kicker">The TGBF annual meetup</p>
<h2 id="summit-title">SANGAMAM</h2>
<p>What does it take to find your first customers or enter a new market? At SANGAMAM, the forum’s planned annual meetup, founders, students and investors would share what they’ve tried and work through questions like these together.</p>
<p><strong>Date and location to be announced.</strong></p>
<a className="text-link" href="/sangamam/">Explore SANGAMAM</a>
</div>
<div className="assembly" aria-hidden="true"><img className="gathering" src="/assets/event-1.jpg" alt="" loading="lazy" /><span className="portrait-tile part3" /><span className="portrait-tile part2" /><Scribble kind="swoop" /><div className="monogram"><img src="/assets/logo.webp" loading="lazy" alt="" /></div></div>
</div>
</section>
<section className="ivory sponsor-band"><div className="wrap"><div>
<h2>Become a Founding Sponsor</h2><p>Help founders find mentors, reach customers and learn from other business owners.</p></div><a className="btn gold" href="/sponsorship/">View opportunities</a></div></section>
<section className="invitation pad"><div className="depth" aria-hidden="true" /><div className="wrap"><p className="kicker">Founding membership</p><h2>Help shape <em>the forum.</em></h2><a className="btn gold" href="/membership/">Explore membership <Icon name="arrowOut" /></a></div></section>
</main>
  );
}
