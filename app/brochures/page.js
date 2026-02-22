import { AssetShowcase } from '../../components/asset-showcase';
import { PageHero } from '../../components/site-shell';

export default function BrochuresPage() {
  return (
    <>
      <PageHero
        eyebrow="Documents"
        title="Investor Brochure Library"
        copy="Always-current brochures delivered from your private publishing studio to a clean public interface."
      />
      <section className="feature-band shell">
        <AssetShowcase type="brochures" />
      </section>
    </>
  );
}
