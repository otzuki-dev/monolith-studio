import type { Metadata } from 'next';
import ViewportHero from '@/components/ViewportHero';

export const metadata: Metadata = {
  title: '01 Viewport / Hero',
  description:
    'Interactive viewport for MONOLITH: view modes, projection presets, solar shadow study and live camera anchors for the practice massing model.',
};

export default function HomePage() {
  return (
    <main>
      <ViewportHero />
    </main>
  );
}
