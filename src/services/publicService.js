import { api, ApiError } from './api';
import { REVALIDATE } from '@/constants';

const opts = (tags = []) => ({ next: { revalidate: REVALIDATE, tags: ['public', ...tags] } });

// Server-side data access for public pages (ISR with tag-based on-demand revalidation).
export const getHome = () => api.get('/public/home', opts(['posts'])).then((r) => r.data);
export const getTree = () => api.get('/public/categories/tree', opts(['categories'])).then((r) => r.data).catch(() => []);
export const getPublicSettings = () => api.get('/public/settings', opts(['settings'])).then((r) => r.data).catch(() => ({ siteName: 'The Biz Frontier', pages: [] }));
export const getLatest = (limit = 6) => api.get('/public/latest', { ...opts(['posts']), query: { limit } }).then((r) => r.data).catch(() => []);
export const getStaticPaths = () => api.get('/public/static-paths', opts()).then((r) => r.data).catch(() => ({ posts: [], categories: [] }));

async function orNull(promise) {
  try {
    return (await promise).data;
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}

export const resolvePath = (path, page) => orNull(api.get(`/public/resolve/${path}`, { ...opts(['posts']), query: { page: page > 1 ? page : undefined } }));
export const getTag = (slug, page) => orNull(api.get(`/public/tags/${slug}`, { ...opts(['posts']), query: { page: page > 1 ? page : undefined } }));
export const getAuthor = (slug, page) => orNull(api.get(`/public/authors/${slug}`, { ...opts(['posts']), query: { page: page > 1 ? page : undefined } }));
export const search = (q, page) => api.get('/public/search', { cache: 'no-store', query: { q, page } }).then((r) => r.data);
