import {Icon} from '../Icons.jsx';
import {EMAIL} from '../site.js';

const topics = ['Membership', 'Mentorship', 'Committees', 'Events', 'Sponsorship', 'Investing', 'Media or partnerships', 'Something else'];
const routes = [
  ['Membership', 'Introduce yourself and choose a plan.', '/membership/#join', 'Membership interest form'],
  ['Sponsorship', 'Partnership levels, events and the inquiry form.', '/sponsorship/#inquiry', 'Sponsorship inquiries'],
  ['Investors', 'Join the investor network and meet founders.', '/investors/#investor-interest', 'Investor interest form'],
];

export function Contact() {
  return (
<main id="main" tabIndex={-1}>
<section className="page-intro dark"><div className="wrap">
<nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a></nav><h1>Contact</h1><p>Questions about membership, mentorship, committees, events, sponsorship or investing? Send a note and the forum team will reply by email.</p><img className="interior" src="/assets/handshake.webp" width="1200" height="800" fetchPriority="high" alt="" /></div></section>
<section className="pad"><div className="wrap contact-grid">
<div>
<h2>Send us a message</h2>
<form id="contact-form" className="form" method="dialog"><h3>General inquiry</h3>
<p className="form-note">Your details stay on this device until you choose to send them.</p>
<div className="fields">
<label>Full name<input type="text" name="name" autoComplete="name" required /></label>
<label>Email<input type="email" name="email" autoComplete="email" required /></label>
<label>Topic<select name="topic" required><option value="">Select a topic</option>{topics.map(t => <option key={t}>{t}</option>)}</select></label>
<label>Country and city (optional)<input type="text" name="location" autoComplete="address-level2" /></label>
<label className="wide">Message<textarea name="message" rows="5" required /></label>
</div>
<label className="check"><input type="checkbox" name="consent" required />I agree to be contacted by TGBF about this inquiry. See our <a href="/privacy/">Privacy Policy</a>.</label>
<button className="btn gold">Review message<Icon name="arrowRight" /></button><p role="status" /></form>
</div>
<aside className="contact-side">
<h2>Reach the forum</h2>
<address className="contact-details"><a href="tel:+12147855046">Phone: +1 214 785-5046</a><a href={`mailto:${EMAIL}`}>Email: {EMAIL}</a></address>
<p>The forum is run by volunteers, so allow a few days for a reply.</p>
<h3>Looking for a specific form?</h3>
<ul className="contact-routes">{routes.map(([title, text, href, label]) => <li key={href}><strong>{title}</strong><span>{text}</span><a className="inline" href={href}>{label} <Icon name="arrowRight" /></a></li>)}</ul>
</aside>
</div></section>
</main>
  );
}
