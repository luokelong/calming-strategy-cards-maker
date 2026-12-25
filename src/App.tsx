import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  StrategyCardCanvas,
  THEME_OPTIONS,
} from './components/StrategyCardCanvas';
import { CardDeckEditor } from './components/CardDeckEditor';
import {
  PRESET_DECKS,
  VALID_CATEGORIES,
  VALID_ICON_IDS,
  VALID_PRESET_IDS,
  clonePresetCards,
  createCustomStrategyCard,
  getPresetMeta,
} from './data/cardDecks';
import type {
  CardCategory,
  CardMakerFormState,
  GridMode,
  HostContext,
  HostTier,
  PaperSize,
  PresetDeckId,
  StrategyCard,
  StrategyIconId,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

const TOOL_SLUG = 'calming-strategy-cards-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const MAX_CARDS = 24;

const DEFAULT_PRESET_ID: PresetDeckId = 'kids-calming';

const DEFAULT_FORM_STATE: CardMakerFormState = {
  deckTitle: getPresetMeta(DEFAULT_PRESET_ID).defaultTitle,
  activePresetId: DEFAULT_PRESET_ID,
  gridMode: '2x2',
  showCutLines: true,
  showHolePunch: false,
  showCategoryLabel: false,
  cards: clonePresetCards(DEFAULT_PRESET_ID),
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));

