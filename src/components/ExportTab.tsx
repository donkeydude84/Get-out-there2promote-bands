import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import {
  buildCanvasLoopPrompt,
  buildDownloadFilename,
  buildHeroCoverPrompt,
  buildMarkdownReleaseKit,
  buildRolloutCopy,
  getFormatContext,
} from '../utils/generators';
import type { DirectionPreset, ReleaseDraft } from '../types';

interface ExportTabProps {
  draft: ReleaseDraft;
  direction: DirectionPreset;
  onCopyKit: () => void;
  kitCopied: boolean;
}

export function ExportTab({
  draft,
  direction,
  onCopyKit,
  kitCopied,
}: ExportTabProps) {
  const [viewMode, setViewMode] = useState<'preview' | 'markdown'>('preview');
  const [downloaded, setDownloaded] = useState(false);

  const markdown = buildMarkdownReleaseKit(draft, direction);
  const heroPrompt = buildHeroCoverPrompt(draft, direction);
  const canvasPrompt = buildCanvasLoopPrompt(draft, direction);
  const rollout = buildRolloutCopy(draft, direction);
  const formatMeta = getFormatContext(draft.format);
  const filename = buildDownloadFilename(draft);
  const displayTitle = draft.title.trim() || 'Untitled Release';
  const displayArtist = draft.artist.trim() || 'Untitled Project';
  const displayCatalog = draft.catalogId.trim() || 'AFG-000';

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <div
      role="tabpanel"
      id="panel-export"
      aria-labelledby="tab-export"
      className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-rule">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-[11px] text-ink-muted tracking-[0.04em]">
            04 · Complete Release Kit · {filename}
          </p>
          <h1
            className="font-serif text-[32px] sm:text-[40px] font-normal text-ink leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Export Markdown Release Kit
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onCopyKit}
            className="ag-focus h-9 px-3.5 inline-flex items-center gap-2 text-[12px] font-medium bg-surface text-ink border border-rule hover:border-rule-strong transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            {kitCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Copied All</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy All</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="ag-focus h-9 px-4 inline-flex items-center gap-2 text-[12px] font-medium bg-accent text-[var(--ag-accent-ink)] hover:opacity-90 transition-opacity duration-150 whitespace-nowrap cursor-pointer"
          >
            {downloaded ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Downloaded .md</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download .md</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* View Mode Segmented Switch */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Export view format"
          className="inline-flex border border-rule bg-surface p-1 gap-1"
        >
          <button
            type="button"
            aria-pressed={viewMode === 'preview'}
            onClick={() => setViewMode('preview')}
            className={`ag-focus h-8 px-3.5 text-[12px] font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
              viewMode === 'preview'
                ? 'bg-canvas text-ink'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Formatted Preview
          </button>
          <button
            type="button"
            aria-pressed={viewMode === 'markdown'}
            onClick={() => setViewMode('markdown')}
            className={`ag-focus h-8 px-3.5 text-[12px] font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
              viewMode === 'markdown'
                ? 'bg-canvas text-ink'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Raw Markdown
          </button>
        </div>

        <span className="font-mono text-[11px] tabular-nums text-ink-muted">
          {markdown.split(/\s+/).length} words · {markdown.split('\n').length} lines
        </span>
      </div>

      {/* Export Output Container */}
      {viewMode === 'markdown' ? (
        <div className="bg-surface border border-rule p-5 sm:p-6">
          <pre className="font-mono text-[12px] leading-[1.68] text-ink whitespace-pre-wrap break-words">
            {markdown}
          </pre>
        </div>
      ) : (
        <article className="bg-surface border border-rule p-6 sm:p-8 space-y-8">
          {/* Document Header */}
          <header className="pb-6 border-b border-rule space-y-3">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-ink-muted tabular-nums">
              <span className="text-accent">{displayCatalog}</span>
              <span aria-hidden="true">·</span>
              <span>{formatMeta.label} ({formatMeta.trackRange})</span>
              <span aria-hidden="true">·</span>
              <span>{direction.name}</span>
            </div>
            <h2 className="font-serif text-[32px] sm:text-[38px] font-normal text-ink leading-[1.08]">
              {displayTitle}
            </h2>
            <p className="text-[14px] text-ink-muted">
              {displayArtist}
            </p>
            {draft.anchor.trim() && (
              <p className="font-serif italic text-[19px] leading-relaxed text-ink pt-2 max-w-3xl">
                “{draft.anchor.trim()}”
              </p>
            )}
          </header>

          {/* Palette Row */}
          <section className="space-y-3">
            <h3 className="font-serif text-[22px] font-medium text-ink">
              Color Palette
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {direction.swatches.map((s) => (
                <div key={s.hex} className="space-y-1.5">
                  <div
                    className="h-10 w-full border border-rule"
                    style={{ backgroundColor: s.hex }}
                  />
                  <div className="font-mono text-[11px] text-ink tabular-nums">
                    {s.hex.toUpperCase()}
                  </div>
                  <div className="text-[12px] text-ink-muted">{s.name}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Prompts */}
          <section className="space-y-4 pt-2 border-t border-rule">
            <h3 className="font-serif text-[22px] font-medium text-ink">
              Master Asset Prompts
            </h3>

            <div className="space-y-2">
              <span className="font-mono text-[11px] text-accent block">
                1:1 Hero Cover Plate (Text-Free)
              </span>
              <p className="font-mono text-[12px] leading-relaxed text-ink bg-canvas border border-rule p-4 break-words">
                {heroPrompt.positive}
              </p>
            </div>

            <div className="space-y-2">
              <span className="font-mono text-[11px] text-accent block">
                9:16 8s Atmospheric Canvas Loop
              </span>
              <p className="font-mono text-[12px] leading-relaxed text-ink bg-canvas border border-rule p-4 break-words">
                {canvasPrompt}
              </p>
            </div>
          </section>

          {/* 3-Beat Rollout Copy */}
          <section className="space-y-4 pt-2 border-t border-rule">
            <h3 className="font-serif text-[22px] font-medium text-ink">
              3-Beat Rollout Copy
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {rollout.map((item) => (
                <div
                  key={item.beat}
                  className="bg-canvas border border-rule p-4 space-y-2"
                >
                  <div className="flex items-baseline justify-between gap-2 font-mono text-[11px]">
                    <span className="text-accent">{item.beat}</span>
                    <span className="text-ink-muted tabular-nums">
                      {item.timing}
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed text-ink">
                    {item.copy}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Production & Pre-flight */}
          <section className="space-y-3 pt-2 border-t border-rule">
            <h3 className="font-serif text-[22px] font-medium text-ink">
              Release Pre-Flight Notes
            </h3>
            <ul className="space-y-2 text-[13px] text-ink-muted leading-relaxed">
              <li>01. 1:1 Hero Cover exported at 3000 × 3000 px (sRGB, strictly text-free).</li>
              <li>02. 9:16 Canvas Loop trimmed to seamless 8.0s with zero audio or cuts.</li>
              <li>03. 4:5 Tracklist Card set with Cormorant Garamond + IBM Plex Mono ({displayCatalog}).</li>
              <li>04. {formatMeta.vinylNote}</li>
            </ul>
          </section>
        </article>
      )}
    </div>
  );
}
