import Script from 'next/script';
import MainLayout from '@/layouts/MainLayout';
import PublicScripts from '@/components/seo/PublicScripts';
import { getPublicSettings } from '@/services/publicService';

export async function generateMetadata() {
  const s = await getPublicSettings();
  return {
    verification: { google: s.googleVerification || undefined, other: s.bingVerification ? { 'msvalidate.01': s.bingVerification } : undefined },
    alternates: { types: { 'application/rss+xml': [{ url: '/rss.xml', title: `${s.siteName} RSS` }] } },
    icons: s.favicon?.url ? { icon: s.favicon.url } : undefined,
  };
}

export default async function PublicLayout({ children }) {
  const s = await getPublicSettings();
  return (
    <>
      <MainLayout>{children}</MainLayout>
      {s.googleAnalyticsId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${s.googleAnalyticsId}`} strategy="lazyOnload" />
          <Script id="ga" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${s.googleAnalyticsId}');`}</Script>
        </>
      )}
      {(s.headerScripts || s.footerScripts) && <PublicScripts html={`${s.headerScripts || ''}${s.footerScripts || ''}`} />}
    </>
  );
}
