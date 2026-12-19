import {EMAIL, PHONE, PHONE_DISPLAY} from './site.js';

const icon = {fill: 'none', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 24 24', 'aria-hidden': 'true'};
const [user, domain] = EMAIL.split('@');

// The forum's phone and email, as two tappable rows with a copy button for the email.
// tone="dark" for navy backgrounds such as the footer.
export function ContactDetails({tone = 'light', compact = false}) {
  return (
<address className={`contact-cards ${tone}${compact ? ' compact' : ''}`}>
<a className="cc" href={`tel:${PHONE}`}>
<span className="cc-icon"><svg {...icon}><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg></span>
<span className="cc-text"><span className="cc-label">Call or text</span><span className="cc-value">{PHONE_DISPLAY}</span></span>
</a>
<div className="cc cc-email">
<a className="cc-main" href={`mailto:${EMAIL}`}>
<span className="cc-icon"><svg {...icon}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg></span>
<span className="cc-text"><span className="cc-label">Email</span><span className="cc-value">{user}<wbr />@{domain}</span></span>
</a>
<button type="button" className="cc-copy" data-copy-text={EMAIL} aria-label={`Copy email address ${EMAIL}`}><svg {...icon}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></svg><span aria-live="polite">Copy</span></button>
</div>
</address>
  );
}

// Footer: one full-width bar with phone, email and a link to the contact form.
export function FooterContact() {
  return (
<address className="footer-contact" aria-label="Contact the forum">
<a className="fc-item" href={`tel:${PHONE}`}>
<span className="fc-icon"><svg {...icon}><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg></span>
<span className="fc-text"><span className="fc-label">Call or text</span><span className="fc-value">{PHONE_DISPLAY}</span></span>
</a>
<div className="fc-item fc-email">
<a className="fc-main" href={`mailto:${EMAIL}`}>
<span className="fc-icon"><svg {...icon}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg></span>
<span className="fc-text"><span className="fc-label">Email</span><span className="fc-value">{user}<wbr />@{domain}</span></span>
</a>
<button type="button" className="fc-copy" data-copy-text={EMAIL} aria-label={`Copy email address ${EMAIL}`}><svg {...icon}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></svg><span aria-live="polite">Copy</span></button>
</div>
<a className="fc-item" href="/contact/#contact-form">
<span className="fc-icon"><svg {...icon}><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9h8m-8 3h5" /></svg></span>
<span className="fc-text"><span className="fc-label">Message</span><span className="fc-value">Send us a note</span></span>
</a>
</address>
  );
}
