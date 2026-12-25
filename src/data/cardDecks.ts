import type {
  CardCategory,
  PresetDeckId,
  StrategyCard,
  StrategyIconId,
} from '../types/print';

export interface PresetDeckMeta {
  id: PresetDeckId;
  label: string;
  shortLabel: string;
  defaultTitle: string;
  summary: string;
  cards: StrategyCard[];
}

export interface IconOption {
  id: StrategyIconId;
  label: string;
}

export const CATEGORY_LABELS: Record<CardCategory, string> = {
  breathing: 'Breathing',
  grounding: 'Grounding',
  movement: 'Movement',
  comfort: 'Self-Soothing',
  mindset: 'Mindset',
  custom: 'Custom',
};

export const ICON_OPTIONS: IconOption[] = [
  { id: 'star-breath', label: 'Star Breath' },
  { id: 'butterfly', label: 'Butterfly' },
  { id: 'balloon', label: 'Balloon' },
  { id: 'lion', label: 'Lion' },
  { id: 'rainbow', label: 'Rainbow' },
  { id: 'heart-hand', label: 'Heart' },
  { id: 'turtle', label: 'Turtle' },
  { id: 'cozy-corner', label: 'Cozy Seat' },
  { id: 'water-glass', label: 'Cool Water' },
  { id: 'five-colors', label: 'Five Colors' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'flower-candle', label: 'Flower & Candle' },
  { id: 'footprints', label: 'Grounding Feet' },
  { id: 'safe-house', label: 'Safe Place' },
  { id: 'teddy', label: 'Soft Toy' },
  { id: 'fingers-count', label: 'Count Fingers' },
  { id: 'jumping-star', label: 'Movement' },
  { id: 'helping-hands', label: 'Helping Hand' },
  { id: 'box-breath', label: 'Box Breath' },
  { id: 'headphones', label: 'Music Shift' },
  { id: 'journal', label: 'Journal' },
  { id: 'sun-nature', label: 'Step Outside' },
  { id: 'ocean-wave', label: 'Ocean Wave' },
  { id: 'thought-bubble', label: 'Reframe' },
];

export const VALID_ICON_IDS = new Set<StrategyIconId>(
  ICON_OPTIONS.map((item) => item.id)
);

export const VALID_CATEGORIES = new Set<CardCategory>(
  Object.keys(CATEGORY_LABELS) as CardCategory[]
);

export const ACCENT_SWATCH_LABELS = [
  { index: 0, label: 'Lavender', dotClass: 'bg-[#B295D4]' },
  { index: 1, label: 'Sage', dotClass: 'bg-[#9BC596]' },
  { index: 2, label: 'Peach', dotClass: 'bg-[#EEB282]' },
  { index: 3, label: 'Rose', dotClass: 'bg-[#EE9BA4]' },
  { index: 4, label: 'Sky', dotClass: 'bg-[#86BDE2]' },
] as const;

const KIDS_CALMING_CARDS: StrategyCard[] = [
  {
    id: 'kids-star-breathing',
    title: 'Star Breathing',
    prompt: 'Trace an imaginary star with your finger while slowly breathing in and out.',
    category: 'breathing',
    iconId: 'star-breath',
    colorIndex: 4,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'kids-butterfly-tap',
    title: 'Butterfly Tap',
    prompt: 'Cross your arms gently and tap left then right until your body feels calmer.',
    category: 'comfort',
    iconId: 'butterfly',
    colorIndex: 0,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'kids-balloon-breathing',
    title: 'Balloon Breathing',
    prompt: 'Pretend your belly is a balloon, fill it slowly with air, then let it out softly.',
    category: 'breathing',
    iconId: 'balloon',
    colorIndex: 3,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'kids-cool-water-reset',
    title: 'Cool Water Reset',
    prompt: 'Take a slow sip of cool water and notice how refreshing it feels.',
    category: 'grounding',
    iconId: 'water-glass',
    colorIndex: 1,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'kids-rainbow-countdown',
    title: 'Rainbow Countdown',
    prompt: 'Take a steady deep breath in and count slowly down from 5 to 1.',
    category: 'grounding',
    iconId: 'rainbow',
    colorIndex: 2,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'kids-hand-on-heart',
    title: 'Hand on Heart',
    prompt: 'Place one hand gently over your heart and notice your steady heartbeat.',
    category: 'comfort',
    iconId: 'heart-hand',
    colorIndex: 3,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'kids-turtle-time',
    title: 'Turtle Time',
    prompt: 'Tuck your shoulders in like a turtle and take three quiet, cozy breaths.',
    category: 'comfort',
    iconId: 'turtle',
    colorIndex: 2,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'kids-cozy-corner',
    title: 'Cozy Corner',
    prompt: 'Find a comfortable, quiet space where your body and mind can relax.',
    category: 'comfort',
    iconId: 'cozy-corner',
    colorIndex: 0,
    enabled: true,
    isBlank: false,
  },
];

