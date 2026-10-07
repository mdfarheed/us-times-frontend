import ArticleCard from './ArticleCard';
import SectionHeader from '@/components/common/SectionHeader';

export default function RelatedPosts({ posts = [] }) {
  if (!posts.length) return null;
  return (
    <section className="mt-16" data-testid="related-posts" aria-labelledby="related-heading">
      <SectionHeader title="Related coverage" />
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {posts.map((p) => <ArticleCard key={p._id} post={p} showExcerpt={false} />)}
      </div>
    </section>
  );
}
