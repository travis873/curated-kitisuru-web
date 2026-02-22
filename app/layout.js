import { ExperienceLayer } from '../components/experience-layer';
import { SiteShell } from '../components/site-shell';
import './globals.css';

export const metadata = {
  title: 'Curated Kitisuru | Digital Experience',
  description:
    'A multi-layered investment website with secure publishing studio and Blob-integrated media architecture.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ExperienceLayer />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
