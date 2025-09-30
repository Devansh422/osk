export default function ProgramsPage() {
  const programs = [
    { key: 'lfx', title: 'LFX Mentorship', desc: 'Linux Foundation mentorship program connecting mentees with open-source projects.', link: 'https://mentorship.lfx.linuxfoundation.org' },
    { key: 'gsoc', title: 'Google Summer of Code', desc: 'A global, online program focused on bringing new contributors into open source.', link: 'https://summerofcode.withgoogle.com/' },
    { key: 'outreachy', title: 'Outreachy', desc: 'Paid internships with free and open source software for people underrepresented in tech.', link: 'https://www.outreachy.org/' },
    { key: 'c4gt', title: 'Code for GovTech (C4GT)', desc: 'Mentoring program to build digital public goods for India and beyond.', link: 'https://www.codeforgovtech.in/' },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4" style={{paddingTop:'var(--sp-6)', paddingBottom:'var(--sp-6)'}}>
      <header style={{marginBottom:'var(--sp-3)'}}>
        <h2 className="text-3xl font-bold" style={{color:'var(--brand-800)'}}>Programs</h2>
        <p className="muted">Explore major open-source programs. We can help you prepare and apply.</p>
      </header>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4" style={{gap:'var(--sp-3)'}}>
        {programs.map((p) => (
          <article key={p.key} className="surface bordered rounded-2 p-5 flex flex-col">
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="text-sm flex-1" style={{marginTop:'var(--sp-1)'}}>{p.desc}</p>
            <a className="btn" style={{marginTop:'var(--sp-2)'}} href={p.link} target="_blank" rel="noreferrer">Learn more</a>
          </article>
        ))}
      </div>
    </section>
  );
}
