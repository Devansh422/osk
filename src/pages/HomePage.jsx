
export default function HomePage() {
  return (
    <section className="max-w-6xl mx-auto px-4" style={{paddingTop:'var(--sp-6)', paddingBottom:'var(--sp-6)'}}>
      <div className="grid lg:grid-cols-2 items-center" style={{gap:'var(--sp-5)'}}>
        <div>
          <h1 className="text-4xl sm:text-5xl font-extrabold" style={{color:'var(--brand-800)'}}>Open Source Kashmir</h1>
          <p className="text-lg" style={{marginTop:'var(--sp-2)', color:'var(--muted)'}}>
            Empowering Kashmir to code, collaborate, and contribute to global open-source projects.
          </p>
          <div className="flex flex-wrap" style={{marginTop:'var(--sp-3)', gap:'var(--sp-2)'}}>
            <a className="btn" href="https://github.com/Open-Source-Kashmir" target="_blank" rel="noreferrer">Join us on GitHub</a>
            <a className="btn-ghost bordered rounded-2" href="/community">Explore Community</a>
          </div>
        </div>
        <div className="surface bordered rounded-2" style={{padding:'var(--sp-3)'}}>
          <ul className="grid sm:grid-cols-2" style={{gap:'var(--sp-2)'}}>
            <li className="rounded-1" style={{padding:'var(--sp-2)', background:'var(--brand-50)'}}>Mentorship & Guidance</li>
            <li className="rounded-1" style={{padding:'var(--sp-2)', background:'var(--brand-200)'}}>Programs: GSoC, LFX, C4GT</li>
            <li className="rounded-1" style={{padding:'var(--sp-2)', background:'#e8f8ee'}}>Hands-on Contributions</li>
            <li className="rounded-1" style={{padding:'var(--sp-2)', background:'#fff7cc'}}>Events & Learning</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