const TEEN_COPING_CARDS: StrategyCard[] = [
  {
    id: 'teen-box-breathing',
    title: 'Box Breathing',
    prompt: 'Inhale for 4 seconds, hold for 4, exhale for 4, and pause for 4 to reset.',
    category: 'breathing',
    iconId: 'box-breath',
    colorIndex: 4,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'teen-54321-grounding',
    title: '5-4-3-2-1 Grounding',
    prompt: 'Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, and 1 you taste.',
    category: 'grounding',
    iconId: 'fingers-count',
    colorIndex: 1,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'teen-cold-water-tipp',
    title: 'Cold Water Reset',
    prompt: 'Splash cool water on your face or hold a cold glass to calm your nervous system.',
    category: 'grounding',
    iconId: 'water-glass',
    colorIndex: 4,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'teen-brain-dump',
    title: 'Brain Dump Journal',
    prompt: 'Write down every racing thought for two minutes without judging or editing.',
    category: 'mindset',
    iconId: 'journal',
    colorIndex: 2,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'teen-reframe-thought',
    title: 'Reframe the Thought',
    prompt: 'Ask yourself: What is one kinder, more realistic way to view this moment?',
    category: 'mindset',
    iconId: 'thought-bubble',
    colorIndex: 0,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'teen-music-shift',
    title: 'Music Reset',
    prompt: 'Put on one calming or uplifting track and focus only on the rhythm and instruments.',
    category: 'comfort',
    iconId: 'headphones',
    colorIndex: 3,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'teen-step-outside',
    title: 'Step Outside',
    prompt: 'Walk outdoors for three minutes and notice the air temperature, sky, and sounds.',
    category: 'movement',
    iconId: 'sun-nature',
    colorIndex: 1,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'teen-trusted-ally',
    title: 'Reach Out for Support',
    prompt: 'Message or talk to one trusted friend, family member, or counselor in one sentence.',
    category: 'comfort',
    iconId: 'helping-hands',
    colorIndex: 0,
    enabled: true,
    isBlank: false,
  },
];

const MINDFULNESS_SET_CARDS: StrategyCard[] = [
  {
    id: 'mind-cloud-watching',
    title: 'Cloud Watching',
    prompt: 'Look toward the sky and imagine your worries floating gently past like clouds.',
    category: 'mindset',
    iconId: 'cloud',
    colorIndex: 4,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'mind-five-colors',
    title: 'Name Five Colors',
    prompt: 'Look slowly around the room and silently name five different colors you spot.',
    category: 'grounding',
    iconId: 'five-colors',
    colorIndex: 0,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'mind-grounding-feet',
    title: 'Grounding Feet',
    prompt: 'Press both feet firmly into the floor and notice how steady and supported you feel.',
    category: 'grounding',
    iconId: 'footprints',
    colorIndex: 1,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'mind-ocean-breathing',
    title: 'Ocean Breathing',
    prompt: 'Breathe in as the wave rises and exhale slowly with a soft ocean hush sound.',
    category: 'breathing',
    iconId: 'ocean-wave',
    colorIndex: 4,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'mind-flower-candle',
    title: 'Flower & Candle',
    prompt: 'Inhale gently like smelling a fresh flower, then exhale slowly to flicker a candle.',
    category: 'breathing',
    iconId: 'flower-candle',
    colorIndex: 2,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'mind-safe-place',
    title: 'Safe Place Anchor',
    prompt: 'Close your eyes and picture a peaceful place where you feel calm, safe, and cared for.',
    category: 'comfort',
    iconId: 'safe-house',
    colorIndex: 3,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'mind-hand-on-heart',
    title: 'Heartbeat Check-In',
    prompt: 'Rest your palm over your chest and notice three slow breaths without rushing.',
    category: 'comfort',
    iconId: 'heart-hand',
    colorIndex: 3,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'mind-nature-detective',
    title: 'Nature Detective',
    prompt: 'Find three natural details nearby—a leaf, shadow, texture, or beam of light.',
    category: 'grounding',
    iconId: 'sun-nature',
    colorIndex: 1,
    enabled: true,
    isBlank: false,
  },
];

