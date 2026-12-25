export type PaperSize = 'letter' | 'a4';

export interface PaperConfig {
  id: PaperSize;
  shortLabel: string;
  label: string;
  widthPt: number;
  heightPt: number;
  marginPt: number;
}

export type ThemeId =
  | 'ink-saver'
  | 'pastel-calm'
  | 'warm-boho'
  | 'teen-minimal';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  isPro: boolean;
  swatchClasses: [string, string, string];
}

export type GridMode = '2x2' | '3x3';

export type PresetDeckId =
  | 'kids-calming'
  | 'teen-coping'
  | 'mindfulness-set'
  | 'therapy-bundle';

export type CardCategory =
  | 'breathing'
  | 'grounding'
  | 'movement'
  | 'comfort'
  | 'mindset'
  | 'custom';

export type StrategyIconId =
  | 'star-breath'
  | 'butterfly'
  | 'balloon'
  | 'lion'
  | 'rainbow'
  | 'heart-hand'
  | 'turtle'
  | 'cozy-corner'
  | 'water-glass'
  | 'five-colors'
  | 'cloud'
  | 'flower-candle'
  | 'footprints'
  | 'safe-house'
  | 'teddy'
  | 'fingers-count'
  | 'jumping-star'
  | 'helping-hands'
  | 'box-breath'
  | 'headphones'
  | 'journal'
  | 'sun-nature'
  | 'ocean-wave'
  | 'thought-bubble';

export interface StrategyCard {
  id: string;
  title: string;
  prompt: string;
  category: CardCategory;
  iconId: StrategyIconId;
  colorIndex: number;
  enabled: boolean;
  isBlank: boolean;
}

export interface CardMakerFormState extends Record<string, unknown> {
  deckTitle: string;
  activePresetId: PresetDeckId;
  gridMode: GridMode;
  showCutLines: boolean;
  showHolePunch: boolean;
  showCategoryLabel: boolean;
  cards: StrategyCard[];
  paperSize: PaperSize;
  themeId: ThemeId;
}

export type HostTier = 'free' | 'pro';

export interface HostContext {
  tier: HostTier;
  remainingQuota: number;
}

export interface ExportMeta {
  pageSize: PaperSize;
  widthPt: number;
  heightPt: number;
  filename: string;
  isProTheme: boolean;
  requestId?: string;
}

export interface ExportPayload extends ExportMeta {
  requestId: string;
  svgs: string[];
}

export type ExportMode = 'ios' | 'android' | 'iframe' | 'standalone';

export interface ExportResult {
  mode: ExportMode;
  requestId: string;
  pageCount: number;
  totalBytes: number;
  payload: ExportPayload;
}

export type ExportCompleteStatus = 'success' | 'error' | 'cancelled';

export interface ExportCompleteEvent {
  requestId?: string;
  status: ExportCompleteStatus;
  message?: string;
}

export interface ToastNotice {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'error';
}
