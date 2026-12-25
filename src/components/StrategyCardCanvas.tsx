import React from 'react';
import type {
  GridMode,
  HostTier,
  PaperConfig,
  StrategyCard,
  ThemeId,
  ThemeOption,
} from '../types/print';
import { CATEGORY_LABELS } from '../data/cardDecks';
import { StrategyArtwork, type ArtworkPalette } from './StrategyArtwork';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Clean black-and-white line art for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1E293B]', 'bg-[#94A3B8]'],
  },
  {
    id: 'pastel-calm',
    name: 'Pastel Calm',
    description: 'Playful cycling pastel frames & soft title banners',
    isPro: true,
    swatchClasses: ['bg-[#B396D4]', 'bg-[#9EC798]', 'bg-[#F09CA5]'],
  },
  {
    id: 'warm-boho',
    name: 'Warm Boho Sage',
    description: 'Linen card faces, muted earth tones & serif titles',
    isPro: true,
    swatchClasses: ['bg-[#FAF6F0]', 'bg-[#7D9B84]', 'bg-[#C87A5B]'],
  },
  {
    id: 'teen-minimal',
    name: 'Teen Minimal',
    description: 'Crisp editorial top-accent cards for teens & clinics',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#334155]', 'bg-[#0F766E]'],
  },
];

interface CardColorSlot {
  frame: string;
  bannerFill: string;
  bannerText: string;
  artPrimary: string;
  artSecondary: string;
  artSoftTint: string;
  artWarmAccent: string;
}

interface ThemeVisualSpec {
  pageFill: string;
  cardFill: string;
  cutLineStroke: string;
  punchStroke: string;
  headingFont: string;
  bodyFont: string;
  metaFont: string;
  bodyTextFill: string;
  mutedTextFill: string;
  isMonochrome: boolean;
  slots: CardColorSlot[];
}

