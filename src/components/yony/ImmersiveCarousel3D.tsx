import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { celestialAudio } from '../../utils/celestialAudio';

export interface ImmersiveCarousel3DProps<T> {
  items: T[];
  activeIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  getKey: (item: T) => string;
  renderCard: (item: T, meta: { isCenter: boolean; diff: number; index: number }) => React.ReactNode;
  onCenterClick?: (item: T) => void;
  disabled?: boolean;
  prevAriaLabel?: string;
  nextAriaLabel?: string;
  emptyState?: React.ReactNode;
  allowCircular?: boolean;
}

/**
 * Expérience patrimoniale conservée : Carrousel 3D en perspective.
 * Ne monte dans le DOM que la carte centrale et ses voisines directes (diff -2 à +2),
 * avec navigation circulaire infinie (clavier, swipe tactile, drag souris et flèches latérales).
 */
export function ImmersiveCarousel3D<T>({
  items,
  activeIndex,
  onChangeIndex,
  getKey,
  renderCard,
  onCenterClick,
  disabled = false,
  prevAriaLabel = 'Carte précédente',
  nextAriaLabel = 'Carte suivante',
  emptyState,
  allowCircular = true,
}: ImmersiveCarousel3DProps<T>) {
  const total = items.length;
  const safeActive = total > 0 ? ((activeIndex % total) + total) % total : 0;

  const touchStartXRef = useRef<number>(0);
  const touchStartYRef = useRef<number>(0);
  const touchStartTimeRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const [dragOffset, setDragOffset] = useState<number>(0);

  const goToNext = useCallback(() => {
    if (total <= 1) return;
    if (!allowCircular && safeActive >= total - 1) return;
    onChangeIndex(allowCircular ? (safeActive + 1) % total : safeActive + 1);
    celestialAudio.playOrbSelect();
  }, [total, allowCircular, safeActive, onChangeIndex]);

  const goToPrev = useCallback(() => {
    if (total <= 1) return;
    if (!allowCircular && safeActive <= 0) return;
    onChangeIndex(allowCircular ? (safeActive - 1 + total) % total : safeActive - 1);
    celestialAudio.playOrbSelect();
  }, [total, allowCircular, safeActive, onChangeIndex]);

  useEffect(() => {
    if (disabled || total <= 1) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [disabled, total, goToNext, goToPrev]);

  const onTouchStart = (e: React.TouchEvent) => {
    if (disabled) return;
    if ((e.target as HTMLElement).closest('button, input, a, [role="button"]')) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
    touchStartTimeRef.current = Date.now();
    isDraggingRef.current = true;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.touches[0].clientX - touchStartXRef.current;
    const deltaY = e.touches[0].clientY - touchStartYRef.current;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 6) {
      setDragOffset(Math.max(-75, Math.min(75, deltaX * 0.45)));
    }
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const elapsed = Date.now() - touchStartTimeRef.current;
    const velocity = Math.abs(deltaX) / Math.max(1, elapsed);
    if (Math.abs(deltaX) > 24 || velocity > 0.28) {
      if (deltaX < 0) goToNext();
      else goToPrev();
    }
    setDragOffset(0);
  };

  const onMouseDown = (e: React.MouseEvent) => {
    if (disabled) return;
    if ((e.target as HTMLElement).closest('button, input, a, [role="button"]')) return;
    touchStartXRef.current = e.clientX;
    touchStartTimeRef.current = Date.now();
    isDraggingRef.current = true;
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - touchStartXRef.current;
    if (Math.abs(deltaX) > 6) {
      setDragOffset(Math.max(-75, Math.min(75, deltaX * 0.45)));
    }
  };

  const onMouseUp = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const deltaX = e.clientX - touchStartXRef.current;
    const elapsed = Date.now() - touchStartTimeRef.current;
    const velocity = Math.abs(deltaX) / Math.max(1, elapsed);
    if (Math.abs(deltaX) > 24 || velocity > 0.28) {
      if (deltaX < 0) goToNext();
      else goToPrev();
    }
    setDragOffset(0);
  };

  if (total === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        {emptyState || (
          <p className="text-sm text-stone-500">Aucun élément disponible.</p>
        )}
      </div>
    );
  }

  // Fenêtrage circulaire strict (ou borné si allowCircular=false) : ne calcule que les indices diff -2..+2
  const visibleSlots: Array<{ idx: number; diff: number }> = [];
  const seen = new Set<number>();
  for (const diff of [-2, -1, 0, 1, 2]) {
    if (!allowCircular) {
      const idx = safeActive + diff;
      if (idx < 0 || idx >= total) continue;
      if (!seen.has(idx)) {
        seen.add(idx);
        visibleSlots.push({ idx, diff });
      }
    } else {
      if (total <= 4 && Math.abs(diff) >= total) continue;
      const idx = ((safeActive + diff) % total + total) % total;
      if (!seen.has(idx)) {
        seen.add(idx);
        visibleSlots.push({ idx, diff });
      }
    }
  }

  const canGoPrev = total > 1 && (allowCircular || safeActive > 0);
  const canGoNext = total > 1 && (allowCircular || safeActive < total - 1);

  return (
    <div
      className="relative flex-1 w-full flex flex-col items-center justify-center min-h-0 py-1 select-none overflow-hidden touch-pan-y"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
    >
      {canGoPrev && (
        <button
          type="button"
          onClick={goToPrev}
          aria-label={prevAriaLabel}
          className="flex absolute left-1.5 sm:left-4 lg:left-8 z-40 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white hover:bg-[#003399] text-[#1C1917] hover:text-white border border-stone-200 hover:border-[#003399] shadow-lg items-center justify-center transition-all cursor-pointer active:scale-95"
        >
          <ChevronLeft className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
        </button>
      )}

      <div
        className="relative w-full h-full flex items-center justify-center pointer-events-none"
        style={{ perspective: '1200px', perspectiveOrigin: 'center center' }}
      >
        <div
          className="relative w-full h-full flex items-center justify-center pointer-events-none"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {visibleSlots.map(({ idx, diff }) => {
            const item = items[idx];
            const isCenter = diff === 0;

            let transformStyle = '';
            let zIndex = 10;
            let opacity = 0.35;

            if (diff === 0) {
              transformStyle = `translateX(${dragOffset}px) translateZ(60px) rotateY(${dragOffset * -0.15}deg) scale(1)`;
              zIndex = 30;
              opacity = 1;
            } else if (diff === 1) {
              transformStyle = `translateX(calc(55% + ${dragOffset}px)) translateZ(-60px) rotateY(-26deg) scale(0.86)`;
              zIndex = 20;
              opacity = 0.78;
            } else if (diff === -1) {
              transformStyle = `translateX(calc(-55% + ${dragOffset}px)) translateZ(-60px) rotateY(26deg) scale(0.86)`;
              zIndex = 20;
              opacity = 0.78;
            } else if (diff === 2) {
              transformStyle = `translateX(calc(100% + ${dragOffset}px)) translateZ(-140px) rotateY(-40deg) scale(0.72)`;
              zIndex = 10;
              opacity = 0.35;
            } else {
              transformStyle = `translateX(calc(-100% + ${dragOffset}px)) translateZ(-140px) rotateY(40deg) scale(0.72)`;
              zIndex = 10;
              opacity = 0.35;
            }

            return (
              <div
                key={getKey(item)}
                onClick={() => {
                  if (isCenter) {
                    onCenterClick?.(item);
                  } else {
                    onChangeIndex(idx);
                    celestialAudio.playOrbSelect();
                  }
                }}
                style={{
                  transform: transformStyle,
                  zIndex,
                  opacity,
                  pointerEvents: 'auto',
                  transition: isDraggingRef.current
                    ? 'none'
                    : 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.24s ease',
                }}
                className={`absolute yony-card-916 rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col justify-between select-none cursor-pointer border transition-colors ${
                  isCenter
                    ? 'border-[#E8B13A]/90 ring-2 ring-[#003399]/30 shadow-2xl'
                    : 'border-white/20 shadow-lg'
                }`}
              >
                {renderCard(item, { isCenter, diff, index: idx })}
              </div>
            );
          })}
        </div>
      </div>

      {canGoNext && (
        <button
          type="button"
          onClick={goToNext}
          aria-label={nextAriaLabel}
          className="flex absolute right-1.5 sm:right-4 lg:right-8 z-40 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white hover:bg-[#003399] text-[#1C1917] hover:text-white border border-stone-200 hover:border-[#003399] shadow-lg items-center justify-center transition-all cursor-pointer active:scale-95"
        >
          <ChevronRight className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
        </button>
      )}
    </div>
  );
}
