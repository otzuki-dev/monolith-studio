import type { Metadata } from 'next';
import Flythrough from '@/components/Flythrough';
import SpatialThemes from '@/components/SpatialThemes';

export const metadata: Metadata = {
  title: '03 Spatial Transitions',
  description:
    'A four-stage camera sequence through The Black Basalt Archive: approach, sunken atrium, submerged vault and oculus roof, with live camera telemetry.',
};

export default function SpatialPage() {
  return (
    <>
      <div data-spatial-hud>
        <Flythrough />
      </div>
      <SpatialThemes />
    </>
  );
}