const THEME_SPECS: Record<ThemeId, ThemeVisualSpec> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    cutLineStroke: '#94A3B8',
    punchStroke: '#64748B',
    headingFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    bodyTextFill: '#1F2937',
    mutedTextFill: '#64748B',
    isMonochrome: true,
    slots: [
      {
        frame: '#1E293B',
        bannerFill: '#F8FAFC',
        bannerText: '#0F172A',
        artPrimary: '#F3F4F6',
        artSecondary: '#FFFFFF',
        artSoftTint: '#F8FAFC',
        artWarmAccent: '#E5E7EB',
      },
    ],
  },
  'pastel-calm': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    cutLineStroke: '#CBD5E1',
    punchStroke: '#94A3B8',
    headingFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
    bodyTextFill: '#334155',
    mutedTextFill: '#64748B',
    isMonochrome: false,
    slots: [
      {
        // Lavender
        frame: '#B396D4',
        bannerFill: '#E9DFF5',
        bannerText: '#2E233F',
        artPrimary: '#C5ACE3',
        artSecondary: '#A6CFA0',
        artSoftTint: '#F6F1FC',
        artWarmAccent: '#F6D78E',
      },
      {
        // Sage Green
        frame: '#9EC798',
        bannerFill: '#E1F0DE',
        bannerText: '#1F3522',
        artPrimary: '#AAD1A4',
        artSecondary: '#90C4E4',
        artSoftTint: '#F2F9F1',
        artWarmAccent: '#F6D58B',
      },
      {
        // Warm Peach
        frame: '#F0B688',
        bannerFill: '#FCE9D8',
        bannerText: '#3E2716',
        artPrimary: '#F3C196',
        artSecondary: '#A8CFA4',
        artSoftTint: '#FDF6EF',
        artWarmAccent: '#F7D98B',
      },
      {
        // Soft Rose
        frame: '#F09CA5',
        bannerFill: '#FCE2E5',
        bannerText: '#3E1E24',
        artPrimary: '#F3ABB3',
        artSecondary: '#B89FD8',
        artSoftTint: '#FEF3F4',
        artWarmAccent: '#F7D68C',
      },
      {
        // Sky Blue
        frame: '#8CC1E4',
        bannerFill: '#DFEFFA',
        bannerText: '#1B3145',
        artPrimary: '#9BCAEA',
        artSecondary: '#A6CFA0',
        artSoftTint: '#F1F8FD',
        artWarmAccent: '#F7D88B',
      },
    ],
  },
  'warm-boho': {
    pageFill: '#FFFFFF',
    cardFill: '#FAF6F0',
    cutLineStroke: '#CBD5E1',
    punchStroke: '#9A8C7E',
    headingFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Times", Georgia, serif',
    bodyTextFill: '#473D35',
    mutedTextFill: '#85776B',
    isMonochrome: false,
    slots: [
      {
        // Dusty Lavender Taupe
        frame: '#9D8998',
        bannerFill: '#EFE7EC',
        bannerText: '#3B2D38',
        artPrimary: '#B8A4B3',
        artSecondary: '#9AB29E',
        artSoftTint: '#F3ECE7',
        artWarmAccent: '#D9B176',
      },
      {
        // Muted Sage
        frame: '#7E9B84',
        bannerFill: '#E6EFE7',
        bannerText: '#263829',
        artPrimary: '#98B49E',
        artSecondary: '#D19A7F',
        artSoftTint: '#EFF3ED',
        artWarmAccent: '#DDB97E',
      },
      {
        // Terracotta
        frame: '#C87A5B',
        bannerFill: '#F5E4DC',
        bannerText: '#432419',
        artPrimary: '#D8967B',
        artSecondary: '#95AE9B',
        artSoftTint: '#F5ECE5',
        artWarmAccent: '#DEC087',
      },
      {
        // Dusty Rose Clay
        frame: '#C28A8A',
        bannerFill: '#F3E5E5',
        bannerText: '#402626',
        artPrimary: '#D4A5A5',
        artSecondary: '#A4B5A7',
        artSoftTint: '#F6EFEA',
        artWarmAccent: '#DEC086',
      },
      {
        // Muted Slate Blue
        frame: '#7D95A8',
        bannerFill: '#E6EEF3',
        bannerText: '#233340',
        artPrimary: '#9CB2C3',
        artSecondary: '#C99A7E',
        artSoftTint: '#EDF1F3',
        artWarmAccent: '#DFC18A',
      },
    ],
  },
  'teen-minimal': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    cutLineStroke: '#CBD5E1',
    punchStroke: '#94A3B8',
    headingFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    bodyTextFill: '#334155',
    mutedTextFill: '#64748B',
    isMonochrome: false,
    slots: [
      {
        // Deep Indigo
        frame: '#4338CA',
        bannerFill: '#EEF2FF',
        bannerText: '#1E1B4B',
        artPrimary: '#A5B4FC',
        artSecondary: '#99F6E4',
        artSoftTint: '#F5F7FF',
        artWarmAccent: '#FDE68A',
      },
      {
        // Deep Teal
        frame: '#0F766E',
        bannerFill: '#F0FDFA',
        bannerText: '#134E4A',
        artPrimary: '#99F6E4',
        artSecondary: '#CBD5E1',
        artSoftTint: '#F3FBF9',
        artWarmAccent: '#FDE68A',
      },
      {
        // Warm Slate Amber
        frame: '#B45309',
        bannerFill: '#FFFBEB',
        bannerText: '#451A03',
        artPrimary: '#FCD34D',
        artSecondary: '#CBD5E1',
        artSoftTint: '#FEFBF2',
        artWarmAccent: '#FDBA74',
      },
      {
        // Muted Berry
        frame: '#9F1239',
        bannerFill: '#FFF1F2',
        bannerText: '#4C0519',
        artPrimary: '#FDA4AF',
        artSecondary: '#CBD5E1',
        artSoftTint: '#FFF6F7',
        artWarmAccent: '#FDE68A',
      },
      {
        // Crisp Charcoal Slate
        frame: '#334155',
        bannerFill: '#F1F5F9',
        bannerText: '#0F172A',
        artPrimary: '#94A3B8',
        artSecondary: '#99F6E4',
        artSoftTint: '#F8FAFC',
        artWarmAccent: '#FDE68A',
      },
    ],
  },
};

/**
 * Deterministic word wrapper calibrated for Helvetica/Times PDF typography.
 * Keeps copy cleanly bounded within each card frame across 2x2 and 3x3 grids.
 */
