'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, FileText, FolderTree, Tags, Image as ImageIcon, Search, ArrowRightLeft, ShieldCheck, Users, Settings, LogOut, ExternalLink, SquarePen as PenSquare } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import ThemeToggle from '@/components/layout/ThemeToggle';
import { ROLE_LABELS } from '@/constants';
import { Toaster } from '@/components/common/Toast';

const NAV = [
  { href: '/admin/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { href: '/admin/posts', label: 'Posts', Icon: FileText },
  { href: '/admin/posts/new', label: 'New post', Icon: PenSquare },
  { href: '/admin/categories', label: 'Categories', Icon: FolderTree, roles: ['super_admin', 'editor'] },
  { href: '/admin/tags', label: 'Tags', Icon: Tags },
  { href: '/admin/media', label: 'Media', Icon: ImageIcon },
  { href: '/admin/seo', label: 'SEO defaults', Icon: Search, roles: ['super_admin'] },
  { href: '/admin/seo/redirects', label: 'Redirects', Icon: ArrowRightLeft, roles: ['super_admin', 'editor'] },
  { href: '/admin/seo/audit', label: 'SEO audit', Icon: ShieldCheck, roles: ['super_admin', 'editor'] },
  { href: '/admin/users', label: 'Users', Icon: Users, roles: ['super_admin'] },
  { href: '/admin/settings', label: 'Settings', Icon: Settings, roles: ['super_admin'] },
];

export default function AdminLayout({ children }) {
  const { user, logout } = useAuth();
  const path = usePathname();
  const router = useRouter();
  const open = path === '/admin/login' || path === '/admin/reset-password';

  useEffect(() => { if (user === false && !open) router.replace('/admin/login'); }, [user, open, router]);

  if (open) return <><Toaster />{children}</>;
  if (!user) return <div className="flex min-h-screen items-center justify-center text-muted" data-testid="admin-loading">Loading…</div>;
  const fullBleed = /\/admin\/posts\/(new|[^/]+\/edit)/.test(path);

  return (
    <div className="min-h-screen bg-paper lg:grid lg:grid-cols-[240px_1fr]">
      <Toaster />
      <aside className="border-b border-hairline bg-card lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r" data-testid="admin-sidebar">
        <div className="flex items-center justify-between px-5 py-5">
          <Link href="/admin/dashboard" className="font-serif text-2xl font-extrabold">The Biz Frontier <span className="align-top font-mono text-[9px] tracking-widest text-accent">CMS</span></Link>
          <ThemeToggle />
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible">
          {NAV.filter((n) => !n.roles || n.roles.includes(user.role)).map(({ href, label, Icon }) => {
            const active = path === href || (href !== '/admin/posts' && href !== '/admin/seo' && path.startsWith(`${href}/`)) || (href === '/admin/posts' && /^\/admin\/posts\/[^n]/.test(path));
            return (
              <Link key={href} href={href} className={`flex shrink-0 items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${active ? 'bg-ink text-paper' : 'text-ink2 hover:bg-subtle'}`} data-testid={`admin-nav-${label.toLowerCase().replace(/\s+/g, '-')}`}>
                <Icon size={16} /> {label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden border-t border-hairline p-4 lg:absolute lg:bottom-0 lg:block lg:w-full">
          <p className="truncate text-sm font-semibold" data-testid="admin-user-name">{user.name}</p>
          <p className="text-xs text-muted">{ROLE_LABELS[user.role]}</p>
          <div className="mt-3 flex gap-2">
            <a href="/" target="_blank" className="btn-ghost !px-2 !py-1 text-xs" data-testid="admin-view-site"><ExternalLink size={13} /> Site</a>
            <button type="button" onClick={async () => { await logout(); router.replace('/admin/login'); }} className="btn-ghost !px-2 !py-1 text-xs" data-testid="admin-logout-btn"><LogOut size={13} /> Log out</button>
          </div>
        </div>
      </aside>
      <main className={fullBleed ? '' : 'p-4 sm:p-8'}>{children}</main>
    </div>
  );
}
