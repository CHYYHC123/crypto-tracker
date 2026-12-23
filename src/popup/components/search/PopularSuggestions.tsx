import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

interface PopularSuggestionsProps {
  items: readonly string[] | string[];
  addedSet: Set<string>;
  loading: boolean;
  onSelect: (symbol: string) => void;
  suffix?: string;
  title?: string;
}

export default function PopularSuggestions({ items, addedSet, loading, onSelect, suffix = '', title }: PopularSuggestionsProps) {
  const { t } = useTranslation('translation', { keyPrefix: 'popup.home.tokenSearch' });

  return (
    <div className="px-4 py-2">
      <p className="text-[10px] font-semibold tracking-widest text-muted uppercase mb-2">{title ?? t('popularSuggestions')}</p>
      <div className="grid grid-cols-3 gap-1.5">
        {items.map(symbol => {
          const added = addedSet.has(symbol);
          return (
            <button
              key={symbol}
              disabled={loading || added}
              onClick={() => onSelect(symbol)}
              className={cn('text-xs font-medium py-2 rounded-xl border transition-all duration-150', 'border-border text-foreground bg-surface', added || loading ? 'opacity-30 cursor-not-allowed' : 'hover:bg-surface-hover hover:text-foreground-bold hover:border-foreground/25 cursor-pointer active:scale-95')}
            >
              {symbol}
              {suffix}
            </button>
          );
        })}
      </div>
    </div>
  );
}
