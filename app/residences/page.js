import { ContentGrid, MetricsStrip, PageHero } from '../../components/site-shell';

const metrics = [
  { label: 'Studios From', value: 'KES 2.7M' },
  { label: '1 Bedrooms From', value: 'KES 4.5M' },
  { label: 'Penthouses From', value: 'KES 12M' },
];

const layouts = [
  {
    index: 'S',
    title: 'Studio Collection',
    copy: 'Highly efficient footprints with premium material expression for urban professionals and short-stay yield models.',
  },
  {
    index: '1B',
    title: 'One-Bedroom Collection',
    copy: 'Balanced living-work plans with hospitality-grade finishes, optimized for long-term tenant retention.',
  },
  {
    index: 'PH',
    title: 'Penthouse Collection',
    copy: 'Low-volume signature inventory designed for scarcity, prestige pricing, and branded resale positioning.',
  },
];

export default function ResidencesPage() {
  return (
    <>
      <PageHero
        eyebrow="Residences"
        title="Three Product Tiers, One Cohesive Identity"
        copy="Every unit class follows a shared design grammar while preserving category-specific value logic."
      />
      <MetricsStrip items={metrics} />
      <ContentGrid title="Portfolio Structure" items={layouts} />
    </>
  );
}
