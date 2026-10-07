import { Heading2, Heading3, Heading4, List, ListOrdered, ListChecks, Quote, Minus, Table2, CodeXml as Code2, Image as ImageIcon, Images, Video as Youtube, Info, ListCollapse, MousePointerClick, Sparkles, Columns2, Pilcrow, MessageSquareQuote } from 'lucide-react';

// Shared block catalogue used by the slash menu and the toolbar "Insert" menu.
export const BLOCKS = [
  { key: 'p', label: 'Text', hint: 'Plain paragraph', Icon: Pilcrow, run: (e) => e.chain().focus().setParagraph().run() },
  { key: 'h2', label: 'Heading 2', hint: 'Section heading', Icon: Heading2, run: (e) => e.chain().focus().toggleHeading({ level: 2 }).run() },
  { key: 'h3', label: 'Heading 3', hint: 'Sub-section', Icon: Heading3, run: (e) => e.chain().focus().toggleHeading({ level: 3 }).run() },
  { key: 'h4', label: 'Heading 4', hint: 'Minor heading', Icon: Heading4, run: (e) => e.chain().focus().toggleHeading({ level: 4 }).run() },
  { key: 'bullet', label: 'Bulleted list', Icon: List, run: (e) => e.chain().focus().toggleBulletList().run() },
  { key: 'ordered', label: 'Numbered list', Icon: ListOrdered, run: (e) => e.chain().focus().toggleOrderedList().run() },
  { key: 'task', label: 'Task list', Icon: ListChecks, run: (e) => e.chain().focus().toggleTaskList().run() },
  { key: 'quote', label: 'Blockquote', Icon: Quote, run: (e) => e.chain().focus().toggleBlockquote().run() },
  { key: 'pull', label: 'Pull quote', hint: 'Large highlighted quote', Icon: MessageSquareQuote, run: (e) => e.chain().focus().insertContent({ type: 'pullQuote', content: [{ type: 'text', text: 'A memorable line from the story.' }] }).run() },
  { key: 'divider', label: 'Divider', Icon: Minus, run: (e) => e.chain().focus().setHorizontalRule().run() },
  { key: 'image', label: 'Image', hint: 'Upload or pick from library', Icon: ImageIcon, action: 'image' },
  { key: 'gallery', label: 'Gallery / carousel', Icon: Images, action: 'gallery' },
  { key: 'side', label: 'Side-by-side images', Icon: Columns2, action: 'side' },
  { key: 'embed', label: 'Embed', hint: 'YouTube, X, Instagram, Maps…', Icon: Youtube, action: 'embed' },
  { key: 'table', label: 'Table', Icon: Table2, run: (e) => e.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run() },
  { key: 'code', label: 'Code block', Icon: Code2, run: (e) => e.chain().focus().toggleCodeBlock().run() },
  { key: 'callout', label: 'Callout box', Icon: Info, run: (e) => e.chain().focus().insertContent({ type: 'callout', attrs: { variant: 'info' }, content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Context: ' }] }] }).run() },
  { key: 'takeaways', label: 'Key takeaways', Icon: Sparkles, run: (e) => e.chain().focus().insertContent({ type: 'keyTakeaways', content: [{ type: 'paragraph', content: [{ type: 'text', marks: [{ type: 'bold' }], text: 'Key takeaways' }] }, { type: 'bulletList', content: [{ type: 'listItem', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'First point' }] }] }] }] }).run() },
  { key: 'faq', label: 'Accordion / FAQ', Icon: ListCollapse, run: (e) => e.chain().focus().insertContent({ type: 'accordion', content: [{ type: 'accordionSummary', content: [{ type: 'text', text: 'Question?' }] }, { type: 'accordionContent', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Answer.' }] }] }] }).run() },
  { key: 'button', label: 'Button', Icon: MousePointerClick, action: 'button' },
];
