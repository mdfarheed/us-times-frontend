import { Mail, Link2 } from 'lucide-react';
import { SITE_URL } from '@/constants';

const Svg = ({ d }) => <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={d} /></svg>;
const X = () => <Svg d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.8-6.3L6.4 22H3.3l7.3-8.3L1 2h6.3l4.4 5.8L18.9 2zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20z" />;
const Fb = () => <Svg d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4V14h2.8v8h3.3z" />;
const Li = () => <Svg d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5z" />;

// Plain share links: no third-party SDKs, no JS.
export default function ShareBar({ url, title, vertical = false }) {
  const u = encodeURIComponent(`${SITE_URL}${url}`);
  const t = encodeURIComponent(title);
  const links = [
    { label: 'Share on X', href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, Icon: X, id: 'x' },
    { label: 'Share on Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, Icon: Fb, id: 'facebook' },
    { label: 'Share on LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, Icon: Li, id: 'linkedin' },
    { label: 'Share by email', href: `mailto:?subject=${t}&body=${u}`, Icon: () => <Mail size={15} />, id: 'email' },
    { label: 'Permalink', href: `${SITE_URL}${url}`, Icon: () => <Link2 size={15} />, id: 'permalink' },
  ];
  return (
    <div className={`flex ${vertical ? 'flex-col' : 'flex-row'} gap-2`} data-testid="share-bar">
      {links.map(({ label, href, Icon, id }) => (
        <a key={id} href={href} target={id === 'permalink' ? undefined : '_blank'} rel="noopener noreferrer" aria-label={label} title={label} className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink2 transition-colors hover:border-accent hover:bg-accent hover:text-white" data-testid={`share-${id}`}>
          <Icon />
        </a>
      ))}
    </div>
  );
}
