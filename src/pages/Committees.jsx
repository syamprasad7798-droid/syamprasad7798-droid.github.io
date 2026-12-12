import {useState} from 'react';
import {WomenSpotlight} from '../Shared.jsx';
import committees from '../committees.json';

const sorted = [...committees].sort((a,b) => a.name.localeCompare(b.name));
export function Committees() {
  const [letter,setLetter] = useState('All');
  const [query,setQuery] = useState('');
  const results = sorted.filter(c => (letter === 'All' || c.name.startsWith(letter)) &&
    (c.name+' '+c.description).toLowerCase().includes(query.trim().toLowerCase()));
  return <main id="main">
    <section className="page-intro dark"><div className="wrap"><nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a></nav>
      <h1>Committees</h1><p>Find people working on the business questions that matter to you. Each proposed committee brings founders, mentors and industry peers together around a shared field.</p><img className="interior" src="/assets/globe.webp" alt=""/></div></section>
    <section className="pad" id="browse"><div className="wrap"><h2>Browse committees</h2>
      <label className="committee-search">Search by committee or topic<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try mentorship, health care or retail"/></label>
      <div className="letters" role="group" aria-label="Filter by first letter">{['All',...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(l=><button key={l} disabled={l!=='All' && !sorted.some(c=>c.name.startsWith(l))} aria-pressed={letter===l} onClick={()=>setLetter(l)}>{l}</button>)}</div>
      <p aria-live="polite">{results.length} {results.length===1?'committee':'committees'}</p>
      {!results.length && <button className="btn" onClick={()=>{setQuery('');setLetter('All');}}>Clear filters</button>}
      <div className="browse-grid">{results.map(c=><a key={c.href} href={c.href}><h3>{c.name}</h3><p>{c.description}</p><div className="chair"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></svg><small>Chairperson<br/>Name and photo to follow</small></div><strong>Explore committee →</strong></a>)}</div>
    </div></section><WomenSpotlight/></main>;
}
