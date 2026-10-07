const isServer = typeof window === 'undefined';
const BASE = isServer ? process.env.API_INTERNAL_URL : process.env.NEXT_PUBLIC_API_URL;

export class ApiError extends Error {
  constructor(message, status, errors) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

// Single fetch wrapper used by every service file.
export async function request(path, { method = 'GET', body, form, next, cache, query } = {}) {
  const qs = query ? `?${new URLSearchParams(Object.entries(query).filter(([, v]) => v !== undefined && v !== '' && v !== null)).toString()}` : '';
  const init = { method, credentials: 'include', headers: {} };
  if (form) init.body = form;
  else if (body !== undefined) {
    init.headers['Content-Type'] = 'application/json';
    init.body = JSON.stringify(body);
  }
  if (next) init.next = next;
  if (cache) init.cache = cache;
  let res;
  try {
    res = await fetch(`${BASE}/api${path}${qs}`, init);
  } catch (e) {
    throw new ApiError('Network error — please check your connection', 0);
  }
  const json = await res.json().catch(() => ({ success: false, message: res.statusText }));
  if (!res.ok || json.success === false) throw new ApiError(json.message || 'Request failed', res.status, json.errors);
  return json;
}

export const api = {
  get: (p, o) => request(p, { ...o, method: 'GET' }),
  post: (p, body, o) => request(p, { ...o, method: 'POST', body }),
  put: (p, body, o) => request(p, { ...o, method: 'PUT', body }),
  patch: (p, body, o) => request(p, { ...o, method: 'PATCH', body }),
  del: (p, o) => request(p, { ...o, method: 'DELETE' }),
  upload: (p, form) => request(p, { method: 'POST', form }),
};

export const rawText = async (path) => {
  const res = await fetch(`${BASE}/api${path}`, { next: { revalidate: 300, tags: ['public', 'sitemap', 'rss'] } });
  return { ok: res.ok, status: res.status, text: await res.text() };
};
