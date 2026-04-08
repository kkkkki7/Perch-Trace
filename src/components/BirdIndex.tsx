import React from 'react';
import { Bird, BIRDS } from '../constants';

interface BirdIndexProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export const BirdIndex = ({ selectedId, onSelect }: BirdIndexProps) => {
  return (
    <aside className="w-72 border-r border-[#2D3E40]/10 flex flex-col bg-white/30 backdrop-blur-md">
      <div className="p-8 border-b border-[#2D3E40]/5">
        <h2 className="text-[10px] font-serif font-medium tracking-[0.3em] text-[#2D3E40]/40 uppercase">Species Index</h2>
        <p className="text-[9px] text-[#2D3E40]/20 mt-1 font-serif">Total: {BIRDS.length} Records</p>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
        <ul className="space-y-1">
          {BIRDS.map((bird, idx) => (
            <li 
              key={bird.id}
              onClick={() => onSelect(bird.id)}
              className={`group cursor-pointer px-8 py-4 transition-all duration-300 relative flex items-center gap-4 ${
                selectedId === bird.id ? 'bg-[#4FC3F7]/10' : 'hover:bg-[#4FC3F7]/5'
              }`}
            >
              <span className="text-[9px] font-serif text-[#2D3E40]/20 w-4">{(idx + 1).toString().padStart(2, '0')}</span>
              <div className="flex flex-col">
                <span className={`text-sm font-serif transition-colors ${selectedId === bird.id ? 'text-[#2D3E40]' : 'text-[#2D3E40]/60'}`}>
                  {bird.nameCn}
                </span>
                <span className="text-[9px] italic text-[#2D3E40]/30 font-serif tracking-wide">
                  {bird.nameLatin}
                </span>
              </div>
              {selectedId === bird.id && (
                <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#4FC3F7] shadow-[0_0_12px_rgba(79,195,247,0.4)]" />
              )}
            </li>
          ))}
        </ul>
      </div>
      
      <div className="p-6 border-t border-[#2D3E40]/5 bg-white/20">
        <div className="flex justify-between items-center">
          <span className="text-[9px] font-serif text-[#2D3E40]/30 uppercase">Filter</span>
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-[#4FC3F7]/30"></div>
            <div className="w-2 h-2 rounded-full bg-[#F27D26]/30"></div>
          </div>
        </div>
      </div>
    </aside>
  );
};
