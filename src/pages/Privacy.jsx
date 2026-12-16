import {EMAIL} from '../site.js';

const sections = [
  ['What we collect', <>
    <p>The website asks for details only in its forms: membership interest, sponsorship and investor inquiries, the general contact form and the newsletter signup. Depending on the form, that can include your name, email address, phone or WhatsApp number, country and city, company or firm, role, interests and your message.</p>
    <p>We do not use advertising cookies, tracking pixels or analytics on this website.</p></>],
  ['How your details reach us', <>
    <p>When you complete a form, your details stay in your browser until you choose to send them. The site prepares an email draft addressed to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, and you decide whether to send it from your own email app. If the forum later connects a form service, your details will be sent to that service so they reach us directly; this policy will be updated to name it.</p></>],
  ['How we use your details', <>
    <p>We use what you send only to reply to you, to follow up on the interest you described (for example membership, mentorship, sponsorship, investing or a committee), and, if you asked for it, to send forum updates. We do not sell or rent your details.</p></>],
  ['Who else is involved', <>
    <p>The website is hosted by Vercel and GitHub Pages, which keep standard server logs such as IP addresses and the pages requested. Fonts are loaded from Google Fonts, which receives your IP address when a page loads. Email you send to the forum is handled by Google’s Gmail service.</p></>],
  ['How long we keep it', <>
    <p>We keep inquiry emails for as long as we need them to respond and to stay in touch about the interest you described. You can ask us to delete them at any time.</p></>],
  ['Your choices', <>
    <p>You can ask to see, correct or delete the details you have sent us, or to stop receiving updates, by writing to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p></>],
  ['Children', <>
    <p>The forum’s programs are meant for adults and for students working with the Student &amp; Young Entrepreneurs committee. Please do not send us personal details of anyone under 13.</p></>],
  ['Changes to this policy', <>
    <p>We will post any changes on this page and update the date below.</p></>],
];

export function Privacy() {
  return (
<main id="main" tabIndex={-1}>
<section className="page-intro dark"><div className="wrap">
<nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a></nav><h1>Privacy Policy</h1><p>How the Telugu Global Business Forum handles the details you share through this website.</p><img className="interior" src="/assets/globe.webp" width="1200" height="800" fetchPriority="high" alt="" /></div></section>
<section className="pad"><div className="wrap policy">
{sections.map(([title, body]) => <section key={title}><h2>{title}</h2>{body}</section>)}
<p className="policy-date">Last updated: December 16, 2026</p>
</div></section>
</main>
  );
}
