import Link from 'next/link';
import { Search, Rss } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import MegaMenu from './MegaMenu';
import MobileNav from './MobileNav';
import BreakingTicker from './BreakingTicker';

function Masthead({ settings }) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'America/New_York',
  });

  return (
    <div className="container-x grid grid-cols-[1fr_auto_1fr] items-center gap-4 py-3 lg:py-6">
      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        <div className="hidden md:block">
          <time>{today}</time>
          <p className="mt-1">Today’s Edition</p>
        </div>
      </div>

      <Link
        href="/"
        className="justify-self-center text-center"
        data-testid="site-logo-link"
        aria-label={`${settings.siteName} home`}
      >
        <span className="block font-serif text-[30px] font-extrabold leading-none tracking-tight sm:text-5xl lg:text-[64px]">
          {settings.siteName || 'The Biz Frontier'}
        </span>

        <span className="mt-1 hidden font-mono text-[10px] uppercase tracking-[0.35em] text-muted sm:block">
          {settings.tagline || 'The Independent Voice of Record'}
        </span>
      </Link>

      <div className="flex items-center justify-end gap-1">
        <Link
          href="/search"
          className="rounded-full p-2 text-ink2 transition-colors hover:bg-subtle hover:text-accent"
          aria-label="Search"
          data-testid="header-search-link"
        >
          <Search size={18} />
        </Link>

        <a
          href="/rss.xml"
          className="hidden rounded-full p-2 text-ink2 transition-colors hover:bg-subtle hover:text-accent sm:inline-flex"
          aria-label="RSS feed"
          data-testid="header-rss-link"
        >
          <Rss size={18} />
        </a>

        <ThemeToggle />
      </div>
    </div>
  );
}

export default function Header({ tree, settings, breaking = [] }) {
  return (
    <header
      className="relative border-b border-hairline bg-card"
      data-testid="site-header"
    >
      <div className="relative">
        <div className="absolute left-3 top-1/2 z-[70] -translate-y-1/2 md:hidden">
          <MobileNav tree={tree} />
        </div>

        <Masthead settings={settings} />
      </div>

      <nav
        aria-label="Primary"
        className="sticky top-0 z-40 border-t-[3px] border-ink bg-card/95 backdrop-blur-md supports-[backdrop-filter]:bg-card/85"
      >
        <MegaMenu tree={tree} />
      </nav>

      {breaking.length > 0 && <BreakingTicker posts={breaking} />}
    </header>
  );
}