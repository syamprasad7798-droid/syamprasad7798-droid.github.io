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
<h2>A global network,<br /><em>built for <span className="pen">business.<svg aria-hidden="true" className="underline" preserveAspectRatio="none" viewBox="0 0 300 70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path pathLength="1" d="M4 37 Q89 8 292 31 Q140 27 48 55" /></svg></span></em></h2></div><div><p>TGBF is a proposed global nonprofit built around business growth, uniting the people who create, fund and scale enterprises across the Telugu diaspora.</p><a href="#vision" className="inline">Our founding vision <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v17m-7-7 7 7 7-7" /></svg></a></div></div></div></section>
<section id="vision" className="vision-band dark pad"><div className="wrap"><p className="kicker">Our Vision</p><blockquote>To build an inclusive entrepreneurial ecosystem where individuals with ideas and ambition can access the right mentorship, resources, and connections to turn their vision into reality, while empowering women in business and inspiring the next generation of entrepreneurs.</blockquote></div></section>
<section id="mission" className="pad"><div className="wrap">
<h2>Our mission</h2><div className="mission-cards">
<article><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 19h18M5 16l5-5 4 2 6-8m-5 0h5v5" /></svg><h3>Foster entrepreneurship</h3><p>Give aspiring founders a place to exchange ideas with people who have started businesses.</p></article>
<article><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 15c1-7 6-11 12-12 0 6-4 11-11 13l-2-2m2-6H6l-3 5 5-1m6 4-1 5 5-3v-4M6 17l-3 4 4-2" /><circle cx="16" cy="8" r="1.5" /></svg><h3>Support business creation</h3><p>Help founders test an idea and understand the first decisions involved in starting a company.</p></article>
<article><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2m0-15a3 3 0 0 1 0 6m3 3c2 1 3 3 3 6" /></svg><h3>Enable mentorship</h3><p>Connect entrepreneurs seeking guidance with mentors who can share practical experience.</p></article>
<article><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v14" /></svg><h3>Encourage innovation</h3><p>Bring students, founders and professionals together to explore new ideas and technologies.</p></article>
<article><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></svg><h3>Build global partnerships</h3><p>Help members find collaborators across industries and markets worldwide.</p></article>
<article><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v14" /></svg><h3>Promote lifelong learning</h3><p>Create opportunities to keep learning through workshops, webinars and leadership conversations.</p></article></div></div></section>
<SponsorShowcase />
<section id="committees" className="ecosystem pad" aria-labelledby="ecosystem-heading"><div className="wrap">
<p className="kicker">Our committees</p><h2 id="ecosystem-heading">One Ecosystem, <span className="pen">Many<svg aria-hidden="true" className="loop" preserveAspectRatio="none" viewBox="0 0 300 70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path pathLength="1" d="M219 7 C85 -6 2 19 3 39 S140 82 253 53 S231 3 98 11" /></svg></span> Committees</h2>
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
<div className="assembly" aria-hidden="true"><img className="gathering" src="/assets/event-1.jpg" alt="" loading="lazy" /><span className="portrait-tile part3" /><span className="portrait-tile part2" /><svg aria-hidden="true" className="swoop" preserveAspectRatio="none" viewBox="0 0 300 70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path pathLength="1" d="M6 8 C88 73 142 5 111 5 C70 5 137 89 289 33 M260 27 Q277 31 293 31 Q277 43 269 58" /></svg><div className="monogram"><img src="/assets/logo.webp" loading="lazy" alt="" /></div></div>
</div>
</section>
<section className="ivory sponsor-band"><div className="wrap"><div>
<h2>Become a Founding Sponsor</h2><p>Help founders find mentors, reach customers and learn from other business owners.</p></div><a className="btn gold" href="/sponsorship/">View opportunities</a></div></section>
<section className="invitation pad"><div className="depth" aria-hidden="true" /><div className="wrap"><p className="kicker">Founding membership</p><h2>Help shape <em>the forum.</em></h2><a className="btn gold" href="/membership/">Explore membership <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 19 19 5M5 5H19V19" /></svg></a></div></section>
</main>
  );
}
