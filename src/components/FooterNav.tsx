import { ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react';
import { TAB_ITEMS } from './TabBar';
import type { TabId } from '../types';

interface FooterNavProps {
  activeTab: TabId;
  onBack: () => void;
  onNext: () => void;
  onCopyKit: () => void;
  kitCopied: boolean;
}

export function FooterNav({
  activeTab,
  onBack,
  onNext,
  onCopyKit,
  kitCopied,
}: FooterNavProps) {
  const currentIndex = TAB_ITEMS.findIndex((t) => t.id === activeTab);
  const isFirst = currentIndex <= 0;
  const isLast = currentIndex >= TAB_ITEMS.length - 1;
  const prevTab = !isFirst ? TAB_ITEMS[currentIndex - 1] : null;
  const nextTab = !isLast ? TAB_ITEMS[currentIndex + 1] : null;

  return (
    <footer className="h-[56px] shrink-0 w-full bg-canvas border-t border-rule px-4 sm:px-6 flex items-center justify-between gap-4">
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          disabled={isFirst}
          className={`ag-focus h-9 px-3.5 inline-flex items-center gap-2 text-[13px] font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 ${
            isFirst
              ? 'border-rule text-ink-muted/45 cursor-not-allowed'
              : 'border-rule bg-surface text-ink hover:border-rule-strong cursor-pointer'
          }`}
        >
          <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{prevTab ? `Back · ${prevTab.label}` : 'Back'}</span>
        </button>

        <span className="hidden sm:inline font-mono text-[11px] tabular-nums text-ink-muted whitespace-nowrap">
          Step {currentIndex + 1} / {TAB_ITEMS.length}
        </span>

        {isLast ? (
          <button
            type="button"
            onClick={onCopyKit}
            className="ag-focus h-9 px-4 inline-flex items-center gap-2 text-[13px] font-medium bg-accent text-[var(--ag-accent-ink)] hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {kitCopied ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Copied Release Kit</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Copy Release Kit</span>
              </>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={onNext}
            className="ag-focus h-9 px-4 inline-flex items-center gap-2 text-[13px] font-medium bg-accent text-[var(--ag-accent-ink)] hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{nextTab ? `Next · ${nextTab.label}` : 'Next'}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>
        )}
      </div>
    </footer>
  );
}
