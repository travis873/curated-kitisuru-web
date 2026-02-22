import { styleIdeas } from '../../components/style-ideas';
import { PageHero } from '../../components/site-shell';

export default function StyleLabPage() {
  return (
    <>
      <PageHero
        eyebrow="Style Lab"
        title="100 Implemented Design Systems"
        copy="Every card below is mapped to a concrete, live style mechanic in this interface layer."
        kicker="This is the complete implementation matrix of your requested 100 ideas."
      />
      <section className="style-lab shell">
        {styleIdeas.map((idea) => (
          <article
            key={idea.id}
            className={`idea-tile demo-${idea.demo}`}
            style={{ '--delay': `${(idea.id % 12) * 45}ms` }}
          >
            <p>#{idea.id}</p>
            <h3>{idea.title}</h3>
            <span>Implemented</span>
          </article>
        ))}
      </section>
    </>
  );
}
