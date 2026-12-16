import data from './events.json';
import {Icon} from './Icons.jsx';

export const {upcoming, past} = data;

// A planned event with details, or an open slot any committees can take on.
function EventCard({event, number}) {
  const num = <span className="ev-num" aria-hidden="true">{String(number).padStart(2, '0')}</span>;
  if (event.href) return (
<li className="ev-card ev-featured" style={{backgroundImage: `url('${event.image}')`}}>
{num}<p className="ev-type">{event.type}</p><h3>{event.name}</h3>
<p className="ev-date"><Icon name="calendar" />{event.date}</p>
<a className="inline" href={event.href}>Learn about the {event.name} <Icon name="arrowRight" /></a>
</li>);
  return (
<li className="ev-card ev-open">
{num}<p className="ev-type">{event.type}</p><h3>{event.name}</h3>
<p className="ev-date"><Icon name="calendar" />{event.date}</p>
<p className="ev-hint">Any committees can come together to organize this event.</p>
</li>);
}

export function UpcomingEvents({limit}) {
  const list = limit ? upcoming.slice(0, limit) : upcoming;
  return <ol className="ev-grid">{list.map((e, i) => <EventCard key={i} event={e} number={i + 1} />)}</ol>;
}

// Homepage: the next few events and a link to the full calendar.
export function UpcomingEventsBand() {
  return (
<section className="pad ev-home" id="upcoming-events" aria-labelledby="ev-home-title"><div className="wrap">
<div className="ev-head"><div><p className="kicker">Upcoming events</p><h2 id="ev-home-title">What’s coming up</h2></div>
<a className="inline" href="/events/#upcoming">See all events <Icon name="arrowRight" /></a></div>
<ol className="ev-grid ev-grid-home">
<EventCard event={upcoming[0]} number={1} />
<li className="ev-card ev-open ev-summary">
<p className="ev-type">Committee-led events</p><h3>{upcoming.length - 1} more gatherings this year</h3>
<p className="ev-date"><Icon name="calendar" />Dates to be announced</p>
<p className="ev-hint">Committees will announce each event here as plans are confirmed.</p>
<a className="inline" href="#newsletter">Get event updates <Icon name="arrowRight" /></a>
</li>
</ol>
</div></section>
  );
}

// Events page: the year's events along a vertical timeline.
export function EventTimeline() {
  return (
<ol className="ev-timeline">{upcoming.map((e, i) => {
  const summit = Boolean(e.href);
  return (
<li key={i} className={summit ? 'ev-step ev-step-summit' : 'ev-step'}>
<span className="ev-node" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
<div className="ev-step-card">
<p className="ev-type">Event {i + 1} of {upcoming.length} · {e.type}</p>
<h3>{e.name}</h3>
<p className="ev-date"><Icon name="calendar" />{e.date}</p>
{summit ? <a className="inline" href={e.href}>Learn about the {e.name} <Icon name="arrowRight" /></a>
  : <p className="ev-hint">Any committees can come together to organize this event.</p>}
</div>
</li>);
})}</ol>
  );
}
