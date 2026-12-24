import type { CompositionStyle, DirectionId, DirectionPreset, ReleaseDraft } from '../types';

export const DEFAULT_DRAFT: ReleaseDraft = {
  artist: 'Kestrel & Pine',
  title: 'Saltwater Harmonics',
  format: 'EP',
  catalogId: 'AFG-014',
  anchor:
    'Distant bowed guitars dissolving into rainy harbor fog, warm cassette flutter at 4am, patient crescendo fading into quiet stillness.',
  directionId: 'nocturne-shoegaze',
  composition: 'horizon-mist',
  includeFilmGrain: true,
  includeNegativePrompt: true,
};

export const COMPOSITION_OPTIONS: {
  id: CompositionStyle;
  label: string;
  note: string;
  promptPhrase: string;
}[] = [
  {
    id: 'horizon-mist',
    label: 'Horizon Mist',
    note: 'Low horizon with vast atmospheric sky',
    promptPhrase:
      'wide low-horizon frame where nearly two-thirds of the canvas breathes as uncluttered sky or mist, solitary distant tonal ridge holding the lower third',
  },
  {
    id: 'architectural-void',
    label: 'Architectural Void',
    note: 'Geometric negative space and quiet shadow',
    promptPhrase:
      'austere architectural framing with stark vertical lines, asymmetric aperture of open air or shadow occupying at least 50% of the square plate',
  },
  {
    id: 'macro-object',
    label: 'Macro Object',
    note: 'Single tactile subject isolated in stillness',
    promptPhrase:
      'intimate off-center close study of one weathered tactile object resting against an expansive muted field with shallow depth of field and delicate falloff',
  },
  {
    id: 'silhouette-study',
    label: 'Silhouette Study',
    note: 'Receding figure or form in backlit haze',
    promptPhrase:
      'distant backlit silhouette positioned quietly on the lower rule-of-thirds intersection, enveloped in dense tonal fog and soft halation',
  },
];