const THERAPY_BUNDLE_CARDS: StrategyCard[] = [
  {
    id: 'bundle-star-breathing',
    title: 'Star Breathing',
    prompt: 'Trace an imaginary star with your finger while slowly breathing in and out.',
    category: 'breathing',
    iconId: 'star-breath',
    colorIndex: 4,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'bundle-lion-breath',
    title: 'Lion Breath',
    prompt: 'Take a deep breath in through your nose and exhale with a big, releasing sigh.',
    category: 'breathing',
    iconId: 'lion',
    colorIndex: 0,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'bundle-jumping-jacks',
    title: 'Shake & Jump Reset',
    prompt: 'Do ten gentle jumping jacks or shake out your arms to release pent-up energy.',
    category: 'movement',
    iconId: 'jumping-star',
    colorIndex: 1,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'bundle-butterfly-tap',
    title: 'Butterfly Tap',
    prompt: 'Tap left and right across your shoulders slowly until your breathing settles.',
    category: 'comfort',
    iconId: 'butterfly',
    colorIndex: 0,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'bundle-grounding-feet',
    title: 'Grounding Feet',
    prompt: 'Press both feet firmly into the floor and notice how steady and supported you feel.',
    category: 'grounding',
    iconId: 'footprints',
    colorIndex: 1,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'bundle-safe-place',
    title: 'Safe Place',
    prompt: 'Imagine a peaceful place where you feel safe, comfortable, and supported.',
    category: 'comfort',
    iconId: 'safe-house',
    colorIndex: 3,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'bundle-hug-soft-toy',
    title: 'Comfort Squeeze',
    prompt: 'Hug a pillow, soft toy, or wrap a cozy blanket tightly around your shoulders.',
    category: 'comfort',
    iconId: 'teddy',
    colorIndex: 3,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'bundle-count-fingers',
    title: 'Count Your Fingers',
    prompt: 'Touch each finger slowly to your thumb one at a time while counting from 1 to 10.',
    category: 'grounding',
    iconId: 'fingers-count',
    colorIndex: 1,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'bundle-box-breathing',
    title: 'Box Breathing',
    prompt: 'Breathe in for 4, hold for 4, breathe out for 4, and pause for 4 steady counts.',
    category: 'breathing',
    iconId: 'box-breath',
    colorIndex: 4,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'bundle-helping-hand',
    title: 'Helping Hand',
    prompt: 'Choose one trusted person nearby and ask for the support you need in one sentence.',
    category: 'comfort',
    iconId: 'helping-hands',
    colorIndex: 0,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'bundle-thought-reframe',
    title: 'Kind Self-Talk',
    prompt: 'Speak to yourself the way you would encourage a good friend having a hard day.',
    category: 'mindset',
    iconId: 'thought-bubble',
    colorIndex: 2,
    enabled: true,
    isBlank: false,
  },
  {
    id: 'bundle-write-your-own',
    title: 'My Own Calming Idea',
    prompt: '',
    category: 'custom',
    iconId: 'journal',
    colorIndex: 2,
    enabled: true,
    isBlank: true,
  },
];

export const PRESET_DECKS: PresetDeckMeta[] = [
  {
    id: 'kids-calming',
    label: 'Kids Calming',
    shortLabel: 'Kids',
    defaultTitle: 'Calming Strategy Cards for Kids',
    summary: '8 playful breathing & calm-corner cards',
    cards: KIDS_CALMING_CARDS,
  },
  {
    id: 'teen-coping',
    label: 'Teen Coping',
    shortLabel: 'Teens',
    defaultTitle: 'Coping Skill Cards for Teens',
    summary: '8 grounded DBT & CBT reset skills',
    cards: TEEN_COPING_CARDS,
  },
  {
    id: 'mindfulness-set',
    label: 'Mindfulness Set',
    shortLabel: 'Mindful',
    defaultTitle: 'Mindfulness & Grounding Card Set',
    summary: '8 sensory awareness & breath anchors',
    cards: MINDFULNESS_SET_CARDS,
  },
  {
    id: 'therapy-bundle',
    label: 'Therapy Bundle',
    shortLabel: 'Bundle',
    defaultTitle: 'Emotion Regulation Therapy Card Bundle',
    summary: '12 all-ages counseling & blank cards',
    cards: THERAPY_BUNDLE_CARDS,
  },
];

export const VALID_PRESET_IDS = new Set<PresetDeckId>(
  PRESET_DECKS.map((deck) => deck.id)
);

export function clonePresetCards(presetId: PresetDeckId): StrategyCard[] {
  const deck =
    PRESET_DECKS.find((item) => item.id === presetId) ?? PRESET_DECKS[0];
  return deck.cards.map((card) => ({ ...card }));
}

export function getPresetMeta(presetId: PresetDeckId): PresetDeckMeta {
  return PRESET_DECKS.find((item) => item.id === presetId) ?? PRESET_DECKS[0];
}

export function createCustomStrategyCard(
  index: number,
  isBlank: boolean
): StrategyCard {
  const uid = `custom-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;
  if (isBlank) {
    return {
      id: uid,
      title: 'My Calming Strategy',
      prompt: '',
      category: 'custom',
      iconId: 'journal',
      colorIndex: index % 5,
      enabled: true,
      isBlank: true,
    };
  }
  return {
    id: uid,
    title: 'Deep Belly Breath',
    prompt: 'Breathe in slowly through your nose, pause, and let your shoulders drop as you exhale.',
    category: 'breathing',
    iconId: 'star-breath',
    colorIndex: index % 5,
    enabled: true,
    isBlank: false,
  };
}
