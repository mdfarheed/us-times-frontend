import { Playfair_Display, Public_Sans, JetBrains_Mono, Source_Serif_4 } from 'next/font/google';
import './globals.css';
import { SITE_URL } from '@/constants';

const serif = Playfair_Display({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-serif', display: 'swap' });
const sans = Public_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const body = Source_Serif_4({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['500', '700'], variable: '--font-mono', display: 'swap' });

export const metadata = {
  metadataBase: new URL(SITE_URL || 'http://localhost:3000'),
  title: { default: 'The Biz Frontier', template: '%s | The Biz Frontier' },
  formatDetection: { telephone: false },
};

export const viewport = {
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#FAF8F5' }, { media: '(prefers-color-scheme: dark)', color: '#0B0F17' }],
};

const themeScript = "try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
