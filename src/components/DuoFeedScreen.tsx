import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Film, Pause, Play, Share, Volume2, VolumeX, X } from 'lucide-react';
import { celestialAudio } from '../utils/celestialAudio';
import { ViewScreen } from '../types';
import { CompetitionDuo, CompetitionDuoJurySummary } from '../domain/types';
import { yonyRepository } from '../domain/repository';
import { ResonanceFaceToFaceCard } from './ResonanceFaceToFaceCard';
import { VideoCardShareModal } from './VideoCardShareModal';
import { formatFirstLetterOnly } from '../utils/textFormatters';

interface DuoFeedScreenProps {
  onNavigate: (screen: ViewScreen) => void;
  onOpenAuth?: () => void;
  initialDocId?: string;
  initialDuoId?: string;
  initialDuoIndex?: number;
  initialSlideIndex?: 0 | 1 | 2;
  allowedSeriesIds?: string[];
}

export const DuoFeedScreen: React.FC<DuoFeedScreenProps> = ({
  onNavigate,
  onOpenAuth,
  initialDuoId,
  initialDuoIndex = 0,
  initialSlideIndex = 1,
}) => {
  const [duos, setDuos] = useState<CompetitionDuo[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(initialDuoIndex);
  const [slideIndex, setSlideIndex] = useState<0 | 1 | 2>(initialSlideIndex);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [showQuestionModal, setShowQuestionModal] = useState(false);
  const [shareModalItem, setShareModalItem] = useState<{ title: string; id: string } | null>(null);
  const [videoProgress, setVideoProgress] = useState(0);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const touchStartPos = useRef<{ x: number; y: number; time: number } | null>(null);
  const isMouseDownRef = useRef(false);
  const lastScrollTime = useRef<number>(0);

  useEffect(() => {
    let active = true;
    yonyRepository
      .getDuos()
      .then((list) => {
        if (!active) return;
        setDuos(list);
        if (initialDuoId) {
          const foundIdx = list.findIndex((d) => d.id === initialDuoId || d.slug === initialDuoId);
          if (foundIdx >= 0) setCurrentIndex(foundIdx);
        }
      })
      .catch(() => {
        if (active) setDuos([]);
      })
      .finally(() => {
        if (active) setLoadingData(false);
      });
    return () => {
      active = false;
    };
  }, [initialDuoId]);

  const safeIndex = duos.length > 0 ? currentIndex % duos.length : 0;
  const currentDuo = duos[safeIndex];

  const isInitialMountRef = useRef(true);
  useEffect(() => {
    setIsPlaying(false);
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      setSlideIndex(initialSlideIndex);
    } else {
      setSlideIndex(1);
    }
  }, [currentIndex, initialSlideIndex]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isPlaying) {
      interval = setInterval(() => {
        if (videoRef.current && videoRef.current.duration) {
          setVideoProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
        }
      }, 100);
    } else {
      setVideoProgress(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying]);

  const handleNextPublication = () => {
    if (duos.length <= 1) return;
    setIsPlaying(false);
    setSlideIndex(1);
    setCurrentIndex((prev) => (prev + 1) % duos.length);
    celestialAudio.playOrbSelect();
  };

  const handlePrevPublication = () => {
    if (duos.length <= 1) return;
    setIsPlaying(false);
    setSlideIndex(1);
    setCurrentIndex((prev) => (prev - 1 + duos.length) % duos.length);
    celestialAudio.playOrbSelect();
  };

  const goToSlide = (target: 0 | 1 | 2) => {
    setIsPlaying(false);
    setSlideIndex(target);
    celestialAudio.playOrbSelect();
  };

  const nextSlide = () => {
    if (slideIndex < 2) goToSlide((slideIndex + 1) as 0 | 1 | 2);
    else handleNextPublication();
  };

  const prevSlide = () => {
    if (slideIndex > 0) goToSlide((slideIndex - 1) as 0 | 1 | 2);
    else handlePrevPublication();
  };

  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - lastScrollTime.current < 450) return;
    if (Math.abs(e.deltaY) > 30) {
      lastScrollTime.current = now;
      if (e.deltaY > 0) handleNextPublication();
      else handlePrevPublication();
    } else if (Math.abs(e.deltaX) > 30) {
      lastScrollTime.current = now;
      if (e.deltaX > 0) nextSlide();
      else prevSlide();
    }
  };

  const handleCardTouchStart = (e: React.TouchEvent) => {
    if ((e.target as HTMLElement).closest('button, input, [role="button"]')) return;
    touchStartPos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, time: Date.now() };
    setIsDragging(true);
  };

  const handleCardTouchMove = (e: React.TouchEvent) => {
    if (!touchStartPos.current) return;
    const deltaX = e.touches[0].clientX - touchStartPos.current.x;
    const deltaY = e.touches[0].clientY - touchStartPos.current.y;
    if (Math.abs(deltaY) > Math.abs(deltaX)) {
      setDragOffset({ x: 0, y: Math.max(-130, Math.min(130, deltaY * 0.75)) });
    } else {
      setDragOffset({ x: Math.max(-110, Math.min(110, deltaX * 0.75)), y: 0 });
    }
  };

  const handleCardTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartPos.current) return;
    const deltaX = e.changedTouches[0].clientX - touchStartPos.current.x;
    const deltaY = e.changedTouches[0].clientY - touchStartPos.current.y;
    const elapsed = Math.max(1, Date.now() - touchStartPos.current.time);
    touchStartPos.current = null;
    setIsDragging(false);
    setDragOffset({ x: 0, y: 0 });

    if (Math.abs(deltaY) > Math.abs(deltaX) && (Math.abs(deltaY) > 35 || Math.abs(deltaY) / elapsed > 0.22)) {
      if (deltaY < 0) handleNextPublication();
      else handlePrevPublication();
    } else if (Math.abs(deltaX) > 35 || Math.abs(deltaX) / elapsed > 0.22) {
      if (deltaX < 0) nextSlide();
      else prevSlide();
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button, input, [role="button"]')) return;
    touchStartPos.current = { x: e.clientX, y: e.clientY, time: Date.now() };
    isMouseDownRef.current = true;
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDownRef.current || !touchStartPos.current) return;
    const deltaX = e.clientX - touchStartPos.current.x;
    const deltaY = e.clientY - touchStartPos.current.y;
    if (Math.abs(deltaY) > Math.abs(deltaX)) {
      setDragOffset({ x: 0, y: Math.max(-130, Math.min(130, deltaY * 0.75)) });
    } else {
      setDragOffset({ x: Math.max(-110, Math.min(110, deltaX * 0.75)), y: 0 });
    }
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isMouseDownRef.current || !touchStartPos.current) return;
    const deltaX = e.clientX - touchStartPos.current.x;
    const deltaY = e.clientY - touchStartPos.current.y;
    const elapsed = Math.max(1, Date.now() - touchStartPos.current.time);
    isMouseDownRef.current = false;
    touchStartPos.current = null;
    setIsDragging(false);
    setDragOffset({ x: 0, y: 0 });

    if (Math.abs(deltaY) > Math.abs(deltaX) && (Math.abs(deltaY) > 35 || Math.abs(deltaY) / elapsed > 0.22)) {
      if (deltaY < 0) handleNextPublication();
      else handlePrevPublication();
    } else if (Math.abs(deltaX) > 35 || Math.abs(deltaX) / elapsed > 0.22) {
      if (deltaX < 0) nextSlide();
      else prevSlide();
    }
  };

  const handleVoteSuccess = (duoId: string, updatedStats: CompetitionDuoJurySummary) => {
    setDuos((prev) =>
      prev.map((d) => (d.id === duoId ? { ...d, juryStats: updatedStats } : d))
    );
  };

  if (loadingData) {
    return (
      <div className="w-full h-full bg-[#FFFFFF] text-stone-700 flex items-center justify-center text-xs font-medium">
        Chargement des Duos officiels...
      </div>
    );
  }

  if (!currentDuo) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#FFFFFF] text-[#1C1917] space-y-3">
        <Film className="w-10 h-10 text-stone-300" />
        <h3 className="font-heading text-lg font-semibold">Aucun Duo disponible</h3>
        <button
          type="button"
          onClick={() => onNavigate({ type: 'nations' })}
          className="px-4 py-2 rounded-xl bg-[#003399] text-white text-xs font-semibold cursor-pointer"
        >
          Explorer les Nations
        </button>
      </div>
    );
  }

  const pA = currentDuo.protagonistA;
  const pB = currentDuo.protagonistB;
  const rawSeriesTitle = currentDuo.documentaryTitle || currentDuo.categoryLabel;
  const duoQuestion =
    currentDuo.centralQuestion ||
    currentDuo.questionTitle ||
    pA.quote ||
    'Quelle résonance ce dialogue éveille-t-il entre vos deux cultures ?';

  return (
    <div
      onWheel={handleWheel}
      className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between select-none bg-[#FFFFFF] text-[#1C1917]"
    >
      {/* ZONE CENTRALE : TRIPTYQUE 3D UNIFIÉ DU DUO (VOLET A · RENCONTRE/JURY · VOLET B) */}
      <div className="relative flex-1 flex flex-col items-center justify-center min-h-0 py-1 px-3 sm:px-4 my-auto">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Volet ou Duo précédent"
          className="flex absolute left-1.5 sm:left-4 lg:left-8 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-[#003399] text-stone-800 hover:text-white border border-stone-200 shadow-lg items-center justify-center transition-all cursor-pointer active:scale-95"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Volet ou Duo suivant"
          className="flex absolute right-1.5 sm:right-4 lg:right-8 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-[#003399] text-stone-800 hover:text-white border border-stone-200 shadow-lg items-center justify-center transition-all cursor-pointer active:scale-95"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          onTouchStart={handleCardTouchStart}
          onTouchMove={handleCardTouchMove}
          onTouchEnd={handleCardTouchEnd}
          onTouchCancel={() => {
            touchStartPos.current = null;
            setIsDragging(false);
            setDragOffset({ x: 0, y: 0 });
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          className="relative w-full flex-1 flex items-center justify-center min-h-0 select-none touch-none"
          style={{ perspective: '1200px', perspectiveOrigin: 'center center' }}
        >
          <div
            className="relative w-full h-full flex items-center justify-center pointer-events-none"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {[0, 1, 2].map((idx) => {
              const diff = idx - slideIndex;
              const isCenter = diff === 0;

              let transformStyle = '';
              let zIndex = 10;
              let opacity = 0;
              let pointerEvents: 'auto' | 'none' = 'none';

              if (diff === 0) {
                transformStyle = `translateX(${dragOffset.x}px) translateY(${dragOffset.y}px) translateZ(45px) rotateY(${dragOffset.x * -0.1}deg) scale(1)`;
                zIndex = 30;
                opacity = 1;
                pointerEvents = 'auto';
              } else if (diff === 1) {
                transformStyle = `translateX(calc(58% + ${dragOffset.x}px)) translateY(${dragOffset.y * 0.4}px) translateZ(-50px) rotateY(-22deg) scale(0.86)`;
                zIndex = 20;
                opacity = 0.78;
                pointerEvents = 'auto';
              } else if (diff === -1) {
                transformStyle = `translateX(calc(-58% + ${dragOffset.x}px)) translateY(${dragOffset.y * 0.4}px) translateZ(-50px) rotateY(22deg) scale(0.86)`;
                zIndex = 20;
                opacity = 0.78;
                pointerEvents = 'auto';
              } else {
                transformStyle = `translateX(calc(${diff > 0 ? '110%' : '-110%'} + ${dragOffset.x}px)) translateZ(-160px) rotateY(${diff > 0 ? '-35deg' : '35deg'}) scale(0.72)`;
                zIndex = 10;
                opacity = 0.35;
                pointerEvents = 'auto';
              }

              return (
                <div
                  key={`duo-slide-${currentDuo.id}-${idx}`}
                  onClick={() => {
                    if (!isCenter) {
                      goToSlide(idx as 0 | 1 | 2);
                    } else if (idx !== 1) {
                      setIsPlaying((p) => !p);
                    }
                  }}
                  style={{
                    transform: transformStyle,
                    zIndex,
                    opacity,
                    pointerEvents,
                    transition: isDragging
                      ? 'none'
                      : 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.26s ease',
                  }}
                  className={`absolute aspect-[9/16] w-[min(calc(100vw-64px),calc((100dvh-250px)*9/16))] max-w-[228px] sm:max-w-[270px] md:max-w-[290px] h-[min(400px,calc(100dvh-250px))] sm:h-[min(465px,calc(100dvh-225px))] md:h-[min(505px,calc(100dvh-205px))] rounded-2xl sm:rounded-3xl overflow-hidden border ${
                    idx === 1 ? 'bg-white text-[#0B2A66]' : 'bg-[#071538] text-white'
                  } flex flex-col justify-between select-none ${
                    isCenter
                      ? idx === 1
                        ? 'border-stone-200/90 shadow-[0_18px_46px_rgba(15,23,42,0.14)]'
                        : 'border-[#E8B13A]/90 shadow-2xl ring-2 ring-[#003399]/25'
                      : 'border-white/20 shadow-lg cursor-pointer'
                  }`}
                >
                  {idx === 1 ? (
                    <ResonanceFaceToFaceCard
                      protagonistA={pA}
                      protagonistB={pB}
                      nationALabel={`${currentDuo.nationAFlag} ${currentDuo.nationAName}`}
                      nationBLabel={`${currentDuo.nationBFlag} ${currentDuo.nationBName}`}
                      categoryId={currentDuo.categoryId}
                      categoryLabel={currentDuo.categoryLabel}
                      ikinElement={currentDuo.ikinElement}
                      sharedValue={currentDuo.sharedValue}
                      sharedValueFormula={currentDuo.sharedValueFormula}
                      seriesTitle={rawSeriesTitle}
                      duoQuestion={duoQuestion}
                      duoId={currentDuo.id}
                      juryStats={currentDuo.juryStats}
                      isActive={isCenter}
                      onNavigateToSlide={goToSlide}
                      onNavigateToPortrait={(id) =>
                        onNavigate({
                          type: 'profile',
                          protagonistId: id,
                          returnTo: {
                            type: 'duo_feed',
                            currentDuoIndex: safeIndex,
                            initialSlideIndex: 1,
                          },
                        })
                      }
                      onVoteSuccess={(stats) => handleVoteSuccess(currentDuo.id, stats)}
                      onRequireAuth={onOpenAuth}
                      onShare={() =>
                        setShareModalItem({
                          title: `${currentDuo.sharedValue || 'Rencontre'} · ${pA.name} × ${pB.name}`,
                          id: currentDuo.id,
                        })
                      }
                    />
                  ) : (
                    (() => {
                      const protagonist = idx === 0 ? pA : pB;
                      const nationLabel =
                        idx === 0
                          ? `${currentDuo.nationAFlag} ${currentDuo.nationAName}`
                          : `${currentDuo.nationBFlag} ${currentDuo.nationBName}`;
                      const nationId = idx === 0 ? currentDuo.nationAId : currentDuo.nationBId;
                      const videoUrl = protagonist.videoAvatarUrl || '/sample.mp4';
                      const pFirstName = protagonist.firstName || protagonist.name.split(' ')[0];
                      const isThisVideoPlaying = isCenter && isPlaying;

                      return (
                        <>
                          <div className="relative z-20 pt-3.5 px-3.5 flex items-center justify-between gap-2 pointer-events-auto">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onNavigate({
                                  type: 'nation_profile',
                                  nationId,
                                  returnTo: {
                                    type: 'duo_feed',
                                    currentDuoIndex: safeIndex,
                                    initialSlideIndex: idx as 0 | 1 | 2,
                                  },
                                });
                              }}
                              className="inline-flex w-fit items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#061233]/80 hover:bg-[#003399] border border-white/20 shadow-md max-w-[75%] cursor-pointer"
                            >
                              <span className="font-heading text-[11px] font-semibold text-white truncate">
                                {nationLabel}
                              </span>
                            </button>

                            <div className="flex items-center gap-1.5">
                              {isThisVideoPlaying && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setIsMuted((m) => !m);
                                  }}
                                  className="w-8 h-8 rounded-full bg-black/55 text-white hover:bg-[#003399] border border-white/25 flex items-center justify-center cursor-pointer"
                                  title={isMuted ? 'Activer le son' : 'Couper le son'}
                                >
                                  {isMuted ? (
                                    <VolumeX className="w-3.5 h-3.5" />
                                  ) : (
                                    <Volume2 className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setIsPlaying((p) => !p);
                                }}
                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-md ${
                                  isThisVideoPlaying
                                    ? 'bg-[#003399] text-[#E8B13A] border border-[#E8B13A]'
                                    : 'bg-black/55 text-white border border-white/25 hover:bg-[#003399]'
                                }`}
                                title={isThisVideoPlaying ? 'Pause' : 'Lire'}
                                aria-label={isThisVideoPlaying ? 'Mettre en pause' : 'Lire la vidéo'}
                              >
                                {isThisVideoPlaying ? (
                                  <Pause className="w-3.5 h-3.5 fill-current" />
                                ) : (
                                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                                )}
                              </button>
                            </div>
                          </div>

                          <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
                            {isThisVideoPlaying ? (
                              <video
                                ref={videoRef}
                                key={`video-${idx}-${currentDuo.id}`}
                                src={videoUrl}
                                preload="metadata"
                                autoPlay
                                loop
                                muted={isMuted}
                                playsInline
                                className="w-full h-full object-cover pointer-events-none"
                              />
                            ) : (
                              <img
                                src={protagonist.photoUrl}
                                alt={protagonist.name}
                                referrerPolicy="no-referrer"
                                loading={Math.abs(diff) <= 1 ? 'eager' : 'lazy'}
                                decoding="async"
                                className="w-full h-full object-cover pointer-events-none"
                              />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#05102E]/90 via-transparent to-[#05102E]/40 pointer-events-none" />
                          </div>

                          {isCenter && (
                            <div
                              className="absolute right-3 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-2 pointer-events-auto"
                              onMouseDown={(e) => e.stopPropagation()}
                              onTouchStart={(e) => e.stopPropagation()}
                            >
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  celestialAudio.playOrbSelect();
                                  setShareModalItem({
                                    title: `${pFirstName} · ${currentDuo.sharedValue || 'Duo'}`,
                                    id: `${currentDuo.id}-${idx}`,
                                  });
                                }}
                                className="w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                                title={`Partager ${pFirstName}`}
                                aria-label={`Partager ${pFirstName}`}
                              >
                                <Share className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}

                          <div
                            className="relative z-20 mt-auto p-3.5 flex items-end justify-between gap-2 pointer-events-auto"
                            onMouseDown={(e) => e.stopPropagation()}
                            onTouchStart={(e) => e.stopPropagation()}
                          >
                            <div className="min-w-0">
                              <p className="flex items-baseline gap-1.5 text-xs font-bold tracking-wide truncate">
                                <span className="text-[#E8B13A]">
                                  {currentDuo.sharedValue || 'Équité'}
                                </span>
                                <span className="text-stone-400" aria-hidden="true">
                                  ·
                                </span>
                                <span className="text-white">
                                  {formatFirstLetterOnly(currentDuo.categoryLabel)}
                                </span>
                              </p>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onNavigate({
                                    type: 'profile',
                                    protagonistId: protagonist.id,
                                    returnTo: {
                                      type: 'duo_feed',
                                      currentDuoIndex: safeIndex,
                                      initialSlideIndex: idx as 0 | 1 | 2,
                                    },
                                  });
                                }}
                                className="inline-flex items-center gap-1.5 font-heading text-base sm:text-[17px] font-semibold tracking-tight leading-snug text-white drop-shadow truncate hover:text-[#E8B13A] transition-colors cursor-pointer"
                                title={`Voir le profil de ${pFirstName}`}
                              >
                                <span className="truncate">{pFirstName}</span>
                              </button>
                              {protagonist.role && (
                                <p className="text-[11px] text-white/80 font-medium leading-tight truncate">
                                  {protagonist.role}
                                </p>
                              )}
                              {isThisVideoPlaying && (
                                <div className="w-20 h-1 bg-white/25 rounded-full overflow-hidden mt-1.5">
                                  <div
                                    className="h-full bg-[#E8B13A] transition-all duration-100 rounded-full"
                                    style={{ width: `${Math.max(2, Math.min(100, videoProgress))}%` }}
                                  />
                                </div>
                              )}
                            </div>
                          </div>
                        </>
                      );
                    })()
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {showQuestionModal && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-transparent"
          onClick={() => setShowQuestionModal(false)}
        >
          <div
            className="w-[min(calc(100vw-64px),290px)] max-w-[228px] sm:max-w-[270px] md:max-w-[290px] bg-white text-stone-900 rounded-3xl p-5 shadow-[0_18px_48px_rgba(15,23,42,0.24)] border border-stone-200 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-stone-100">
              <span className="text-xs font-bold text-[#003399] uppercase tracking-wider">
                Question du Duo
              </span>
              <button
                type="button"
                onClick={() => setShowQuestionModal(false)}
                className="text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm font-semibold text-stone-900 leading-relaxed">
              « {duoQuestion} »
            </p>
          </div>
        </div>
      )}

      {shareModalItem && (
        <VideoCardShareModal
          isOpen={Boolean(shareModalItem)}
          onClose={() => setShareModalItem(null)}
          videoTitle={shareModalItem.title}
          videoId={shareModalItem.id}
        />
      )}
    </div>
  );
};
