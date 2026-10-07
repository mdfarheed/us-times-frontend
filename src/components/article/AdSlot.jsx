export default function AdSlot({ size = 'leaderboard', className = '' }) {
  const dims = { leaderboard: 'h-[90px] w-full max-w-[728px]', rectangle: 'h-[250px] w-full max-w-[300px]', inline: 'h-[120px] w-full' };
  return (
    <div className={`mx-auto ${dims[size]} ${className}`} data-testid={`ad-slot-${size}`}>
      <div className="ad-slot h-full w-full" aria-hidden>Advertisement</div>
    </div>
  );
}
