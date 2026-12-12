import { useRef, useState } from "react";
const artwork=[
  {
    "src": "/assets/logo.avif",
    "alt": "Telugu Global Business Forum \u2014 TGBF"
  },
  {
    "src": "/assets/handshake.webp",
    "alt": "A handshake woven from gold threads"
  },
  {
    "src": "/assets/globe.webp",
    "alt": "A wire globe showing Asia and Africa"
  },
  {
    "src": "/assets/banyan.webp",
    "alt": "A golden banyan tree"
  }
];
export function Hero() {
  const [index,setIndex]=useState(0);
  const start=useRef(null),lens=useRef(null);
  function advance(step) {
    setIndex(current=>(current+step+artwork.length)%artwork.length);
    lens.current.style.opacity=0;
  }
  function beginSwipe(event) { start.current=[event.clientX,event.clientY]; }
  function endSwipe(event) {
    if (!start.current) return;
    const dx=event.clientX-start.current[0],dy=event.clientY-start.current[1];
    if (Math.abs(dx)>42 && Math.abs(dx)>Math.abs(dy)*1.5) advance(dx<0?1:-1);
    start.current=null;
  }
  function magnify(event) {
    if(event.pointerType!=="mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box=lens.current.getBoundingClientRect();
    const x=((event.clientX-box.left)/box.width)*100+"%",y=((event.clientY-box.top)/box.height)*100+"%";
    const style=lens.current.style;
    style.setProperty("--x",x);style.setProperty("--y",y);style.backgroundPosition=x+" "+y;style.opacity=1;
  }
  return (
<section id="home" className="front" aria-label="Telugu Global Business Forum">
<div className="art" aria-label="Forum artwork" role="group"><div className="pieces" onPointerDown={beginSwipe} onPointerUp={endSwipe} onPointerCancel={() => start.current=null} onPointerMove={magnify} onPointerLeave={() => lens.current.style.opacity=0}>
<img className="piece hero-logo" src="/assets/logo.avif" width="720" height="720" alt="Telugu Global Business Forum — TGBF" fetchPriority="high" hidden={index !== 0} />
<svg className="orbits" aria-hidden="true" viewBox="0 0 900 600" fill="none">
<g stroke="#e9be72" strokeWidth=".85">
<circle cx="450" cy="300" r="253" opacity=".68" />
<circle cx="450" cy="300" r="274" opacity=".38" strokeDasharray="2 6" />
<ellipse cx="450" cy="300" rx="365" ry="160" transform="rotate(-29 450 300)" opacity=".85" />
<ellipse cx="450" cy="300" rx="359" ry="156" transform="rotate(-26 450 300)" opacity=".42" />
<ellipse cx="450" cy="300" rx="331" ry="185" transform="rotate(31 450 300)" opacity=".42" />
</g>
<g fill="#f7d28f"><circle cx="450" cy="47" r="3" /><circle cx="697" cy="355" r="4" />
<path d="M718 68q1 15 15 16-14 1-15 16-1-15-15-16 14-1 15-16M173 464q1 11 11 12-10 1-11 12-1-11-11-12 10-1 11-12" /></g>
</svg>
<img className="piece handshake" src="/assets/handshake.webp" alt="A handshake woven from gold threads" fetchPriority="low" hidden={index !== 1} /><img className="piece" src="/assets/globe.webp" alt="A wire globe showing Asia and Africa" fetchPriority="low" hidden={index !== 2} /><img className="piece" src="/assets/banyan.webp" alt="A golden banyan tree" fetchPriority="low" hidden={index !== 3} /><div className="lens" ref={lens} style={{backgroundImage:"url("+artwork[index].src+")",scale:index>1?".84":"1"}} aria-hidden="true" /></div></div>
<div className="wrap cover"><div className="lead">
<p className="kicker">Founding vision</p>
<h1><span>Telugu Global</span><br /><em>Business <span className="pen">Forum<svg aria-hidden="true" className="underline" preserveAspectRatio="none" viewBox="0 0 300 70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path pathLength="1" d="M4 37 Q89 8 292 31 Q140 27 48 55" /></svg></span></em></h1>
<p>A proposed global nonprofit connecting Telugu entrepreneurs, mentors and investors to start and grow businesses together.</p>
<div className="actions"><a href="/membership/" className="btn gold">Explore membership <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 19 19 5M5 5H19V19" /></svg></a></div>
</div></div>
<div className="wrap footnote">
<a className="scroll-next" href="#paths"><i><svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v18M5 14l7 7 7-7" /></svg></i>Scroll to explore</a>
<div className="art-controls"><div className="readout" style={{"--pos":index*100+"%"}} aria-label={artwork[index].alt+", "+(index+1)+" of "+artwork.length} aria-live="polite" aria-atomic="true"><span>{String(index + 1).padStart(2,"0")}</span><i />04</div><button onClick={() => advance(-1)} aria-label="Previous artwork"><svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12H21M14 5l7 7-7 7" /></svg></button><button onClick={() => advance(1)} aria-label="Next artwork"><svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12H21M14 5l7 7-7 7" /></svg></button></div>
</div></section>
  );
}
