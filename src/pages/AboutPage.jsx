export default function AboutPage() {
  return (
    <section className="max-w-6xl mx-auto px-4" style={{paddingTop:'var(--sp-6)', paddingBottom:'var(--sp-6)'}}>
      <header style={{marginBottom:'var(--sp-3)'}}>
        <h2 className="text-3xl font-bold" style={{color:'var(--brand-800)'}}>About Open Source Kashmir</h2>
        <p className="muted" style={{marginTop:'var(--sp-1)'}}>We are a community initiative to create an inclusive and thriving open-source ecosystem in Kashmir.</p>
      </header>
      <div className="grid md:grid-cols-2 items-start" style={{gap:'var(--sp-4)'}}>
        <div className="surface bordered rounded-2" style={{padding:'var(--sp-3)'}}>
          <h3 className="text-xl font-semibold">Our Mission</h3>
          <p style={{marginTop:'var(--sp-1)'}}>Enable students and developers to learn, build, and contribute to impactful projects, while connecting them to opportunities like LFX, GSoC, Outreachy, and C4GT.</p>
          <ul className="list-disc list-inside" style={{marginTop:'var(--sp-2)'}}>
            <li>Mentorship and peer learning</li>
            <li>Hands-on contributions and reviews</li>
            <li>Workshops, events, and study groups</li>
          </ul>
        </div>
        <div className="rounded-2 bordered" style={{padding:'var(--sp-3)', background:'linear-gradient(135deg, var(--brand-50), var(--brand-200))'}}>
          <h3 className="text-xl font-semibold">What We Offer</h3>
          <div className="grid sm:grid-cols-2" style={{gap:'var(--sp-2)', marginTop:'var(--sp-2)'}}>
            <div className="surface bordered rounded-1" style={{padding:'var(--sp-2)'}}>Mentor Hours</div>
            <div className="surface bordered rounded-1" style={{padding:'var(--sp-2)'}}>Program Prep</div>
            <div className="surface bordered rounded-1" style={{padding:'var(--sp-2)'}}>Project Incubation</div>
            <div className="surface bordered rounded-1" style={{padding:'var(--sp-2)'}}>Community Events</div>
          </div>
        </div>
      </div>
    </section>
  );
}
