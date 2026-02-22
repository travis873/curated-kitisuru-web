import Link from 'next/link';

const navItems = [
  ['Home', '/'],
  ['Vision', '/vision'],
  ['Location', '/location'],
  ['Residences', '/residences'],
  ['Amenities', '/amenities'],
  ['Investment', '/investment'],
  ['Timeline', '/timeline'],
  ['Gallery', '/gallery'],
  ['Brochures', '/brochures'],
  ['Contact', '/contact'],
  ['Style Lab', '/style-lab'],
];

export function SiteShell({ children }) {
  return (
    <>
      <div className="aurora-layer" />
      <header className="topbar">
        <Link href="/" className="brandmark">
          <span className="brand-dot" />
          Curated Kitisuru
        </Link>
        <nav className="topnav" aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <Link className="studio-link" href="/studio">
          Studio
        </Link>
      </header>
      {children}
      <footer className="footer shell">
        <div>
          <p className="eyebrow">Curated Kitisuru</p>
          <p>A crafted digital property system built for investors and global buyers.</p>
        </div>
        <div className="footer-links">
          <Link href="/investment">Investment Pack</Link>
          <Link href="/brochures">Brochures</Link>
          <Link href="/style-lab">Style Lab</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </footer>
    </>
  );
}

export function PageHero({ eyebrow, title, copy, kicker }) {
  return (
    <section className="page-hero shell">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="lead">{copy}</p>
      {kicker ? <p className="kicker">{kicker}</p> : null}
    </section>
  );
}

export function MetricsStrip({ items }) {
  return (
    <section className="metrics-shell shell">
      {items.map((item) => (
        <article className="metric-card" key={item.label}>
          <p>{item.label}</p>
          <strong>{item.value}</strong>
          {item.note ? <small>{item.note}</small> : null}
        </article>
      ))}
    </section>
  );
}

export function ContentGrid({ title, items }) {
  return (
    <section className="content-grid shell">
      <h2>{title}</h2>
      <div>
        {items.map((item) => (
          <article key={item.title} className="panel-card">
            <p className="card-index">{item.index}</p>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
