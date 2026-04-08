import React from 'react';
import { Bird } from '../constants';

interface InfoPanelProps {
  bird: Bird;
  progress: number;
}

export const InfoPanel = ({ bird, progress }: InfoPanelProps) => {
  return (
    <aside className="w-96 border-l border-[#2D3E40]/10 flex flex-col bg-white/30 backdrop-blur-md overflow-y-auto custom-scrollbar">
      <div className="p-10 space-y-10">
        <header className="space-y-4">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-serif text-[#2D3E40]/30 uppercase tracking-[0.3em]">Species Profile</span>
            <span className="text-[10px] font-serif text-[#2D3E40]/20">ID: {bird.id.toUpperCase()}</span>
          </div>
          <h1 className="text-4xl font-serif text-[#2D3E40] tracking-tight">{bird.nameCn}</h1>
          <p className="text-sm italic text-[#2D3E40]/40 font-serif">{bird.nameLatin}</p>
          <div className="w-12 h-[1px] bg-[#4FC3F7]/30 mt-6"></div>
        </header>

        <section className="grid grid-cols-2 gap-6">
          <div className="space-y-1">
            <span className="text-[9px] font-serif text-[#2D3E40]/30 uppercase tracking-widest">Distance</span>
            <p className="text-lg font-serif text-[#2D3E40]">{bird.distance}</p>
          </div>
          <div className="space-y-1">
            <span className="text-[9px] font-serif text-[#2D3E40]/30 uppercase tracking-widest">Duration</span>
            <p className="text-lg font-serif text-[#2D3E40]">{bird.duration}</p>
          </div>
          <div className="col-span-2 space-y-1">
            <span className="text-[9px] font-serif text-[#2D3E40]/30 uppercase tracking-widest">Primary Habitat</span>
            <p className="text-sm font-serif text-[#2D3E40]/80">{bird.habitat}</p>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-[10px] font-serif text-[#2D3E40]/30 uppercase tracking-[0.3em]">Description</h3>
          <p className="text-sm leading-relaxed text-[#2D3E40]/70 font-serif">
            {bird.description}
          </p>
          <a 
            href={bird.wikiUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[10px] font-serif uppercase tracking-widest text-[#4FC3F7] hover:text-[#4FC3F7]/80 transition-colors group"
          >
            <span>Wikipedia Reference</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3 group-hover:translate-x-0.5 transition-transform">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
            </svg>
          </a>
        </section>

        <section className="space-y-6">
          <h3 className="text-[10px] font-serif text-[#2D3E40]/30 uppercase tracking-[0.3em]">Journey Insights</h3>
          <ul className="space-y-3">
            {bird.journeyFacts.map((fact, idx) => (
              <li key={idx} className="flex gap-3 items-start group">
                <span className="text-[10px] font-serif text-[#2D3E40]/20 mt-1">0{idx + 1}</span>
                <p className="text-xs font-serif text-[#2D3E40]/60 leading-relaxed group-hover:text-[#2D3E40]/90 transition-colors">
                  {fact}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-8">
          <div className="flex justify-between items-end">
            <h3 className="text-[10px] font-serif text-[#2D3E40]/30 uppercase tracking-[0.3em]">Migration Timeline</h3>
            <span className="text-[9px] font-serif text-[#2D3E40]/10">GEO-REF: WGS84</span>
          </div>
          <div className="space-y-8 relative before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-[1px] before:bg-[#4FC3F7]/10">
            {bird.milestones.map((milestone, idx) => {
              const [label, coords] = milestone.split('：'); // Note: using full-width colon from data
              const threshold = (idx / (bird.milestones.length - 1)) * 100;
              const isReached = progress >= threshold;

              return (
                <div key={idx} className={`flex gap-6 relative group transition-opacity duration-500 ${isReached ? 'opacity-100' : 'opacity-30'}`}>
                  <div className={`w-2.5 h-2.5 rounded-full border mt-1.5 z-10 transition-all duration-500 ${
                    isReached 
                      ? 'bg-[#4FC3F7] border-[#4FC3F7] shadow-[0_0_12px_rgba(79,195,247,0.4)]' 
                      : 'bg-white border-[#4FC3F7]/30'
                  }`} />
                  <div>
                    <p className={`text-sm font-serif transition-colors duration-500 ${isReached ? 'text-[#2D3E40]' : 'text-[#2D3E40]/60'}`}>{label}</p>
                    {coords && (
                      <p className="text-[10px] font-serif text-[#2D3E40]/20 mt-1 tracking-wider">
                        {coords.replace(')', '')}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* New Global Sections Links */}
          <div className="pt-6 space-y-4">
            <button 
              onClick={() => (window as any).setView?.('habitats')}
              className="w-full group flex items-center justify-between p-4 rounded-xl border border-[#2D3E40]/5 hover:border-[#4FC3F7]/30 hover:bg-[#4FC3F7]/5 transition-all duration-300"
            >
              <div className="text-left">
                <span className="block text-[8px] font-serif text-[#2D3E40]/30 uppercase tracking-widest mb-1">Global Atlas</span>
                <span className="block text-xs font-serif text-[#2D3E40]/70 group-hover:text-[#4FC3F7] transition-colors">全球鸟类栖息地</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#2D3E40]/5 flex items-center justify-center group-hover:bg-[#4FC3F7]/20 transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-[#2D3E40]/30 group-hover:text-[#4FC3F7]">
                  <path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
            </button>

            <button 
              onClick={() => (window as any).setView?.('origins')}
              className="w-full group flex items-center justify-between p-4 rounded-xl border border-[#2D3E40]/5 hover:border-[#4FC3F7]/30 hover:bg-[#4FC3F7]/5 transition-all duration-300"
            >
              <div className="text-left">
                <span className="block text-[8px] font-serif text-[#2D3E40]/30 uppercase tracking-widest mb-1">Evolutionary Roots</span>
                <span className="block text-xs font-serif text-[#2D3E40]/70 group-hover:text-[#4FC3F7] transition-colors">全世界鸟类起源地</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#2D3E40]/5 flex items-center justify-center group-hover:bg-[#4FC3F7]/20 transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-[#2D3E40]/30 group-hover:text-[#4FC3F7]">
                  <path d="M5 3v4M3 5h4M6 17v4M4 19h4M13 12l3 3 7-7M2 21l10-10" />
                </svg>
              </div>
            </button>
          </div>
        </section>

        <footer className="pt-10 border-t border-[#2D3E40]/10 opacity-30">
          <div className="flex justify-between items-center">
            <span className="text-[8px] font-serif uppercase tracking-[0.2em] text-[#2D3E40]">Ecological Archive</span>
            <span className="text-[8px] font-serif uppercase tracking-[0.2em] text-[#2D3E40]">2026.04</span>
          </div>
        </footer>
      </div>
    </aside>
  );
};