function sanitizeCards(
  rawCards: unknown,
  fallback: StrategyCard[]
): StrategyCard[] {
  if (!Array.isArray(rawCards) || rawCards.length === 0) {
    return fallback.map((card) => ({ ...card }));
  }

  const sanitized: StrategyCard[] = [];
  for (let i = 0; i < Math.min(rawCards.length, MAX_CARDS); i++) {
    const item = rawCards[i];
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      continue;
    }
    const rec = item as Record<string, unknown>;
    const id =
      typeof rec.id === 'string' && rec.id.trim().length > 0
        ? rec.id.slice(0, 64)
        : `restored-card-${i}`;
    const title =
      typeof rec.title === 'string'
        ? rec.title.slice(0, 32)
        : 'Calming Strategy';
    const prompt =
      typeof rec.prompt === 'string' ? rec.prompt.slice(0, 110) : '';
    const category: CardCategory =
      typeof rec.category === 'string' &&
      VALID_CATEGORIES.has(rec.category as CardCategory)
        ? (rec.category as CardCategory)
        : 'breathing';
    const iconId: StrategyIconId =
      typeof rec.iconId === 'string' &&
      VALID_ICON_IDS.has(rec.iconId as StrategyIconId)
        ? (rec.iconId as StrategyIconId)
        : 'star-breath';
    const colorIndex =
      typeof rec.colorIndex === 'number' && Number.isFinite(rec.colorIndex)
        ? Math.abs(Math.floor(rec.colorIndex)) % 5
        : i % 5;
    const enabled = typeof rec.enabled === 'boolean' ? rec.enabled : true;
    const isBlank = typeof rec.isBlank === 'boolean' ? rec.isBlank : false;

    sanitized.push({
      id,
      title,
      prompt,
      category,
      iconId,
      colorIndex,
      enabled,
      isBlank,
    });
  }

  return sanitized.length > 0
    ? sanitized
    : fallback.map((card) => ({ ...card }));
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: CardMakerFormState
): CardMakerFormState {
  const activePresetId: PresetDeckId =
    typeof raw.activePresetId === 'string' &&
    VALID_PRESET_IDS.has(raw.activePresetId as PresetDeckId)
      ? (raw.activePresetId as PresetDeckId)
      : defaults.activePresetId;
  const deckTitle =
    typeof raw.deckTitle === 'string'
      ? raw.deckTitle.slice(0, 70)
      : defaults.deckTitle;
  const gridMode: GridMode =
    raw.gridMode === '2x2' || raw.gridMode === '3x3'
      ? raw.gridMode
      : defaults.gridMode;
  const showCutLines =
    typeof raw.showCutLines === 'boolean'
      ? raw.showCutLines
      : defaults.showCutLines;
  const showHolePunch =
    typeof raw.showHolePunch === 'boolean'
      ? raw.showHolePunch
      : defaults.showHolePunch;
  const showCategoryLabel =
    typeof raw.showCategoryLabel === 'boolean'
      ? raw.showCategoryLabel
      : defaults.showCategoryLabel;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;
  const cards = sanitizeCards(raw.cards, defaults.cards);

  return {
    deckTitle,
    activePresetId,
    gridMode,
    showCutLines,
    showHolePunch,
    showCategoryLabel,
    cards,
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawTitle: string): string {
  const slug = rawTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    deckTitle,
    activePresetId,
    gridMode,
    showCutLines,
    showHolePunch,
    showCategoryLabel,
    cards,
    paperSize,
    themeId,
  } = formState;

  const cardsPerPage = gridMode === '3x3' ? 9 : 4;
  const enabledCardsCount = useMemo(
    () => cards.filter((card) => card.enabled).length,
    [cards]
  );
  const pageCount = Math.max(
    1,
    Math.ceil(Math.max(1, enabledCardsCount) / cardsPerPage)
  );

  const updateFormField = useCallback(
    <K extends keyof CardMakerFormState>(
      field: K,
      value: CardMakerFormState[K]
    ) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  // Keep ref array trimmed cleanly whenever pageCount changes
  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleSelectPreset = useCallback(
    (presetId: PresetDeckId) => {
      const meta = getPresetMeta(presetId);
      setFormState((prev) => ({
        ...prev,
        activePresetId: presetId,
        deckTitle: meta.defaultTitle,
        cards: clonePresetCards(presetId),
      }));
      showToast({
        tone: 'info',
        title: `Loaded ${meta.label} deck`,
        detail: `${meta.cards.length} ready-to-print cards loaded into the workspace.`,
      });
    },
    [setFormState, showToast]
  );

  const handleUpdateCard = useCallback(
    (cardId: string, patch: Partial<StrategyCard>) => {
      setFormState((prev) => ({
        ...prev,
        cards: prev.cards.map((card) =>
          card.id === cardId ? { ...card, ...patch } : card
        ),
      }));
    },
    [setFormState]
  );

  const handleMoveCard = useCallback(
    (cardId: string, direction: 'up' | 'down') => {
      setFormState((prev) => {
        const idx = prev.cards.findIndex((card) => card.id === cardId);
        if (idx === -1) {
          return prev;
        }
        const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
        if (targetIdx < 0 || targetIdx >= prev.cards.length) {
          return prev;
        }
        const nextCards = [...prev.cards];
        const [moved] = nextCards.splice(idx, 1);
        nextCards.splice(targetIdx, 0, moved);
        return { ...prev, cards: nextCards };
      });
    },
    [setFormState]
  );

  const handleRemoveCard = useCallback(
    (cardId: string) => {
      setFormState((prev) => {
        if (prev.cards.length <= 1) {
          return prev;
        }
        return {
          ...prev,
          cards: prev.cards.filter((card) => card.id !== cardId),
        };
      });
    },
    [setFormState]
  );

  const handleAddCard = useCallback(
    (isBlank: boolean): string | null => {
      if (cards.length >= MAX_CARDS) {
        showToast({
          tone: 'info',
          title: 'Card limit reached',
          detail: `A deck can hold up to ${MAX_CARDS} cards per export.`,
        });
        return null;
      }
      const created = createCustomStrategyCard(cards.length, isBlank);
      setFormState((prev) => ({
        ...prev,
        cards: [...prev.cards, created],
      }));
      return created.id;
    },
    [cards.length, setFormState, showToast]
  );

  const handleReset = useCallback(() => {
    setFormState({
      ...DEFAULT_FORM_STATE,
      cards: clonePresetCards(DEFAULT_PRESET_ID),
    });
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored Kids Calming deck, 2×2 grid, US Letter, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(deckTitle);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Deck Preset & Title */}
      <section aria-labelledby="section-preset" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-preset" className="text-xs font-semibold text-slate-900">
            1. Deck Preset &amp; Title
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div
          role="group"
          aria-label="Starter card deck presets"
          className="grid grid-cols-2 gap-2"
        >
          {PRESET_DECKS.map((preset) => {
            const isActive = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectPreset(preset.id)}
                className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isActive
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50/70'
                }`}
              >
                <span className="text-xs font-semibold block leading-tight truncate">
                  {preset.label}
                </span>
                <span
                  className={`text-[11px] block mt-0.5 leading-snug truncate ${
                    isActive ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {preset.summary}
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="deck-title" className="text-xs font-medium text-slate-700">
              Deck Title &amp; PDF Name
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {deckTitle.length}/70
            </span>
          </div>
          <input
            id="deck-title"
            type="text"
            value={deckTitle}
            maxLength={70}
            onChange={(e) => updateFormField('deckTitle', e.target.value)}
            placeholder="Calming Strategy Cards for Kids"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Card Grid & Print Guides */}
      <section aria-labelledby="section-layout" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-layout" className="text-xs font-semibold text-slate-900">
            2. Card Grid &amp; Cut Guides
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular whitespace-nowrap">
            {cardsPerPage} cards / page
          </span>
        </div>

        <div
          role="group"
          aria-label="Card grid layout"
          className="grid grid-cols-2 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
        >
          {(
            [
              { id: '2x2', label: '2 × 2 Large', sub: '4 / page' },
              { id: '3x3', label: '3 × 3 Pocket', sub: '9 / page' },
            ] as const
          ).map((option) => {
            const isSelected = gridMode === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('gridMode', option.id)}
                className={`min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{option.label}</span>
                <span className="ml-1.5 text-[11px] text-slate-400 font-tabular">
                  {option.sub}
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-2 pt-0.5">
          <label className="flex items-center justify-between gap-3 text-xs text-slate-700 cursor-pointer select-none">
            <span>Dashed cut lines &amp; trim ticks</span>
            <input
              type="checkbox"
              checked={showCutLines}
              onChange={(e) => updateFormField('showCutLines', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
            />
          </label>
          <label className="flex items-center justify-between gap-3 text-xs text-slate-700 cursor-pointer select-none">
            <span>Keyring hole-punch guide</span>
            <input
              type="checkbox"
              checked={showHolePunch}
              onChange={(e) => updateFormField('showHolePunch', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
            />
          </label>
          <label className="flex items-center justify-between gap-3 text-xs text-slate-700 cursor-pointer select-none">
            <span>Show skill category label</span>
            <input
              type="checkbox"
              checked={showCategoryLabel}
              onChange={(e) =>
                updateFormField('showCategoryLabel', e.target.checked)
              }
              className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
            />
          </label>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Interactive Card Deck Editor */}
      <CardDeckEditor
        cards={cards}
        cardsPerPage={cardsPerPage}
        onUpdateCard={handleUpdateCard}
        onMoveCard={handleMoveCard}
        onRemoveCard={handleRemoveCard}
        onAddCard={handleAddCard}
      />

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Card Assembly Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 65–110 lb (176–300 gsm) cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; in your PDF viewer so every 2×2 or 3×3 card aligns
          cleanly inside the 36 pt print-safe margin.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Trim &amp; Laminate
          </strong>
          Cut along the dashed gutter lines with scissors or a paper trimmer. Laminating with 3–5
          mil pouches makes cards durable for calm-down corners.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Optional Keyring Deck
          </strong>
          Enable the hole-punch guide, punch the top-left corner of each card, and clip the deck
          onto a 1-inch binder ring or lanyard for portable coping support.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Calming Strategy Cards Maker"
      toolSubtitle="Customize card decks, prompts, illustrations, grid & styles"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <StrategyCardCanvas
          deckTitle={deckTitle}
          cards={cards}
          gridMode={gridMode}
          showCutLines={showCutLines}
          showHolePunch={showHolePunch}
          showCategoryLabel={showCategoryLabel}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
