import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronUp,
  FilePlus2,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import type {
  CardCategory,
  StrategyCard,
  StrategyIconId,
} from '../types/print';
import {
  ACCENT_SWATCH_LABELS,
  CATEGORY_LABELS,
  ICON_OPTIONS,
} from '../data/cardDecks';
import { StrategyArtwork, type ArtworkPalette } from './StrategyArtwork';

const MAX_CARDS = 24;

const PICKER_PALETTE: ArtworkPalette = {
  ink: '#1E293B',
  primary: '#CBD5E1',
  secondary: '#E2E8F0',
  softTint: '#F8FAFC',
  warmAccent: '#F1F5F9',
  highlight: '#FFFFFF',
  isMonochrome: true,
};

interface CardDeckEditorProps {
  cards: StrategyCard[];
  cardsPerPage: number;
  onUpdateCard: (cardId: string, patch: Partial<StrategyCard>) => void;
  onMoveCard: (cardId: string, direction: 'up' | 'down') => void;
  onRemoveCard: (cardId: string) => void;
  onAddCard: (isBlank: boolean) => string | null;
}

export function CardDeckEditor({
  cards,
  cardsPerPage,
  onUpdateCard,
  onMoveCard,
  onRemoveCard,
  onAddCard,
}: CardDeckEditorProps) {
  const [editingCardId, setEditingCardId] = useState<string | null>(null);

  const enabledCount = cards.filter((card) => card.enabled).length;
  const effectivePages = Math.max(1, Math.ceil(Math.max(1, enabledCount) / cardsPerPage));
  const pageWord = effectivePages === 1 ? 'page' : 'pages';
  const atLimit = cards.length >= MAX_CARDS;

  const handleAdd = (isBlank: boolean) => {
    const createdId = onAddCard(isBlank);
    if (createdId) {
      setEditingCardId(createdId);
    }
  };

  return (
    <section aria-labelledby="section-cards" className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 id="section-cards" className="text-xs font-semibold text-slate-900">
          3. Cards in Deck
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular whitespace-nowrap">
          {enabledCount} active · {effectivePages} {pageWord}
        </span>
      </div>

      {/* Add Custom / Blank Card Actions */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          disabled={atLimit}
          onClick={() => handleAdd(false)}
          className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-800 hover:border-slate-300 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
        >
          <Plus className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
          <span>Add Strategy</span>
        </button>
        <button
          type="button"
          disabled={atLimit}
          onClick={() => handleAdd(true)}
          className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-800 hover:border-slate-300 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
        >
          <FilePlus2 className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
          <span>Blank Card</span>
        </button>
      </div>

      {enabledCount === 0 ? (
        <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 leading-snug">
          No cards are currently checked. Enable at least one card below, or a blank template card will print by default.
        </p>
      ) : null}

      {/* Card Rows List */}
      <div className="max-h-[340px] lg:max-h-[370px] overflow-y-auto space-y-2 pr-0.5">
        {cards.map((card, index) => {
          const isEditing = editingCardId === card.id;
          const swatch =
            ACCENT_SWATCH_LABELS[card.colorIndex % ACCENT_SWATCH_LABELS.length] ??
            ACCENT_SWATCH_LABELS[0];

          return (
            <div
              key={card.id}
              className={`rounded-xl border transition-colors ${
                isEditing
                  ? 'border-slate-900 bg-white'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              {/* Summary Row */}
              <div className="flex items-center gap-2 px-2.5 py-2">
                <input
                  type="checkbox"
                  checked={card.enabled}
                  onChange={(e) =>
                    onUpdateCard(card.id, { enabled: e.target.checked })
                  }
                  aria-label={`Include ${card.title || 'card'}`}
                  className="w-4 h-4 rounded border-slate-300 text-slate-900 accent-slate-900 shrink-0 cursor-pointer"
                />

                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 border border-slate-900/15 ${swatch.dotClass}`}
                  aria-hidden="true"
                />

                <button
                  type="button"
                  onClick={() =>
                    setEditingCardId(isEditing ? null : card.id)
                  }
                  className="min-w-0 flex-1 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded"
                >
                  <p
                    className={`text-xs font-medium truncate ${
                      card.enabled ? 'text-slate-900' : 'text-slate-400 line-through'
                    }`}
                  >
                    {card.title || 'Untitled Strategy'}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {card.isBlank
                      ? 'Blank write-your-own card'
                      : CATEGORY_LABELS[card.category]}
                  </p>
                </button>

                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => onMoveCard(card.id, 'up')}
                    aria-label={`Move ${card.title || 'card'} up`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={index === cards.length - 1}
                    onClick={() => onMoveCard(card.id, 'down')}
                    aria-label={`Move ${card.title || 'card'} down`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingCardId(isEditing ? null : card.id)
                    }
                    aria-expanded={isEditing}
                    aria-label={
                      isEditing
                        ? `Close editor for ${card.title || 'card'}`
                        : `Edit ${card.title || 'card'}`
                    }
                    className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                      isEditing
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {isEditing ? (
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={cards.length <= 1}
                    onClick={() => {
                      if (isEditing) {
                        setEditingCardId(null);
                      }
                      onRemoveCard(card.id);
                    }}
                    aria-label={`Remove ${card.title || 'card'}`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Expanded Inline Editor */}
              {isEditing ? (
                <div className="border-t border-slate-200 bg-slate-50/75 px-3 py-3 rounded-b-xl space-y-3">
                  {/* Card Title */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor={`card-title-${card.id}`}
                        className="text-[11px] font-medium text-slate-700"
                      >
                        Card Title
                      </label>
                      <span className="text-[11px] text-slate-400 font-mono font-tabular">
                        {card.title.length}/32
                      </span>
                    </div>
                    <input
                      id={`card-title-${card.id}`}
                      type="text"
                      maxLength={32}
                      value={card.title}
                      onChange={(e) =>
                        onUpdateCard(card.id, { title: e.target.value })
                      }
                      placeholder="Star Breathing"
                      className="w-full min-h-[38px] px-2.5 py-1.5 text-base lg:text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none"
                    />
                  </div>

                  {/* Blank Write-Your-Own Toggle */}
                  <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={card.isBlank}
                      onChange={(e) =>
                        onUpdateCard(card.id, { isBlank: e.target.checked })
                      }
                      className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
                    />
                    <span>Blank &ldquo;Write Your Own&rdquo; card (sketch box &amp; lines)</span>
                  </label>

                  {!card.isBlank ? (
                    <>
                      {/* Prompt Copy */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <label
                            htmlFor={`card-prompt-${card.id}`}
                            className="text-[11px] font-medium text-slate-700"
                          >
                            Step-by-Step Prompt
                          </label>
                          <span className="text-[11px] text-slate-400 font-mono font-tabular">
                            {card.prompt.length}/110
                          </span>
                        </div>
                        <textarea
                          id={`card-prompt-${card.id}`}
                          rows={2}
                          maxLength={110}
                          value={card.prompt}
                          onChange={(e) =>
                            onUpdateCard(card.id, { prompt: e.target.value })
                          }
                          placeholder="Trace an imaginary star with your finger while slowly breathing in and out."
                          className="w-full px-2.5 py-1.5 text-base lg:text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none resize-none leading-snug"
                        />
                      </div>

                      {/* Category Select */}
                      <div className="space-y-1">
                        <label
                          htmlFor={`card-cat-${card.id}`}
                          className="text-[11px] font-medium text-slate-700 block"
                        >
                          Category
                        </label>
                        <select
                          id={`card-cat-${card.id}`}
                          value={card.category}
                          onChange={(e) =>
                            onUpdateCard(card.id, {
                              category: e.target.value as CardCategory,
                            })
                          }
                          className="w-full min-h-[38px] px-2.5 py-1.5 text-base lg:text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none"
                        >
                          {(Object.keys(CATEGORY_LABELS) as CardCategory[]).map(
                            (catKey) => (
                              <option key={catKey} value={catKey}>
                                {CATEGORY_LABELS[catKey]}
                              </option>
                            )
                          )}
                        </select>
                      </div>

                      {/* Vector Illustration Picker */}
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-medium text-slate-700 block">
                          Vector Illustration
                        </span>
                        <div className="grid grid-cols-6 gap-1.5">
                          {ICON_OPTIONS.map((iconOpt) => {
                            const selected = card.iconId === iconOpt.id;
                            return (
                              <button
                                key={iconOpt.id}
                                type="button"
                                title={iconOpt.label}
                                aria-label={iconOpt.label}
                                aria-pressed={selected}
                                onClick={() =>
                                  onUpdateCard(card.id, {
                                    iconId: iconOpt.id as StrategyIconId,
                                  })
                                }
                                className={`p-1 rounded-lg border flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                                  selected
                                    ? 'border-slate-900 bg-white shadow-xs'
                                    : 'border-slate-200 bg-white/80 hover:border-slate-400'
                                }`}
                              >
                                <svg
                                  width={32}
                                  height={26}
                                  viewBox="0 0 120 100"
                                  aria-hidden="true"
                                  className="block"
                                >
                                  <StrategyArtwork
                                    iconId={iconOpt.id}
                                    palette={PICKER_PALETTE}
                                    x={0}
                                    y={0}
                                    width={120}
                                    height={100}
                                  />
                                </svg>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  ) : null}

                  {/* Accent Color Slot Picker */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-medium text-slate-700 block">
                      Card Color Accent
                    </span>
                    <div className="flex items-center gap-2">
                      {ACCENT_SWATCH_LABELS.map((item) => {
                        const selected = card.colorIndex === item.index;
                        return (
                          <button
                            key={item.index}
                            type="button"
                            aria-label={`${item.label} accent`}
                            aria-pressed={selected}
                            onClick={() =>
                              onUpdateCard(card.id, { colorIndex: item.index })
                            }
                            className={`px-2 py-1 rounded-lg border text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                              selected
                                ? 'border-slate-900 bg-white text-slate-900'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            <span
                              className={`w-2.5 h-2.5 rounded-full block border border-slate-900/15 ${item.dotClass}`}
                              aria-hidden="true"
                            />
                            <span className="hidden sm:inline">{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
