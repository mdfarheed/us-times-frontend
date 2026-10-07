'use client';

import SettingsForm, { Text } from '@/components/admin/SettingsForm';
import { Field } from '@/components/admin/ui';
import { seoService } from '@/services/seoService';

export default function SeoDefaultsPage() {
  return (
    <SettingsForm title="SEO defaults" subtitle="Global fallbacks used whenever a page doesn’t define its own." load={seoService.getSettings} save={seoService.saveSettings} testId="seo-defaults-page">
      {(s, set) => (
        <>
          <div className="card space-y-4 p-5">
            <Text s={s} set={set} k="titleTemplate" label="Title template" hint="Use %title% and %sitename%" testId="seo-title-template" />
            <Text s={s} set={set} k="defaultMetaDescription" label="Default meta description" area testId="seo-default-description" />
            <Field label="Default OG image URL"><input className="input" value={s.defaultOgImage?.url || ''} onChange={(e) => set({ defaultOgImage: { ...s.defaultOgImage, url: e.target.value } })} data-testid="seo-default-og" /></Field>
            <Field label="Tag noindex threshold" hint="Tag pages with fewer posts than this are noindexed"><input type="number" min={0} className="input" value={s.tagNoindexThreshold ?? 3} onChange={(e) => set({ tagNoindexThreshold: Number(e.target.value) })} data-testid="seo-tag-threshold" /></Field>
          </div>
          <div className="card space-y-4 p-5">
            <Text s={s} set={set} k="googleVerification" label="Google Search Console verification" testId="seo-google-verification" />
            <Text s={s} set={set} k="bingVerification" label="Bing verification" testId="seo-bing-verification" />
            <Text s={s} set={set} k="googleAnalyticsId" label="Google Analytics ID" hint="Loaded lazily after interaction" testId="seo-ga-id" />
          </div>
          <div className="card space-y-4 p-5">
            <Text s={s} set={set} k="robotsTxt" label="robots.txt" area rows={8} hint="Leave empty for the default. Sitemap lines are appended automatically." testId="seo-robots" />
          </div>
          <div className="card space-y-4 p-5">
            <p className="label">Organization schema</p>
            {['name', 'legalName', 'logoUrl', 'foundingDate'].map((k) => (
              <input key={k} className="input" placeholder={k} value={s.organization?.[k] || ''} onChange={(e) => set({ organization: { ...s.organization, [k]: e.target.value } })} data-testid={`seo-org-${k}`} />
            ))}
            <textarea rows={3} className="input" placeholder="sameAs profile URLs, one per line" value={(s.organization?.sameAs || []).join('\n')} onChange={(e) => set({ organization: { ...s.organization, sameAs: e.target.value.split('\n').map((x) => x.trim()).filter(Boolean) } })} data-testid="seo-org-sameas" />
          </div>
        </>
      )}
    </SettingsForm>
  );
}
