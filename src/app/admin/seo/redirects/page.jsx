'use client';

import { useCallback, useEffect, useState } from 'react';
import { PageHeader } from '@/components/admin/ui';
import { seoService } from '@/services/seoService';
import { toast } from '@/components/common/Toast';
import { timeAgo } from '@/utils/format';

const BLANK = { fromPath: '', toPath: '', statusCode: 301 };

export default function RedirectsPage() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(BLANK);
  const [search, setSearch] = useState('');
  const load = useCallback(() => seoService.redirects({ search, limit: 200 }).then((r) => setRows(r.data)).catch((e) => toast.error(e.message)), [search]);
  useEffect(() => { load(); }, [load]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (form._id) await seoService.updateRedirect(form._id, form); else await seoService.createRedirect(form);
      toast.success('Redirect saved'); setForm(BLANK); load();
    } catch (er) { toast.error(er.message); }
  };
  const importCsv = async (file) => {
    try { const r = await seoService.importCsv(file); toast.success(`Imported ${r.imported}${r.errors.length ? `, ${r.errors.length} errors` : ''}`); load(); } catch (er) { toast.error(er.message); }
  };

  return (
    <div data-testid="admin-redirects-page">
      <PageHeader title="Redirects" subtitle="Evaluated at the edge middleware. Slug and category changes add 301s automatically."
        actions={<label className="btn-ghost cursor-pointer" data-testid="redirect-import-label">Import CSV<input type="file" accept=".csv,text/csv" className="hidden" onChange={(e) => e.target.files[0] && importCsv(e.target.files[0])} data-testid="redirect-import-input" /></label>} />
      <form onSubmit={submit} className="card mb-6 grid gap-2 p-4 sm:grid-cols-[1fr_1fr_110px_auto]" data-testid="redirect-form">
        <input className="input" required placeholder="/old-path" value={form.fromPath} onChange={(e) => setForm({ ...form, fromPath: e.target.value })} data-testid="redirect-from-input" />
        <input className="input" required placeholder="/new-path or https://…" value={form.toPath} onChange={(e) => setForm({ ...form, toPath: e.target.value })} data-testid="redirect-to-input" />
        <select className="input" value={form.statusCode} onChange={(e) => setForm({ ...form, statusCode: Number(e.target.value) })} data-testid="redirect-code-select"><option value={301}>301</option><option value={302}>302</option></select>
        <button className="btn-primary" type="submit" data-testid="redirect-save-btn">{form._id ? 'Update' : 'Add'}</button>
      </form>
      <p className="mb-2 text-xs text-muted">CSV format: <code>fromPath,toPath,statusCode</code></p>
      <input className="input mb-4 max-w-sm" placeholder="Filter…" value={search} onChange={(e) => setSearch(e.target.value)} data-testid="redirect-search" />
      <div className="card overflow-x-auto">
        <table className="w-full text-sm" data-testid="redirects-table">
          <thead className="border-b border-hairline text-left text-xs uppercase tracking-wider text-muted"><tr><th className="p-3">From</th><th className="p-3">To</th><th className="p-3">Code</th><th className="p-3">Hits</th><th className="p-3">Type</th><th className="p-3" /></tr></thead>
          <tbody className="divide-y divide-hairline">
            {rows.map((r) => (
              <tr key={r._id} data-testid={`redirect-row-${r._id}`}>
                <td className="p-3 font-mono text-xs">{r.fromPath}</td><td className="p-3 font-mono text-xs">{r.toPath}</td><td className="p-3">{r.statusCode}</td>
                <td className="p-3">{r.hits}{r.lastHitAt && <span className="block text-[10px] text-muted">{timeAgo(r.lastHitAt)}</span>}</td>
                <td className="p-3 text-xs">{r.isAuto ? 'Auto' : 'Manual'}</td>
                <td className="whitespace-nowrap p-3 text-right"><button type="button" className="btn-ghost !py-1 text-xs" onClick={() => setForm(r)}>Edit</button> <button type="button" className="btn-ghost !py-1 text-xs !text-red-600" onClick={async () => { await seoService.deleteRedirect(r._id); load(); }} data-testid={`redirect-delete-${r._id}`}>Delete</button></td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={6} className="p-8 text-center text-muted">No redirects yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
