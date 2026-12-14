import data from './sponsorship.json';
import {Icon} from './Icons.jsx';

export const {audiences, levels, programs, extras} = data;

// Open sponsor placements, one per partnership level, until sponsors are confirmed.
export function SponsorSlots({href = '#inquiry'}) {
  return <ul className="sp-logos sp-placeholders">{levels.map(l => <li key={l.name}>
    <a className="sp-slot" href={href} data-tier={l.name}><span className="sp-slot-mark" aria-hidden="true">◇</span><span className="sp-name">Your logo here</span><small>{l.name}</small></a>
  </li>)}</ul>;
}

// Homepage: one compact band that invites founding sponsors.
export function SponsorSpotlight() {
  return (
<section className="sp-home pad" id="sponsors" aria-labelledby="sp-home-title"><div className="wrap sp-home-grid">
<div><p className="kicker">Founding sponsors</p>
<h2 id="sp-home-title">Founders go further with partners behind them.</h2>
<p>Founding sponsors help bring the Annual Summit, committee-led events and the mentor network to life.</p>
<div className="actions"><a className="btn gold" href="/sponsorship/">Become a sponsor <Icon name="arrowRight" /></a><a className="inline" href="/sponsorship/#events">Sponsor an event</a></div></div>
<div><SponsorSlots href="/sponsorship/#inquiry" /><p className="sp-note">Founding sponsor placements are open</p></div>
</div></section>
  );
}
