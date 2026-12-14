const paths = [
  {
    id: 'start', title: 'Start a business', image: 'part0',
    description: 'Have an idea you want to test? Talk through who it could help, what to try first and how to find your first customer.',
    action: 'Request mentorship', href: '/membership/?need=Mentorship#join'
  },
  {
    id: 'grow', title: 'Grow your business', image: 'part1',
    description: 'Whether you’re reaching new customers or entering a new market, tell the forum what kind of introduction would open a door for you.',
    action: 'Ask about market access', href: '/membership/?need=Market%20access#join'
  },
  {
    id: 'mentor', title: 'Share your experience', image: 'part2',
    description: 'Think of a decision you faced as a founder or professional. Offer to help someone working through a similar choice.',
    action: 'Offer to mentor', href: '/membership/?role=Mentor#join'
  },
  {
    id: 'support', title: 'Support rising entrepreneurs', image: 'part3',
    description: 'Help make a workshop, a founder gathering or a mentoring program possible through sponsorship or in-kind support.',
    action: 'Explore sponsorship', href: '/sponsorship/'
  }
];

export function FindYourPath() {
  return <section id="paths" className="path-guide pad" aria-labelledby="paths-title">
    <div className="wrap">
      <div className="path-intro"><h2 id="paths-title">Find your <em>path</em></h2>
        <p>What would you like to do with the forum?</p></div>
      <ul className="path-options">{paths.map(path =>
        <li id={path.id} key={path.id}>
          <span className={'path-portrait ' + path.image} aria-hidden="true"/>
          <div><h3>{path.title}</h3><p>{path.description}</p>
            <a href={path.href}>{path.action} <span aria-hidden="true">→</span></a></div>
        </li>
      )}</ul>
    </div>
  </section>;
}
