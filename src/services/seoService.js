import { api } from './api';

export const seoService = {
  getSettings: () => api.get('/seo/settings', { cache: 'no-store' }).then((r) => r.data),
  saveSettings: (data) => api.put('/seo/settings', data).then((r) => r.data),
  audit: () => api.get('/seo/audit', { cache: 'no-store' }).then((r) => r.data),
  auditLog: () => api.get('/seo/audit-log', { cache: 'no-store' }).then((r) => r.data),
  redirects: (query) => api.get('/redirects', { query, cache: 'no-store' }),
  createRedirect: (data) => api.post('/redirects', data).then((r) => r.data),
  updateRedirect: (id, data) => api.put(`/redirects/${id}`, data).then((r) => r.data),
  deleteRedirect: (id) => api.del(`/redirects/${id}`),
  importCsv: (file) => {
    const form = new FormData();
    form.append('file', file);
    return api.upload('/redirects/import', form).then((r) => r.data);
  },
};

export const settingService = {
  get: () => api.get('/settings', { cache: 'no-store' }).then((r) => r.data),
  save: (data) => api.put('/settings', data).then((r) => r.data),
};
