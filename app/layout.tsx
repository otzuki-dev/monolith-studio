import type { Metadata } from 'next';
import {
  Black_Ops_One,
  Cinzel,
  Cormorant_Garamond,
  Courier_Prime,
  Geist,
  Geist_Mono,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  Space_Grotesk,
  Special_Elite,
} from 'next/font/google';
import HudHeader from '@/components/HudHeader';
import HudStatus from '@/components/HudStatus';
import { ThemeProvider } from '@/components/ThemeProvider';
import './themes.css';
import './globals.css';

const sans = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-display',
  display: 'swap',
});

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-serif',
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cinzel',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const blackOps = Black_Ops_One({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-blackops',
  display: 'swap',
});

const courier = Courier_Prime({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-courier',
  display: 'swap',
});

const elite = Special_Elite({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-elite',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://monolith.studio'),
  title: {
    default: 'MONOLITH — Spatial & Architectural Practice',
    template: '%s — MONOLITH',
  },
  description:
    'MONOLITH is a spatial and architectural practice working between Oslo, Kyoto and Zurich. Heavy concrete, long spans, tectonic massing.',
  openGraph: {
    title: 'MONOLITH — Spatial & Architectural Practice',
    description:
      'Interactive spatial research, brutalist massing and built work from Oslo, Kyoto and Zurich.',
    type: 'website',
  },
};

const fontVars = [
  sans.variable,
  mono.variable,
  display.variable,
  serif.variable,
  cinzel.variable,
  jakarta.variable,
  blackOps.variable,
  courier.variable,
  elite.variable,
  cormorant.variable,
].join(' ');

const themeScript = `(function(){try{var t=localStorage.getItem('monolith-theme');if(t==='industrial'||t==='swiss'||t==='bunker'||t==='megalith'){document.documentElement.dataset.theme=t}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="industrial"
      suppressHydrationWarning
      className={fontVars}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
          <div className="gridBg" aria-hidden="true" />
          <a href="#main" className="skipLink">
            Skip to content
          </a>
          <div className="page">
            <HudHeader />
            <div id="main" className="pageBody" tabIndex={-1}>
              {children}
            </div>
            <HudStatus />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
