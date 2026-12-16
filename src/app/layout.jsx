
import './globals.css';
import { SITE_URL } from '@/constants';

export const metadata = {
  metadataBase: new URL(SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'The Biz Frontier',
    template: '%s | The Biz Frontier',
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF8F5' },
    { media: '(prefers-color-scheme: dark)', color: '#0B0F17' },
  ],
};

const themeScript =
  "try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}";

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      style={{
        '--font-serif': 'Georgia, Times New Roman, serif',
        '--font-sans': 'Arial, Helvetica, sans-serif',
        '--font-body': 'Georgia, Times New Roman, serif',
        '--font-mono': 'Consolas, Courier New, monospace',
      }}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
