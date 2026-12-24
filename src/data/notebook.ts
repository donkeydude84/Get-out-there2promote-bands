import type { DirectionPreset, ReleaseDraft } from '../types';

export interface NotebookSourceCard {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  body: string;
  copyText: string;
}

export function buildNotebookSources(
  draft: ReleaseDraft,
  direction: DirectionPreset
): NotebookSourceCard[] {
  const artist = draft.artist.trim() || '[Artist / Project]';
  const title = draft.title.trim() || '[Release Title]';
  const catalogId = draft.catalogId.trim() || 'AFG-000';
  const anchor =
    draft.anchor.trim() ||
    'Atmospheric instrumental mood anchored in acoustic space, patient dynamics, and tactile silence.';

  const aestheticBible = `AFTERGLOW AESTHETIC BIBLE

Core Principles:
- Tactile Analog-First: Favor real film emulsion grain, uncoated cotton/mineral paper, diffused natural light, and physical imperfection over glossy digital rendering.
- 45%+ Negative Space: Every primary plate, card, and motion canvas breathes. Restful void carries equal emotional weight to the focal subject.
- Zero Neon AI Clichés: Strictly exclude cyberpunk magenta/cyan glow, hyper-saturated gradients, chrome liquid blobs, floating glass spheres, lens-flare glitter, or faux retro scanlines.
- Obsidian / Bone / Gold System: Ground compositions in matte dark obsidian (#0d0e11) or warm bone paper (#f7f5f0), structure secondary tones with quiet desaturated shadows, and budget muted gold (#c9a54b dark / #a6822b light) to a single restrained signal accent.

Active Direction: ${direction.name}
Palette: ${direction.swatches.map((s) => `${s.name} (${s.hex})`).join(' · ')}
Typography Pairing: Cormorant Garamond (editorial serif) + IBM Plex Mono (catalog stamps) + Plus Jakarta Sans (UI & liner copy).`;

  const releaseKitSchema = `AFTERGLOW RELEASE KIT SCHEMA (${catalogId})

1. 1:1 Hero Cover Plate (3000 x 3000 px)
   - Strictly text-free fine-art photographic or tactile plate.
   - Minimum 45% negative space for quiet monograph poise.
   - Color-graded to the ${direction.name} 4-swatch palette.

2. 9:16 8s Atmospheric Canvas Loop (1080 x 1920 px, MP4/MOV)
   - Seamless 8-second locked-off loop derived from the hero plate's visual world.
   - Imperceptible motion only (mist drift, shadow creep, grain flicker).
   - Zero cuts, zero zoom jumps, zero embedded text or lyric overlays.

3. 4:5 Tracklist Card (1080 x 1350 px)
   - Editorial print-inspired track index with generous outer margins.
   - Cormorant Garamond release header, IBM Plex Mono tabular durations.
   - Hairline dividers only; no rounded pills or heavy drop shadows.

4. 3-Beat Rollout Copy
   - Beat 1 (Tease): Quiet visual signal 5–7 days prior to release.
   - Beat 2 (Release Day): Concise, unhurried announcement with listening link placeholder.
   - Beat 3 (Reflection): Personal liner-note post inviting deep listening and sharing context.`;

  const masterDirectorPrompt = `You are the Creative Director for AFTERGLOW Studio, guiding an independent musician through a cohesive, gallery-grade release kit.

PROJECT CONTEXT
- Artist / Project: ${artist}
- Release Title: ${title}
- Format: ${draft.format}
- Catalog ID: ${catalogId}
- Aesthetic Direction: ${direction.name} (${direction.swatches.map((s) => s.hex).join(', ')})
- Sonic & Emotional Anchor: ${anchor}

NON-NEGOTIABLE RULES
1. Tactile analog-first craft. Emulate ${direction.filmStock} on a ${direction.lensSpec}.
2. Reserve at least 45% uninterrupted negative space in every composition.
3. Zero neon AI clichés, zero glowing cyberpunk hues, zero glossy 3D plastic renders.
4. Keep the 1:1 Hero Cover Plate 100% text-free. Reserve typography exclusively for 4:5 tracklist cards, obi strips, and liner inserts.
5. Maintain an obsidian/bone/gold editorial restraint using Cormorant Garamond, IBM Plex Mono, and Plus Jakarta Sans.

DELIVERABLES TO REVIEW & REFINE
1. 1:1 Hero Cover Plate art direction and shot list.
2. 9:16 8-second Atmospheric Canvas Loop motion brief.
3. 4:5 Tracklist Card typographic grid specification.
4. 3-Beat Rollout Copy written in a quiet, human, unhurried voice (never hype or sales clichés).

Respond with calm, precise creative direction notes ready for production.`;

  return [
    {
      id: 'aesthetic-bible',
      index: '01',
      title: 'Aesthetic Bible',
      subtitle: 'Tactile analog-first · 45%+ negative space',
      body: 'Zero neon AI clichés. Grounded in the obsidian, bone, and muted gold visual system with organic emulsion grain.',
      copyText: aestheticBible,
    },
    {
      id: 'release-kit-schema',
      index: '02',
      title: 'Release Kit Schema',
      subtitle: '1:1 Plate · 9:16 Loop · 4:5 Card · 3-Beat Copy',
      body: 'Standard four-deliverable architecture covering streaming cover, looping canvas, editorial tracklist card, and rollout copy.',
      copyText: releaseKitSchema,
    },
    {
      id: 'master-prompt',
      index: '03',
      title: 'Master Creative Director Prompt',
      subtitle: `Tailored to ${catalogId} · ${direction.name}`,
      body: 'Complete creative director brief pre-bound with your current release metadata, direction palette, and analog guardrails.',
      copyText: masterDirectorPrompt,
    },
  ];
}
