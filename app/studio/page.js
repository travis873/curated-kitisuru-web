'use client';

import { upload } from '@vercel/blob/client';
import { useEffect, useMemo, useState } from 'react';

const categories = {
  renders: {
    label: 'Renders',
    accept: 'image/png,image/jpeg,image/webp',
    maxFiles: 3,
  },
  brochures: {
    label: 'Brochures',
    accept: 'application/pdf',
  },
  images: {
    label: 'Images',
    accept: 'image/png,image/jpeg,image/webp',
  },
};

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

export default function StudioPage() {
  const [assets, setAssets] = useState({ renders: [], brochures: [], images: [] });
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState({});

  const counts = useMemo(
    () => ({
      renders: assets.renders.length,
      brochures: assets.brochures.length,
      images: assets.images.length,
    }),
    [assets]
  );

  const loadAssets = async () => {
    const response = await fetch('/api/assets', { cache: 'no-store' });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to load assets.');
    }

    setAssets(data.assets);
  };

  useEffect(() => {
    const check = async () => {
      try {
        const response = await fetch('/api/auth/me', { cache: 'no-store' });
        const data = await response.json();
        setAuthenticated(Boolean(data.authenticated));
        if (data.authenticated) {
          await loadAssets();
        }
      } finally {
        setAuthChecked(true);
      }
    };

    check();
  }, []);

  const doLogin = async (event) => {
    event.preventDefault();
    setError('');
    setNotice('');
    setBusy(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Login failed.');
      }

      setAuthenticated(true);
      setPassword('');
      setNotice('Signed in.');
      await loadAssets();
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setBusy(false);
    }
  };

  const doLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setAuthenticated(false);
    setAssets({ renders: [], brochures: [], images: [] });
    setNotice('Signed out.');
  };

  const enqueueUpload = async (category, fileList) => {
    if (!fileList || fileList.length === 0) {
      return;
    }

    setError('');
    setNotice('');
    setBusy(true);

    try {
      const files = Array.from(fileList);
      let renderCapacity = Math.max(0, 3 - counts.renders);

      for (const file of files) {
        if (category === 'renders' && renderCapacity === 0) {
          break;
        }

        const ext = file.name.includes('.') ? file.name.split('.').pop() : 'bin';
        const fileStem = slugify(file.name.replace(/\.[^.]+$/, '')) || 'asset';
        const pathname = `${category}/${fileStem}-${Date.now()}.${ext}`;
        const fileId = `${category}:${file.name}:${file.lastModified}`;

        setProgress((prev) => ({ ...prev, [fileId]: 0 }));

        await upload(pathname, file, {
          access: 'public',
          multipart: true,
          handleUploadUrl: '/api/blob/upload',
          clientPayload: JSON.stringify({ category }),
          onUploadProgress: ({ percentage }) => {
            setProgress((prev) => ({ ...prev, [fileId]: Math.round(percentage || 0) }));
          },
        });

        if (category === 'renders') {
          renderCapacity -= 1;
        }
      }

      setNotice('Upload complete.');
      await loadAssets();
    } catch (uploadError) {
      setError(uploadError.message || 'Upload failed.');
    } finally {
      setBusy(false);
      setProgress({});
    }
  };

  const handleDelete = async (url) => {
    setBusy(true);
    setError('');
    setNotice('');

    try {
      const response = await fetch('/api/assets', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Delete failed.');
      }

      await loadAssets();
      setNotice('Asset deleted.');
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setBusy(false);
    }
  };

  if (!authChecked) {
    return <main className="studio-wrap">Loading...</main>;
  }

  if (!authenticated) {
    return (
      <main className="studio-wrap">
        <section className="studio-login">
          <p className="eyebrow">Studio Access</p>
          <h1>Asset Control Center</h1>
          <p>Sign in with your admin password to manage uploads and publishing assets.</p>
          <form onSubmit={doLogin}>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Admin password"
              required
            />
            <button type="submit" disabled={busy}>
              {busy ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          {error ? <p className="notice error">{error}</p> : null}
        </section>
      </main>
    );
  }

  return (
    <main className="studio-wrap">
      <section className="studio-header">
        <div>
          <p className="eyebrow">Admin Studio</p>
          <h1>Blob Asset Manager</h1>
        </div>
        <button className="ghost" type="button" onClick={doLogout}>
          Log out
        </button>
      </section>

      {notice ? <p className="notice success">{notice}</p> : null}
      {error ? <p className="notice error">{error}</p> : null}

      <section className="studio-grid">
        {Object.entries(categories).map(([key, config]) => {
          const items = assets[key] || [];
          const isRenderLimit = key === 'renders' && counts.renders >= 3;

          return (
            <article key={key} className="studio-card">
              <h2>{config.label}</h2>
              <p className="count-pill">
                {items.length}
                {config.maxFiles ? ` / ${config.maxFiles}` : ''}
              </p>

              <label
                className={`dropzone ${isRenderLimit ? 'disabled' : ''}`}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  if (!busy && !isRenderLimit) {
                    enqueueUpload(key, event.dataTransfer.files);
                  }
                }}
              >
                <input
                  type="file"
                  multiple
                  accept={config.accept}
                  disabled={busy || isRenderLimit}
                  onChange={(event) => {
                    enqueueUpload(key, event.target.files);
                    event.target.value = '';
                  }}
                />
                <span>{isRenderLimit ? 'Render limit reached' : 'Drop files here or click to upload'}</span>
              </label>

              {Object.entries(progress)
                .filter(([id]) => id.startsWith(`${key}:`))
                .map(([id, percent]) => (
                  <div key={id} className="progress-row">
                    <div style={{ width: `${percent}%` }} />
                  </div>
                ))}

              <div className="asset-list">
                {items.length === 0 ? <p className="empty">No assets uploaded.</p> : null}
                {items.map((asset) => (
                  <article key={asset.url} className="asset-row">
                    {key === 'brochures' ? (
                      <div className="doc-chip">PDF</div>
                    ) : (
                      <img src={asset.url} alt={asset.pathname} loading="lazy" />
                    )}
                    <div className="asset-meta">
                      <p title={asset.pathname}>{asset.pathname.split('/').pop()}</p>
                      <a href={asset.url} target="_blank" rel="noreferrer">
                        Open
                      </a>
                    </div>
                    <button type="button" className="delete-btn" onClick={() => handleDelete(asset.url)} disabled={busy}>
                      Delete
                    </button>
                  </article>
                ))}
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