function wrapTextToLines(
  text: string,
  maxLineWidthPt: number,
  fontSizePt: number,
  maxLines: number,
  isUppercase = false
): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) {
    return [];
  }
  const source = isUppercase ? cleaned.toUpperCase() : cleaned;
  const charWidthFactor = isUppercase ? 0.61 : 0.51;
  const maxCharsPerLine = Math.max(
    8,
    Math.floor(maxLineWidthPt / (fontSizePt * charWidthFactor))
  );

  const words = source.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current =
        word.length > maxCharsPerLine
          ? `${word.slice(0, maxCharsPerLine - 1)}…`
          : word;
      continue;
    }

    const candidate = `${current} ${word}`;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      lines.push(current);
      if (lines.length === maxLines) {
        break;
      }
      current =
        word.length > maxCharsPerLine
          ? `${word.slice(0, maxCharsPerLine - 1)}…`
          : word;
    }
  }

  if (lines.length < maxLines && current) {
    lines.push(current);
  }

  // Add ellipsis if input was truncated
  const consumedChars = lines.join(' ').length;
  if (consumedChars < source.length && lines.length === maxLines) {
    const lastIdx = lines.length - 1;
    const lastLine = lines[lastIdx];
    if (!lastLine.endsWith('…')) {
      lines[lastIdx] =
        lastLine.length >= maxCharsPerLine
          ? `${lastLine.slice(0, maxCharsPerLine - 1).trimEnd()}…`
          : `${lastLine.trimEnd()}…`;
    }
  }

  return lines;
}

