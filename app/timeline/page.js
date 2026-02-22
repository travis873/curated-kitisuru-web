import { PageHero } from '../../components/site-shell';

const phases = [
  {
    range: 'Months 1-4',
    title: 'Pre-Construction',
    copy: 'Approvals, environmental compliance, and design finalization establish delivery certainty.',
  },
  {
    range: 'Months 5-12',
    title: 'Core Construction',
    copy: 'Structural and system build-out with milestone-driven quality control and vendor synchronization.',
  },
  {
    range: 'Months 13-18',
    title: 'Interior Completion',
    copy: 'Material execution, fit-out consistency, and furnishing strategy for target market alignment.',
  },
  {
    range: 'Months 19-24',
    title: 'Handover & Activation',
    copy: 'Operational launch, occupancy onboarding, and revenue ramp with managed-service support.',
  },
];

export default function TimelinePage() {
  return (
    <>
      <PageHero
        eyebrow="Development Timeline"
        title="24 Months, Structured For Delivery Precision"
        copy="Each phase is tied to a measurable objective, reducing ambiguity and increasing investor confidence."
      />
      <section className="timeline shell">
        {phases.map((phase) => (
          <article key={phase.range} className="timeline-item">
            <p>{phase.range}</p>
            <h3>{phase.title}</h3>
            <p>{phase.copy}</p>
          </article>
        ))}
      </section>
    </>
  );
}
