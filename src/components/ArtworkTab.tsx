import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { COMPOSITION_OPTIONS } from '../data/directions';
import { copyToClipboard } from '../utils/clipboard';
import {
  buildHeroCoverPrompt,
  contrastLabel,
  hexToRgb,
} from '../utils/generators';
import type { CompositionStyle, DirectionPreset, ReleaseDraft } from '../types';

interface ArtworkTabProps {
  draft: ReleaseDraft;
  direction: DirectionPreset;
  onUpdateDraft: (patch: Partial<ReleaseDraft>) => void;
}

function PlateStudyPreview({
  direction,
  composition,
  showGuides,
  catalogId,
}: {
  direction: DirectionPreset;
  composition: CompositionStyle;
  showGuides: boolean;
  catalogId: string;
}) {
  const { base, secondary, glow, line } = direction.previewSurface;

  return (
    <div className="space-y-2.5">
      <div
        className="relative aspect-square w-full border border-rule overflow-hidden"
        style={{ backgroundColor: base }}
        role="img"
        aria-label={`1:1 composition study for ${direction.name} using ${composition.replace('-', ' ')} framing`}
      >
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="agSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={base} />
              <stop offset="58%" stopColor={secondary} stopOpacity="0.82" />
              <stop offset="100%" stopColor={base} />
            </linearGradient>
            <radialGradient id="agSignal" cx="68%" cy="66%" r="36%">
              <stop offset="0%" stopColor={glow} stopOpacity="0.52" />
              <stop offset="35%" stopColor={glow} stopOpacity="0.14" />
              <stop offset="100%" stopColor={glow} stopOpacity="0" />
            </radialGradient>
            <radialGradient id="agTopLight" cx="50%" cy="18%" r="55%">
              <stop offset="0%" stopColor={line} stopOpacity="0.22" />
              <stop offset="100%" stopColor={line} stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="400" height="400" fill="url(#agSky)" />

          {composition === 'horizon-mist' && (
            <>
              <rect width="400" height="400" fill="url(#agTopLight)" />
              <path
                d="M0 282 Q95 268 190 278 T400 270 L400 400 L0 400 Z"
                fill={base}
                opacity="0.9"
              />
              <line
                x1="0"
                y1="274"
                x2="400"
                y2="274"
                stroke={line}
                strokeOpacity="0.32"
                strokeWidth="1"
              />
              <rect width="400" height="400" fill="url(#agSignal)" />
              <circle cx="272" cy="264" r="3.2" fill={glow} opacity="0.92" />
            </>
          )}

          {composition === 'architectural-void' && (
            <>
              <rect x="0" y="0" width="160" height="400" fill={secondary} opacity="0.45" />
              <rect x="236" y="88" width="106" height="236" fill={line} opacity="0.16" />
              <line
                x1="236"
                y1="0"
                x2="236"
                y2="400"
                stroke={line}
                strokeOpacity="0.26"
                strokeWidth="1"
              />
              <polygon
                points="236,324 342,324 400,400 180,400"
                fill={base}
                opacity="0.82"
              />
              <rect width="400" height="400" fill="url(#agSignal)" />
              <line
                x1="236"
                y1="324"
                x2="342"
                y2="324"
                stroke={glow}
                strokeOpacity="0.8"
                strokeWidth="1.5"
              />
            </>
          )}

          {composition === 'macro-object' && (
            <>
              <rect width="400" height="400" fill="url(#agTopLight)" />
              <circle
                cx="228"
                cy="248"
                r="78"
                fill={secondary}
                opacity="0.65"
              />
              <circle
                cx="228"
                cy="248"
                r="52"
                fill="none"
                stroke={line}
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              <circle cx="228" cy="248" r="14" fill={base} opacity="0.9" />
              <rect width="400" height="400" fill="url(#agSignal)" />
              <circle cx="256" cy="222" r="3" fill={glow} opacity="0.9" />
            </>
          )}

          {composition === 'silhouette-study' && (
            <>
              <ellipse cx="200" cy="235" rx="185" ry="120" fill={line} opacity="0.15" />
              <rect x="0" y="295" width="400" height="105" fill={base} opacity="0.92" />
              <circle cx="144" cy="246" r="9" fill={base} />
              <path
                d="M130 296 L136 258 Q144 252 152 258 L158 296 Z"
                fill={base}
              />
              <rect width="400" height="400" fill="url(#agSignal)" />
              <circle cx="272" cy="264" r="2.5" fill={glow} opacity="0.85" />
            </>
          )}

          {showGuides && (
            <g stroke={glow} strokeOpacity="0.55" strokeDasharray="4 4" strokeWidth="1">
              <line x1="133.3" y1="0" x2="133.3" y2="400" />
              <line x1="266.6" y1="0" x2="266.6" y2="400" />
              <line x1="0" y1="133.3" x2="400" y2="133.3" />
              <line x1="0" y1="266.6" x2="400" y2="266.6" />
              <rect
                x="18"
                y="18"
                width="364"
                height="168"
                fill={glow}
                fillOpacity="0.06"
                strokeDasharray="2 3"
              />
            </g>
          )}
        </svg>

        {/* Analog grain layer */}
        <div
          className="absolute inset-0 ag-film-grain opacity-35 mix-blend-overlay pointer-events-none"
          aria-hidden="true"
        />
      </div>

      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
        <span className="tabular-nums">1:1 · Text-free study · {catalogId.trim() || 'AFG-000'}</span>
        <span>{direction.swatches[0].hex} → {direction.swatches[3].hex}</span>
      </div>
    </div>
  );
}

