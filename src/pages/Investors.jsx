import {Icon, Scribble} from '../Icons.jsx';
import committees from '../committees.json';
// Committees that run the forum itself are not business sectors for investors.
const sectors = committees.filter(c => !['Events & Programs', 'Legal & Governance', 'Finance, Sponsorship & Membership'].includes(c.name));
import {upcoming} from '../EventList.jsx';

const reasons = [
  ['Meet founders early', 'See ideas from Telugu entrepreneurs while they are still taking shape, before they reach a wider market.'],
  ['Ideas shaped by industry peers', `Founders work through their plans with ${committees.length} industry committees, so the ideas you see have already been questioned by people who know the field.`],
  ['A network that spans markets', 'Connect with founders and business owners across the Telugu community worldwide.'],
  ['Meet in person', `Hear pitches and talk to founders at the Annual Summit and the forum’s ${upcoming.length - 1} committee-led events each year.`],
];
const steps = [
  ['Join the network', 'Tell us about your interests and the kinds of businesses you back.'],
  ['Review ideas', 'Registered investors would receive short summaries of founder ideas that match their interests.'],
  ['Meet founders', 'Attend pitch sessions at forum events or ask for a direct introduction.'],
  ['Decide for yourself', 'Any investment is agreed directly between you and the founder, on your own terms and after your own checks.'],
];
const otherWays = [
  ['Mentor a founder', 'Help an early-stage founder sharpen a plan or prepare for investor questions.'],
  ['Judge a pitch session', 'Give founders honest feedback on their ideas at a forum event.'],
  ['Share your experience', 'Speak at an event about what you look for before you invest.'],
];
const investorTypes = ['Angel investor', 'Venture capital', 'Family office', 'Corporate investor', 'Other'];
const ranges = ['Under $25,000', '$25,000–$100,000', '$100,000–$500,000', 'Over $500,000', 'Prefer not to say'];

export function Investors() {
  return (
<main id="main" tabIndex={-1}>
<section className="page-intro dark"><div className="wrap">
<nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a></nav><p className="kicker">For investors</p><h1>Invest in the ideas of tomorrow</h1><p>Meet Telugu founders with ideas worth backing, from a first concept to a growing business.</p><div className="actions"><a className="btn gold" href="#investor-interest">Join the investor network</a><a className="btn outline" href="#how">How it works</a></div><img className="interior" src="/assets/handshake.webp" width="1200" height="800" fetchPriority="high" alt="" /></div></section>

<section className="sp-facts iv-facts"><div className="wrap">
<ul><li><strong>{committees.length}</strong><span>industry committees</span></li><li><strong>{upcoming.length}</strong><span>events a year to meet founders</span></li></ul>
<p>TGBF is a proposed nonprofit that introduces investors and founders. It does not offer, sell or recommend investments or give financial advice.</p>
</div></section>

<section className="pad"><div className="wrap sp-why">
<div><h2>Why invest <span className="pen">through TGBF?<Scribble kind="underline" /></span></h2>
<h3>Sectors you’ll see</h3><ul className="sp-audiences">{sectors.map(c => <li key={c.href}>{c.name}</li>)}</ul></div>
<div className="sp-benefits">{reasons.map(([title, text]) => <article className="benefit" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
</div></section>

<section className="pad ivory" id="ideas"><div className="wrap">
<p className="kicker">Founder ideas</p><h2>Ideas looking for investors</h2><p className="sp-lede">Founder ideas will be listed here as the forum begins reviewing them. Join the investor network to hear about them first.</p>
<div className="iv-notify"><div><p className="iv-tag">Coming soon</p><h3>The first founder ideas are being prepared</h3><p>Each listing will show the sector, the stage of the business and what the founder is looking for. Investors in the network will see them before they appear here.</p></div><a className="btn gold" href="#investor-interest">Notify me when ideas are listed <Icon name="arrowRight" /></a></div>
</div></section>

<section className="pad" id="how"><div className="wrap">
<h2>How it works</h2><ol className="sponsor-steps">{steps.map(([title, text]) => <li key={title}><strong>{title}</strong><p>{text}</p></li>)}</ol></div></section>

<section className="pad ivory"><div className="wrap">
<h2>More ways to back founders</h2><p className="sp-lede">Not ready to invest yet? Your experience is just as valuable.</p>
<div className="iv-ways">{otherWays.map(([title, text]) => <article className="benefit" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
</div></section>

<section id="investor-interest" className="dark pad"><div className="wrap join-grid"><div>
<h2>Join the investor network</h2><p id="investor-preview">Review your draft here, then send it from your email app. You can also write to teluguglobalbusinessforum@gmail.com.</p><address className="contact-details"><a href="tel:+12147855046">Phone: +1 214 785-5046</a><a href="mailto:teluguglobalbusinessforum@gmail.com">Email: teluguglobalbusinessforum@gmail.com</a></address></div>
<form method="dialog" id="investor-form" className="form" aria-labelledby="investor-form-title" aria-describedby="investor-preview">
<h3 id="investor-form-title">Investor interest</h3><div className="fields">
<label>Full name<input name="name" type="text" autoComplete="name" required /></label><label>Firm or organization (optional)<input name="company" type="text" autoComplete="organization" /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label><label>Phone / WhatsApp (optional)<input name="phone" type="tel" inputMode="tel" pattern="[\+0-9 \(\)\.\-]{7,20}" title="Use digits, spaces, +, dashes or brackets, at least 7 characters" autoComplete="tel" /></label><label>Country<input name="country" type="text" autoComplete="country-name" required /></label>
<label>Investor type<select name="type" required><option value="">Select an option</option>{investorTypes.map(t => <option key={t}>{t}</option>)}</select></label>
<label>Typical investment (optional)<select name="range"><option value="">Select a range</option>{ranges.map(r => <option key={r}>{r}</option>)}</select></label>
<label>Sector of interest<select name="sector" required><option value="">Select a sector</option><option>Open to all sectors</option>{sectors.map(c => <option key={c.href}>{c.name}</option>)}</select></label>
<label className="wide">Message<textarea name="message" rows="4" /></label></div>
<label className="check"><input type="checkbox" name="consent" required />I agree to be contacted by TGBF about investor opportunities. See our <a href="/privacy/">Privacy Policy</a>.</label>
<button className="btn gold">Review email draft<Icon name="arrowRight" /></button><p role="status" /></form></div></section>

<section className="pad"><div className="wrap">
<h2>Frequently asked questions</h2>
<details className="sponsor-faq"><summary>Does TGBF invest or manage money?</summary><p>No. The forum introduces investors and founders. It does not hold funds, offer investments or give financial advice.</p></details>
<details className="sponsor-faq"><summary>Who decides whether to invest?</summary><p>You do. Any investment is agreed directly between you and the founder, after your own review and with your own advisers.</p></details>
<details className="sponsor-faq"><summary>Is there a cost to join the investor network?</summary><p>Details of the investor network are still being planned and would be confirmed before anyone joins.</p></details>
</div></section>
</main>
  );
}
