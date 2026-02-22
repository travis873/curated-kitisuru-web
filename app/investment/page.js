import { ContentGrid, MetricsStrip, PageHero } from '../../components/site-shell';

const metrics = [
  { label: 'Traditional Rental ROI', value: '15%' },
  { label: 'Short-Term ROI Potential', value: 'Up to 25%' },
  { label: 'Development Horizon', value: '18-24 Months' },
];

const thesis = [
  {
    index: 'I',
    title: 'Scarcity-Priced Product',
    copy: 'Limited premium inventory in a high-status location supports pricing discipline and resale defensibility.',
  },
  {
    index: 'II',
    title: 'Dual Income Strategy',
    copy: 'The unit mix enables both stable long-term leases and high-yield short-stay operations under one asset base.',
  },
  {
    index: 'III',
    title: 'Compounding Brand Equity',
    copy: 'Design coherence across architecture, marketing, and operations improves buyer confidence and absorption velocity.',
  },
  {
    index: 'IV',
    title: 'Institutional Readiness',
    copy: 'Structured reporting and clear milestone governance support sophisticated investor participation.',
  },
];

export default function InvestmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Investment Thesis"
        title="Engineered Returns. Designed Reputation."
        copy="A premium real estate product with operational pathways for both yield and long-term value growth."
      />
      <MetricsStrip items={metrics} />
      <ContentGrid title="Capital Narrative" items={thesis} />
    </>
  );
}