function clampSingleLine(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

export interface StrategyCardCanvasProps {
  deckTitle: string;
  cards: StrategyCard[];
  gridMode: GridMode;
  showCutLines: boolean;
  showHolePunch: boolean;
  showCategoryLabel: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function StrategyCardCanvas({
  deckTitle,
  cards,
  gridMode,
  showCutLines,
  showHolePunch,
  showCategoryLabel,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: StrategyCardCanvasProps) {
  const theme = THEME_SPECS[themeId];
  const activeThemeOption =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeThemeOption.isPro;

  const isCompact = gridMode === '3x3';
  const cols = isCompact ? 3 : 2;
  const rows = isCompact ? 3 : 2;
  const cardsPerPage = cols * rows;

  const enabledCards = cards.filter((card) => card.enabled);
  const printableCards: StrategyCard[] =
    enabledCards.length > 0
      ? enabledCards
      : [
          {
            id: 'fallback-blank',
            title: 'My Calming Strategy',
            prompt: '',
            category: 'custom',
            iconId: 'journal',
            colorIndex: 0,
            enabled: true,
            isBlank: true,
          },
        ];

  const pageCount = Math.max(1, Math.ceil(printableCards.length / cardsPerPage));
  const pages = Array.from({ length: pageCount }, (_, pageIdx) =>
    printableCards.slice(pageIdx * cardsPerPage, (pageIdx + 1) * cardsPerPage)
  );

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  // Reserve a clean 22pt bottom footer strip inside the safe margin
  const footerReserve = 22;
  const gridX = innerX;
  const gridY = innerY;
  const gridW = innerW;
  const gridH = innerH - footerReserve;
  const footerY = innerY + innerH - 6;

  const gutter = isCompact ? 12 : 16;
  const cardW = (gridW - gutter * (cols - 1)) / cols;
  const cardH = (gridH - gutter * (rows - 1)) / rows;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';
  const safeFooterTitle = clampSingleLine(
    deckTitle || 'Calming Strategy Cards',
    38
  );

  return (
    <>
      {pages.map((pageCards, pageIndex) => {
        const pageNumber = pageIndex + 1;

        return (
          <div
            key={`${paper.id}-${gridMode}-${pageNumber}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`${safeFooterTitle} - Page ${pageNumber} of ${pageCount}`}
            >
              {/* Full-bleed flat sheet background */}
              <rect
                x={0}
                y={0}
                width={widthPt}
                height={heightPt}
                fill={theme.pageFill}
              />

              {/* Dashed Cut Lines along card gutter centerlines */}
              {showCutLines ? (
                <g>
                  {/* Vertical gutter cuts */}
                  {Array.from({ length: cols - 1 }, (_, cIdx) => {
                    const lineX =
                      gridX + (cIdx + 1) * cardW + cIdx * gutter + gutter / 2;
                    return (
                      <line
                        key={`vcut-${cIdx}`}
                        x1={lineX}
                        y1={gridY - 8}
                        x2={lineX}
                        y2={gridY + gridH + 8}
                        stroke={theme.cutLineStroke}
                        strokeWidth={0.7}
                        strokeDasharray="4 3"
                      />
                    );
                  })}

                  {/* Horizontal gutter cuts */}
                  {Array.from({ length: rows - 1 }, (_, rIdx) => {
                    const lineY =
                      gridY + (rIdx + 1) * cardH + rIdx * gutter + gutter / 2;
                    return (
                      <line
                        key={`hcut-${rIdx}`}
                        x1={gridX - 8}
                        y1={lineY}
                        x2={gridX + gridW + 8}
                        y2={lineY}
                        stroke={theme.cutLineStroke}
                        strokeWidth={0.7}
                        strokeDasharray="4 3"
                      />
                    );
                  })}

                  {/* Outer perimeter subtle trim ticks */}
                  {[gridX, gridX + gridW].map((edgeX, i) => (
                    <g key={`outer-v-${i}`}>
                      <line
                        x1={edgeX}
                        y1={gridY - 8}
                        x2={edgeX}
                        y2={gridY - 2}
                        stroke={theme.cutLineStroke}
                        strokeWidth={0.7}
                      />
                      <line
                        x1={edgeX}
                        y1={gridY + gridH + 2}
                        x2={edgeX}
                        y2={gridY + gridH + 8}
                        stroke={theme.cutLineStroke}
                        strokeWidth={0.7}
                      />
                    </g>
                  ))}
                  {[gridY, gridY + gridH].map((edgeY, i) => (
                    <g key={`outer-h-${i}`}>
                      <line
                        x1={gridX - 8}
                        y1={edgeY}
                        x2={gridX - 2}
                        y2={edgeY}
                        stroke={theme.cutLineStroke}
                        strokeWidth={0.7}
                      />
                      <line
                        x1={gridX + gridW + 2}
                        y1={edgeY}
                        x2={gridX + gridW + 8}
                        y2={edgeY}
                        stroke={theme.cutLineStroke}
                        strokeWidth={0.7}
                      />
                    </g>
                  ))}
                </g>
              ) : null}

              {/* Strategy Cards Grid */}
              {pageCards.map((card, slotIndex) => {
                const col = slotIndex % cols;
                const row = Math.floor(slotIndex / cols);
                const cx = gridX + col * (cardW + gutter);
                const cy = gridY + row * (cardH + gutter);
                const cardCenterX = cx + cardW / 2;

                const colorSlot =
                  theme.slots[
                    ((card.colorIndex % theme.slots.length) +
                      theme.slots.length) %
                      theme.slots.length
                  ];

                const borderRadius = isCompact ? 10 : 14;
                const outerStrokeW =
                  themeId === 'pastel-calm'
                    ? isCompact
                      ? 4.6
                      : 6.5
                    : themeId === 'warm-boho'
                      ? isCompact
                        ? 2
                        : 2.6
                      : themeId === 'teen-minimal'
                        ? 1
                        : 1.25;

                const insetPad = isCompact ? 11 : 17;
                const innerBoxX = cx + insetPad;
                const innerBoxW = cardW - insetPad * 2;

                const titleFontSize = isCompact ? 10.5 : 14.5;
                const titleLineHeight = isCompact ? 12.5 : 17.5;
                const useUppercaseTitle =
                  themeId === 'pastel-calm' || themeId === 'ink-saver';
                const titleLines = wrapTextToLines(
                  card.title || 'Calming Strategy',
                  innerBoxW - (themeId === 'pastel-calm' ? 22 : 12),
                  titleFontSize,
                  2,
                  useUppercaseTitle
                );

                const promptFontSize = isCompact ? 7.9 : 10.4;
                const promptLineHeight = isCompact ? 10.4 : 13.8;
                const promptLines = card.isBlank
                  ? []
                  : wrapTextToLines(
                      card.prompt,
                      innerBoxW - 6,
                      promptFontSize,
                      isCompact ? 4 : 3,
                      false
                    );

                // Vertical zone geometry inside card
                const topAccentBarH =
                  themeId === 'teen-minimal' ? (isCompact ? 7 : 9) : 0;
                const bannerTopY =
                  cy +
                  (themeId === 'teen-minimal'
                    ? topAccentBarH + (isCompact ? 9 : 13)
                    : isCompact
                      ? 12
                      : 17);
                const bannerH =
                  titleLines.length > 1
                    ? isCompact
                      ? 30
                      : 42
                    : isCompact
                      ? 21
                      : 29;
                const bannerBottomY = bannerTopY + bannerH;

                const categoryLineY =
                  bannerBottomY + (isCompact ? 10 : 14);
                const artTopY = showCategoryLabel
                  ? categoryLineY + (isCompact ? 4 : 6)
                  : bannerBottomY + (isCompact ? 6 : 10);

                const promptBlockH = card.isBlank
                  ? isCompact
                    ? 48
                    : 68
                  : Math.max(24, promptLines.length * promptLineHeight + 8);
                const promptStartY =
                  cy + cardH - insetPad - promptBlockH + promptFontSize;
                const artBottomY =
                  cy + cardH - insetPad - promptBlockH - (isCompact ? 5 : 8);
                const artH = Math.max(40, artBottomY - artTopY);
                const artW = innerBoxW - (isCompact ? 10 : 20);
                const artX = cx + (cardW - artW) / 2;

                const artworkPalette: ArtworkPalette = {
                  ink: theme.isMonochrome ? '#1E293B' : '#2C2A29',
                  primary: colorSlot.artPrimary,
                  secondary: colorSlot.artSecondary,
                  softTint: colorSlot.artSoftTint,
                  warmAccent: colorSlot.artWarmAccent,
                  highlight: '#FFFFFF',
                  isMonochrome: theme.isMonochrome,
                };

                const punchRadius = isCompact ? 4.2 : 5.5;
                const punchX = cx + (isCompact ? 14 : 19);
                const punchY = cy + (isCompact ? 14 : 19);

                return (
                  <g key={`${card.id}-${slotIndex}`}>
                    {/* Card Base & Frame */}
                    <rect
                      x={cx + outerStrokeW / 2}
                      y={cy + outerStrokeW / 2}
                      width={cardW - outerStrokeW}
                      height={cardH - outerStrokeW}
                      rx={borderRadius}
                      fill={theme.cardFill}
                      stroke={
                        themeId === 'teen-minimal'
                          ? '#CBD5E1'
                          : colorSlot.frame
                      }
                      strokeWidth={outerStrokeW}
                    />

                    {/* Pastel Calm inner crisp white framing stroke */}
                    {themeId === 'pastel-calm' ? (
                      <rect
                        x={cx + outerStrokeW + 1.5}
                        y={cy + outerStrokeW + 1.5}
                        width={cardW - (outerStrokeW + 1.5) * 2}
                        height={cardH - (outerStrokeW + 1.5) * 2}
                        rx={Math.max(4, borderRadius - 4)}
                        fill="none"
                        stroke={colorSlot.frame}
                        strokeWidth={0.55}
                        strokeOpacity={0.45}
                      />
                    ) : null}

                    {/* Teen Minimal flat top color bar (rounded top corners via path) */}
                    {themeId === 'teen-minimal' ? (
                      <path
                        d={`M ${cx + 0.5} ${cy + topAccentBarH} L ${cx + 0.5} ${cy + borderRadius} Q ${cx + 0.5} ${cy + 0.5} ${cx + borderRadius} ${cy + 0.5} L ${cx + cardW - borderRadius} ${cy + 0.5} Q ${cx + cardW - 0.5} ${cy + 0.5} ${cx + cardW - 0.5} ${cy + borderRadius} L ${cx + cardW - 0.5} ${cy + topAccentBarH} Z`}
                        fill={colorSlot.frame}
                      />
                    ) : null}

                    {/* Optional Keyring Hole-Punch Guide */}
                    {showHolePunch ? (
                      <g>
                        <circle
                          cx={punchX}
                          cy={punchY}
                          r={punchRadius}
                          fill="#FFFFFF"
                          stroke={theme.punchStroke}
                          strokeWidth={0.85}
                          strokeDasharray="2 1.8"
                        />
                        <circle
                          cx={punchX}
                          cy={punchY}
                          r={0.9}
                          fill={theme.punchStroke}
                        />
                      </g>
                    ) : null}

                    {/* Title Header Zone */}
                    {themeId === 'pastel-calm' ? (
                      <g>
                        {/* Soft brush-tag pastel ribbon behind title */}
                        <rect
                          x={innerBoxX + (showHolePunch ? (isCompact ? 10 : 12) : 6)}
                          y={bannerTopY}
                          width={
                            innerBoxW -
                            (showHolePunch ? (isCompact ? 20 : 24) : 12)
                          }
                          height={bannerH}
                          rx={isCompact ? 6 : 8}
                          fill={colorSlot.bannerFill}
                        />
                        {titleLines.map((line, lineIdx) => {
                          const totalTextH = titleLines.length * titleLineHeight;
                          const firstBaseline =
                            bannerTopY +
                            (bannerH - totalTextH) / 2 +
                            titleFontSize * 0.86;
                          return (
                            <text
                              key={lineIdx}
                              x={cardCenterX}
                              y={firstBaseline + lineIdx * titleLineHeight}
                              fill={colorSlot.bannerText}
                              fontFamily={theme.headingFont}
                              fontSize={titleFontSize}
                              fontWeight={700}
                              letterSpacing={0.35}
                              textAnchor="middle"
                              dominantBaseline="alphabetic"
                            >
                              {line}
                            </text>
                          );
                        })}
                      </g>
                    ) : themeId === 'warm-boho' ? (
                      <g>
                        {titleLines.map((line, lineIdx) => {
                          const firstBaseline = bannerTopY + titleFontSize + 1;
                          return (
                            <text
                              key={lineIdx}
                              x={cardCenterX}
                              y={firstBaseline + lineIdx * titleLineHeight}
                              fill={colorSlot.bannerText}
                              fontFamily={theme.headingFont}
                              fontSize={titleFontSize + 0.8}
                              fontWeight={700}
                              textAnchor="middle"
                              dominantBaseline="alphabetic"
                            >
                              {line}
                            </text>
                          );
                        })}
                        <line
                          x1={cardCenterX - (isCompact ? 22 : 34)}
                          y1={bannerBottomY - 1}
                          x2={cardCenterX + (isCompact ? 22 : 34)}
                          y2={bannerBottomY - 1}
                          stroke={colorSlot.frame}
                          strokeWidth={1.1}
                        />
                      </g>
                    ) : themeId === 'teen-minimal' ? (
                      <g>
                        {titleLines.map((line, lineIdx) => {
                          const firstBaseline = bannerTopY + titleFontSize;
                          return (
                            <text
                              key={lineIdx}
                              x={cardCenterX}
                              y={firstBaseline + lineIdx * titleLineHeight}
                              fill={colorSlot.bannerText}
                              fontFamily={theme.headingFont}
                              fontSize={titleFontSize}
                              fontWeight={700}
                              textAnchor="middle"
                              dominantBaseline="alphabetic"
                            >
                              {line}
                            </text>
                          );
                        })}
                        <line
                          x1={innerBoxX + 10}
                          y1={bannerBottomY}
                          x2={innerBoxX + innerBoxW - 10}
                          y2={bannerBottomY}
                          stroke="#E2E8F0"
                          strokeWidth={0.8}
                        />
                      </g>
                    ) : (
                      /* Ink Saver Header */
                      <g>
                        {titleLines.map((line, lineIdx) => {
                          const firstBaseline = bannerTopY + titleFontSize;
                          return (
                            <text
                              key={lineIdx}
                              x={cardCenterX}
                              y={firstBaseline + lineIdx * titleLineHeight}
                              fill="#0F172A"
                              fontFamily={theme.headingFont}
                              fontSize={titleFontSize}
                              fontWeight={700}
                              letterSpacing={0.3}
                              textAnchor="middle"
                              dominantBaseline="alphabetic"
                            >
                              {line}
                            </text>
                          );
                        })}
                        <line
                          x1={cardCenterX - (isCompact ? 28 : 42)}
                          y1={bannerBottomY - 1}
                          x2={cardCenterX + (isCompact ? 28 : 42)}
                          y2={bannerBottomY - 1}
                          stroke="#1E293B"
                          strokeWidth={0.9}
                        />
                      </g>
                    )}

                    {/* Optional Quiet Category Label (Zero Pill Enclosure) */}
                    {showCategoryLabel ? (
                      <text
                        x={cardCenterX}
                        y={categoryLineY}
                        fill={theme.mutedTextFill}
                        fontFamily={theme.metaFont}
                        fontSize={isCompact ? 6.5 : 7.8}
                        fontWeight={600}
                        letterSpacing={0.7}
                        textAnchor="middle"
                        dominantBaseline="alphabetic"
                      >
                        {CATEGORY_LABELS[card.category].toUpperCase()}
                      </text>
                    ) : null}

                    {/* Center Zone: Vector Illustration OR Blank Sketch Area */}
                    {card.isBlank ? (
                      <g>
                        <rect
                          x={innerBoxX + 4}
                          y={artTopY + 4}
                          width={innerBoxW - 8}
                          height={Math.max(36, artH - 8)}
                          rx={8}
                          fill={theme.isMonochrome ? '#FFFFFF' : colorSlot.artSoftTint}
                          stroke={theme.cutLineStroke}
                          strokeWidth={0.9}
                          strokeDasharray="4 3"
                        />
                        <text
                          x={cardCenterX}
                          y={artTopY + artH / 2 + 2}
                          fill={theme.mutedTextFill}
                          fontFamily={theme.bodyFont}
                          fontSize={isCompact ? 7.2 : 9}
                          fontWeight={400}
                          textAnchor="middle"
                          dominantBaseline="alphabetic"
                        >
                          Draw your calming idea here
                        </text>
                      </g>
                    ) : (
                      <StrategyArtwork
                        iconId={card.iconId}
                        palette={artworkPalette}
                        x={artX}
                        y={artTopY}
                        width={artW}
                        height={artH}
                      />
                    )}

                    {/* Bottom Zone: Guidance Prompt OR Blank Writing Lines */}
                    {card.isBlank ? (
                      <g>
                        {[0, 1, 2].map((lineIdx) => {
                          const lineSpacing = isCompact ? 15 : 21;
                          const ly =
                            cy +
                            cardH -
                            insetPad -
                            (2 - lineIdx) * lineSpacing -
                            4;
                          return (
                            <line
                              key={`write-${lineIdx}`}
                              x1={innerBoxX + 4}
                              y1={ly}
                              x2={innerBoxX + innerBoxW - 4}
                              y2={ly}
                              stroke={theme.cutLineStroke}
                              strokeWidth={0.9}
                            />
                          );
                        })}
                      </g>
                    ) : (
                      <g>
                        {promptLines.map((line, lineIdx) => (
                          <text
                            key={lineIdx}
                            x={cardCenterX}
                            y={promptStartY + lineIdx * promptLineHeight}
                            fill={theme.bodyTextFill}
                            fontFamily={theme.bodyFont}
                            fontSize={promptFontSize}
                            fontWeight={400}
                            textAnchor="middle"
                            dominantBaseline="alphabetic"
                          >
                            {line}
                          </text>
                        ))}
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Footer Metadata & Conditional Centered Free-Tier Watermark */}
              <text
                x={innerX}
                y={footerY}
                fill={theme.mutedTextFill}
                fontFamily={theme.metaFont}
                fontSize={7.8}
                dominantBaseline="alphabetic"
              >
                {`${safeFooterTitle} · ${isCompact ? '3×3 Pocket' : '2×2 Large'}`}
              </text>

              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={footerY}
                  fill="#94A3B8"
                  fontFamily={theme.bodyFont}
                  fontSize={7.8}
                  fontWeight={400}
                  letterSpacing={0.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}

              <text
                x={innerX + innerW}
                y={footerY}
                fill={theme.bodyTextFill}
                fontFamily={theme.metaFont}
                fontSize={7.8}
                fontWeight={700}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`Page ${pageNumber} of ${pageCount}`}
              </text>
            </svg>
          </div>
        );
      })}
    </>
  );
}
