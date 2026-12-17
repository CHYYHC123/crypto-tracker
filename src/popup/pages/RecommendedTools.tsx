import { ExternalLink, Globe, Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import SubHeader from '@/popup/components/SubHeader';
import { RECOMMENDED_TOOLS, type RecommendedTool } from '@/config/recommendedTools';

export default function RecommendedTools() {
  const { t } = useTranslation('translation', { keyPrefix: 'recommendedTools' });

  return (
    <div className="w-full h-full bg-background text-foreground flex flex-col font-mono">
      <SubHeader title={t('title')} />
      <div className="overflow-y-auto">
        <section className="p-4">
          {/* Notice */}
          <div className="flex gap-3 rounded-xl border border-primary/20 bg-primary/5 p-3">
            <Info size={16} className="text-primary shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed text-muted">{t('notice')}</p>
          </div>

          {/* Tools List */}
          <div className="mt-4 rounded-2xl border border-border bg-surface p-3">
            <div className="flex items-center gap-2">
              <Globe size={18} className="text-primary" />
              <h2 className="text-sm font-medium text-foreground">{t('networkSectionTitle')}</h2>
            </div>

            <div className="mt-3 flex flex-col gap-2.5">
              {RECOMMENDED_TOOLS.map((tool: RecommendedTool) => (
                <a
                  key={tool.id}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-background/60 p-3 transition hover:border-primary/40 hover:bg-surface-hover"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                        {t(tool.nameKey)}
                      </span>
                      {tool.featured && (
                        <span className="shrink-0 rounded-full border border-primary/30 bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">
                          {t('featuredBadge')}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-muted leading-relaxed">{t(tool.descKey)}</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1 text-xs text-primary">
                    <span>{t('visit')}</span>
                    <ExternalLink size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
