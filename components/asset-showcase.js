'use client';

import { useEffect, useMemo, useState } from 'react';

export function AssetShowcase({ type }) {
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

  const list = useMemo(() => assets[type] || [], [assets, type]);

  if (type === 'brochures') {
    return (
      <div className="brochure-list">
        {list.length === 0 ? <p className="empty-light">No brochures uploaded yet.</p> : null}
        {list.map((item) => (
          <a key={item.url} className="brochure-card" href={item.url} target="_blank" rel="noreferrer">
            <span>PDF</span>
            <strong>{item.pathname.split('/').pop()}</strong>
            <em>Open document</em>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="image-wall">
      {list.length === 0 ? <p className="empty-light">No assets uploaded yet.</p> : null}
      {list.map((item) => (
        <img key={item.url} src={item.url} alt={item.pathname} loading="lazy" />
      ))}
    </div>
  );
}
