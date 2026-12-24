import { Check, RotateCcw } from 'lucide-react';
import { DIRECTIONS } from '../data/directions';
import type { DirectionId, ReleaseDraft, ReleaseFormat } from '../types';

const FORMAT_OPTIONS: ReleaseFormat[] = ['Single', 'EP', 'LP'];

interface DirectionTabProps {
  draft: ReleaseDraft;
  onUpdateDraft: (patch: Partial<ReleaseDraft>) => void;
  onResetDraft: () => void;
}

export function DirectionTab({
  draft,
  onUpdateDraft,
  onResetDraft,
}: DirectionTabProps) {
  const handleSelectDirection = (id: DirectionId) => {
    onUpdateDraft({ directionId: id });
  };

  return (
    <div
      role="tabpanel"
      id="panel-direction"
      aria-labelledby="tab-direction"
      className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10"
    >
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-rule">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-[11px] text-ink-muted tracking-[0.04em]">
            01 · Release Kit Architecture
          </p>
          <h1
            className="font-serif text-[32px] sm:text-[40px] font-normal text-ink leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Define the sonic ground &amp; visual world
          </h1>
        </div>
        <button
          type="button"
          onClick={onResetDraft}
          className="ag-focus self-start sm:self-end h-9 px-3 inline-flex items-center gap-1.5 text-[12px] font-medium text-ink-muted hover:text-ink border border-rule hover:border-rule-strong bg-surface transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          title="Restore sample release draft"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset draft</span>
        </button>
      </div>

      {/* Release Identity Inputs */}
      <section aria-labelledby="release-metadata-heading" className="space-y-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="release-metadata-heading"
            className="font-serif text-[24px] font-medium text-ink leading-tight"
          >
            Release Identity
          </h2>
          <span className="font-mono text-[11px] text-ink-muted">
            Saved locally
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label
              htmlFor="input-artist"
              className="block font-mono text-[11px] text-ink-muted"
            >
              Artist / Project
            </label>
            <input
              id="input-artist"
              type="text"
              value={draft.artist}
              onChange={(e) => onUpdateDraft({ artist: e.target.value })}
              placeholder="e.g. Kestrel & Pine"
              className="ag-focus w-full h-11 px-3.5 bg-surface border border-rule focus:border-accent text-[14px] text-ink placeholder:text-ink-muted/60 transition-colors duration-150"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="input-title"
              className="block font-mono text-[11px] text-ink-muted"
            >
              Release Title
            </label>
            <input
              id="input-title"
              type="text"
              value={draft.title}
              onChange={(e) => onUpdateDraft({ title: e.target.value })}
              placeholder="e.g. Saltwater Harmonics"
              className="ag-focus w-full h-11 px-3.5 bg-surface border border-rule focus:border-accent text-[14px] text-ink placeholder:text-ink-muted/60 transition-colors duration-150"
            />
          </div>

          <div className="space-y-2">
            <span className="block font-mono text-[11px] text-ink-muted">
              Format
            </span>
            <div
              role="group"
              aria-label="Release format"
              className="grid grid-cols-3 border border-rule bg-surface h-11 p-1 gap-1"
            >
              {FORMAT_OPTIONS.map((fmt) => {
                const selected = draft.format === fmt;
                return (
                  <button
                    key={fmt}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onUpdateDraft({ format: fmt })}
                    className={`ag-focus h-full text-[13px] font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      selected
                        ? 'bg-accent text-[var(--ag-accent-ink)]'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {fmt}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="input-catalog"
              className="block font-mono text-[11px] text-ink-muted"
            >
              Catalog ID
            </label>
            <input
              id="input-catalog"
              type="text"
              value={draft.catalogId}
              onChange={(e) => onUpdateDraft({ catalogId: e.target.value })}
              placeholder="e.g. AFG-014"
              className="ag-focus w-full h-11 px-3.5 bg-surface border border-rule focus:border-accent font-mono text-[13px] tracking-[0.04em] text-ink placeholder:text-ink-muted/60 transition-colors duration-150"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-baseline justify-between gap-4">
            <label
              htmlFor="input-anchor"
              className="block font-mono text-[11px] text-ink-muted"
            >
              Sonic &amp; Emotional Anchor
            </label>
            <span className="font-mono text-[11px] tabular-nums text-ink-muted">
              {draft.anchor.length} chars
            </span>
          </div>
          <textarea
            id="input-anchor"
            rows={4}
            value={draft.anchor}
            onChange={(e) => onUpdateDraft({ anchor: e.target.value })}
            placeholder="Describe instrumentation, room tone, weather, memory, or dynamic arc..."
            className="ag-focus w-full p-3.5 bg-surface border border-rule focus:border-accent text-[14px] leading-relaxed text-ink placeholder:text-ink-muted/60 resize-y min-h-[108px] transition-colors duration-150"
          />
        </div>
      </section>

      {/* Selectable Aesthetic Directions */}
      <section aria-labelledby="direction-select-heading" className="space-y-5 pt-2">
        <div className="space-y-1">
          <h2
            id="direction-select-heading"
            className="font-serif text-[24px] font-medium text-ink leading-tight"
          >
            Visual Direction
          </h2>
          <p className="text-[13px] text-ink-muted">
            Select one analog-first palette and lighting grammar. All blueprint rules, artwork prompts, and export markdown adapt immediately.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DIRECTIONS.map((dir) => {
            const isSelected = draft.directionId === dir.id;
            return (
              <button
                key={dir.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSelectDirection(dir.id)}
                className={`ag-focus group text-left p-5 bg-surface border transition-colors duration-150 flex flex-col gap-4 cursor-pointer ${
                  isSelected
                    ? 'border-accent bg-[var(--ag-surface-elevated)]'
                    : 'border-rule hover:border-rule-strong'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <h3 className="font-serif text-[23px] font-medium text-ink leading-tight">
                      {dir.name}
                    </h3>
                    <p className="text-[12px] text-ink-muted leading-snug">
                      {dir.subtitle}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`h-6 w-6 shrink-0 inline-flex items-center justify-center border transition-colors duration-150 ${
                      isSelected
                        ? 'bg-accent border-accent text-[var(--ag-accent-ink)]'
                        : 'border-rule-strong text-transparent group-hover:border-accent/60'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                </div>

                {/* Color Swatch Bar */}
                <div className="grid grid-cols-4 h-12 w-full border border-rule overflow-hidden">
                  {dir.swatches.map((swatch) => (
                    <div
                      key={swatch.hex}
                      style={{ backgroundColor: swatch.hex }}
                      title={`${swatch.name} (${swatch.hex})`}
                      className="h-full w-full"
                    />
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 font-mono text-[11px] tabular-nums text-ink-muted">
                  <span>{dir.swatches.map((s) => s.hex).join(' · ')}</span>
                </div>

                <p className="text-[13px] leading-relaxed text-ink-muted border-t border-rule pt-3">
                  {dir.moodLine}
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
