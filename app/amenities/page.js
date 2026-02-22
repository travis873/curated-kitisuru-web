import { ContentGrid, PageHero } from '../../components/site-shell';

const amenities = [
  {
    index: '01',
    title: 'Wellness Stack',
    copy: 'Fitness, recovery, and private decompression zones designed as daily-use systems, not decorative checkboxes.',
  },
  {
    index: '02',
    title: 'Social Environments',
    copy: 'Lounges and curated communal spaces support tenant stickiness and premium hospitality perception.',
  },
  {
    index: '03',
    title: 'Service Layer',
    copy: 'Concierge-informed operations, digital access, and managed services increase rent command and occupancy continuity.',
  },
  {
    index: '04',
    title: 'Security Framework',
    copy: 'Tiered access and monitored circulation uphold confidence for residents, owners, and institutional partners.',
  },
];

export default function AmenitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Amenities"
        title="Lifestyle Infrastructure As Yield Infrastructure"
        copy="Amenity planning is treated as an asset-performance lever, not an afterthought."
      />
      <ContentGrid title="Operational Amenity Model" items={amenities} />
    </>
  );
}
