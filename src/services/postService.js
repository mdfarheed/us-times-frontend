import { api } from './api';

export const postService = {
  list: (query) => api.get('/posts', { query, cache: 'no-store' }),
  stats: () => api.get('/posts/stats', { cache: 'no-store' }).then((r) => r.data),
  get: (id) => api.get(`/posts/${id}`, { cache: 'no-store' }).then((r) => r.data),
  create: (data) => api.post('/posts', data).then((r) => r.data),
  update: (id, data, autosave = false) => api.put(`/posts/${id}${autosave ? '?autosave=1' : ''}`, data).then((r) => r.data),
  setStatus: (id, status, scheduledAt) => api.patch(`/posts/${id}/status`, { status, scheduledAt }).then((r) => r.data),
  remove: (id) => api.del(`/posts/${id}`),
  revisions: (id) => api.get(`/posts/${id}/revisions`, { cache: 'no-store' }).then((r) => r.data),
  restore: (id, revId) => api.post(`/posts/${id}/revisions/${revId}/restore`).then((r) => r.data),
  bulk: (action, ids, categoryId) => api.post('/posts/bulk', { action, ids, categoryId }).then((r) => r.data),
  linkSearch: (q) => api.get('/posts/link-search', { query: { q }, cache: 'no-store' }).then((r) => r.data),
};

export const tagService = {
  list: (search) => api.get('/tags', { query: { search }, cache: 'no-store' }).then((r) => r.data),
  create: (data) => api.post('/tags', data).then((r) => r.data),
  update: (id, data) => api.put(`/tags/${id}`, data).then((r) => r.data),
  remove: (id) => api.del(`/tags/${id}`),
};

export const userService = {
  list: () => api.get('/users', { cache: 'no-store' }).then((r) => r.data),
  create: (data) => api.post('/users', data).then((r) => r.data),
  update: (id, data) => api.put(`/users/${id}`, data).then((r) => r.data),
  remove: (id) => api.del(`/users/${id}`),
};
