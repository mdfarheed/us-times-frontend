import Link from 'next/link';

export default function BreakingTicker({ posts }) {
  const loop = [...posts, ...posts];
  return (
    <div className="flex items-stretch overflow-hidden bg-accent text-white" data-testid="breaking-ticker" aria-label="Breaking news">
      <span className="z-10 flex shrink-0 items-center gap-2 bg-ink px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-paper">
        <span className="h-2 w-2 animate-pulse rounded-full bg-accent" aria-hidden /> Breaking
      </span>
      <div className="relative flex-1 overflow-hidden">
        <ul className="flex w-max animate-ticker gap-10 py-2 pl-6 hover:[animation-play-state:paused]">
          {loop.map((p, i) => (
            <li key={`${p._id}-${i}`} className="whitespace-nowrap text-sm font-semibold" aria-hidden={i >= posts.length}>
              <Link href={p.url} tabIndex={i >= posts.length ? -1 : 0} className="hover:underline">{p.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
