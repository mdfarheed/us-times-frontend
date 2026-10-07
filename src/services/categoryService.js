import { api } from './api';

export const categoryService = {
  tree: () => api.get('/categories', { cache: 'no-store' }).then((r) => r.data),
  create: (data) => api.post('/categories', data).then((r) => r.data),
  update: (id, data) => api.put(`/categories/${id}`, data).then((r) => r.data),
  move: (id, parent, position) => api.patch(`/categories/${id}/move`, { parent, position }).then((r) => r.data),
  reorder: (ids) => api.patch('/categories/reorder', { ids }),
  remove: (id) => api.del(`/categories/${id}`),
};

export const flattenTree = (nodes, depth = 0, out = []) => {
  nodes.forEach((n) => {
    out.push({ ...n, depth });
    if (n.children?.length) flattenTree(n.children, depth + 1, out);
  });
  return out;
};
