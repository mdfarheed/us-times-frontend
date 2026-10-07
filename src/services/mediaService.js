import { api } from './api';

export const mediaService = {
  list: (query) => api.get('/media', { query, cache: 'no-store' }),
  upload: (file, meta = {}) => {
    const form = new FormData();
    form.append('file', file);
    Object.entries(meta).forEach(([k, v]) => v && form.append(k, v));
    return api.upload('/media/upload', form).then((r) => r.data);
  },
  update: (id, data) => api.patch(`/media/${id}`, data).then((r) => r.data),
  remove: (id) => api.del(`/media/${id}`),
};
