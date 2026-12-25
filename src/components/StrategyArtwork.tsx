import React from 'react';
import type { StrategyIconId } from '../types/print';

export interface ArtworkPalette {
  ink: string;
  primary: string;
  secondary: string;
  softTint: string;
  warmAccent: string;
  highlight: string;
  isMonochrome: boolean;
}

interface StrategyArtworkProps {
  iconId: StrategyIconId;
  palette: ArtworkPalette;
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Pure SVG vector illustrations designed within a normalized 120 × 100 canvas.
 * Uses flat fills and clean strokes only (zero filters, gradients, or foreignObject)
 * to guarantee 100% crisp vector fidelity in svg2pdf.js exports.
 */
export function StrategyArtwork({
  iconId,
  palette,
  x,
  y,
  width,
  height,
}: StrategyArtworkProps) {
  const scale = Math.min(width / 120, height / 100);
  const offsetX = x + (width - 120 * scale) / 2;
  const offsetY = y + (height - 100 * scale) / 2;

  const { ink, primary, secondary, softTint, warmAccent, highlight, isMonochrome } =
    palette;
  const sw = isMonochrome ? 2.1 : 1.9;
  const softFill = isMonochrome ? '#FFFFFF' : softTint;
  const midFill = isMonochrome ? '#F3F4F6' : primary;
  const altFill = isMonochrome ? '#FFFFFF' : secondary;
  const warmFill = isMonochrome ? '#F3F4F6' : warmAccent;
  const brightFill = isMonochrome ? '#FFFFFF' : highlight;

  const renderGraphic = () => {
    switch (iconId) {
      case 'star-breath':
        return (
          <g>
            {/* Soft aura circle */}
            <circle cx={60} cy={52} r={37} fill={softFill} stroke="none" />
            {/* 5-point calm star */}
            <polygon
              points="60,14 70,38 96,40 76,56 82,82 60,68 38,82 44,56 24,40 50,38"
              fill={warmFill}
              stroke={ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Gentle inner star trace guide */}
            <polygon
              points="60,26 66,42 82,43 70,53 74,69 60,60 46,69 50,53 38,43 54,42"
              fill="none"
              stroke={ink}
              strokeWidth={1}
              strokeDasharray="3 2.5"
              strokeLinejoin="round"
            />
            {/* Breath dot markers at star tips */}
            <circle cx={60} cy={14} r={3.5} fill={brightFill} stroke={ink} strokeWidth={1.3} />
            <circle cx={96} cy={40} r={3.2} fill={midFill} stroke={ink} strokeWidth={1.3} />
            <circle cx={24} cy={40} r={3.2} fill={midFill} stroke={ink} strokeWidth={1.3} />
            {/* Calm smiling face inside star */}
            <path d="M53 50 Q55 47 57 50" fill="none" stroke={ink} strokeWidth={1.5} strokeLinecap="round" />
            <path d="M63 50 Q65 47 67 50" fill="none" stroke={ink} strokeWidth={1.5} strokeLinecap="round" />
            <path d="M56 56 Q60 60 64 56" fill="none" stroke={ink} strokeWidth={1.5} strokeLinecap="round" />
          </g>
        );

      case 'butterfly':
        return (
          <g>
            <circle cx={60} cy={52} r={36} fill={softFill} stroke="none" />
            {/* Left upper & lower wings */}
            <path
              d="M57 46 C46 22, 18 22, 22 44 C25 56, 44 54, 57 52 Z"
              fill={midFill}
              stroke={ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <path
              d="M57 54 C42 56, 26 64, 32 76 C38 85, 52 76, 57 62 Z"
              fill={altFill}
              stroke={ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Right upper & lower wings */}
            <path
              d="M63 46 C74 22, 102 22, 98 44 C95 56, 76 54, 63 52 Z"
              fill={midFill}
              stroke={ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <path
              d="M63 54 C78 56, 94 64, 88 76 C82 85, 68 76, 63 62 Z"
              fill={altFill}
              stroke={ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Wing dot accents */}
            <circle cx={38} cy={40} r={5.5} fill={brightFill} stroke={ink} strokeWidth={1.2} />
            <circle cx={82} cy={40} r={5.5} fill={brightFill} stroke={ink} strokeWidth={1.2} />
            <circle cx={42} cy={68} r={3.5} fill={warmFill} stroke={ink} strokeWidth={1.1} />
            <circle cx={78} cy={68} r={3.5} fill={warmFill} stroke={ink} strokeWidth={1.1} />
            {/* Butterfly body */}
            <rect
              x={56.5}
              y={34}
              width={7}
              height={38}
              rx={3.5}
              fill={warmFill}
              stroke={ink}
              strokeWidth={sw}
            />
            {/* Antennae */}
            <path d="M58 34 Q52 22 46 21" fill="none" stroke={ink} strokeWidth={1.6} strokeLinecap="round" />
            <path d="M62 34 Q68 22 74 21" fill="none" stroke={ink} strokeWidth={1.6} strokeLinecap="round" />
            <circle cx={46} cy={21} r={2.2} fill={ink} />
            <circle cx={74} cy={21} r={2.2} fill={ink} />
          </g>
        );

      case 'balloon':
        return (
          <g>
            <circle cx={60} cy={48} r={36} fill={softFill} stroke="none" />
            {/* String */}
            <path
              d="M60 72 C56 80, 65 86, 59 94"
              fill="none"
              stroke={ink}
              strokeWidth={1.8}
              strokeLinecap="round"
            />
            {/* Knot */}
            <polygon
              points="56,72 64,72 60,67"
              fill={midFill}
              stroke={ink}
              strokeWidth={1.5}
              strokeLinejoin="round"
            />
            {/* Main balloon */}
            <ellipse
              cx={60}
              cy={41}
              rx={24}
              ry={27}
              fill={midFill}
              stroke={ink}
              strokeWidth={sw}
            />
            {/* Highlight arc */}
            <path
              d="M46 31 C47 24, 52 20, 57 19"
              fill="none"
              stroke={brightFill}
              strokeWidth={3}
              strokeLinecap="round"
            />
            {/* Breath waves */}
            <path d="M22 40 Q28 36 33 40" fill="none" stroke={ink} strokeWidth={1.5} strokeLinecap="round" />
            <path d="M20 48 Q26 44 31 48" fill="none" stroke={ink} strokeWidth={1.5} strokeLinecap="round" />
            <path d="M87 40 Q92 36 98 40" fill="none" stroke={ink} strokeWidth={1.5} strokeLinecap="round" />
            <path d="M89 48 Q94 44 100 48" fill="none" stroke={ink} strokeWidth={1.5} strokeLinecap="round" />
          </g>
        );

      case 'lion':
        return (
          <g>
            {/* Scalloped mane circles */}
            {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const cx = 60 + Math.cos(rad) * 29;
              const cy = 50 + Math.sin(rad) * 29;
              return (
                <circle
                  key={deg}
                  cx={cx}
                  cy={cy}
                  r={11.5}
                  fill={warmFill}
                  stroke={ink}
                  strokeWidth={sw}
                />
              );
            })}
            {/* Ears */}
            <circle cx={40} cy={31} r={7} fill={midFill} stroke={ink} strokeWidth={sw} />
            <circle cx={80} cy={31} r={7} fill={midFill} stroke={ink} strokeWidth={sw} />
            {/* Face */}
            <circle cx={60} cy={51} r={23} fill={brightFill} stroke={ink} strokeWidth={sw} />
            {/* Eyes */}
            <circle cx={51} cy={47} r={2.6} fill={ink} />
            <circle cx={69} cy={47} r={2.6} fill={ink} />
            {/* Nose */}
            <polygon points="56,53 64,53 60,58" fill={ink} />
            {/* Open breath mouth */}
            <ellipse cx={60} cy={64} rx={6.5} ry={5} fill={altFill} stroke={ink} strokeWidth={1.6} />
            {/* Whiskers */}
            <line x1={38} y1={54} x2={47} y2={55} stroke={ink} strokeWidth={1.3} strokeLinecap="round" />
            <line x1={38} y1={59} x2={47} y2={58} stroke={ink} strokeWidth={1.3} strokeLinecap="round" />
            <line x1={73} y1={55} x2={82} y2={54} stroke={ink} strokeWidth={1.3} strokeLinecap="round" />
            <line x1={73} y1={58} x2={82} y2={59} stroke={ink} strokeWidth={1.3} strokeLinecap="round" />
          </g>
        );

      case 'rainbow':
        return (
          <g>
            {/* Outer to inner rainbow arcs */}
            <path
              d="M18 72 A42 42 0 0 1 102 72"
              fill="none"
              stroke={isMonochrome ? ink : '#E58A94'}
              strokeWidth={7.5}
              strokeLinecap="round"
            />
            <path
              d="M26 72 A34 34 0 0 1 94 72"
              fill="none"
              stroke={isMonochrome ? '#6B7280' : '#F2B880'}
              strokeWidth={7.5}
              strokeLinecap="round"
            />
            <path
              d="M34 72 A26 26 0 0 1 86 72"
              fill="none"
              stroke={isMonochrome ? '#9CA3AF' : '#EED47C'}
              strokeWidth={7.5}
              strokeLinecap="round"
            />
            <path
              d="M42 72 A18 18 0 0 1 78 72"
              fill="none"
              stroke={isMonochrome ? '#4B5563' : '#96C996'}
              strokeWidth={7.5}
              strokeLinecap="round"
            />
            <path
              d="M50 72 A10 10 0 0 1 70 72"
              fill="none"
              stroke={isMonochrome ? ink : '#86BFE4'}
              strokeWidth={6}
              strokeLinecap="round"
            />
            {/* Fluffy clouds at ends */}
            <circle cx={22} cy={74} r={9} fill={brightFill} stroke={ink} strokeWidth={1.6} />
            <circle cx={32} cy={76} r={7.5} fill={brightFill} stroke={ink} strokeWidth={1.6} />
            <circle cx={98} cy={74} r={9} fill={brightFill} stroke={ink} strokeWidth={1.6} />
            <circle cx={88} cy={76} r={7.5} fill={brightFill} stroke={ink} strokeWidth={1.6} />
            {/* Countdown dots 5-4-3-2-1 */}
            {[36, 48, 60, 72, 84].map((cx, i) => (
              <circle
                key={cx}
                cx={cx}
                cy={87}
                r={3}
                fill={i % 2 === 0 ? midFill : warmFill}
                stroke={ink}
                strokeWidth={1.1}
              />
            ))}
          </g>
        );

      case 'heart-hand':
        return (
          <g>
            <circle cx={60} cy={50} r={36} fill={softFill} stroke="none" />
            {/* Heart */}
            <path
              d="M60 79 C58 77, 26 57, 26 38 C26 26, 35 19, 45 19 C52 19, 57 23, 60 28 C63 23, 68 19, 75 19 C85 19, 94 26, 94 38 C94 57, 62 77, 60 79 Z"
              fill={midFill}
              stroke={ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Pulse line inside heart */}
            <polyline
              points="36,48 47,48 52,37 59,58 65,43 70,48 84,48"
              fill="none"
              stroke={brightFill}
              strokeWidth={isMonochrome ? 2.4 : 2.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {isMonochrome ? (
              <polyline
                points="36,48 47,48 52,37 59,58 65,43 70,48 84,48"
                fill="none"
                stroke={ink}
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : null}
          </g>
        );

      case 'turtle':
        return (
          <g>
            <circle cx={60} cy={52} r={36} fill={softFill} stroke="none" />
            {/* Ground line */}
            <line x1={22} y1={76} x2={98} y2={76} stroke={ink} strokeWidth={1.4} strokeLinecap="round" />
            {/* Feet */}
            <rect x={36} y={64} width={11} height={12} rx={4} fill={altFill} stroke={ink} strokeWidth={sw} />
            <rect x={68} y={64} width={11} height={12} rx={4} fill={altFill} stroke={ink} strokeWidth={sw} />
            {/* Head */}
            <circle cx={88} cy={57} r={11} fill={altFill} stroke={ink} strokeWidth={sw} />
            <circle cx={92} cy={54} r={1.8} fill={ink} />
            <path d="M89 60 Q93 62 96 60" fill="none" stroke={ink} strokeWidth={1.3} strokeLinecap="round" />
            {/* Shell dome */}
            <path
              d="M27 65 A29 29 0 0 1 83 65 Z"
              fill={midFill}
              stroke={ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Shell geometric pattern */}
            <polygon
              points="55,42 66,50 62,65 48,65 44,50"
              fill={warmFill}
              stroke={ink}
              strokeWidth={1.5}
              strokeLinejoin="round"
            />
            {/* Shell rim */}
            <rect x={24} y={61} width={62} height={7} rx={3.5} fill={brightFill} stroke={ink} strokeWidth={sw} />
          </g>
        );

      case 'cozy-corner':
        return (
          <g>
            <circle cx={60} cy={52} r={36} fill={softFill} stroke="none" />
            {/* Beanbag / armchair backrest */}
            <path
              d="M26 68 C22 44, 34 26, 60 26 C86 26, 98 44, 94 68 C92 78, 82 82, 60 82 C38 82, 28 78, 26 68 Z"
              fill={midFill}
              stroke={ink}
              strokeWidth={sw}
            />
            {/* Inner seat cushion */}
            <ellipse cx={60} cy={64} rx={24} ry={12} fill={brightFill} stroke={ink} strokeWidth={1.6} />
            {/* Cozy throw pillow */}
            <rect
              x={44}
              y={39}
              width={32}
              height={22}
              rx={7}
              fill={warmFill}
              stroke={ink}
              strokeWidth={sw}
            />
            {/* Decorative sparkle stars */}
            <path d="M23 26 L25 20 L27 26 L33 28 L27 30 L25 36 L23 30 L17 28 Z" fill={warmFill} stroke={ink} strokeWidth={1.1} />
            <circle cx={96} cy={27} r={3} fill={altFill} stroke={ink} strokeWidth={1.2} />
          </g>
        );

      case 'water-glass':
        return (
          <g>
            <circle cx={60} cy={50} r={36} fill={softFill} stroke="none" />
            {/* Glass body */}
            <polygon
              points="36,24 84,24 76,82 44,82"
              fill={brightFill}
              stroke={ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Cool water fill */}
            <path
              d="M39.5 46 Q50 41 60 46 T80.5 46 L76 82 L44 82 Z"
              fill={midFill}
              stroke={ink}
              strokeWidth={1.5}
              strokeLinejoin="round"
            />
            {/* Straw */}
            <polyline
              points="64,66 72,16 84,13"
              fill="none"
              stroke={ink}
              strokeWidth={2.4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Ice cubes / droplets */}
            <rect x={47} y={54} width={9} height={9} rx={2} fill={brightFill} stroke={ink} strokeWidth={1.3} />
            <rect x={61} y={60} width={8} height={8} rx={2} fill={brightFill} stroke={ink} strokeWidth={1.3} />
            {/* Refreshing droplets outside */}
            <circle cx={27} cy={44} r={3.2} fill={midFill} stroke={ink} strokeWidth={1.2} />
            <circle cx={93} cy={38} r={2.8} fill={midFill} stroke={ink} strokeWidth={1.2} />
          </g>
        );

      case 'five-colors':
        return (
          <g>
            <circle cx={60} cy={50} r={36} fill={softFill} stroke="none" />
            {/* Magnifying / eye observation ring */}
            <circle cx={60} cy={42} r={22} fill={brightFill} stroke={ink} strokeWidth={sw} />
            <circle cx={60} cy={42} r={10} fill={midFill} stroke={ink} strokeWidth={1.6} />
            <circle cx={60} cy={42} r={4.2} fill={ink} />
            <circle cx={63} cy={39} r={1.8} fill="#FFFFFF" />
            {/* 5 color circles row */}
            {[
              { cx: 24, fill: isMonochrome ? '#FFFFFF' : '#EC97A1' },
              { cx: 42, fill: isMonochrome ? '#E5E7EB' : '#F3C184' },
              { cx: 60, fill: isMonochrome ? '#D1D5DB' : '#EED87B' },
              { cx: 78, fill: isMonochrome ? '#F3F4F6' : '#9ACA97' },
              { cx: 96, fill: isMonochrome ? '#FFFFFF' : '#8CC2E6' },
            ].map((dot, idx) => (
              <circle
                key={idx}
                cx={dot.cx}
                cy={79}
                r={7}
                fill={dot.fill}
                stroke={ink}
                strokeWidth={1.6}
              />
            ))}
          </g>
        );

      case 'cloud':
        return (
          <g>
            {/* Sun peeking */}
            <circle cx={84} cy={32} r={14} fill={warmFill} stroke={ink} strokeWidth={sw} />
            {/* Main fluffy cloud */}
            <path
              d="M32 72 H86 C95 72, 100 65, 100 58 C100 51, 94 46, 87 46 C86 35, 76 28, 65 28 C55 28, 47 34, 44 43 C42 42, 39 41, 36 41 C27 41, 20 48, 20 57 C20 65, 25 72, 32 72 Z"
              fill={brightFill}
              stroke={ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Calm closed eyes + smile */}
            <path d="M47 54 Q51 50 55 54" fill="none" stroke={ink} strokeWidth={1.7} strokeLinecap="round" />
            <path d="M65 54 Q69 50 73 54" fill="none" stroke={ink} strokeWidth={1.7} strokeLinecap="round" />
            <path d="M56 61 Q60 65 64 61" fill="none" stroke={ink} strokeWidth={1.7} strokeLinecap="round" />
            {/* Drifting breeze lines */}
            <line x1={30} y1={82} x2={58} y2={82} stroke={ink} strokeWidth={1.5} strokeLinecap="round" />
            <line x1={66} y1={82} x2={84} y2={82} stroke={ink} strokeWidth={1.5} strokeLinecap="round" />
          </g>
        );

      case 'flower-candle':
        return (
          <g>
            <circle cx={60} cy={50} r={36} fill={softFill} stroke="none" />
            {/* Left: Flower */}
            <line x1={40} y1={52} x2={40} y2={82} stroke={ink} strokeWidth={2} strokeLinecap="round" />
            <ellipse cx={33} cy={70} rx={7} ry={4} fill={altFill} stroke={ink} strokeWidth={1.4} />
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={40 + Math.cos(rad) * 11}
                  cy={42 + Math.sin(rad) * 11}
                  r={6.5}
                  fill={midFill}
                  stroke={ink}
                  strokeWidth={1.5}
                />
              );
            })}
            <circle cx={40} cy={42} r={6} fill={warmFill} stroke={ink} strokeWidth={1.5} />

            {/* Right: Candle */}
            <rect
              x={73}
              y={46}
              width={18}
              height={36}
              rx={3}
              fill={brightFill}
              stroke={ink}
              strokeWidth={sw}
            />
            <line x1={82} y1={41} x2={82} y2={46} stroke={ink} strokeWidth={1.6} />
            <path
              d="M82 22 C87 30, 88 37, 82 41 C76 37, 77 30, 82 22 Z"
              fill={warmFill}
              stroke={ink}
              strokeWidth={1.6}
            />
          </g>
        );

      case 'footprints':
        return (
          <g>
            <circle cx={60} cy={50} r={36} fill={softFill} stroke="none" />
            {/* Left footprint */}
            <ellipse cx={43} cy={56} rx={11} ry={17} fill={midFill} stroke={ink} strokeWidth={sw} />
            <circle cx={34} cy={34} r={3.2} fill={midFill} stroke={ink} strokeWidth={1.4} />
            <circle cx={41} cy={31} r={3.5} fill={midFill} stroke={ink} strokeWidth={1.4} />
            <circle cx={49} cy={32} r={3.2} fill={midFill} stroke={ink} strokeWidth={1.4} />
            <circle cx={55} cy={36} r={2.8} fill={midFill} stroke={ink} strokeWidth={1.4} />
            {/* Right footprint */}
            <ellipse cx={77} cy={60} rx={11} ry={17} fill={altFill} stroke={ink} strokeWidth={sw} />
            <circle cx={66} cy={40} r={2.8} fill={altFill} stroke={ink} strokeWidth={1.4} />
            <circle cx={72} cy={36} r={3.2} fill={altFill} stroke={ink} strokeWidth={1.4} />
            <circle cx={79} cy={35} r={3.5} fill={altFill} stroke={ink} strokeWidth={1.4} />
            <circle cx={86} cy={38} r={3.2} fill={altFill} stroke={ink} strokeWidth={1.4} />
            {/* Grounding anchor line */}
            <line x1={22} y1={84} x2={98} y2={84} stroke={ink} strokeWidth={1.8} strokeLinecap="round" />
          </g>
        );

      case 'safe-house':
        return (
          <g>
            <circle cx={60} cy={50} r={36} fill={softFill} stroke="none" />
            {/* Cottage walls */}
            <rect x={34} y={48} width={52} height={34} rx={3} fill={brightFill} stroke={ink} strokeWidth={sw} />
            {/* Roof */}
            <polygon points="24,50 60,20 96,50" fill={midFill} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
            {/* Door */}
            <rect x={52} y={60} width={16} height={22} rx={7} fill={warmFill} stroke={ink} strokeWidth={1.7} />
            {/* Windows */}
            <circle cx={43} cy={62} r={4.5} fill={altFill} stroke={ink} strokeWidth={1.4} />
            <circle cx={77} cy={62} r={4.5} fill={altFill} stroke={ink} strokeWidth={1.4} />
            {/* Heart above roof */}
            <path
              d="M60 44 C59 43, 52 38, 52 34 C52 31, 54 29, 56.5 29 C58 29, 59.3 30, 60 31.3 C60.7 30, 62 29, 63.5 29 C66 29, 68 31, 68 34 C68 38, 61 43, 60 44 Z"
              fill={brightFill}
              stroke={ink}
              strokeWidth={1.3}
            />
          </g>
        );

      case 'teddy':
        return (
          <g>
            <circle cx={60} cy={52} r={36} fill={softFill} stroke="none" />
            {/* Ears */}
            <circle cx={41} cy={29} r={9} fill={warmFill} stroke={ink} strokeWidth={sw} />
            <circle cx={79} cy={29} r={9} fill={warmFill} stroke={ink} strokeWidth={sw} />
            <circle cx={41} cy={29} r={4.5} fill={brightFill} stroke="none" />
            <circle cx={79} cy={29} r={4.5} fill={brightFill} stroke="none" />
            {/* Body */}
            <ellipse cx={60} cy={70} rx={20} ry={18} fill={warmFill} stroke={ink} strokeWidth={sw} />
            <ellipse cx={60} cy={72} rx={11} ry={10} fill={brightFill} stroke={ink} strokeWidth={1.3} />
            {/* Arms */}
            <ellipse cx={39} cy={67} rx={7} ry={10} fill={warmFill} stroke={ink} strokeWidth={sw} />
            <ellipse cx={81} cy={67} rx={7} ry={10} fill={warmFill} stroke={ink} strokeWidth={sw} />
            {/* Head */}
            <circle cx={60} cy={43} r={19} fill={warmFill} stroke={ink} strokeWidth={sw} />
            <ellipse cx={60} cy={48} rx={8} ry={6} fill={brightFill} stroke={ink} strokeWidth={1.3} />
            <circle cx={53} cy={39} r={2.2} fill={ink} />
            <circle cx={67} cy={39} r={2.2} fill={ink} />
            <ellipse cx={60} cy={46} rx={3} ry={2} fill={ink} />
          </g>
        );

      case 'fingers-count':
        return (
          <g>
            <circle cx={60} cy={52} r={36} fill={softFill} stroke="none" />
            {/* Palm */}
            <rect x={41} y={48} width={38} height={32} rx={12} fill={warmFill} stroke={ink} strokeWidth={sw} />
            {/* 5 Fingers */}
            <rect x={30} y={52} width={11} height={18} rx={5.5} fill={warmFill} stroke={ink} strokeWidth={sw} />
            <rect x={42} y={24} width={9} height={29} rx={4.5} fill={warmFill} stroke={ink} strokeWidth={sw} />
            <rect x={52} y={19} width={9} height={34} rx={4.5} fill={warmFill} stroke={ink} strokeWidth={sw} />
            <rect x={62} y={22} width={9} height={31} rx={4.5} fill={warmFill} stroke={ink} strokeWidth={sw} />
            <rect x={71} y={30} width={8.5} height={24} rx={4.2} fill={warmFill} stroke={ink} strokeWidth={sw} />
            {/* Colored counting dots above fingers */}
            <circle cx={35} cy={44} r={3.5} fill={midFill} stroke={ink} strokeWidth={1.2} />
            <circle cx={46.5} cy={17} r={3.5} fill={altFill} stroke={ink} strokeWidth={1.2} />
            <circle cx={56.5} cy={12} r={3.5} fill={midFill} stroke={ink} strokeWidth={1.2} />
            <circle cx={66.5} cy={15} r={3.5} fill={altFill} stroke={ink} strokeWidth={1.2} />
            <circle cx={75.5} cy={23} r={3.5} fill={midFill} stroke={ink} strokeWidth={1.2} />
          </g>
        );

      case 'jumping-star':
        return (
          <g>
            <circle cx={60} cy={50} r={36} fill={softFill} stroke="none" />
            {/* Motion arcs */}
            <path d="M22 36 Q28 24 38 22" fill="none" stroke={ink} strokeWidth={1.5} strokeDasharray="3 2.5" strokeLinecap="round" />
            <path d="M98 36 Q92 24 82 22" fill="none" stroke={ink} strokeWidth={1.5} strokeDasharray="3 2.5" strokeLinecap="round" />
            {/* Joyful active figure */}
            <circle cx={60} cy={27} r={10} fill={warmFill} stroke={ink} strokeWidth={sw} />
            <rect x={50} y={40} width={20} height={24} rx={8} fill={midFill} stroke={ink} strokeWidth={sw} />
            {/* Raised arms */}
            <line x1={50} y1={44} x2={31} y2={29} stroke={ink} strokeWidth={3.6} strokeLinecap="round" />
            <line x1={70} y1={44} x2={89} y2={29} stroke={ink} strokeWidth={3.6} strokeLinecap="round" />
            {/* Jumping legs */}
            <line x1={54} y1={63} x2={39} y2={82} stroke={ink} strokeWidth={3.6} strokeLinecap="round" />
            <line x1={66} y1={63} x2={81} y2={82} stroke={ink} strokeWidth={3.6} strokeLinecap="round" />
            {/* Energy sparks */}
            <circle cx={26} cy={54} r={3} fill={altFill} stroke={ink} strokeWidth={1.2} />
            <circle cx={94} cy={54} r={3} fill={altFill} stroke={ink} strokeWidth={1.2} />
          </g>
        );

      case 'helping-hands':
        return (
          <g>
            <circle cx={60} cy={50} r={36} fill={softFill} stroke="none" />
            {/* Center heart */}
            <path
              d="M60 60 C59 59, 43 49, 43 39 C43 33, 47.5 29, 52.5 29 C56 29, 58.5 31, 60 33.5 C61.5 31, 64 29, 67.5 29 C72.5 29, 77 33, 77 39 C77 49, 61 59, 60 60 Z"
              fill={midFill}
              stroke={ink}
              strokeWidth={sw}
            />
            {/* Cupping hands */}
            <path
              d="M24 62 C32 76, 46 80, 58 76 L58 68 C47 70, 38 66, 32 56 Z"
              fill={warmFill}
              stroke={ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <path
              d="M96 62 C88 76, 74 80, 62 76 L62 68 C73 70, 82 66, 88 56 Z"
              fill={warmFill}
              stroke={ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
          </g>
        );

      case 'box-breath':
        return (
          <g>
            <circle cx={60} cy={50} r={36} fill={softFill} stroke="none" />
            {/* Outer breathing square */}
            <rect
              x={31}
              y={21}
              width={58}
              height={58}
              rx={10}
              fill={brightFill}
              stroke={ink}
              strokeWidth={sw + 0.4}
            />
            {/* Inner dashed square */}
            <rect
              x={42}
              y={32}
              width={36}
              height={36}
              rx={6}
              fill={midFill}
              stroke={ink}
              strokeWidth={1.3}
              strokeDasharray="3 2.5"
            />
            {/* 4 corner pause nodes */}
            <circle cx={31} cy={21} r={4.5} fill={warmFill} stroke={ink} strokeWidth={1.5} />
            <circle cx={89} cy={21} r={4.5} fill={altFill} stroke={ink} strokeWidth={1.5} />
            <circle cx={89} cy={79} r={4.5} fill={warmFill} stroke={ink} strokeWidth={1.5} />
            <circle cx={31} cy={79} r={4.5} fill={altFill} stroke={ink} strokeWidth={1.5} />
            {/* Center "4" count */}
            <text
              x={60}
              y={56}
              fill={ink}
              fontFamily='"Helvetica", Arial, sans-serif'
              fontSize={19}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              4-4
            </text>
          </g>
        );

      case 'headphones':
        return (
          <g>
            <circle cx={60} cy={52} r={36} fill={softFill} stroke="none" />
            {/* Headband arc */}
            <path
              d="M31 58 A29 29 0 0 1 89 58"
              fill="none"
              stroke={ink}
              strokeWidth={4.2}
              strokeLinecap="round"
            />
            {/* Ear cups */}
            <rect x={23} y={50} width={14} height={26} rx={7} fill={midFill} stroke={ink} strokeWidth={sw} />
            <rect x={83} y={50} width={14} height={26} rx={7} fill={midFill} stroke={ink} strokeWidth={sw} />
            {/* Music note inside */}
            <circle cx={53} cy={66} r={5} fill={warmFill} stroke={ink} strokeWidth={1.6} />
            <circle cx={69} cy={62} r={5} fill={warmFill} stroke={ink} strokeWidth={1.6} />
            <polyline
              points="58,66 58,44 74,40 74,62"
              fill="none"
              stroke={ink}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        );

      case 'journal':
        return (
          <g>
            <circle cx={60} cy={50} r={36} fill={softFill} stroke="none" />
            {/* Open notebook */}
            <rect x={26} y={24} width={68} height={54} rx={5} fill={brightFill} stroke={ink} strokeWidth={sw} />
            <line x1={60} y1={24} x2={60} y2={78} stroke={ink} strokeWidth={1.8} />
            {/* Left page lines */}
            <line x1={33} y1={37} x2={53} y2={37} stroke={ink} strokeWidth={1.4} strokeLinecap="round" />
            <line x1={33} y1={46} x2={53} y2={46} stroke={ink} strokeWidth={1.4} strokeLinecap="round" />
            <line x1={33} y1={55} x2={50} y2={55} stroke={ink} strokeWidth={1.4} strokeLinecap="round" />
            <line x1={33} y1={64} x2={48} y2={64} stroke={ink} strokeWidth={1.4} strokeLinecap="round" />
            {/* Right page lines */}
            <line x1={67} y1={37} x2={87} y2={37} stroke={ink} strokeWidth={1.4} strokeLinecap="round" />
            <line x1={67} y1={46} x2={87} y2={46} stroke={ink} strokeWidth={1.4} strokeLinecap="round" />
            <line x1={67} y1={55} x2={82} y2={55} stroke={ink} strokeWidth={1.4} strokeLinecap="round" />
            {/* Pencil */}
            <polygon
              points="76,74 96,54 102,60 82,80 73,83"
              fill={warmFill}
              stroke={ink}
              strokeWidth={1.7}
              strokeLinejoin="round"
            />
          </g>
        );

      case 'sun-nature':
        return (
          <g>
            <circle cx={60} cy={50} r={36} fill={softFill} stroke="none" />
            {/* Sun rays */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1={48 + Math.cos(rad) * 18}
                  y1={42 + Math.sin(rad) * 18}
                  x2={48 + Math.cos(rad) * 25}
                  y2={42 + Math.sin(rad) * 25}
                  stroke={ink}
                  strokeWidth={1.8}
                  strokeLinecap="round"
                />
              );
            })}
            <circle cx={48} cy={42} r={14} fill={warmFill} stroke={ink} strokeWidth={sw} />
            {/* Leaf */}
            <path
              d="M54 80 C54 56, 76 44, 94 48 C92 68, 76 82, 54 80 Z"
              fill={altFill}
              stroke={ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            <line x1={54} y1={80} x2={84} y2={56} stroke={ink} strokeWidth={1.6} strokeLinecap="round" />
          </g>
        );

      case 'ocean-wave':
        return (
          <g>
            <circle cx={60} cy={50} r={36} fill={softFill} stroke="none" />
            {/* Layered calm ocean waves */}
            <path
              d="M20 52 C32 36, 48 36, 60 52 C72 68, 88 68, 100 52"
              fill="none"
              stroke={midFill}
              strokeWidth={7}
              strokeLinecap="round"
            />
            <path
              d="M20 52 C32 36, 48 36, 60 52 C72 68, 88 68, 100 52"
              fill="none"
              stroke={ink}
              strokeWidth={sw}
              strokeLinecap="round"
            />
            <path
              d="M22 68 C34 55, 48 55, 60 68 C72 80, 86 80, 98 68"
              fill="none"
              stroke={ink}
              strokeWidth={sw}
              strokeLinecap="round"
            />
            <path
              d="M28 36 C39 25, 50 25, 60 36 C70 46, 82 46, 92 36"
              fill="none"
              stroke={ink}
              strokeWidth={1.5}
              strokeDasharray="4 3"
              strokeLinecap="round"
            />
          </g>
        );

      case 'thought-bubble':
      default:
        return (
          <g>
            <circle cx={60} cy={50} r={36} fill={softFill} stroke="none" />
            {/* Cloud thought bubble */}
            <path
              d="M38 60 H84 C92 60, 97 54, 97 47 C97 41, 92 36, 86 35 C84 26, 76 20, 66 20 C58 20, 51 24, 48 31 C45 30, 42 30, 39 30 C30 30, 24 37, 24 45 C24 53, 30 60, 38 60 Z"
              fill={brightFill}
              stroke={ink}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
            {/* Sparkle inside thought */}
            <path
              d="M60 29 L63 38 L72 41 L63 44 L60 53 L57 44 L48 41 L57 38 Z"
              fill={warmFill}
              stroke={ink}
              strokeWidth={1.5}
              strokeLinejoin="round"
            />
            {/* Thought dots */}
            <circle cx={42} cy={70} r={5} fill={midFill} stroke={ink} strokeWidth={1.6} />
            <circle cx={32} cy={80} r={3.2} fill={altFill} stroke={ink} strokeWidth={1.4} />
          </g>
        );
    }
  };

  return (
    <g transform={`translate(${offsetX.toFixed(2)}, ${offsetY.toFixed(2)}) scale(${scale.toFixed(4)})`}>
      {renderGraphic()}
    </g>
  );
}
