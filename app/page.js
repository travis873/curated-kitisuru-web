import Link from 'next/link';
import { AssetShowcase } from '../components/asset-showcase';
import { ContentGrid, MetricsStrip, PageHero } from '../components/site-shell';

const metrics = [
  { label: 'Gross Development Value', value: 'KES 1.02B', note: 'Curated mixed unit portfolio' },
  { label: 'Projected Rental Return', value: '15-25%', note: 'Traditional + short-stay strategy' },
  { label: 'Limited Inventory', value: '210 Units', note: 'Curated release cadence' },
];

const pillars = [
  {
    index: '01',
    title: 'Architectural Clarity',
    copy: 'Every touchpoint of the development is designed with intentional proportion, daylight choreography, and enduring material logic.',
  },
  {
    index: '02',
    title: 'Investor Intelligence',
    copy: 'Capital strategy, rentability assumptions, and demand segmentation are integrated into a single operating narrative.',
  },
  {
    index: '03',
    title: 'Hospitality Layer',
    copy: 'Lifestyle infrastructure and smart operations convert static real estate into a premium recurring-income product.',
  },
];

export default function HomePage() {
  return (
    <>
      <PageHero
        eyebrow="A New Nairobi Benchmark"
        title="Curated Kitisuru"
        copy="An investor-grade residential experience engineered with restraint, precision, and emotional resonance."
        kicker="Apple-level simplicity in interface. Institutional-level rigor in the proposition."
      />
      <MetricsStrip items={metrics} />
      <section className="feature-band shell">
        <div>
          <p className="eyebrow">Primary Renders</p>
          <h2>Three cinematic perspectives. One coherent narrative.</h2>
          <p>
            The render suite drives first-impression quality across ads, listings, investor decks, and
            direct outreach funnels.
          </p>
        </div>
        <AssetShowcase type="renders" />
      </section>
      <ContentGrid title="Core Pillars" items={pillars} />
      <section className="cta-ribbon shell">
        <div>
          <p className="eyebrow">Proceed</p>
          <h2>Explore the full 10-page investor architecture.</h2>
        </div>
        <div className="cta-links">
          <Link href="/investment">Open Investment Thesis</Link>
          <Link href="/gallery">View Spatial Gallery</Link>
          <Link href="/contact">Request Access</Link>
        </div>
      </section>
    </>
  );
}
