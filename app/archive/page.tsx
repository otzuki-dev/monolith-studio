import type { Metadata } from 'next';
import ArchiveExplorer from '@/components/ArchiveExplorer';
import ArchiveIndex from '@/components/ArchiveIndex';

export const metadata: Metadata = {
  title: '02 Projects & Blueprints',
  description:
    'Four built dossiers from MONOLITH: exterior renders, axonometric wireframes, sections and tactile material specimens with full specification data.',
};

export default function ArchivePage() {
  return (
    <>
      <main data-archive-hud>
        <ArchiveExplorer />
      </main>
      <ArchiveIndex />
    </>
  );
}
