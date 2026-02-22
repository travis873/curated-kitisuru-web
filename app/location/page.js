import { ContentGrid, PageHero } from '../../components/site-shell';

const items = [
  {
    index: '01',
    title: 'Embassy-Grade Address',
    copy: 'Kitisuru remains one of Nairobi\'s most defensible, premium, and internationally legible neighborhoods.',
  },
  {
    index: '02',
    title: 'Travel Efficiency',
    copy: 'Strategic routing to Westlands, Gigiri, and UN corridors compresses commute uncertainty for core tenant profiles.',
  },
  {
    index: '03',
    title: 'Demand Stability',
    copy: 'Sustained high-income demand supports occupancy resilience through both long- and short-duration rental channels.',
  },
  {
    index: '04',
    title: 'Future Positioning',
    copy: 'The location profile aligns with premium mixed-use urbanization trends and international relocation demand.',
  },
];

export default function LocationPage() {
  return (
    <>
      <PageHero
        eyebrow="Location Advantage"
        title="Prestige With Practicality"
        copy="Not only aspirational, but strategically connected to high-value demand corridors."
      />
      <ContentGrid title="Territorial Strength" items={items} />
    </>
  );
}
