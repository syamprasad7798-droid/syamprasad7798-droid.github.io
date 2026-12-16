import {Icon, Scribble} from './Icons.jsx';
import committees from "./committees.json";

const committeeLinks = committees.map(c => <a key={c.href} href={c.href} data-committee={c.name}>{c.name}</a>);

// Desktop "The Forum" dropdown: the About and Our Team pages.
function ForumMenu() {
  return (
<div className="fm-panel">
<a href="/about/"><strong>About the Forum</strong><small>Our mission, who we bring together and how to get involved</small></a>
<a href="/team/"><strong>Our Team</strong><small>Founder, Advisory Council, officers and committee leaders</small></a>
</div>
  );
}

// Desktop Committees dropdown: an intro panel beside every committee with its focus.
function CommitteeMenu() {
  return (
<div className="cm-panel">
<div className="cm-intro">
<p className="cm-kicker">Committees</p>
<p className="cm-title">{committees.length} industry committees</p>
<p className="cm-text">Members meet by industry to share what works, organize events and back founders.</p>
<a className="cm-all" href="/committees/">All committees <Icon name="arrowRight" /></a>
<a className="cm-map" href="/#committees">Explore the committee map ↗</a>
</div>
<ul className="cm-grid">{committees.map((c, i) => <li key={c.href}><a href={c.href} data-committee={c.name}><span className="cm-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><span><strong>{c.name}</strong><small>{c.tagline}</small></span></a></li>)}</ul>
</div>
  );
}
export function Header() {
  return (
<header><div className="wrap head"><a href="/" className="brand" aria-label="TGBF – Telugu Global Business Forum, home"><picture><source type="image/avif" srcSet="/assets/logo-small.avif" /><source type="image/webp" srcSet="/assets/logo-small.webp" /><img className="emblem" src="/assets/logo.webp" alt="" width="1254" height="1254" /></picture><span>TGBF</span></a>
<nav aria-label="Main"><details className="directory forum-menu"><summary>The Forum</summary><ForumMenu /></details>
<details className="directory committee-menu"><summary>Committees</summary><CommitteeMenu /></details><a href="/summit/">Summit</a><a href="/membership/">Membership</a><a href="/sponsorship/">Sponsorship</a><a href="/investors/">Investors</a><a href="/events/">Events</a></nav><a className="btn gold" href="/contact/">Get in touch <Icon name="arrowOut" /></a><button className="menu" aria-controls="mobile-nav" aria-expanded="false">Menu<i /></button></div>
<nav id="mobile-nav" aria-label="Mobile" hidden><div className="menu-art" aria-hidden="true" /><a href="/">Home</a><a href="/about/">About the Forum</a><a href="/team/">Our Team</a>
<details className="directory"><summary>Committees</summary><div className="directory-list"><a className="directory-title" href="/committees/">All committees</a><a className="wheel-shortcut" href="/#committees">Explore the committee map ↗</a>{committeeLinks}</div></details><a href="/summit/">Summit</a><a href="/membership/">Membership</a><a href="/sponsorship/">Sponsorship</a><a href="/investors/">Investors</a><a href="/events/">Events</a><a href="/contact/">Contact</a><a className="btn gold" href="/membership/">Join TGBF <Icon name="arrowUpRight" /></a></nav><div className="progress" /></header>
  );
}
export function Footer() {
  return (
<footer id="contact"><div className="wrap close-line"><a href="/contact/">Let’s <em>connect.</em><Icon name="arrowOut" /></a></div><div className="wrap"><div className="footer-grid"><div><a href="/" className="brand" aria-label="TGBF – Telugu Global Business Forum, home"><picture><source type="image/avif" srcSet="/assets/logo-small.avif" /><source type="image/webp" srcSet="/assets/logo-small.webp" /><img className="emblem" src="/assets/logo.webp" alt="" width="1254" height="1254" /></picture><span>TGBF</span></a><p>A global community for entrepreneurs.</p><p>A proposed global nonprofit connecting founders, mentors and investors.</p></div><div><h3>Quick links</h3>
<nav aria-label="Footer"><a href="/">Home</a><a href="/about/">About the Forum</a><a href="/team/">Our Team</a><a href="/committees/">Committees</a><a href="/summit/">Summit</a><a href="/membership/">Membership</a><a href="/sponsorship/">Sponsorship</a><a href="/investors/">Investors</a><a href="/events/">Events</a><a href="/contact/">Contact</a><a href="/privacy/">Privacy Policy</a></nav></div><div><h3>Contact</h3><address className="contact-details"><a href="tel:+12147855046">Phone: +1 214 785-5046</a><a href="mailto:teluguglobalbusinessforum@gmail.com">Email: teluguglobalbusinessforum@gmail.com</a></address><small>Social channels coming soon</small><div className="social"><span role="img" title="LinkedIn" aria-label="LinkedIn"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 11v6m0-10v.2m4 10v-6m0 3c0-4 6-4 6 0v3" /></svg></span><span role="img" title="X" aria-label="X"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m4 4 13 16h3L7 4H4zm0 16 6-7m4-3 6-6" /></svg></span><span role="img" title="Instagram" aria-label="Instagram"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".75" /></svg></span><span role="img" title="YouTube" aria-label="YouTube"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3z" /></svg></span><span role="img" title="WhatsApp" aria-label="WhatsApp"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 17a9 9 0 1 1 3 3l-4 1zM8 8c0 4 4 8 8 8l1-2-3-1-1 1-3-3 1-1-1-3z" /></svg></span></div></div>
<form id="newsletter" method="dialog"><h3>Newsletter</h3><p>Prepare a signup request to send by email.</p><label>Email address<input type="email" name="email" autoComplete="email" required /></label><button className="btn outline">Request updates<Icon name="arrowRight" /></button><p role="status" /></form></div><div className="copyright">© 2026 Telugu Global Business Forum. All rights reserved. <a className="legal-link" href="/privacy/">Privacy Policy</a><a href="#top">Back to top<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21V3m-7 7 7-7 7 7" /></svg></a></div></div></footer>
  );
}
export function WomenSpotlight() {
  return (
<section className="women-feature pad" aria-labelledby="women-heading"><div className="wrap women-panel">
<img className="women-discussion" loading="lazy" src="/assets/women-entrepreneurs-discussion.webp" width="1200" height="800" alt="Three women seated around a conference table discussing documents together" />
<div><p className="kicker">Committee spotlight</p>
<h2 id="women-heading">Women in <span className="pen">Business<Scribble kind="underline" /></span> Committee</h2>
<p>If you’ve ever thought about turning a skill or an idea into a business, we’d love to hear from you. TGBF aims to help more women take that first step with practical guidance, a mentor to learn from and introductions to people who could become their first customers.</p>
<a className="btn gold" href="/committees/women-in-business/">Explore the women’s committee</a></div>
</div></section>
  );
}