export function ArtworkTab({
  draft,
  direction,
  onUpdateDraft,
}: ArtworkTabProps) {
  const [copiedPrompt, setCopiedPrompt] = useState<'full' | 'positive' | null>(null);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [showGuides, setShowGuides] = useState(true);

  const heroPrompt = buildHeroCoverPrompt(draft, direction);

  const handleCopyPrompt = async (mode: 'full' | 'positive') => {
    const content = mode === 'full' ? heroPrompt.full : heroPrompt.positive;
    const ok = await copyToClipboard(content);
    if (ok) {
      setCopiedPrompt(mode);
      window.setTimeout(() => setCopiedPrompt(null), 1800);
    }
  };

  const handleCopySwatch = async (hex: string) => {
    const ok = await copyToClipboard(hex);
    if (ok) {
      setCopiedHex(hex);
      window.setTimeout(() => {
        setCopiedHex((prev) => (prev === hex ? null : prev));
      }, 1600);
    }
  };

  return (
    <div
      role="tabpanel"
      id="panel-artwork"
      aria-labelledby="tab-artwork"
      className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-rule">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-[11px] text-ink-muted tracking-[0.04em]">
            03 · 1:1 Hero Cover Plate · Text-Free Master Prompt
          </p>
          <h1
            className="font-serif text-[32px] sm:text-[40px] font-normal text-ink leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Cover plate prompt &amp; color system
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setShowGuides((prev) => !prev)}
          aria-pressed={showGuides}
          className="ag-focus self-start sm:self-end h-9 px-3.5 text-[12px] font-medium bg-surface text-ink border border-rule hover:border-rule-strong transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {showGuides ? 'Hide 45% grid guides' : 'Show 45% grid guides'}
        </button>
      </div>

      {/* Main Split: 1:1 Plate Study + Tailored Prompt Builder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5">
          <PlateStudyPreview
            direction={direction}
            composition={draft.composition}
            showGuides={showGuides}
            catalogId={draft.catalogId}
          />
        </div>

        <div className="lg:col-span-7 space-y-5">
          {/* Composition Bias Selector */}
          <div className="space-y-2.5">
            <span className="block font-mono text-[11px] text-ink-muted">
              Composition Framing Bias
            </span>
            <div className="grid grid-cols-2 gap-2">
              {COMPOSITION_OPTIONS.map((opt) => {
                const selected = draft.composition === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onUpdateDraft({ composition: opt.id })}
                    className={`ag-focus p-3 text-left border transition-colors duration-150 cursor-pointer ${
                      selected
                        ? 'bg-[var(--ag-surface-elevated)] border-accent'
                        : 'bg-surface border-rule hover:border-rule-strong'
                    }`}
                  >
                    <span className="block text-[13px] font-medium text-ink">
                      {opt.label}
                    </span>
                    <span className="block text-[11px] text-ink-muted mt-0.5 leading-snug">
                      {opt.note}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Toggle Controls */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 py-2 border-y border-rule text-[13px]">
            <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={draft.includeFilmGrain}
                onChange={(e) =>
                  onUpdateDraft({ includeFilmGrain: e.target.checked })
                }
                className="h-4 w-4 accent-[var(--ag-accent)] cursor-pointer"
              />
              <span className="text-ink">Emulate 35mm / 120mm grain &amp; halation</span>
            </label>

            <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={draft.includeNegativePrompt}
                onChange={(e) =>
                  onUpdateDraft({ includeNegativePrompt: e.target.checked })
                }
                className="h-4 w-4 accent-[var(--ag-accent)] cursor-pointer"
              />
              <span className="text-ink">Include negative constraints</span>
            </label>
          </div>

          {/* Generated Prompt Card */}
          <div className="bg-surface border border-rule p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-rule">
              <div className="space-y-0.5">
                <h2 className="font-serif text-[21px] font-medium text-ink leading-tight">
                  1:1 Master Cover Prompt
                </h2>
                <p className="font-mono text-[11px] text-ink-muted">
                  Text-free · Local assembly · {direction.filmStock}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyPrompt('positive')}
                  className="ag-focus h-8 px-3 inline-flex items-center gap-1.5 text-[12px] font-medium bg-canvas text-ink border border-rule hover:border-rule-strong transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  {copiedPrompt === 'positive' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <span>Positive only</span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyPrompt('full')}
                  className="ag-focus h-8 px-3 inline-flex items-center gap-1.5 text-[12px] font-medium bg-accent text-[var(--ag-accent-ink)] hover:opacity-90 transition-opacity duration-150 whitespace-nowrap cursor-pointer"
                >
                  {copiedPrompt === 'full' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied prompt</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy prompt</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[12px] leading-[1.68] text-ink whitespace-pre-wrap break-words">
                {heroPrompt.positive}
              </p>

              {draft.includeNegativePrompt && (
                <div className="pt-3 border-t border-rule space-y-1.5">
                  <span className="block font-mono text-[11px] text-ink-muted">
                    Negative constraints
                  </span>
                  <p className="font-mono text-[11px] leading-relaxed text-ink-muted break-words">
                    {heroPrompt.negative}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Visual Hex Swatch Cards */}
      <section aria-labelledby="hex-swatches-heading" className="space-y-4 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2
            id="hex-swatches-heading"
            className="font-serif text-[24px] font-medium text-ink"
          >
            Visual Hex Swatches
          </h2>
          <span className="font-mono text-[11px] text-ink-muted">
            Click any swatch card to copy hex code
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {direction.swatches.map((swatch, idx) => {
            const isCopied = copiedHex === swatch.hex;
            const contrastVsBase =
              idx === 0
                ? 'Base canvas'
                : `${contrastLabel(swatch.hex, direction.swatches[0].hex)} vs base`;

            return (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => handleCopySwatch(swatch.hex)}
                className="ag-focus group text-left bg-surface border border-rule hover:border-accent transition-colors duration-150 flex flex-col overflow-hidden cursor-pointer"
              >
                <div
                  className="h-24 w-full border-b border-rule"
                  style={{ backgroundColor: swatch.hex }}
                />
                <div className="p-4 flex flex-col gap-2 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] text-ink-muted">
                        {swatch.role}
                      </span>
                      <h3 className="font-serif text-[20px] font-medium text-ink leading-tight mt-0.5">
                        {swatch.name}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-accent shrink-0 mt-0.5">
                      {isCopied ? 'Copied' : 'Copy'}
                    </span>
                  </div>

                  <div className="font-mono text-[12px] tabular-nums text-ink pt-1 border-t border-rule flex items-center justify-between gap-2">
                    <span>{swatch.hex.toUpperCase()}</span>
                    <span className="text-[11px] text-ink-muted">
                      {contrastVsBase}
                    </span>
                  </div>

                  <p className="font-mono text-[11px] tabular-nums text-ink-muted">
                    rgb({hexToRgb(swatch.hex)})
                  </p>

                  <p className="text-[12px] leading-relaxed text-ink-muted mt-auto pt-1">
                    {swatch.usage}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
