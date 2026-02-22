import { AssetShowcase } from '../../components/asset-showcase';
import { PageHero } from '../../components/site-shell';

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Spatial Gallery"
        title="Immersive Visual Inventory"
        copy="A live asset wall sourced directly from your Blob library, ready for campaigns, listings, and decks."
      />
      <section className="feature-band shell">
        <AssetShowcase type="images" />
      </section>
    </>
  );
}
