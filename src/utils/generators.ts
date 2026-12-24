import { COMPOSITION_OPTIONS } from '../data/directions';
import type { DirectionPreset, ReleaseDraft } from '../types';

export function hexToRgb(hex: string): string {
  const clean = hex.replace('#', '').trim();
  if (clean.length !== 6) return '0, 0, 0';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return '0, 0, 0';
  return `${r}, ${g}, ${b}`;
}

export function relativeLuminance(hex: string): number {
  const clean = hex.replace('#', '').trim();
  if (clean.length !== 6) return 0;
  const channels = [0, 2, 4].map((idx) => {
    const c = parseInt(clean.slice(idx, idx + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

export function contrastLabel(hexA: string, hexB: string): string {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  return `${ratio.toFixed(1)}:1`;
}

export function getFormatContext(format: ReleaseDraft['format']): {
  label: string;
  trackRange: string;
  rolloutDays: string;
  vinylNote: string;
} {
  switch (format) {
    case 'Single':
      return {
        label: 'Single',
        trackRange: '1–2 tracks',
        rolloutDays: '7-day quiet lead',
        vinylNote: 'Digital sleeve master (3000px) + optional 7" postcard insert.',
      };
    case 'EP':
      return {
        label: 'EP',
        trackRange: '4–6 tracks',
        rolloutDays: '14-day two-part lead',
        vinylNote: '12" gatefold or 10" uncoated cotton sleeve + printed liner card.',
      };
    case 'LP':
      return {
        label: 'LP',
        trackRange: '8–12 tracks',
        rolloutDays: '28-day full archival cycle',
        vinylNote: '180g matte board LP jacket, Side A/B obi strip, and 8-page lyric/note monograph.',
      };
  }
}

export function buildHeroCoverPrompt(
  draft: ReleaseDraft,
  direction: DirectionPreset
): { positive: string; negative: string; full: string } {
  const anchor =
    draft.anchor.trim() ||
    'distant acoustic atmosphere, quiet nocturnal stillness, overcast organic texture fading into silence';
  const composition =
    COMPOSITION_OPTIONS.find((c) => c.id === draft.composition) || COMPOSITION_OPTIONS[0];
  const grainClause = draft.includeFilmGrain
    ? `, ${direction.promptTextureBlock}, visible tactile matte surface grain and organic emulsion softness`
    : ', clean medium-format tonal smoothness with restrained uncoated matte character';

  const positive = [
    `Square 1:1 fine-art album cover plate evoking the mood of "${anchor}"`,
    composition.promptPhrase,
    direction.promptStyleBlock,
    direction.promptLightingBlock + grainClause,
    `strictly composed with at least 45% serene uninterrupted negative space`,
    `shot on a ${direction.lensSpec}`,
    `no text, no typography, no letters, no watermark, no border frame, no logo --ar 1:1`,
  ].join('. ');

  const negative = [
    'text',
    'typography',
    'letters',
    'watermark',
    'logo',
    'neon lights',
    'cyberpunk glow',
    'hyper-saturated magenta or cyan',
    'glossy 3D render',
    'plastic skin or wax texture',
    'lens flare glitter',
    'crowded foreground',
    'HDR halos',
    'AI digital sheen',
    'vinyl mockup frame',
    'border margin',
  ].join(', ');

  const full = draft.includeNegativePrompt
    ? `${positive}\n\nNegative prompt: ${negative}`
    : positive;

  return { positive, negative, full };
}

export function buildCanvasLoopPrompt(
  draft: ReleaseDraft,
  direction: DirectionPreset
): string {
  const anchor =
    draft.anchor.trim() || 'quiet atmospheric stillness dissolving into slow overcast light';
  return `Vertical 9:16 8-second seamless ambient video loop matching the hero cover world (${direction.name}). Subject mood: ${anchor}. ${direction.canvasLoopNote} Palette anchored in ${direction.swatches.map((s) => s.hex).join(', ')}. 100% text-free, locked tripod, natural grain, no transitions --ar 9:16`;
}

export function buildRolloutCopy(
  draft: ReleaseDraft,
  direction: DirectionPreset
): { beat: string; timing: string; copy: string }[] {
  const artist = draft.artist.trim() || 'Untitled Project';
  const title = draft.title.trim() || 'Untitled Release';
  const catalogId = draft.catalogId.trim() || 'AFG-000';
  const formatLower = draft.format === 'Single' ? 'single' : draft.format;
  const anchorSnippet = draft.anchor.trim()
    ? draft.anchor.trim().replace(/\.$/, '')
    : 'slow textures and room resonance left unhurried';

  return [
    {
      beat: 'Beat 1 · Tease',
      timing: draft.format === 'LP' ? 'T-14 Days' : 'T-5 Days',
      copy: `${direction.rolloutVoice.beatOneLead} "${title}" — a new ${formatLower} from ${artist}. ${catalogId}.`,
    },
    {
      beat: 'Beat 2 · Release Day',
      timing: 'Day 0',
      copy: `${direction.rolloutVoice.beatTwoLead} "${title}" (${formatLower}, ${catalogId}) is now available everywhere you listen. ${anchorSnippet}.`,
    },
    {
      beat: 'Beat 3 · Reflection',
      timing: 'Day +7',
      copy: `${direction.rolloutVoice.beatThreeLead} When putting "${title}" together, everything came back to ${anchorSnippet.toLowerCase()}. Thank you for listening quietly with ${artist}.`,
    },
  ];
}

export function buildMarkdownReleaseKit(
  draft: ReleaseDraft,
  direction: DirectionPreset
): string {
  const artist = draft.artist.trim() || 'Untitled Project';
  const title = draft.title.trim() || 'Untitled Release';
  const catalogId = draft.catalogId.trim() || 'AFG-000';
  const anchor =
    draft.anchor.trim() ||
    'Atmospheric instrumental mood anchored in acoustic space, patient dynamics, and tactile silence.';
  const formatMeta = getFormatContext(draft.format);
  const heroPrompt = buildHeroCoverPrompt(draft, direction);
  const canvasPrompt = buildCanvasLoopPrompt(draft, direction);
  const rollout = buildRolloutCopy(draft, direction);
  const composition =
    COMPOSITION_OPTIONS.find((c) => c.id === draft.composition) || COMPOSITION_OPTIONS[0];

  const swatchRows = direction.swatches
    .map(
      (s) =>
        `| ${s.role} | ${s.name} | \`${s.hex}\` | rgb(${hexToRgb(s.hex)}) | ${s.usage} |`
    )
    .join('\n');

  const bulletList = (items: string[]) => items.map((line) => `- ${line}`).join('\n');

  const rolloutBlock = rollout
    .map((r) => `### ${r.beat} (${r.timing})\n> ${r.copy}`)
    .join('\n\n');

  return `# ${title} — Release Kit Architecture

- **Artist / Project:** ${artist}
- **Format:** ${formatMeta.label} (${formatMeta.trackRange})
- **Catalog ID:** \`${catalogId}\`
- **Visual Direction:** ${direction.name} — *${direction.subtitle}*
- **Film & Lens Reference:** ${direction.filmStock} · ${direction.lensSpec}
- **Composition Bias:** ${composition.label}
- **Rollout Cadence:** ${formatMeta.rolloutDays}

> **Sonic & Emotional Anchor**  
> ${anchor}

---

## 01. Color System & Swatches

| Role | Name | Hex | RGB | Application |
| :--- | :--- | :--- | :--- | :--- |
${swatchRows}

*Guardrail:* Maintain 45%+ negative space across all primary plates. Keep the muted gold accent strictly restrained to a single focal signal or catalog stamp.

---

## 02. Visual Production Blueprint

### Lighting
${direction.lighting.summary}
${bulletList(direction.lighting.directives)}

### Analog Texture
${direction.analogTexture.summary}
${bulletList(direction.analogTexture.directives)}

### Camera Framing
${direction.cameraFraming.summary}
${bulletList(direction.cameraFraming.directives)}

### Typography Rules
${direction.typography.summary}
${bulletList(direction.typography.directives)}

### Physical & Sleeve Specification
- ${formatMeta.vinylNote}

---

## 03. 1:1 Hero Cover Master Prompt (Text-Free)

**Positive Prompt**
\`\`\`text
${heroPrompt.positive}
\`\`\`
${
  draft.includeNegativePrompt
    ? `
**Negative Prompt**
\`\`\`text
${heroPrompt.negative}
\`\`\`
`
    : ''
}
---

## 04. 9:16 Atmospheric Canvas Loop (8 Seconds)

${direction.canvasLoopNote}

**Motion Prompt**
\`\`\`text
${canvasPrompt}
\`\`\`

---

## 05. 4:5 Tracklist Card Specification

${direction.tracklistCardNote}

- **Dimensions:** 1080 × 1350 px (sRGB)
- **Header Face:** Cormorant Garamond Regular
- **Metadata & Timings:** IBM Plex Mono (tabular numerals)
- **Body & Liner Notes:** Plus Jakarta Sans
- **Structure:** Generous outer margin, hairline dividers only, zero pills or drop shadows.

---

## 06. 3-Beat Rollout Copy

${rolloutBlock}

---

## 07. Release Pre-Flight Checklist

- [ ] 1:1 Hero Cover exported at 3000 × 3000 px (JPG/PNG, sRGB, strictly text-free)
- [ ] Negative space verified at 45%+ against the ${direction.name} palette
- [ ] 9:16 Canvas Loop trimmed to seamless 8.0s (no audio, no cuts, no text)
- [ ] 4:5 Tracklist Card typeset with \`${catalogId}\` catalog stamp and tabular timings
- [ ] Metadata embedded consistently across DSPs, Bandcamp, and liner notes
- [ ] Beat 1, 2, and 3 rollout copy scheduled with calm listening links

---
*Generated locally in AFTERGLOW Studio — Release Kit Architecture · ${catalogId}*
`;
}

export function buildDownloadFilename(draft: ReleaseDraft): string {
  const cat = (draft.catalogId.trim() || 'AFG')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const title = (draft.title.trim() || 'release-kit')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
  return `${cat}-${title}-release-kit.md`;
}
