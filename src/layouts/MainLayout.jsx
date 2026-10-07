import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { getTree, getPublicSettings } from '@/services/publicService';

export default async function MainLayout({ children, breaking }) {
  const [tree, settings] = await Promise.all([getTree(), getPublicSettings()]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
      <Header tree={tree} settings={settings} breaking={breaking} />
      <main id="main" className="min-h-[60vh]">{children}</main>
      <Footer tree={tree} settings={settings} />
    </>
  );
}
