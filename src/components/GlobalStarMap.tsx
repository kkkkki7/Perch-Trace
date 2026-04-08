import React from 'react';
import { motion } from 'motion/react';
import { GlobalPoint } from '../constants';

interface GlobalStarMapProps {
  points: GlobalPoint[];
  title: string;
  subtitle: string;
  onBack: () => void;
}

export const GlobalStarMap = ({ points, title, subtitle, onBack }: GlobalStarMapProps) => {
  return (
    <div className="flex-1 relative bg-[#121212] overflow-hidden flex flex-col">
      {/* Background World Map */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
        <svg viewBox="0 0 1000 600" className="w-full h-full text-white fill-current">
          <path d="M150,150 L180,140 L220,150 L250,180 L280,220 L270,280 L240,320 L200,350 L150,380 L120,350 L100,280 L110,200 Z" /> {/* N. America */}
          <path d="M300,380 L350,350 L420,380 L450,450 L420,550 L350,580 L300,520 Z" /> {/* S. America */}
          <path d="M480,150 L550,120 L620,140 L650,200 L620,250 L550,280 L480,250 Z" /> {/* Europe */}
          <path d="M480,280 L550,280 L620,320 L650,400 L620,520 L550,550 L480,520 L450,400 Z" /> {/* Africa */}
          <path d="M620,140 L750,120 L900,150 L950,250 L900,400 L750,450 L650,400 L620,250 Z" /> {/* Asia */}
          <path d="M800,480 L900,480 L950,550 L900,600 L800,580 L750,520 Z" /> {/* Australia */}
        </svg>
      </div>

      {/* Decorative Stars */}
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={`decor-${i}`}
          className="absolute rounded-full bg-white/10"
          style={{
            width: Math.random() * 2,
            height: Math.random() * 2,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.05, 0.2, 0.05],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Header */}
      <div className="relative z-10 p-10 flex justify-between items-start">
        <div className="space-y-2">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-serif text-white tracking-tight"
          >
            {title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-[10px] font-mono uppercase tracking-[0.4em] text-white/40"
          >
            {subtitle}
          </motion.p>
        </div>
        <button 
          onClick={onBack}
          className="px-6 py-2 rounded-full border border-white/20 text-[10px] font-mono uppercase tracking-widest text-white/60 hover:text-white hover:border-white/40 transition-all"
        >
          Back to Migration
        </button>
      </div>

      {/* Star Map Stage */}
      <div className="flex-1 relative">
        {points.map((point, idx) => (
          <motion.div
            key={idx}
            className="absolute flex flex-col items-center justify-center group"
            style={{ 
              left: `${(point.x / 1000) * 100}%`, 
              top: `${(point.y / 600) * 100}%` 
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: idx * 0.02 }}
          >
            {/* The Dot (Red/Orange like the reference) */}
            <motion.div
              className="rounded-full bg-[#FF4444] shadow-[0_0_10px_rgba(255,68,68,0.6)]"
              style={{ 
                width: Math.max(3, point.size * 0.8), 
                height: Math.max(3, point.size * 0.8) 
              }}
              animate={{ 
                opacity: [0.6, 1, 0.6],
                scale: [1, 1.1, 1],
              }}
              transition={{ 
                duration: 1.5 + Math.random() * 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Label (Visible on hover) */}
            <div className="absolute top-full mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20">
              <span className="text-[9px] font-mono text-white whitespace-nowrap bg-black/90 px-2 py-1 rounded border border-white/10">
                {point.label}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="p-10 relative z-10 flex justify-between items-end">
        <div className="flex gap-10">
          <div className="space-y-2">
            <span className="text-[8px] font-mono text-white/30 uppercase tracking-widest">Population Density</span>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-6 h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-[#FF4444]"
                    initial={{ width: 0 }}
                    animate={{ width: `${(i + 1) * 20}%` }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="text-right">
          <span className="block text-[8px] font-mono text-white/30 uppercase tracking-widest mb-1">Observation Node</span>
          <p className="text-[10px] font-mono text-white/60 tracking-tighter">GLOBAL_BIO_DATA_v4.2</p>
        </div>
      </div>
    </div>
  );
};
