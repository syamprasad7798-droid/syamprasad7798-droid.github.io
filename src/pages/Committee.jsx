import committees from '../committees.json';
import {Icon} from '../Icons.jsx';
import {committeeRoles} from '../Team.jsx';

// One template for every committee profile; the text lives in committees.json.
export function Committee({path}) {
  const index = committees.findIndex(c => c.href === path);
  const c = committees[index];
  const next = committees[(index + 1) % committees.length];
  const join = '/membership/?committee=' + encodeURIComponent(c.name) + '#join';
  const image = c.purposeImage;
  return (
<main id="main" tabIndex={-1}>
<section className="page-intro dark"><div className="wrap">
<nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/committees/">Committees</a></nav><h1>{c.heading || c.name}</h1><p>{c.tagline}</p><img className="interior" src="/assets/globe.webp" width="1200" height="800" fetchPriority="high" alt="" /><div className="ordinal" aria-hidden="true">{String(index + 1).padStart(2, '0')}<svg aria-hidden="true" viewBox="0 0 40 40"><path fill="currentColor" d="M20 0Q21 18 40 20Q21 22 20 40Q19 22 0 20Q19 18 20 0" /></svg></div><a className="inline" href={join}>Express interest <Icon name="arrowUpRight" /></a></div></section>
<section className="pad"><div className={'wrap profile-purpose' + (image ? ' women-purpose' : '')}>{image && <img className="women-discussion" loading="lazy" src={image.src} width={image.width} height={image.height} alt={image.alt} />}
<h2>Our purpose</h2><p>{c.purpose}</p></div></section>
<section className="pad ivory"><div className="wrap">
<h2>Proposed activities</h2><div className="mission-grid profile-activities">
{c.activities.map(a => <article key={a.title}><h3>{a.title}</h3><p>{a.text}</p></article>)}
</div></div></section>
<section className="working-session pad"><div className="wrap session-layout"><div><p className="kicker">Proposed working session</p>
<h2>{c.session.title}</h2><p>{c.session.text}</p></div><aside><Icon name="book" /><h3>What you could take away</h3><p>{c.session.takeaway}</p></aside></div></section>
<section className="pad"><div className="wrap committee-detail"><div>
<h2>Who can contribute</h2><p>{c.contributors}</p></div>
<aside><h3>Get involved</h3><p>{c.getInvolved}</p><a className="btn gold" href={join}>Express interest</a></aside></div></section>
<section className="pad ivory" id="committee-leadership"><div className="wrap">
<h2>Committee leadership</h2><div className="officer-list officer-pair">{committeeRoles.map(role => <div className="officer" key={role}><div><strong>{role}</strong><small>Name and photo to follow</small></div></div>)}</div><a className="inline" href="/team/">Meet the full team <Icon name="arrowRight" /></a></div></section>
<div className="wrap next"><a className="inline" href="/committees/">All committees</a><a href={next.href} className="inline">Next · {next.name} <Icon name="arrowRight" /></a></div>
</main>
  );
}
