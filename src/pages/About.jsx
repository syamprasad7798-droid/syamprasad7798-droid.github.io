import {ForumPurpose} from '../ForumPurpose.jsx';
import {PersonCard} from '../Team.jsx';

export function About() {
  return <main id="main" tabIndex={-1}>
    <section className="page-intro dark">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a></nav>
        <h1>About the Forum</h1>
        <p>Telugu Global Business Forum (TGBF) is a proposed global nonprofit connecting entrepreneurs, students, professionals and investors across the Telugu diaspora.</p>
        <img className="interior" src="/assets/globe.webp" width="1200" height="800" fetchPriority="high" alt="" />
      </div>
    </section>
    <section className="pad ivory">
      <div className="wrap forum-story">
        <img src="/assets/community.webp" width="1200" height="800" loading="lazy" alt="Two entrepreneurs in conversation"/>
        <div>
          <h2>Who we bring together</h2>
          <p>A student with a first idea might need help finding someone to test it. A business owner entering a new market might need an introduction to a local partner.</p>
          <p>We want both to find someone who has faced a similar decision. Through mentoring, peer discussions and introductions, the forum aims to help people turn those conversations into practical next steps.</p>
          <a className="inline" href="/committees/women-in-business/">Explore Women in Business →</a>
        </div>
      </div>
    </section>
    <ForumPurpose/>
    <section className="pad tm-section ab-leaders" aria-labelledby="ab-leaders-title">
      <div className="wrap ab-leaders-grid">
        <div>
          <p className="kicker">Leadership</p>
          <h2 id="ab-leaders-title">The people behind the forum</h2>
          <p>A founder, an Advisory Council, national officers and a chair and vice chair for every committee will guide the forum. Names will be announced as roles are confirmed.</p>
          <a className="inline" href="/team/">Meet the full team →</a>
        </div>
        <ul className="tm-grid tm-two">
          <PersonCard role="Founder" />
          <PersonCard role="National President" />
        </ul>
      </div>
    </section>
    <section className="pad ivory">
      <div className="wrap">
        <h2>Get involved</h2>
        <div className="mission-cards">
          <article><h3>Join the forum</h3><p>Tell us what you want to learn, where you need introductions or how you could mentor a founder.</p><a className="inline" href="/membership/">Explore membership →</a></article>
          <article><h3>Work with peers</h3><p>Find a proposed committee where your experience can help shape a workshop or guide a new business owner.</p><a className="inline" href="/committees/">Browse committees →</a></article>
          <article><h3>Meet in person</h3><p>The Annual Summit is our planned yearly meetup for founder conversations, mentor roundtables and introductions.</p><a className="inline" href="/summit/">Discover the Annual Summit →</a></article>
        </div>
      </div>
    </section>
  </main>;
}
