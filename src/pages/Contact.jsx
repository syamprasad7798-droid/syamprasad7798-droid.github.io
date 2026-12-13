import {Icon} from '../Icons.jsx';
export function Contact() {
  return (
<main id="main">
<section className="page-intro dark"><div className="wrap">
<nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a></nav><h1>Contact</h1><p>Get in touch about founding membership, mentorship or committee participation.</p><img className="interior" src="/assets/handshake.webp" alt="" /></div></section>
<section className="pad"><div className="wrap contact-grid">
<article>
<h2>Membership inquiries</h2><p>Use the founding membership interest form to introduce yourself and share how you would like to participate.</p><a className="btn gold" href="/membership/#join">Membership interest form</a><a className="inline" href="/sponsorship/#inquiry">Sponsorship inquiries <Icon name="arrowRight" /></a></article>
<article>
<h2>General inquiries</h2><address className="contact-details"><a href="tel:+12147855046">Phone: +1 214 785-5046</a><a href="mailto:info@tgbf.com">Email: info@tgbf.com</a></address></article></div></section>
</main>
  );
}
