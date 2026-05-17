
import React from 'react';
import { UnitType } from '../types';
import { UNIT_DATA } from '../constants';
import { UnitPreview } from './UnitPreview';
import { Sparkles, Check } from 'lucide-react';

interface UnlockModalProps {
  units: UnitType[];
  onClose: () => void;
}

export const UnlockModal: React.FC<UnlockModalProps> = ({ units, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-300 p-4">
      <div className="bg-slate-900 border-4 border-yellow-500 rounded-3xl p-8 w-auto max-w-[95vw] shadow-[0_0_50px_rgba(234,179,8,0.3)] relative flex flex-col items-center max-h-[90vh] overflow-y-auto custom-scrollbar">
        
        {/* Header */}
        <div className="text-center mb-8 shrink-0">
            <h2 className="text-4xl md:text-6xl font-black text-white italic tracking-tighter drop-shadow-lg mb-2">
                NEW UNIT UNLOCKED!
            </h2>
            <div className="h-1 w-32 bg-yellow-500 mx-auto rounded-full" />
        </div>

        {/* Units Grid */}
        <div className="flex flex-wrap justify-center gap-6 mb-8 w-full">
            {units.map((unitId) => {
                const stats = UNIT_DATA[unitId];
                return (
                    <div key={unitId} className="bg-slate-800 rounded-2xl p-6 border-2 border-slate-700 flex flex-col items-center w-64 animate-in zoom-in duration-500 slide-in-from-bottom-10 shadow-xl shrink-0">
                        <div className="relative mb-4 w-32 h-32 flex items-center justify-center">
                            <div className="absolute inset-0 bg-yellow-500 blur-xl opacity-20 animate-pulse rounded-full" />
                            {/* Animated Preview instead of Static Icon */}
                            <div className="relative z-10 w-full h-full">
                                <UnitPreview type={unitId} scale={1.2} />
                            </div>
                            <div className="absolute -top-2 -right-2 bg-yellow-500 text-black p-2 rounded-full z-20 shadow-lg animate-bounce">
                                <Sparkles size={20} />
                            </div>
                        </div>

                        <h3 className="text-2xl font-bold text-yellow-400 mb-2 text-center leading-tight">{stats.name}</h3>
                        <p className="text-gray-400 text-center text-sm mb-4 h-10 overflow-hidden">{stats.description}</p>
                        
                        <div className="w-full bg-slate-900 rounded-lg p-3 space-y-2 font-mono text-xs">
                             <div className="flex justify-between text-gray-300">
                                <span>COST</span>
                                <span className="text-yellow-400 font-bold">{stats.cost}</span>
                             </div>
                             <div className="flex justify-between text-gray-300">
                                <span>HP</span>
                                <span className="text-green-400 font-bold">{stats.hp}</span>
                             </div>
                             <div className="flex justify-between text-gray-300">
                                {(stats.id === 'MINER' || stats.id === 'GRAND_MINER') ? (
                                    <span>GOLD</span>
                                ) : (stats.id === 'AMATERASU') ? (
                                    <span>HEAL</span>
                                ) : (
                                    <span>DMG</span>
                                )}
                                
                                {stats.id === 'AMATERASU' ? (
                                    <span className="text-green-400 font-bold">10/s</span>
                                ) : stats.id === 'LADY_DAGGER' ? (
                                    <span className="text-red-400 font-bold">40x3/120</span>
                                ) : (
                                    <span className={stats.id.includes('MINER') ? "text-yellow-400 font-bold" : "text-red-400 font-bold"}>
                                        {stats.damage}
                                    </span>
                                )}
                             </div>
                        </div>
                    </div>
                );
            })}
        </div>

        {/* Footer Button */}
        <button 
            onClick={onClose}
            className="bg-yellow-500 hover:bg-yellow-400 text-black text-xl font-black py-4 px-12 rounded-full shadow-lg transition-transform active:scale-95 flex items-center gap-2 shrink-0"
        >
            CONTINUE <Check size={24} strokeWidth={4} />
        </button>

      </div>
      
      {/* Background Confetti Effect (CSS only bubbles) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          {[...Array(20)].map((_, i) => (
              <div 
                key={i} 
                className="absolute bg-yellow-500 rounded-full opacity-20 animate-pulse"
                style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    width: `${Math.random() * 20 + 5}px`,
                    height: `${Math.random() * 20 + 5}px`,
                    animationDuration: `${Math.random() * 2 + 1}s`
                }}
              />
          ))}
      </div>
    </div>
  );
};
