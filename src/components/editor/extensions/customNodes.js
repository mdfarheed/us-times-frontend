import { Node, mergeAttributes } from '@tiptap/core';

const divView = (cls) => () => () => {
  const dom = document.createElement('div');
  dom.className = cls;
  return { dom, contentDOM: dom };
};

export const Figure = Node.create({
  name: 'figure',
  group: 'block',
  atom: true,
  draggable: true,
  addAttributes() {
    return { src: { default: null }, alt: { default: '' }, caption: { default: '' }, credit: { default: '' }, align: { default: 'center' }, width: { default: 100 } };
  },
  parseHTML() {
    return [
      { tag: 'figure', getAttrs: (el) => { const img = el.querySelector('img'); if (!img) return false; const cap = el.querySelector('figcaption'); const small = cap?.querySelector('small,cite'); return { src: img.getAttribute('src'), alt: img.getAttribute('alt') || '', caption: cap ? cap.childNodes[0]?.textContent?.trim() || '' : '', credit: small?.textContent?.replace(/^Photo:\s*/, '') || '', align: el.getAttribute('data-align') || 'center', width: parseInt(el.style.width, 10) || 100 }; } },
      { tag: 'img[src]', getAttrs: (el) => ({ src: el.getAttribute('src'), alt: el.getAttribute('alt') || '' }) },
    ];
  },
  renderHTML({ node }) {
    const { src, alt, caption, credit, align, width } = node.attrs;
    const cap = [];
    if (caption) cap.push(caption);
    if (credit) cap.push(['small', {}, `Photo: ${credit}`]);
    return ['figure', { 'data-align': align, style: `width:${width}%` }, ['img', { src, alt, loading: 'lazy', decoding: 'async' }], ...(cap.length ? [['figcaption', {}, ...cap]] : [])];
  },
});

export const Gallery = Node.create({
  name: 'gallery',
  group: 'block',
  atom: true,
  draggable: true,
  addAttributes() {
    return { images: { default: [] }, layout: { default: 'grid-2' } };
  },
  parseHTML() {
    return [{ tag: 'div[data-type="gallery"]', getAttrs: (el) => ({ layout: el.getAttribute('data-layout') || 'grid-2', images: [...el.querySelectorAll('img')].map((i) => ({ src: i.getAttribute('src'), alt: i.getAttribute('alt') || '' })) }) }];
  },
  renderHTML({ node }) {
    return ['div', { 'data-type': 'gallery', 'data-layout': node.attrs.layout }, ...node.attrs.images.map((i) => ['figure', {}, ['img', { src: i.src, alt: i.alt || '', loading: 'lazy' }]])];
  },
});

export const Embed = Node.create({
  name: 'embed',
  group: 'block',
  atom: true,
  draggable: true,
  addAttributes() {
    return { provider: { default: 'iframe' }, src: { default: '' }, url: { default: '' } };
  },
  parseHTML() {
    return [{ tag: 'div[data-type="embed"]', getAttrs: (el) => ({ provider: el.getAttribute('data-provider'), src: el.getAttribute('data-src'), url: el.getAttribute('data-url') }) }];
  },
  renderHTML({ node }) {
    const { provider, src, url } = node.attrs;
    return ['div', { 'data-type': 'embed', 'data-provider': provider, 'data-src': src, 'data-url': url }, ['p', {}, `${provider} embed · ${url}`]];
  },
});

export const Callout = Node.create({
  name: 'callout',
  group: 'block',
  content: 'block+',
  defining: true,
  addAttributes() { return { variant: { default: 'info', parseHTML: (el) => el.getAttribute('data-variant') || 'info', renderHTML: (a) => ({ 'data-variant': a.variant }) } }; },
  parseHTML() { return [{ tag: 'div[data-type="callout"]' }]; },
  renderHTML({ HTMLAttributes }) { return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'callout' }), 0]; },
});

export const KeyTakeaways = Node.create({
  name: 'keyTakeaways',
  group: 'block',
  content: 'block+',
  defining: true,
  parseHTML() { return [{ tag: 'div[data-type="key-takeaways"]' }]; },
  renderHTML() { return ['div', { 'data-type': 'key-takeaways' }, 0]; },
});

export const PullQuote = Node.create({
  name: 'pullQuote',
  group: 'block',
  content: 'inline*',
  defining: true,
  parseHTML() { return [{ tag: 'aside[data-type="pull-quote"]' }]; },
  renderHTML() { return ['aside', { 'data-type': 'pull-quote' }, 0]; },
});

export const Accordion = Node.create({
  name: 'accordion',
  group: 'block',
  content: 'accordionSummary accordionContent',
  defining: true,
  parseHTML() { return [{ tag: 'details' }]; },
  renderHTML() { return ['details', { 'data-type': 'accordion' }, 0]; },
  addNodeView: divView('editor-accordion'),
});

export const AccordionSummary = Node.create({
  name: 'accordionSummary',
  content: 'inline*',
  defining: true,
  parseHTML() { return [{ tag: 'summary' }]; },
  renderHTML() { return ['summary', {}, 0]; },
  addNodeView: divView('editor-accordion-summary'),
});

export const AccordionContent = Node.create({
  name: 'accordionContent',
  content: 'block+',
  defining: true,
  parseHTML() { return [{ tag: 'details > div' }]; },
  renderHTML() { return ['div', {}, 0]; },
});

export const ButtonBlock = Node.create({
  name: 'buttonBlock',
  group: 'block',
  atom: true,
  addAttributes() { return { href: { default: '#' }, text: { default: 'Learn more' } }; },
  parseHTML() { return [{ tag: 'div[data-type="button"]', getAttrs: (el) => { const a = el.querySelector('a'); return { href: a?.getAttribute('href') || '#', text: a?.textContent || 'Learn more' }; } }]; },
  renderHTML({ node }) { return ['div', { 'data-type': 'button' }, ['a', { href: node.attrs.href, rel: 'noopener' }, node.attrs.text]]; },
});
