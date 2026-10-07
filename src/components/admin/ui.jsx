'use client';

export function Field({ label, hint, children, counter }) {
  return (
    <label className="block">
      <span className="label flex justify-between"><span>{label}</span>{counter}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function Toggle({ checked, onChange, label, testId }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 py-1 text-sm">
      <span>{label}</span>
      <button type="button" role="switch" aria-checked={!!checked} onClick={() => onChange(!checked)} className={`relative h-5 w-9 rounded-full transition-colors ${checked ? 'bg-accent' : 'bg-hairline'}`} data-testid={testId}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-4' : 'translate-x-0.5'}`} />
      </button>
    </label>
  );
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end">
      <div>
        <h1 className="font-serif text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function StatCard({ label, value, hint, testId }) {
  return (
    <div className="card p-5" data-testid={testId}>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{label}</p>
      <p className="mt-2 font-serif text-4xl font-extrabold">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

export function CategorySelect({ flat, value, onChange, placeholder = 'Select category', testId, exclude }) {
  return (
    <select className="input" value={value || ''} onChange={(e) => onChange(e.target.value || null)} data-testid={testId}>
      <option value="">{placeholder}</option>
      {flat.filter((c) => c._id !== exclude).map((c) => <option key={c._id} value={c._id}>{`${'— '.repeat(c.depth)}${c.name}`}</option>)}
    </select>
  );
}
