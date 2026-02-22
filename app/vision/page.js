import { ContentGrid, PageHero } from '../../components/site-shell';

const items = [
  {
    index: 'A',
    title: 'Quiet Luxury System',
    copy: 'The visual language avoids noise and trend dependence, using structured whitespace, disciplined typography, and tonal layering.',
  },
  {
    index: 'B',
    title: 'Human-Centered Flow',
    copy: 'Wayfinding, interactions, and hierarchy are designed to reduce decision fatigue while increasing emotional confidence.',
  },
  {
    index: 'C',
    title: 'Timeless Digital Craft',
    copy: 'Micro-interactions are restrained and meaningful; motion clarifies hierarchy instead of competing for attention.',
  },
  {
    index: 'D',
    title: 'Operational Simplicity',
    copy: 'Behind the calm interface is a direct pipeline to Blob assets, making publishing fast without sacrificing polish.',
  },
];

export default function VisionPage() {
  return (
    <>
      <PageHero
        eyebrow="Design Doctrine"
        title="A Product-First Real Estate Interface"
        copy="Inspired by industrial design philosophy: fewer elements, better decisions, higher clarity."
      />
      <ContentGrid title="Four Design Principles" items={items} />
    </>
  );
}
