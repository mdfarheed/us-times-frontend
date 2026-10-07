export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/$/, '');
export const REVALIDATE = 300;

export const ROLES = { SUPER_ADMIN: 'super_admin', EDITOR: 'editor', AUTHOR: 'author' };
export const ROLE_LABELS = { super_admin: 'Super Admin', editor: 'Editor', author: 'Author' };

export const POST_STATUSES = [
  { value: 'draft', label: 'Draft' },
  { value: 'in_review', label: 'In review' },
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'published', label: 'Published' },
  { value: 'archived', label: 'Archived' },
];
export const POST_TYPES = ['news', 'blog', 'opinion'];
export const SCHEMA_TYPES = ['NewsArticle', 'Article', 'BlogPosting'];

export const STATUS_STYLES = {
  draft: 'bg-subtle text-ink2',
  in_review: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  scheduled: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  published: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
  archived: 'bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400',
};

export const AUTOSAVE_MS = 10000;
