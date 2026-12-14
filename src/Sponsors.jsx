import data from './sponsorship.json';
import {Icon} from './Icons.jsx';

export const {sponsors, audiences, levels, events, programs, extras} = data;

export function SponsorLogos() {
  return <ul className="sp-logos">{sponsors.map(s => <li key={s.name}>
    <a className="sp-brand" href={s.href}><img src={s.logo} alt="" loading="lazy" /><span className="sp-name">{s.name}</span><small>{s.level}</small></a>
  </li>)}</ul>;
}

// Homepage: one compact band that thanks current sponsors and invites new ones.
export function SponsorSpotlight() {
  return (
<section className="sp-home pad" id="sponsors" aria-labelledby="sp-home-title"><div className="wrap sp-home-grid">
<div><p className="kicker">Founding sponsors</p>
<h2 id="sp-home-title">Founders go further with partners behind them.</h2>
<p>Founding sponsors help bring the Annual Summit, committee-led events and the mentor network to life.</p>
<div className="actions"><a className="btn gold" href="/sponsorship/">Become a sponsor <Icon name="arrowRight" /></a><a className="inline" href="/sponsorship/#events">Sponsor an event</a></div></div>
<div><SponsorLogos /><p className="sp-note">Proposed sponsor lineup · placements awaiting confirmation</p></div>
</div></section>
  );
}
