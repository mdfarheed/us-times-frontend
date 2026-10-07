import Breadcrumbs from '@/components/common/Breadcrumbs';
import Pagination from '@/components/common/Pagination';
import ArticleCard from '@/components/article/ArticleCard';
import JsonLd from '@/components/seo/JsonLd';

export default function PostListView({ breadcrumbs, schema, kicker, title, description, posts, pagination, basePath, header, testId }) {
  return (
    <div className="container-x py-8" data-testid={testId}>
      {schema && <JsonLd data={schema} />}
      {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
      <header className="mt-6 border-b border-hairline pb-8">
        {header || (
          <>
            <p className="kicker">{kicker}</p>
            <h1 className="mt-2 font-serif text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
            {description && <p className="mt-3 max-w-2xl text-lg text-ink2">{description}</p>}
          </>
        )}
      </header>
      {posts.length ? (
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => <ArticleCard key={p._id} post={p} priority={i < 2} />)}
        </div>
      ) : <p className="py-16 text-center text-muted" data-testid="post-list-empty">No stories found.</p>}
      {pagination && <Pagination basePath={basePath} page={pagination.page} pages={pagination.pages} />}
    </div>
  );
}
