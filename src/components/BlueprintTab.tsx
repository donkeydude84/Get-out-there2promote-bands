import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';
import { getFormatContext } from '../utils/generators';
import type { BlueprintRule, DirectionPreset, ReleaseDraft } from '../types';

interface BlueprintTabProps {
  draft: ReleaseDraft;
  direction: DirectionPreset;
}

function RuleSection({
  index,
  rule,
}: {
  index: string;
  rule: BlueprintRule;
}) {
  return (
    <article className="bg-surface border border-rule p-5 sm:p-6 flex flex-col gap-4 h-full">
      <div className="space-y-1.5 pb-3 border-b border-rule">
        <div className="flex items-baseline gap-2.5">
          <span className="font-mono text-[11px] tabular-nums text-accent">
            {index}.
          </span>
          <h2 className="font-serif text-[24px] font-medium text-ink leading-tight">
            {rule.title}
          </h2>
        </div>
        <p className="text-[13px] text-ink-muted leading-relaxed">
          {rule.summary}
        </p>
      </div>

      <ul className="space-y-3 text-[14px] leading-relaxed text-ink flex-1">
        {rule.directives.map((line, i) => (
          <li key={i} className="flex items-start gap-3">
            <span
              className="font-mono text-[11px] tabular-nums text-ink-muted mt-1 shrink-0"
              aria-hidden="true"
            >
              0{i + 1}
            </span>
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function BlueprintTab({ draft, direction }: BlueprintTabProps) {
  const [copied, setCopied] = useState(false);
  const formatMeta = getFormatContext(draft.format);
  const title = draft.title.trim() || 'Untitled Release';
  const catalogId = draft.catalogId.trim() || 'AFG-000';

  const handleCopyBlueprint = async () => {
    const text = [
      `${title} (${catalogId}) — ${direction.name} Visual Blueprint`,
      `Format: ${formatMeta.label} (${formatMeta.trackRange}) · ${direction.filmStock}`,
      '',
      `LIGHTING\n${direction.lighting.summary}\n${direction.lighting.directives.map((d) => `- ${d}`).join('\n')}`,
      '',
      `ANALOG TEXTURE\n${direction.analogTexture.summary}\n${direction.analogTexture.directives.map((d) => `- ${d}`).join('\n')}`,
      '',
      `CAMERA FRAMING\n${direction.cameraFraming.summary}\n${direction.cameraFraming.directives.map((d) => `- ${d}`).join('\n')}`,
      '',
      `TYPOGRAPHY RULES\n${direction.typography.summary}\n${direction.typography.directives.map((d) => `- ${d}`).join('\n')}`,
      '',
      `9:16 8s Canvas Loop: ${direction.canvasLoopNote}`,
      `4:5 Tracklist Card: ${direction.tracklistCardNote}`,
    ].join('\n');

    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div
      role="tabpanel"
      id="panel-blueprint"
      aria-labelledby="tab-blueprint"
      className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-rule">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-[11px] text-ink-muted tracking-[0.04em]">
            02 · Visual Production Blueprint · {direction.name}
          </p>
          <h1
            className="font-serif text-[32px] sm:text-[40px] font-normal text-ink leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Rules for light, grain, framing &amp; type
          </h1>
        </div>

        <button
          type="button"
          onClick={handleCopyBlueprint}
          className={`ag-focus self-start sm:self-end h-9 px-3.5 inline-flex items-center gap-2 text-[12px] font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
            copied
              ? 'bg-accent text-[var(--ag-accent-ink)] border-accent'
              : 'bg-surface text-ink border-rule hover:border-rule-strong'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Blueprint copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy blueprint</span>
            </>
          )}
        </button>
      </div>

      {/* Reference Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 pb-6 border-b border-rule">
        <div className="space-y-1">
          <span className="block font-mono text-[11px] text-ink-muted">
            Film Reference
          </span>
          <p className="text-[13px] font-medium text-ink">
            {direction.filmStock}
          </p>
        </div>
        <div className="space-y-1">
          <span className="block font-mono text-[11px] text-ink-muted">
            Lens Selection
          </span>
          <p className="text-[13px] font-medium text-ink">
            {direction.lensSpec}
          </p>
        </div>
        <div className="space-y-1">
          <span className="block font-mono text-[11px] text-ink-muted">
            Negative Space
          </span>
          <p className="text-[13px] font-medium text-ink tabular-nums">
            45%+ uninterrupted
          </p>
        </div>
        <div className="space-y-1">
          <span className="block font-mono text-[11px] text-ink-muted">
            Format Spec
          </span>
          <p className="text-[13px] font-medium text-ink">
            {formatMeta.label} · {formatMeta.trackRange}
          </p>
        </div>
      </div>

      {/* 4 Core Rules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        <RuleSection index="01" rule={direction.lighting} />
        <RuleSection index="02" rule={direction.analogTexture} />
        <RuleSection index="03" rule={direction.cameraFraming} />
        <RuleSection index="04" rule={direction.typography} />
      </div>

      {/* Secondary Deliverable Specs */}
      <section aria-labelledby="collateral-specs-heading" className="pt-2 space-y-4">
        <h2
          id="collateral-specs-heading"
          className="font-serif text-[24px] font-medium text-ink"
        >
          Companion Asset Specs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface border border-rule p-5 space-y-2">
            <span className="font-mono text-[11px] text-accent block">
              9:16 · 8s Loop
            </span>
            <h3 className="font-serif text-[20px] font-medium text-ink">
              Atmospheric Canvas
            </h3>
            <p className="text-[13px] text-ink-muted leading-relaxed">
              {direction.canvasLoopNote}
            </p>
          </div>

          <div className="bg-surface border border-rule p-5 space-y-2">
            <span className="font-mono text-[11px] text-accent block">
              4:5 · 1080 × 1350
            </span>
            <h3 className="font-serif text-[20px] font-medium text-ink">
              Tracklist Card
            </h3>
            <p className="text-[13px] text-ink-muted leading-relaxed">
              {direction.tracklistCardNote}
            </p>
          </div>

          <div className="bg-surface border border-rule p-5 space-y-2">
            <span className="font-mono text-[11px] text-accent block">
              {formatMeta.label} · Physical
            </span>
            <h3 className="font-serif text-[20px] font-medium text-ink">
              Print &amp; Cadence
            </h3>
            <p className="text-[13px] text-ink-muted leading-relaxed">
              {formatMeta.vinylNote} Suggested rollout rhythm: {formatMeta.rolloutDays}.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
