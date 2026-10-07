import 'server-only';
import hljs from 'highlight.js/lib/common';

const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

// Server-side syntax highlighting so public pages ship zero highlighter JS.
export function highlightCode(html = '') {
  return html.replace(/<pre><code(?: class="language-([\w-]+)")?>([\s\S]*?)<\/code><\/pre>/g, (m, lang, code) => {
    const raw = decode(code);
    try {
      const out = lang && hljs.getLanguage(lang) ? hljs.highlight(raw, { language: lang }) : hljs.highlightAuto(raw);
      return `<pre class="hljs"><code class="language-${out.language || 'text'}">${out.value}</code></pre>`;
    } catch {
      return m;
    }
  });
}
