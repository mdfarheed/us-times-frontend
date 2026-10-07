import Breadcrumbs from '@/components/common/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';

export default function StaticPageView({ data }) {
  return (
    <div className="container-x py-8" data-testid="static-page">
      <JsonLd data={data.schema} />
      <Breadcrumbs items={data.breadcrumbs} />
      <h1 className="mt-6 font-serif text-4xl font-extrabold sm:text-5xl lg:text-6xl">{data.page.title}</h1>
      <div className="article-body mt-8" dangerouslySetInnerHTML={{ __html: data.page.content }} />
    </div>
  );
}
