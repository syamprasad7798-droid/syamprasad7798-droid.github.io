import committees from '../committees.json';
import {PersonCard, committeeRoles} from '../Team.jsx';

const advisors = Array(6).fill('Advisory Council Member');
const executive = ['National President', 'Treasurer', 'Secretary'];

export function Team() {
  return (
<main id="main" tabIndex={-1}>
<section className="page-intro dark"><div className="wrap">
<nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a></nav><p className="kicker">Leadership</p><h1>Our Team</h1><p>Meet the people guiding the Telugu Global Business Forum, from its founder and advisors to the leaders of each committee.</p><img className="interior" src="/assets/banyan.webp" width="1200" height="800" fetchPriority="high" alt="" /></div></section>

<section className="pad tm-section" id="founder"><div className="wrap tm-founder">
<div><p className="kicker">Where it began</p><h2>Founder</h2><p>The person who started the forum and set its founding vision. A full profile will be shared here soon.</p></div>
<ul className="tm-grid tm-one"><PersonCard role="Founder" size="lg" /></ul>
</div></section>

<section className="pad ivory tm-section" id="advisory-council"><div className="wrap">
<p className="kicker">Guidance</p><h2>Advisory Council</h2><p className="tm-lede">Experienced business leaders who would guide the forum’s direction, programs and partnerships.</p>
<ul className="tm-grid tm-three">{advisors.map((role, i) => <PersonCard key={i} role={role} />)}</ul>
</div></section>

<section className="pad tm-section" id="national-executive"><div className="wrap">
<p className="kicker">Officers</p><h2>National Executive</h2><p className="tm-lede">The officers who would run the forum day to day.</p>
<ul className="tm-grid tm-three">{executive.map(role => <PersonCard key={role} role={role} />)}</ul>
</div></section>

<section className="pad ivory tm-section" id="committee-leaders"><div className="wrap">
<p className="kicker">Committees</p><h2>Committee leadership</h2><p className="tm-lede">Each committee would be led by a Chairperson and a Vice Chairperson.</p>
<div className="tm-committees">{committees.map(c => <article key={c.href}>
<h3><a href={c.href}>{c.name}</a></h3>
<ul className="tm-grid tm-two">{committeeRoles.map(role => <PersonCard key={role} role={role} size="sm" />)}</ul>
</article>)}</div>
</div></section>

<section className="pad tm-section"><div className="wrap tm-cta">
<h2>Want to help lead?</h2><p>Tell us how you would like to contribute as an advisor, an officer or a committee leader.</p><a className="btn gold" href="/contact/">Get in touch</a>
</div></section>
</main>
  );
}
