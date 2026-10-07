import Image from 'next/image';

// next/image wrapper: explicit dimensions (no CLS), responsive srcset via the CDN loader.
export default function SmartImage({ image, sizes = '100vw', priority = false, className = '', ratio = 'aspect-[16/9]', testId }) {
  if (!image?.url) {
    return <div className={`${ratio} w-full bg-subtle ${className}`} aria-hidden />;
  }
  return (
    <div className={`relative ${ratio} w-full overflow-hidden bg-subtle ${className}`}>
      <Image
        src={image.url}
        alt={image.alt || ''}
        fill
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? 'high' : undefined}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        data-testid={testId}
      />
    </div>
  );
}
