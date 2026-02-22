import './globals.css';

export const metadata = {
  title: 'Curated Kitisuru | Investor Portal',
  description: 'Premium investment portal with direct Vercel Blob asset management.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
