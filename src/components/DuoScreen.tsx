import React from 'react';
import { 
  ArrowLeft, 
  Play, 
  Sparkles, 
  MapPin, 
  Compass, 
  TreePine, 
  Quote,
  Clock,
  ArrowRight
} from 'lucide-react';
import { DUOS, PROTAGONISTS } from '../data/mockData';
import { ViewScreen, Duo } from '../types';

interface DuoScreenProps {
  duoId: string;
  onNavigate: (screen: ViewScreen) => void;
}

export const DuoScreen: React.FC<DuoScreenProps> = ({ duoId, onNavigate }) => {
  const duo = DUOS.find(d => d.id === duoId) || DUOS[0];
  const isBeninSeries = duo.documentaryId === 'finagnon-qosqorico' || duo.documentaryTitle?.toLowerCase().includes('benin');
  const displaySeriesTitle = isBeninSeries ? 'Bénin < > Le Monde' : duo.documentaryTitle;

  return (
    <div className="min-h-screen bg-[#F3E9D2]/40 pb-20">
      
      {/* 1. CLAIRIÈRE TOP BANNER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* Navigation back and switch duos */}
        <div className="flex items-center justify-between border-b border-[#E7E5E4] pb-4">
          <button
            onClick={() => onNavigate({ type: 'documentary_detail', documentaryId: duo.documentaryId })}
            className="text-xs font-semibold text-[#8B6845] hover:text-[#1C1917] flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour à la série {displaySeriesTitle}</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#68655D] hidden sm:inline">Autre clairière :</span>
            <select
              value={duo.id}
              onChange={(e) => onNavigate({ type: 'duo_detail', duoId: e.target.value })}
              className="text-xs bg-[#FFFFFF] border border-[#E7E5E4] rounded-lg px-2.5 py-1.5 text-[#1C1917]"
            >
              {DUOS.map(item => {
                const itemIsBenin = item.documentaryId === 'finagnon-qosqorico' || item.documentaryTitle?.toLowerCase().includes('benin');
                const itemTitle = itemIsBenin ? 'Bénin < > Le Monde' : item.documentaryTitle;
                return (
                  <option key={item.id} value={item.id}>
                    {itemTitle} — {item.protagonistA.name.split(' ')[0]} × {item.protagonistB.name.split(' ')[0]}
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        {/* Glade Header */}
        <div className="py-8 text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C89B3C]/15 border border-[#C89B3C]/30 text-xs font-bold text-[#8B6845]">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
            NIVEAU 2 : LA CLAIRIÈRE ÉDITORIALE • {duo.episodeNumber}
          </div>

          <div className="space-y-1">
            <span className="inline-block px-3 py-1 rounded-full bg-[#A2482B] text-white font-bold text-xs shadow-xs mb-2">
              {displaySeriesTitle}
            </span>
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1917]">
              {duo.protagonistA.name} ({duo.protagonistA.country} {duo.protagonistA.flag}) <span className="text-[#C89B3C] font-light">×</span> {duo.protagonistB.name} ({duo.protagonistB.country} {duo.protagonistB.flag})
            </h1>
          </div>

          <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E7E5E4] shadow-card mt-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8B6845] block mb-1">
              La Question Commune
            </span>
            <p className="font-editorial italic text-lg sm:text-xl text-[#1C1917] leading-snug">
              « {duo.centralQuestion} »
            </p>
          </div>
        </div>

      </div>

      {/* 2. THE TWO FACING UNIVERSES (CONTRASTED CLAIRIÈRE) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 relative">
          
          {/* Central Intersection Golden Token for Desktop */}
          <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-[#FFFFFF] border-2 border-[#C89B3C] shadow-lg items-center justify-center text-[#8B6845] font-editorial text-lg font-bold">
            ×
          </div>

          {/* ================= PROTAGONIST A ================= */}
          <div className="bg-[#FFFFFF] rounded-3xl border border-[#E7E5E4] overflow-hidden shadow-card flex flex-col justify-between">
            <div>
              {/* Universe Header Banner */}
              <div className="p-4 bg-[#FAFAF9] border-b border-[#E7E5E4] flex items-center justify-between text-xs">
                <span className="font-bold text-[#C89B3C] uppercase tracking-wider">
                  UNIVERS {duo.protagonistA.universeTag}
                </span>
                <span className="text-[#68655D] flex items-center gap-1 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#8B6845]" />
                  {duo.protagonistA.territory} {duo.protagonistA.flag}
                </span>
              </div>

              {/* Portrait & Media Teaser */}
              <div className="p-6 space-y-6">
                
                <div className="flex flex-col sm:flex-row items-center gap-5">
                  <div 
                    onClick={() => onNavigate({
                      type: 'video_player',
                      story: duo.storyA,
                      protagonist: duo.protagonistA,
                      duoId: duo.id,
                      documentaryTitle: duo.documentaryTitle
                    })}
                    className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 group/thumb cursor-pointer"
                    title={`Visionner l'histoire de ${duo.protagonistA.name}`}
                  >
                    <img
                      src={duo.protagonistA.photoUrl}
                      alt={duo.protagonistA.name}
                      className="w-full h-full object-cover rounded-2xl shadow-sm border-2 border-[#C89B3C]/40 group-hover/thumb:border-[#C89B3C] transition-all"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 rounded-2xl bg-black/20 group-hover/thumb:bg-black/40 transition-colors flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center bg-black/70 group-hover/thumb:bg-black/70 border border-transparent group-hover/thumb:border-white/40 group-hover/thumb:ring-2 group-hover/thumb:ring-white/20 transition-all shadow-md">
                        <Play className="w-5 h-5 text-white fill-white ml-0.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] group-hover/thumb:scale-110 transition-transform" />
                      </div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#E7E5E4] shadow flex items-center justify-center text-sm z-10">
                      {duo.protagonistA.flag}
                    </div>
                  </div>

                  <div className="text-center sm:text-left space-y-0.5 font-sans">
                    <h3 className="font-editorial text-sm sm:text-base font-bold text-[#1C1917] tracking-tight leading-tight pb-0.5">
                      {duo.protagonistA.name.split(' ')[0]}
                    </h3>
                    <button
                      onClick={() => onNavigate({ type: 'protagonist_profile', protagonistId: duo.protagonistA.id })}
                      className="inline-flex items-center gap-1 text-xs text-[#C89B3C] hover:underline pt-1 font-semibold"
                    >
                      <TreePine className="w-3.5 h-3.5" />
                      Voir son arbre vivant
                    </button>
                  </div>
                </div>

                {/* Direct Quote Excerpt */}
                <div className="p-5 rounded-2xl bg-[#FAFAF9] border-l-4 border-[#C89B3C] space-y-2">
                  <Quote className="w-5 h-5 text-[#C89B3C] opacity-70" />
                  <p className="font-editorial italic text-base text-[#1C1917] leading-relaxed">
                    {duo.quoteA}
                  </p>
                </div>

                {/* Video Story Meta */}
                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E7E5E4] space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#68655D]">
                    <span className="font-bold text-[#1C1917]">
                      Histoire : {duo.storyA.title}
                    </span>
                    <span className="flex items-center gap-1 text-[#8B6845]">
                      <Clock className="w-3.5 h-3.5" />
                      {duo.storyA.duration}
                    </span>
                  </div>
                  <p className="text-xs text-[#68655D] leading-relaxed">
                    {duo.storyA.summary}
                  </p>
                </div>

              </div>
            </div>

            {/* CTA Immersion A */}
            <div className="p-6 pt-0">
              <button
                onClick={() => onNavigate({
                  type: 'video_player',
                  story: duo.storyA,
                  protagonist: duo.protagonistA,
                  duoId: duo.id,
                  documentaryTitle: duo.documentaryTitle
                })}
                className="w-full py-3.5 rounded-xl bg-[#1C1917] hover:bg-[#0E0D0B] text-[#FFFFFF] font-medium text-sm transition-all shadow-md flex items-center justify-center gap-2.5 group"
                id="duo-watch-a-btn"
              >
                <div className="w-8 h-8 rounded-full bg-black/60 border border-[#C89B3C] ring-2 ring-[#C89B3C]/30 flex items-center justify-center text-[#C89B3C] group-hover:scale-110 transition-transform shadow-[0_0_12px_rgba(200,155,60,0.5)]">
                  <Play className="w-4 h-4 fill-[#C89B3C] text-[#C89B3C] ml-0.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]" />
                </div>
                <span>Regarder l'histoire de {duo.protagonistA.name.split(' ')[0]}</span>
              </button>
            </div>
          </div>

          {/* ================= PROTAGONIST B ================= */}
          <div className="bg-[#FFFFFF] rounded-3xl border border-[#E7E5E4] overflow-hidden shadow-card flex flex-col justify-between">
            <div>
              {/* Universe Header Banner */}
              <div className="p-4 bg-[#FAFAF9] border-b border-[#E7E5E4] flex items-center justify-between text-xs">
                <span className="font-bold text-[#8B6845] uppercase tracking-wider">
                  UNIVERS {duo.protagonistB.universeTag}
                </span>
                <span className="text-[#68655D] flex items-center gap-1 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#8B6845]" />
                  {duo.protagonistB.territory} {duo.protagonistB.flag}
                </span>
              </div>

              {/* Portrait & Media Teaser */}
              <div className="p-6 space-y-6">
                
                <div className="flex flex-col sm:flex-row items-center gap-5">
                  <div 
                    onClick={() => onNavigate({
                      type: 'video_player',
                      story: duo.storyB,
                      protagonist: duo.protagonistB,
                      duoId: duo.id,
                      documentaryTitle: duo.documentaryTitle
                    })}
                    className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 group/thumb cursor-pointer"
                    title={`Visionner l'histoire de ${duo.protagonistB.name}`}
                  >
                    <img
                      src={duo.protagonistB.photoUrl}
                      alt={duo.protagonistB.name}
                      className="w-full h-full object-cover rounded-2xl shadow-sm border-2 border-[#8B6845]/40 group-hover/thumb:border-[#C89B3C] transition-all"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 rounded-2xl bg-black/20 group-hover/thumb:bg-black/40 transition-colors flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center bg-black/70 group-hover/thumb:bg-black/70 border border-transparent group-hover/thumb:border-white/40 group-hover/thumb:ring-2 group-hover/thumb:ring-white/20 transition-all shadow-md">
                        <Play className="w-5 h-5 text-white fill-white ml-0.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] group-hover/thumb:scale-110 transition-transform" />
                      </div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#E7E5E4] shadow flex items-center justify-center text-sm z-10">
                      {duo.protagonistB.flag}
                    </div>
                  </div>

                  <div className="text-center sm:text-left space-y-0.5 font-sans">
                    <h3 className="font-editorial text-sm sm:text-base font-bold text-[#1C1917] tracking-tight leading-tight pb-0.5">
                      {duo.protagonistB.name.split(' ')[0]}
                    </h3>
                    <button
                      onClick={() => onNavigate({ type: 'protagonist_profile', protagonistId: duo.protagonistB.id })}
                      className="inline-flex items-center gap-1 text-xs text-[#C89B3C] hover:underline pt-1 font-semibold"
                    >
                      <TreePine className="w-3.5 h-3.5" />
                      Voir son arbre vivant
                    </button>
                  </div>
                </div>

                {/* Direct Quote Excerpt */}
                <div className="p-5 rounded-2xl bg-[#FAFAF9] border-l-4 border-[#8B6845] space-y-2">
                  <Quote className="w-5 h-5 text-[#8B6845] opacity-70" />
                  <p className="font-editorial italic text-base text-[#1C1917] leading-relaxed">
                    {duo.quoteB}
                  </p>
                </div>

                {/* Video Story Meta */}
                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E7E5E4] space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#68655D]">
                    <span className="font-bold text-[#1C1917]">
                      Histoire : {duo.storyB.title}
                    </span>
                    <span className="flex items-center gap-1 text-[#8B6845]">
                      <Clock className="w-3.5 h-3.5" />
                      {duo.storyB.duration}
                    </span>
                  </div>
                  <p className="text-xs text-[#68655D] leading-relaxed">
                    {duo.storyB.summary}
                  </p>
                </div>

              </div>
            </div>

            {/* CTA Immersion B */}
            <div className="p-6 pt-0">
              <button
                onClick={() => onNavigate({
                  type: 'video_player',
                  story: duo.storyB,
                  protagonist: duo.protagonistB,
                  duoId: duo.id,
                  documentaryTitle: duo.documentaryTitle
                })}
                className="w-full py-3.5 rounded-xl bg-[#1C1917] hover:bg-[#0E0D0B] text-[#FFFFFF] font-medium text-sm transition-all shadow-md flex items-center justify-center gap-2.5 group"
                id="duo-watch-b-btn"
              >
                <div className="w-8 h-8 rounded-full bg-black/60 border border-[#C89B3C] ring-2 ring-[#C89B3C]/30 flex items-center justify-center text-[#C89B3C] group-hover:scale-110 transition-transform shadow-[0_0_12px_rgba(200,155,60,0.5)]">
                  <Play className="w-4 h-4 fill-[#C89B3C] text-[#C89B3C] ml-0.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]" />
                </div>
                <span>Regarder l'histoire de {duo.protagonistB.name.split(' ')[0]}</span>
              </button>
            </div>
          </div>

        </div>

        {/* 3. EDITORIAL DIALOGUE REFLECTION & TRANSMISSION BRIDGE */}
        <div className="mt-12 p-8 rounded-3xl bg-[#FFFFFF] border border-[#E7E5E4] shadow-card space-y-4 text-center max-w-4xl mx-auto">
          <span className="text-xs uppercase font-bold tracking-wider text-[#8B6845]">
            La Passerelle Humaine
          </span>
          <p className="font-editorial italic text-base sm:text-lg text-[#1C1917] leading-relaxed">
            « {duo.editorialReflection} »
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4 text-xs font-semibold">
            <button
              onClick={() => onNavigate({ type: 'transmission_detail', protagonistId: duo.protagonistA.id, transmissionId: 't-1' })}
              className="px-4 py-2 rounded-xl bg-[#FAFAF9] hover:bg-[#E7E5E4] text-[#1C1917] transition-colors flex items-center gap-1.5"
            >
              <span>Explorer la transmission de {duo.protagonistA.name.split(' ')[0]}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            
            <button
              onClick={() => onNavigate({ type: 'protagonist_profile', protagonistId: duo.protagonistB.id })}
              className="px-4 py-2 rounded-xl bg-[#FAFAF9] hover:bg-[#E7E5E4] text-[#1C1917] transition-colors flex items-center gap-1.5"
            >
              <span>Ouvrir l'arbre de {duo.protagonistB.name.split(' ')[0]}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
