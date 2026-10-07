import { highlightCode } from '@/utils/highlight';
import EmbedLoader from './EmbedLoader';

// Renders sanitized server HTML. Embeds are facades upgraded on click by a tiny client island.
export default function ArticleBody({ html }) {
  const out = highlightCode(html || '');
  const hasEmbeds = out.includes('data-type="embed"');
  return (
    <>
      <div className="article-body" data-testid="article-body" dangerouslySetInnerHTML={{ __html: out }} />
      {hasEmbeds && <EmbedLoader />}
    </>
  );
}
