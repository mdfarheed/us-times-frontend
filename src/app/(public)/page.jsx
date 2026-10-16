import ArticleCard from '@/components/article/ArticleCard';
import SectionHeader from '@/components/common/SectionHeader';
import BreakingTicker from '@/components/layout/BreakingTicker';
import AdSlot from '@/components/article/AdSlot';
import JsonLd from '@/components/seo/JsonLd';
import { getHome } from '@/services/publicService';
import { toMetadata } from '@/utils/metadata';

export const revalidate = 120;

export async function generateMetadata() {
  const data = await getHome();
  return toMetadata(data.seo);
}

function Hero({ featured, latest }) {
  const [lead, ...rest] = featured.length ? featured : latest;
  const secondary = rest.slice(0, 2);
  const rail = latest.filter((p) => p._id !== lead?._id).slice(0, 6);
  if (!lead) return null;
  return (
    <section className="grid gap-8 border-b border-hairline pb-10 lg:grid-cols-12" data-testid="home-hero">
      <div className="lg:col-span-6 lg:border-r lg:border-hairline lg:pr-8"><ArticleCard post={lead} variant="lead" priority /></div>
      <div className="flex flex-col gap-8 sm:flex-row lg:col-span-3 lg:flex-col lg:border-r lg:border-hairline lg:pr-8">
        {secondary.map((p) => <ArticleCard key={p._id} post={p} showExcerpt={false} />)}
      </div>
      <aside className="lg:col-span-3" aria-labelledby="latest-heading" data-testid="home-latest-rail">
        <h2 id="latest-heading" className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent"><span className="h-2 w-2 animate-pulse rounded-full bg-accent" />Latest</h2>
        <ol className="mt-4 divide-y divide-hairline">
          {rail.map((p) => <li key={p._id} className="py-4 first:pt-0"><ArticleCard post={p} variant="compact" /></li>)}
        </ol>
      </aside>
    </section>
  );
}

function Trending({ posts }) {
  if (!posts.length) return null;
  return (
    <section className="py-10" data-testid="home-trending">
      <SectionHeader title="Most read" />
      <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p, i) => (
          <li key={p._id} className="flex gap-4">
            <span className="font-serif text-5xl font-extrabold leading-none text-accent/80">{i + 1}</span>
            <ArticleCard post={p} variant="compact" />
          </li>
        ))}
      </ol>
    </section>
  );
}

function CategorySection({ section, index }) {
  const { category, posts } = section;
  const [lead, ...rest] = posts;
  return (
    <section className="py-10" data-testid={`home-section-${category.path}`}>
      <SectionHeader title={category.name} href={`/${category.path}`} color={category.color} />
      <div className={`grid gap-8 lg:grid-cols-12 ${index % 2 ? 'lg:[direction:rtl]' : ''}`}>
        <div className="lg:col-span-5 [direction:ltr]"><ArticleCard post={lead} /></div>
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7 [direction:ltr]">
          {rest.map((p) => <ArticleCard key={p._id} post={p} variant="horizontal" showExcerpt={false} />)}
        </div>
      </div>
    </section>
  );
}

export default async function HomePage() {
  const data = await getHome();
  return (
    <>
      {data.breaking.length > 0 && <BreakingTicker posts={data.breaking} />}
      <div className="container-x pt-8" data-testid="home-page">
        <JsonLd data={data.schema} />
        <h1 className="sr-only">The Biz Frontier — Latest news, analysis and opinion</h1>
        <Hero featured={data.featured} latest={data.latest} />
        <div className="py-8"><AdSlot size="leaderboard" /></div>
        <Trending posts={data.trending} />
        {data.sections.map((s, i) => <CategorySection key={s.category._id} section={s} index={i} />)}
      </div>
    </>
  );
}
