'use client';

import { useEffect, useMemo, useState } from 'react';

const highlights = [
  { label: 'Exclusive Units', value: '210' },
  { label: 'Projected ROI', value: '15-25%' },
  { label: 'Development Value', value: 'KES 1.02B' },
];

const fallbackRenders = ['/reference/image-1-1.jpg', '/reference/image-7-1.jpg', '/reference/image-12-1.jpg'];

export default function PublicPage() {
  const [assets, setAssets] = useState({ renders: [], brochures: [], images: [] });

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch('/api/assets', { cache: 'no-store' });
        const data = await response.json();
        if (response.ok) {
          setAssets(data.assets);
        }
      } catch {
        return;
      }
    };

    load();
  }, []);

  const heroRenders = useMemo(() => {
    if (assets.renders.length > 0) {
      return assets.renders.slice(0, 3).map((item) => item.url);
    }
    return fallbackRenders;
  }, [assets.renders]);

  const galleryImages = assets.images.length > 0 ? assets.images.map((item) => item.url) : fallbackRenders;

  return (
    <div className="page public-page">
      <div className="backdrop" />
      <header className="hero shell">
        <p className="eyebrow">Investment Opportunity</p>
        <h1>Curated Kitisuru</h1>
        <p className="lead">
          A premium residential development in Nairobi&apos;s most prestigious address, presented in a
          fast, immersive digital format built for investor conversion.
        </p>
        <div className="metrics">
          {highlights.map((item) => (
            <article key={item.label} className="metric-card">
              <p>{item.label}</p>
              <strong>{item.value}</strong>
            </article>
          ))}
        </div>
      </header>

      <main className="shell main-grid">
        <section className="panel showcase-panel">
          <div className="panel-header">
            <p className="eyebrow">Renders</p>
            <h2>Visual Story</h2>
          </div>
          <div className="showcase-grid">
            {heroRenders.map((url) => (
              <img key={url} src={url} alt="Curated Kitisuru render" loading="lazy" />
            ))}
          </div>
        </section>

        <section className="panel brochures-panel">
          <div className="panel-header">
            <p className="eyebrow">Investor Documents</p>
            <h2>Brochures</h2>
          </div>
          <div className="brochure-list">
            {assets.brochures.length === 0 ? <p>No brochures uploaded yet.</p> : null}
            {assets.brochures.map((brochure) => (
              <a key={brochure.url} href={brochure.url} target="_blank" rel="noreferrer" className="brochure-card">
                <span>PDF</span>
                <strong>{brochure.pathname.split('/').pop()}</strong>
                <em>Open document</em>
              </a>
            ))}
          </div>
        </section>

        <section className="panel gallery-panel">
          <div className="panel-header">
            <p className="eyebrow">Lifestyle</p>
            <h2>Gallery</h2>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((url) => (
              <img key={url} src={url} alt="Curated Kitisuru lifestyle" loading="lazy" />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
