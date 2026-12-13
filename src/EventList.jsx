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
<a className="inline" href={event.href}>Explore {event.name} <Icon name="arrowRight" /></a>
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
<UpcomingEvents limit={4} />
</div></section>
  );
}
