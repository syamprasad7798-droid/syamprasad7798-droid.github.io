// Leadership placeholders: a portrait outline, the role and "Name to be announced".
export const committeeRoles = ['Chairperson', 'Vice Chairperson'];

export function PersonCard({role, note = 'Name to be announced', size}) {
  return (
<li className={'tm-card' + (size ? ' tm-' + size : '')}>
<div className="tm-photo" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25"><circle cx="12" cy="8" r="3.4" /><path d="M5 21v-2a7 7 0 0 1 14 0v2" /></svg></div>
<span className="tm-text"><strong>{role}</strong><small>{note}</small></span>
</li>
  );
}
