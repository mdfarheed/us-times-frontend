'use client';

import SettingsForm, { Text } from '@/components/admin/SettingsForm';
import { Field, Toggle } from '@/components/admin/ui';
import { settingService } from '@/services/seoService';
import { slugify } from '@/utils/format';

export default function SettingsPage() {
  return (
    <SettingsForm title="Settings" subtitle="Branding, workflow, scripts and static pages." load={settingService.get} save={settingService.save} testId="settings-page">
      {(s, set) => {
        const pages = s.pages || [];
        const setPage = (i, patch) => set({ pages: pages.map((p, j) => (j === i ? { ...p, ...patch } : p)) });
        return (
          <>
            <div className="card space-y-4 p-5">
              <Text s={s} set={set} k="siteName" label="Site name" testId="settings-site-name" />
              <Text s={s} set={set} k="tagline" label="Tagline" testId="settings-tagline" />
              <Field label="Logo URL"><input className="input" value={s.logo?.url || ''} onChange={(e) => set({ logo: { ...s.logo, url: e.target.value } })} data-testid="settings-logo" /></Field>
              <Field label="Favicon URL"><input className="input" value={s.favicon?.url || ''} onChange={(e) => set({ favicon: { ...s.favicon, url: e.target.value } })} /></Field>
              <Toggle label="Review mode (authors must submit for review)" checked={s.reviewMode} onChange={(v) => set({ reviewMode: v })} testId="settings-review-mode" />
            </div>
            <div className="card space-y-3 p-5">
              <p className="label">Social handles</p>
              {['twitter', 'facebook', 'instagram', 'linkedin', 'youtube'].map((k) => <input key={k} className="input" placeholder={k} value={s.social?.[k] || ''} onChange={(e) => set({ social: { ...s.social, [k]: e.target.value } })} data-testid={`settings-social-${k}`} />)}
            </div>
            <div className="card space-y-4 p-5">
              <Text s={s} set={set} k="headerScripts" label="Header scripts" area hint="Injected lazily on public pages" testId="settings-header-scripts" />
              <Text s={s} set={set} k="footerScripts" label="Footer scripts" area testId="settings-footer-scripts" />
            </div>
            <div className="card space-y-4 p-5 lg:col-span-2" data-testid="settings-pages">
              <div className="flex items-center justify-between"><p className="label !mb-0">Static pages (About, Contact…)</p><button type="button" className="btn-ghost !py-1 text-xs" onClick={() => set({ pages: [...pages, { title: 'New page', slug: 'new-page', content: '<p></p>', isPublished: true }] })} data-testid="settings-add-page">Add page</button></div>
              {pages.map((p, i) => (
                <div key={p._id || i} className="space-y-2 rounded-md border border-hairline p-3">
                  <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                    <input className="input" value={p.title} onChange={(e) => setPage(i, { title: e.target.value })} placeholder="Title" />
                    <input className="input font-mono text-xs" value={p.slug} onChange={(e) => setPage(i, { slug: slugify(e.target.value) })} placeholder="slug" />
                    <button type="button" className="btn-ghost text-xs !text-red-600" onClick={() => set({ pages: pages.filter((_, j) => j !== i) })}>Remove</button>
                  </div>
                  <input className="input" value={p.metaDescription || ''} onChange={(e) => setPage(i, { metaDescription: e.target.value })} placeholder="Meta description" />
                  <textarea rows={5} className="input font-mono text-xs" value={p.content || ''} onChange={(e) => setPage(i, { content: e.target.value })} placeholder="HTML content" />
                  <Toggle label="Published" checked={p.isPublished} onChange={(v) => setPage(i, { isPublished: v })} />
                </div>
              ))}
            </div>
          </>
        );
      }}
    </SettingsForm>
  );
}
