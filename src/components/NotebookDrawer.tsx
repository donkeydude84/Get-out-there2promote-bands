import { useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { buildNotebookSources } from '../data/notebook';
import { copyToClipboard } from '../utils/clipboard';
import type { DirectionPreset, ReleaseDraft } from '../types';

interface NotebookDrawerProps {
  open: boolean;
  onClose: () => void;
  draft: ReleaseDraft;
  direction: DirectionPreset;
}

export function NotebookDrawer({
  open,
  onClose,
  draft,
  direction,
}: NotebookDrawerProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>('aesthetic-bible');

  const cards = buildNotebookSources(draft, direction);

  const handleCopy = async (id: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end lg:static lg:inset-auto lg:z-auto lg:h-full lg:shrink-0"
      role="dialog"
      aria-modal="false"
      aria-label="Notebook Sources"
      id="notebook-sources-drawer"
    >
      {/* Mobile / tablet backdrop */}
      <button
        type="button"
        aria-label="Close Notebook Sources"
        onClick={onClose}
        className="absolute inset-0 bg-black/55 lg:hidden cursor-pointer"
      />

      <aside className="relative z-10 h-full w-[min(92vw,380px)] lg:w-[360px] flex flex-col bg-surface border-l border-rule overflow-hidden">
        <div className="h-[52px] shrink-0 px-5 flex items-center justify-between border-b border-rule">
          <div className="min-w-0">
            <h2 className="font-serif text-[20px] font-medium text-ink leading-none truncate">
              Notebook Sources
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="ag-focus h-8 w-8 inline-flex items-center justify-center text-ink-muted hover:text-ink border border-transparent hover:border-rule transition-colors duration-150 shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto ag-scroll p-4 space-y-3">
          <p className="text-[12px] leading-relaxed text-ink-muted px-1 pb-1">
            Reference foundations for your release kit. Copy any source directly into your liner notes or design brief.
          </p>

          {cards.map((card) => {
            const isCopied = copiedId === card.id;
            const isExpanded = expandedId === card.id;

            return (
              <section
                key={card.id}
                className="bg-canvas border border-rule p-4 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-[11px] tabular-nums text-accent">
                        {card.index}.
                      </span>
                      <h3 className="font-serif text-[19px] font-medium text-ink leading-tight">
                        {card.title}
                      </h3>
                    </div>
                    <p className="font-mono text-[11px] text-ink-muted mt-1 leading-snug">
                      {card.subtitle}
                    </p>
                  </div>
                </div>

                <p className="text-[13px] text-ink-muted leading-relaxed">
                  {card.body}
                </p>

                {isExpanded && (
                  <pre className="font-mono text-[11px] leading-relaxed text-ink bg-surface border border-rule p-3 whitespace-pre-wrap break-words max-h-[240px] overflow-y-auto ag-scroll">
                    {card.copyText}
                  </pre>
                )}

                <div className="flex items-center justify-between gap-2 pt-1 border-t border-rule">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId((prev) => (prev === card.id ? null : card.id))
                    }
                    className="ag-focus text-[12px] font-medium text-ink-muted hover:text-ink transition-colors duration-150 py-1 cursor-pointer"
                  >
                    {isExpanded ? 'Hide source text' : 'View source text'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(card.id, card.copyText)}
                    className={`ag-focus h-8 px-3 inline-flex items-center gap-1.5 text-[12px] font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isCopied
                        ? 'bg-accent text-[var(--ag-accent-ink)] border-accent'
                        : 'bg-surface text-ink border-rule hover:border-rule-strong'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </section>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
