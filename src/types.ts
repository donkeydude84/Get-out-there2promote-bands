export type ThemeMode = 'dark' | 'light';

export type TabId = 'direction' | 'blueprint' | 'artwork' | 'export';

export type ReleaseFormat = 'Single' | 'EP' | 'LP';

export type DirectionId =
  | 'nocturne-shoegaze'
  | 'cathedral-post-rock'
  | 'tape-hiss-alternative'
  | 'analog-minimal';

export type CompositionStyle =
  | 'architectural-void'
  | 'horizon-mist'
  | 'macro-object'
  | 'silhouette-study';

export interface Swatch {
  role: string;
  name: string;
  hex: string;
  usage: string;
}

export interface BlueprintRule {
  title: string;
  summary: string;
  directives: string[];
}

export interface DirectionPreset {
  id: DirectionId;
  name: string;
  subtitle: string;
  moodLine: string;
  swatches: [Swatch, Swatch, Swatch, Swatch];
  filmStock: string;
  lensSpec: string;
  lighting: BlueprintRule;
  analogTexture: BlueprintRule;
  cameraFraming: BlueprintRule;
  typography: BlueprintRule;
  canvasLoopNote: string;
  tracklistCardNote: string;
  promptStyleBlock: string;
  promptLightingBlock: string;
  promptTextureBlock: string;
  rolloutVoice: {
    beatOneLead: string;
    beatTwoLead: string;
    beatThreeLead: string;
  };
  previewSurface: {
    base: string;
    secondary: string;
    glow: string;
    line: string;
    ink: string;
    isLight: boolean;
  };
}

export interface ReleaseDraft {
  artist: string;
  title: string;
  format: ReleaseFormat;
  catalogId: string;
  anchor: string;
  directionId: DirectionId;
  composition: CompositionStyle;
  includeFilmGrain: boolean;
  includeNegativePrompt: boolean;
}
