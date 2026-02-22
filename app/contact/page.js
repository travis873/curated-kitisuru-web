import { ContentGrid, PageHero } from '../../components/site-shell';

const channels = [
  {
    index: '01',
    title: 'Investment Desk',
    copy: 'For allocation discussions, unit blocks, and structured investment participation: invest@curatedkitisuru.com',
  },
  {
    index: '02',
    title: 'Sales Advisory',
    copy: 'For inventory walkthroughs, payment plans, and reservation support: sales@curatedkitisuru.com',
  },
  {
    index: '03',
    title: 'Partnerships',
    copy: 'For strategic media, broker alliances, and branded collaborations: partnerships@curatedkitisuru.com',
  },
  {
    index: '04',
    title: 'Private Studio Access',
    copy: 'Asset administrators can manage live visuals and documents through the secure /studio control center.',
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Private Access, Public Confidence"
        copy="Choose the channel aligned to your intent and the team will route your request with priority context."
      />
      <ContentGrid title="Engagement Channels" items={channels} />
    </>
  );
}