export const DIRECTIONS: DirectionPreset[] = [
  {
    id: 'nocturne-shoegaze',
    name: 'Nocturne Shoegaze',
    subtitle: 'Velvet indigo, sodium mist, soft bloom',
    moodLine: 'Blurred coastal twilight held between deep obsidian shadow and muted brass glow.',
    swatches: [
      {
        role: 'Primary Void',
        name: 'Obsidian',
        hex: '#0d0e11',
        usage: '60% canvas ground, shadow wells, sleeve back panel',
      },
      {
        role: 'Tonal Shadow',
        name: 'Dusk Indigo',
        hex: '#272a36',
        usage: 'Midtone haze, fog banks, recessed layout panels',
      },
      {
        role: 'Highlight Veil',
        name: 'Silver Lavender',
        hex: '#8d8fa6',
        usage: 'Soft rim light, atmospheric mist, hairline rules',
      },
      {
        role: 'Brass Signal',
        name: 'Muted Gold',
        hex: '#c9a54b',
        usage: 'Single focal point, catalog stamp, distant lamp',
      },
    ],
    filmStock: 'CineStill 800T pushed +1 stop',
    lensSpec: '50mm f/1.4 vintage prime, slight diffusion filter',
    lighting: {
      title: 'Lighting',
      summary: 'Low-key sodium and twilight spill with generous shadow preservation.',
      directives: [
        'Anchor highlights below 85% luminance so blacks stay velvet rather than crushed.',
        'Introduce a single warm practical light (far harbor beacon, street lamp, or window slit) to echo #c9a54b.',
        'Let diffused cool ambient fill (#272a36 to #8d8fa6) carry 45%+ negative space across the upper frame.',
        'Allow subtle red-amber halation around bright specular edges without synthetic glow rings.',
      ],
    },
    analogTexture: {
      title: 'Analog Texture',
      summary: 'Organic tungsten grain, damp glass softness, and unvarnished matte stock.',
      directives: [
        'Fine-to-medium 35mm film grain concentrated naturally inside the mid-shadow indigo zones.',
        'Optical softness from condensation, rain-streaked glass, or a 1/4 black mist lens filter.',
        'Physical print finish: uncoated matte cotton sleeve (350gsm) with subtle blind deboss option.',
        'Strictly avoid digital chromatic aberration strips, plastic smoothing, or glowing neon bloom.',
      ],
    },
    cameraFraming: {
      title: 'Camera Framing',
      summary: 'Quietly off-center compositions with generous breathing room above the horizon.',
      directives: [
        'Reserve at least 45–55% uninterrupted tonal space in the upper or lateral quadrant for sleeve stillness.',
        'Shoot on tripod with long exposure (1/2s to 4s) to blur drifting tide, rain, or passing fog.',
        'Keep the hero 1:1 plate strictly text-free; crop secondary 9:16 and 4:5 assets from the master negative.',
        'Place primary focal tension on a single lower rule-of-thirds intersection.',
      ],
    },
    typography: {
      title: 'Typography Rules',
      summary: 'Hushed serif voice paired with archival catalog stamping on collateral only.',
      directives: [
        'Hero 1:1 cover plate stays 100% text-free unless releasing a physical obi strip or insert card.',
        'Display headers in Cormorant Garamond Regular (400), subtle tracking (+0.02em), never all-caps shouting.',
        'Catalog stamps, track durations, and release dates in IBM Plex Mono (tabular figures, 11–12px).',
        'UI and liner notes in Plus Jakarta Sans at 14–15px with 1.65 line height and bone ink (#f7f5f0).',
      ],
    },
    canvasLoopNote:
      'Locked-off 8-second seamless loop: slow drifting harbor mist crossing a single faint amber horizon point. Sub-pixel breathing exposure drift (±3%) mimicking projector flicker; zero cuts or camera whip.',
    tracklistCardNote:
      '4:5 portrait sleeve card built on #0d0e11 obsidian ground with generous 48px outer margin, subtle #272a36 hairline divider, Cormorant Garamond title at top-left, and IBM Plex Mono durations right-aligned in tabular figures.',
    promptStyleBlock:
      'analog 35mm fine-art photography, nocturne shoegaze album artwork aesthetic, contemplative coastal twilight mood, deeply restrained palette of obsidian #0d0e11, dusk indigo #272a36, muted silver-lavender #8d8fa6, and a single tiny distant point of warm muted gold #c9a54b',
    promptLightingBlock:
      'low-key natural twilight illumination with a single faint warm tungsten practical light source, gentle optical halation, preserved velvet shadows, diffused overcast falloff',
    promptTextureBlock:
      'shot on CineStill 800T pushed one stop, organic fine tungsten film grain, subtle lens mist softness, damp atmospheric depth, authentic uncoated matte archival print feel',
    rolloutVoice: {
      beatOneLead: 'A quiet signal before midnight.',
      beatTwoLead: 'Out now in the fog.',
      beatThreeLead: 'Best heard late, with headphones and the lights dimmed.',
    },
    previewSurface: {
      base: '#0d0e11',
      secondary: '#272a36',
      glow: '#c9a54b',
      line: '#8d8fa6',
      ink: '#f7f5f0',
      isLight: false,
    },
  },
  {
    id: 'cathedral-post-rock',
    name: 'Cathedral Post-Rock',
    subtitle: 'Slate monumentality, alabaster stone, brass line',
    moodLine: 'Echoing stone interiors and vast overcast ridges scored with slow, tectonic restraint.',
    swatches: [
      {
        role: 'Primary Void',
        name: 'Deep Slate',
        hex: '#101214',
        usage: '60% grounding shadow, architectural depth, sleeve spine',
      },
      {
        role: 'Stone Midtone',
        name: 'Basalt Grey',
        hex: '#383d42',
        usage: 'Weathered concrete, overcast cliffs, subtle surface plane',
      },
      {
        role: 'Bone Highlight',
        name: 'Parchment Stone',
        hex: '#d4d0c5',
        usage: 'Diffused skylight shafts, chalk plaster, typography',
      },
      {
        role: 'Brass Signal',
        name: 'Aged Gold',
        hex: '#c9a54b',
        usage: 'Microscopic accent, cathedral candle warmth, catalog mark',
      },
    ],
    filmStock: 'Kodak Tri-X / muted Portra 160 desaturated wash',
    lensSpec: '35mm rectilinear architectural prime at f/8',
    lighting: {
      title: 'Lighting',
      summary: 'High-angled diffused skylight sculpting monumental shadow volumes.',
      directives: [
        'Use directional overcast shafts or single clerestory window beams to carve crisp matte planes.',
        'Maintain strong tonal separation between deep slate (#101214) and alabaster stone (#d4d0c5).',
        'Reserve warm gold (#c9a54b) strictly for a subtle 2–5% reflection across dust, brass, or horizon slit.',
        'Eliminate harsh flash or multi-color studio gels entirely.',
      ],
    },
    analogTexture: {
      title: 'Analog Texture',
      summary: 'Mineral grain, raw concrete tooth, and medium-format silver gelatin clarity.',
      directives: [
        'Medium-format (120mm) silver-gelatin tonal richness with delicate tactile grain in mid-grey stone.',
        'Highlight physical weathering: hairline cracks, lichen, damp limestone, brushed iron, or creased linen.',
        'Sleeve stock recommendation: heavy 380gsm uncoated mineral grey or matte black board with foil stamp.',
        'Avoid hyper-sharpened HDR halos, glossy CGI marble, or synthetic lens flares.',
      ],
    },
    cameraFraming: {
      title: 'Camera Framing',
      summary: 'Strict architectural symmetry or monumental low-angle stillness.',
      directives: [
        'Dedicate 50%+ of the composition to open sky, blank plaster wall, or cavernous shadow volume.',
        'Keep vertical architectural lines strictly plumb (corrected perspective, rectilinear lens).',
        'Emphasize scale with tiny human, bird, or structural cues rather than busy foreground clutter.',
        'Design the 1:1 plate with zero embedded text so the geometry reads like a gallery monograph.',
      ],
    },
    typography: {
      title: 'Typography Rules',
      summary: 'Engraved editorial proportions mirroring stone inscriptions and archival plates.',
      directives: [
        'Set album and track titles in Cormorant Garamond Regular or Medium with wide air around margins.',
        'Catalog numbers and pressing codes in IBM Plex Mono, uppercase micro-stamp only inside liner metadata.',
        'Keep typographic hierarchy minimal: maximum two sizes per tracklist card.',
        'Pair Parchment Stone (#d4d0c5) ink on Deep Slate (#101214) surfaces for effortless 8:1+ contrast.',
      ],
    },
    canvasLoopNote:
      'Fixed 8-second architectural plate: dust motes or high overcast cloud layers gliding imperceptibly across a rigid stone shaft of light. Zero zoom, zero warp—only meditative atmospheric drift.',
    tracklistCardNote:
      '4:5 gallery plate layout on #101214 slate with a centered inner 1:1 margin grid, #383d42 hairline borders framing the track index, and generous bottom whitespace holding catalog ID and total runtime.',
    promptStyleBlock:
      'medium-format 120mm fine-art architectural photography, monumental post-rock album sleeve aesthetic, solemn timeless stillness, restrained palette of deep slate #101214, basalt grey #383d42, parchment stone #d4d0c5, and a subtle trace of aged gold #c9a54b',
    promptLightingBlock:
      'soft overhead cathedral skylight piercing quiet shadow volumes, rich matte tonal gradation, sculptural chiaroscuro with zero harsh glare, calm overcast luminance',
    promptTextureBlock:
      'silver-gelatin darkroom print richness, tactile limestone and raw concrete surface detail, fine mineral film grain, honest weathered imperfections, museum monograph quality',
    rolloutVoice: {
      beatOneLead: 'Built slowly over winter rooms and open stone.',
      beatTwoLead: 'The full recording is now available.',
      beatThreeLead: 'Thank you for giving these quiet minutes room to breathe.',
    },
    previewSurface: {
      base: '#101214',
      secondary: '#383d42',
      glow: '#c9a54b',
      line: '#d4d0c5',
      ink: '#d4d0c5',
      isLight: false,
    },
  },
  {
    id: 'tape-hiss-alternative',
    name: 'Tape-Hiss Alternative',
    subtitle: 'Oxblood darkroom, warm bone, reel-to-reel grain',
    moodLine: 'Intimate late-night room recordings steeped in rusted iron, tungsten lamps, and magnetic warmth.',
    swatches: [
      {
        role: 'Primary Void',
        name: 'Obsidian Ink',
        hex: '#0d0e11',
        usage: '60% deep room darkness, darkroom edge falloff',
      },
      {
        role: 'Warm Oxide',
        name: 'Darkroom Oxblood',
        hex: '#4a211d',
        usage: 'Muted crimson-brown wash, velvet shadow undertone',
      },
      {
        role: 'Paper Highlight',
        name: 'Warm Bone',
        hex: '#e8e2d5',
        usage: 'Typewriter card stock, tungsten highlight, liner text',
      },
      {
        role: 'Brass Signal',
        name: 'Foil Gold',
        hex: '#c9a54b',
        usage: 'Cassette leader hint, VU meter glow, catalog mark',
      },
    ],
    filmStock: 'Kodak Portra 400 underexposed -1 stop',
    lensSpec: '40mm compact rangefinder prime at f/2',
    lighting: {
      title: 'Lighting',
      summary: 'Amber tungsten desk-lamp pools fading quickly into oxblood shadows.',
      directives: [
        'Light subjects strictly from a single side-lamp or hallway doorway to sculpt honest room grain.',
        'Allow deep warm shadows to absorb #4a211d oxblood tones without turning saturated scarlet.',
        'Preserve cream-bone highlights (#e8e2d5) so skin, paper, or plaster stays warm and papery.',
        'Avoid sterile daylight LED balance or high-key commercial studio fills.',
      ],
    },
    analogTexture: {
      title: 'Analog Texture',
      summary: 'Tactile emulsion grain, faint dust specks, and four-track magnetic nostalgia.',
      directives: [
        'Visible authentic 35mm emulsion texture with subtle shadow warmth and gentle edge vignette.',
        'Echo physical objects: magnetic tape spools, creased contact sheets, worn timber, wool coats.',
        'Print collateral on cream recycled stock (#e8e2d5) with slightly dry ink coverage.',
        'Zero fake VHS tracking bars, exaggerated light leaks, or glitch-art distortions.',
      ],
    },
    cameraFraming: {
      title: 'Camera Framing',
      summary: 'Candid human distance with quiet observational negative space.',
      directives: [
        'Keep 45%+ of the frame in restful deep shadow (#0d0e11 / #4a211d) to balance intimate detail.',
        'Favor slightly tilted-eye-level stillness, doorway framing, or unposed tabletop compositions.',
        'Keep the hero 1:1 plate strictly free of typography, cassette borders, or faux stickers.',
        'Leave room on cropped 4:5 cards for compact monospace track credits along the bottom edge.',
      ],
    },
    typography: {
      title: 'Typography Rules',
      summary: 'Poetic serif title anchored against utilitarian tape-box monospace notes.',
      directives: [
        'Primary release titles in Cormorant Garamond (regular or subtle italic for acoustic intimacy).',
        'Use IBM Plex Mono for tape speed notes, catalog stamps, side A/B splits, and track timings.',
        'Maintain generous inner padding so text feels stamped onto a physical J-card insert.',
        'Set primary body text in Warm Bone (#e8e2d5) on dark obsidian or oxblood surfaces.',
      ],
    },
    canvasLoopNote:
      '8-second intimate loop: subtle breathing lamp shadow swaying across textured wall plaster or gentle reel-to-reel rotation in near-darkness. Organic frame-rate feel (12–18fps cadence).',
    tracklistCardNote:
      '4:5 cassette-insert homage rendered cleanly on #0d0e11 ground with thin #4a211d inner frame, subtle #c9a54b catalog mark, and balanced Side A / Side B monospace listings.',
    promptStyleBlock:
      'intimate 35mm analog rangefinder photography, tape-hiss indie alternative album cover aesthetic, late-night bedroom studio nostalgia, restrained palette of obsidian #0d0e11, muted oxblood brown #4a211d, warm bone paper #e8e2d5, and faint brass gold #c9a54b',
    promptLightingBlock:
      'warm tungsten practical side-lighting fading softly into deep oxblood-tinted shadows, natural falloff, intimate darkroom atmosphere, zero flash harshness',
    promptTextureBlock:
      'shot on Kodak Portra 400 underexposed one stop, rich organic emulsion grain, soft vintage glass character, subtle matte print texture, honest dustless stillness',
    rolloutVoice: {
      beatOneLead: 'Recorded straight to tape in quiet rooms.',
      beatTwoLead: 'Side A and B are yours today.',
      beatThreeLead: 'Notes on how this song first arrived at 2am.',
    },
    previewSurface: {
      base: '#0d0e11',
      secondary: '#4a211d',
      glow: '#c9a54b',
      line: '#e8e2d5',
      ink: '#e8e2d5',
      isLight: false,
    },
  },
  {
    id: 'analog-minimal',
    name: 'Analog Minimal',
    subtitle: 'Cotton bone paper, raw limestone, brass hairline',
    moodLine: 'Sun-bleached gallery calm built on daylight paper, delicate shadows, and crisp silence.',
    swatches: [
      {
        role: 'Paper Ground',
        name: 'Bone Cotton',
        hex: '#f7f5f0',
        usage: '60%+ daylight negative space, gallery sleeve front',
      },
      {
        role: 'Warm Sand',
        name: 'Raw Linen',
        hex: '#ddd7ca',
        usage: 'Soft architectural shadow, embossed paper planes',
      },
      {
        role: 'Graphite Text',
        name: 'Dry Umber Grey',
        hex: '#4e4b45',
        usage: 'Editorial body copy, subtle botanical or stone detail',
      },
      {
        role: 'Brass Signal',
        name: 'Burnished Ochre',
        hex: '#a6822b',
        usage: 'Single stamped catalog mark, hairline rule, dry stem',
      },
    ],
    filmStock: 'Kodak Portra 160 overexposed +1.5 stops',
    lensSpec: '80mm medium-format standard prime at f/5.6',
    lighting: {
      title: 'Lighting',
      summary: 'High-key north-facing daylight with feather-soft linear shadows.',
      directives: [
        'Bathe the frame in diffuse overcast window light so highlights settle softly into #f7f5f0 bone.',
        'Allow pale linen shadows (#ddd7ca) to define delicate relief across plaster, fabric, or paper.',
        'Keep contrast gentle and open; avoid pure #000000 blacks across daylight minimal sleeves.',
        'Let burnished ochre (#a6822b) appear solely through subtle natural warmth or single stamped ink.',
      ],
    },
    analogTexture: {
      title: 'Analog Texture',
      summary: 'Uncoated archival cotton rag fiber and barely-there fine daylight grain.',
      directives: [
        'Highlight natural paper tooth, linen weave, unglazed ceramic, or dry stone surfaces.',
        'Keep film grain exceptionally fine and tactile, visible only when viewed up close.',
        'Physical sleeve recommendation: 350gsm natural cotton rag with blind letterpress impression.',
        'Avoid sterile pure-white digital gradients, drop-shadowed mockups, or glossy reflections.',
      ],
    },
    cameraFraming: {
      title: 'Camera Framing',
      summary: 'Expansive 55–70% negative space anchoring a single quiet specimen.',
      directives: [
        'Compose with museum catalog poise: generous equal margins framing one centered or subtly offset object.',
        'Emphasize tactile silhouettes (branch shadow, brass tuning peg, plaster fold, shoreline stone).',
        'Leave the 1:1 cover plate strictly free of embedded type, stickers, or border frames.',
        'Preserve airy perimeter silence when adapting to 9:16 vertical canvas and 4:5 track cards.',
      ],
    },
    typography: {
      title: 'Typography Rules',
      summary: 'Fine letterpress serif paired with crisp archival cataloging.',
      directives: [
        'Set primary headlines in Cormorant Garamond Regular with understated tracking and zero bold shouting.',
        'Set catalog stamps and runtimes in IBM Plex Mono in dry umber grey (#4e4b45).',
        'Separate track rows strictly with quiet 1px #ddd7ca hairlines rather than filled boxes.',
        'Reserve Burnished Ochre (#a6822b) strictly for a single interactive accent or stamp mark.',
      ],
    },
    canvasLoopNote:
      '8-second daylight stillness: a soft botanical or window-frame shadow shifting millimeters across raw plaster wall in pale morning breeze. Calm, seamless, almost imperceptible motion.',
    tracklistCardNote:
      '4:5 archival sheet on #f7f5f0 bone ground with wide 56px gallery margins, single #a6822b catalog stamp at top-right, and finely spaced tracklist separated by #ddd7ca hairline rules.',
    promptStyleBlock:
      'high-key medium-format fine-art still life photography, minimalist ambient instrumental album sleeve aesthetic, museum monograph calm, restrained palette of warm bone cotton #f7f5f0, raw linen shadow #ddd7ca, dry umber grey #4e4b45, and a tiny touch of burnished ochre #a6822b',
    promptLightingBlock:
      'soft north-facing overcast window daylight, feather-soft linear shadows, airy luminous midtones, gentle low contrast, serene gallery atmosphere',
    promptTextureBlock:
      'shot on Kodak Portra 160 overexposed one and a half stops, ultra-fine organic film grain, uncoated cotton rag paper and unglazed plaster tactile grain, pristine minimalist restraint',
    rolloutVoice: {
      beatOneLead: 'A small collection of daylight sketches.',
      beatTwoLead: 'Now resting quietly wherever you listen.',
      beatThreeLead: 'Liner notes, room acoustics, and the silence between tracks.',
    },
    previewSurface: {
      base: '#f7f5f0',
      secondary: '#ddd7ca',
      glow: '#a6822b',
      line: '#4e4b45',
      ink: '#121316',
      isLight: true,
    },
  },
];

export const DIRECTION_MAP: Record<DirectionId, DirectionPreset> = DIRECTIONS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<DirectionId, DirectionPreset>
);
