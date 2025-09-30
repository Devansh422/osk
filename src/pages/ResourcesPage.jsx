export default function ResourcesPage() {
  const resources = [
    {
      title: 'Guides',
      items: [
        { label: 'How to Contribute to Open Source', href: 'https://opensource.guide/how-to-contribute/' },
        { label: 'GitHub Flow', href: 'https://docs.github.com/en/get-started/using-github/github-flow' },
        { label: 'Write a Great PR', href: 'https://github.blog/developer-skills/github/how-to-write-the-perfect-pull-request/' },
      ],
    },
    {
      title: 'Blogs & Articles',
      items: [
        { label: 'What is Open Source', href: 'https://www.digitalocean.com/community/tutorials/what-is-open-source' },
        { label: 'Good Commit Messages', href: 'https://www.conventionalcommits.org/' },
      ],
    },
    {
      title: 'YouTube',
      items: [
        { label: 'Git & GitHub Crash Course', href: 'https://www.youtube.com/results?search_query=git+github+crash+course' },
        { label: 'GSoC: Tips and Experience', href: 'https://www.youtube.com/results?search_query=gsoc+tips+experience' },
      ],
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4" style={{paddingTop:'var(--sp-6)', paddingBottom:'var(--sp-6)'}}>
      <header style={{marginBottom:'var(--sp-3)'}}>
        <h2 className="text-3xl font-bold" style={{color:'var(--brand-800)'}}>Resources</h2>
        <p className="muted">Curated guides, blogs, and videos to help you get started and level up.</p>
      </header>
      <div className="grid md:grid-cols-3" style={{gap:'var(--sp-3)'}}>
        {resources.map((group) => (
          <article key={group.title} className="surface bordered rounded-2" style={{padding:'var(--sp-3)'}}>
            <h3 className="text-lg font-semibold">{group.title}</h3>
            <ul style={{marginTop:'var(--sp-2)'}}>
              {group.items.map((it) => (
                <li key={it.href} style={{marginBottom:'var(--sp-1)'}}>
                  <a className="link" href={it.href} target="_blank" rel="noreferrer">{it.label}</a>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
