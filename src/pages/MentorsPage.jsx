export default function MentorsPage() {
  const mentors = [
    {
      name: 'Aaliya Khan',
      role: 'Open Source Mentor',
      bio: 'Helps students get started with contributions and programs like GSoC and LFX.',
      links: { github: 'https://github.com/', twitter: 'https://twitter.com/' },
    },
    {
      name: 'Devansh Verma', // new mentor card
      role: 'Founder, OSK',
      bio: 'Building the OSK community and guiding contributors across projects and programs.',
      links: { github: 'https://github.com/Devansh422', twitter: 'https://x.com/' },
    },
    {
      name: 'Irfan Ahmad',
      role: 'Senior Maintainer',
      bio: 'Focus on developer experience, reviewing PRs, and architecture mentorship.',
      links: { github: 'https://github.com/', twitter: 'https://twitter.com/' },
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4" style={{paddingTop:'var(--sp-6)', paddingBottom:'var(--sp-6)'}}>
      <header style={{marginBottom:'var(--sp-3)'}}>
        <h2 className="text-3xl font-bold" style={{color:'var(--brand-800)'}}>Mentors</h2>
        <p className="muted">Meet our mentors who guide contributors in their open-source journey.</p>
      </header>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3" style={{gap:'var(--sp-3)'}}>
        {mentors.map((m) => (
          <article key={m.name} className="surface bordered rounded-2 p-5 flex flex-col">
            <div className="flex-1">
              <h3 className="text-lg font-semibold">{m.name}</h3>
              <p className="text-sm" style={{color:'var(--brand-800)', fontWeight:600}}>{m.role}</p>
              <p className="text-sm" style={{marginTop:'var(--sp-1)'}}>{m.bio}</p>
            </div>
            <div className="flex" style={{marginTop:'var(--sp-2)', gap:'var(--sp-2)'}}>
              <a className="link" href={m.links.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="link" href={m.links.twitter} target="_blank" rel="noreferrer">Twitter</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
