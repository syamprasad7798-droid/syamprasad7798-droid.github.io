import {Icon, Scribble} from '../Icons.jsx';
import {SponsorSlots, audiences, levels, programs, extras} from '../Sponsors.jsx';
import committees from '../committees.json';
import {upcoming} from '../EventList.jsx';

// Every event is either the Annual Summit or a committee-led event.
const eventChoices = [upcoming[0].name, 'Committee-led event'];
const sponsorValue = e => 'Event — ' + (e.href ? e.name : 'Committee-led event');

const benefits = [
  ['Reach founders and business owners', 'Meet people working through the practical questions of starting and growing a business.'],
  ['Build brand visibility', 'Introduce your organization through agreed placements in forum communications and event materials.'],
  ['Share your expertise', 'Propose a speaker who can help founders solve a specific business problem.'],
  ['Support new and women entrepreneurs', 'Help create mentoring sessions and peer discussions for first-time founders and women in business.'],
];
const facts = [
  [committees.length, 'industry committees'],
  [upcoming.length, 'events a year'],
  [programs.length, 'programs open to sponsors'],
];
const steps = [
  ['Inquire', 'Tell us what you would like to support.'],
  ['Discuss', 'Explore the audience, format and available opportunities with the forum.'],
  ['Confirm', 'Agree in writing on the contribution, benefits and timing.'],
  ['Get recognized', 'The forum would recognize your support through the agreed channels.'],
];
const faqs = [
  ['Can we create a custom package?', 'Yes. Tell us which event, program or audience interests you so we can discuss a suitable combination.'],
  ['Can we offer in-kind support?', 'We welcome inquiries about venues, equipment, meals and professional services. The forum would confirm what is useful for each activity.'],
  ['How would payment work?', 'Pricing and payment arrangements would be confirmed in writing. This page does not collect payment.'],
  ['When would benefits start?', 'The agreed sponsorship terms would set the start date and delivery schedule for each benefit.'],
];

export function Sponsorship() {
  return (
<main id="main">
<section className="page-intro dark"><div className="wrap"><p className="kicker">Sponsorship</p><h1>Become a Founding Sponsor</h1><p>Help founders find mentors, reach customers and learn from other business owners.</p><div className="actions"><a className="btn gold" href="#inquiry">Start a conversation</a><a className="btn outline" href="#levels">See partnership levels</a></div><img className="interior" src="/assets/banyan.webp" alt="" /></div></section>

<section className="sp-facts"><div className="wrap">
<ul>{facts.map(([n, label]) => <li key={label}><strong>{n}</strong><span>{label}</span></li>)}</ul>
<p>TGBF is a proposed nonprofit. These opportunities and benefits are planned. The forum and each sponsor would agree on the details before making a commitment.</p>
</div></section>

<section className="pad"><div className="wrap sp-why">
<div><h2>Why <span className="pen">sponsor?<Scribble kind="underline" /></span></h2>
<h3>Who you’ll reach</h3><ul className="sp-audiences">{audiences.map(a => <li key={a}>{a}</li>)}</ul></div>
<div className="sp-benefits">{benefits.map(([title, text]) => <article className="benefit" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
</div></section>

<section className="pad ivory" id="levels"><div className="wrap">
<h2>Partnership levels</h2><p className="sp-lede">Every level is tailored. Pricing is shared on request and confirmed in writing.</p>
<div className="sp-levels">{levels.map((l, i) => <article key={l.name} className={i === 0 ? 'featured' : undefined}>
<h3>{l.name}</h3><p>{l.summary}</p>
<ul>{l.benefits.map(b => <li key={b}>{b}</li>)}</ul>
<a href="#inquiry" className="inline" data-tier={l.name} aria-label={"Inquire about " + l.name}>Inquire <Icon name="arrowRight" /></a>
</article>)}</div>
</div></section>

<section className="pad" id="events"><div className="wrap">
<h2>Sponsor an event or program</h2><p className="sp-lede">Prefer something focused? Put your name behind a single gathering or a program that matches your goals.</p>
<div className="sp-split">
<div><h3>{upcoming.length} events a year</h3><ol className="sp-events">{upcoming.map((e, i) => <li key={i}><span className="sp-event-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><span><strong>{e.href ? e.name : 'Committee-led event'}</strong><small>{e.href ? e.type : 'Organized by committees'} · {e.date}</small></span><a className="inline" href="#inquiry" data-sponsor={sponsorValue(e)} aria-label={'Inquire about sponsoring event ' + (i + 1)}>Inquire <Icon name="arrowRight" /></a></li>)}</ol></div>
<div><h3>Programs</h3><div className="sp-programs">{programs.map(p => <article key={p.name}><h4>{p.name}</h4><p>{p.text}</p><a className="inline" href="#inquiry" data-sponsor={'Program — ' + p.name}>Inquire <Icon name="arrowRight" /></a></article>)}</div></div>
</div>
<div className="sp-extras"><h3>Add-ons and in-kind support</h3><ul>{extras.map(x => <li key={x}>{x}</li>)}</ul></div>
</div></section>

<section className="pad ivory sp-founding"><div className="wrap">
<p className="kicker">Founding sponsors</p><h2>Your logo could be here</h2>
<SponsorSlots />
<p className="sp-note">Founding sponsor placements are open. Sponsor logos will appear here once confirmed.</p>
</div></section>

<section className="pad"><div className="wrap">
<h2>How it works</h2><ol className="sponsor-steps">{steps.map(([title, text]) => <li key={title}><strong>{title}</strong><p>{text}</p></li>)}</ol></div></section>

<section id="inquiry" className="dark pad"><div className="wrap join-grid"><div>
<h2>Sponsorship inquiry</h2><p id="sponsor-preview">Review your draft here, then send it from your email app. You can also write to info@tgbf.com.</p><address className="contact-details"><a href="tel:+12147855046">Phone: +1 214 785-5046</a><a href="mailto:info@tgbf.com">Email: info@tgbf.com</a></address></div>
<form method="dialog" id="sponsor-preview-form" className="form" aria-labelledby="sponsor-form-title" aria-describedby="sponsor-preview">
<h3 id="sponsor-form-title">Sponsorship inquiry</h3><div className="fields">
<label>Full name<input name="name" type="text" autoComplete="name" required /></label><label>Company / Startup<input name="company" type="text" autoComplete="organization" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label><label>Phone / WhatsApp (optional)<input name="phone" type="tel" autoComplete="tel" /></label><label>Country<input name="country" type="text" autoComplete="country-name" required /></label>
<label>Sponsorship interest<select name="interest" required><option value="">Select an option</option>
<optgroup label="Partnership level">{levels.map(l => <option key={l.name} value={'Annual tier — ' + l.name}>{l.name}</option>)}</optgroup>
<optgroup label="Event">{eventChoices.map(name => <option key={name} value={'Event — ' + name}>{name}</option>)}</optgroup>
<optgroup label="Program">{programs.map(p => <option key={p.name} value={'Program — ' + p.name}>{p.name}</option>)}</optgroup>
<option value="Not sure yet">Not sure yet</option></select></label>
<label className="wide">Message<textarea name="message" rows="4" /></label></div>
<label className="check"><input type="checkbox" name="consent" required />I agree to be contacted by TGBF about this sponsorship inquiry.</label>
<button className="btn gold">Review email draft<Icon name="arrowRight" /></button><p role="status" /></form></div></section>

<section className="pad"><div className="wrap">
<h2>Frequently asked questions</h2>
{faqs.map(([q, a]) => <details className="sponsor-faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
</main>
  );
}
