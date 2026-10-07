import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Highlight from '@tiptap/extension-highlight';
import TextStyle from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import TextAlign from '@tiptap/extension-text-align';
import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';
import Link from '@tiptap/extension-link';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import Placeholder from '@tiptap/extension-placeholder';
import CharacterCount from '@tiptap/extension-character-count';
import { common, createLowlight } from 'lowlight';
import { Figure, Gallery, Embed, Callout, KeyTakeaways, PullQuote, Accordion, AccordionSummary, AccordionContent, ButtonBlock } from './customNodes';

const lowlight = createLowlight(common);

export const buildExtensions = () => [
  StarterKit.configure({ heading: { levels: [2, 3, 4] }, codeBlock: false }),
  Underline,
  Highlight.configure({ multicolor: false }),
  TextStyle,
  Color,
  TextAlign.configure({ types: ['heading', 'paragraph'] }),
  TaskList,
  TaskItem.configure({ nested: true }),
  Link.configure({ openOnClick: false, autolink: true, HTMLAttributes: { target: null, rel: null } }),
  Table.configure({ resizable: false }),
  TableRow,
  TableHeader,
  TableCell,
  CodeBlockLowlight.configure({ lowlight }),
  Placeholder.configure({ placeholder: ({ node }) => (node.type.name === 'heading' ? 'Heading' : 'Write your story… Type “/” for blocks') }),
  CharacterCount,
  Figure, Gallery, Embed, Callout, KeyTakeaways, PullQuote, Accordion, AccordionSummary, AccordionContent, ButtonBlock,
];

// Strips Word/Google Docs cruft on paste.
export const cleanPastedHTML = (html) => html
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<\/?o:p>/g, '')
  .replace(/\s(class|style|lang|dir|id)="[^"]*"/gi, '')
  .replace(/<b\s+id="docs-internal-guid[^>]*>/gi, '<div>')
  .replace(/<span>\s*<\/span>/g, '');
