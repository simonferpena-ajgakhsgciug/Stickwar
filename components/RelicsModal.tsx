
import React from 'react';
import { Gem, Lock, Check } from 'lucide-react';
import { RelicType } from '../types';
import { RELIC_DATA } from '../constants';

interface RelicsModalProps {
    unlockedRelics: RelicType[];
    equippedRelics: RelicType[];
    onToggleEquip: (id: RelicType) => void;
    onClose: () => void;
}

export const RelicsModal: React.FC<RelicsModalProps> = ({ unlockedRelics, equippedRelics, onToggleEquip, onClose }) => {
    
    // Sort logic: Unlocked first, then by ID
    const sortedRelicKeys = (Object.keys(RELIC_DATA) as RelicType[]).sort((a, b) => {
        const aUnlocked = unlockedRelics.includes(a);
        const bUnlocked = unlockedRelics.includes(b);
        if (aUnlocked && !bUnlocked) return -1;
        if (!aUnlocked && bUnlocked) return 1;
        return 0;
    });

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in p-4">
            <div className="bg-slate-900 border-2 border-fuchsia-600 rounded-3xl w-full max-w-4xl h-[85vh] flex flex-col shadow-2xl relative">
                
                {/* Header */}
                <div className="p-6 border-b border-slate-700 bg-slate-950/50 rounded-t-3xl flex justify-between items-center shrink-0">
                    <div>
                        <h2 className="text-3xl font-black text-fuchsia-400 flex items-center gap-3">
                            <Gem size={32} /> RELICS
                        </h2>
                        <p className="text-slate-400 text-sm mt-1 font-mono">
                            Equipped: <span className={equippedRelics.length === 3 ? 'text-red-400' : 'text-fuchsia-300'}>{equippedRelics.length}</span> / 3
                        </p>
                    </div>
                    <button onClick={onClose} className="bg-slate-800 p-2 rounded-full hover:bg-slate-700 text-white">
                        <Check size={24} />
                    </button>
                </div>

                {/* List */}
                <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {sortedRelicKeys.map((relicId) => {
                            const relic = RELIC_DATA[relicId];
                            const isUnlocked = unlockedRelics.includes(relicId);
                            const isEquipped = equippedRelics.includes(relicId);
                            const canEquip = isEquipped || equippedRelics.length < 3;

                            return (
                                <button 
                                    key={relicId}
                                    onClick={() => isUnlocked && onToggleEquip(relicId)}
                                    disabled={!isUnlocked || (!isEquipped && !canEquip)}
                                    className={`relative p-4 rounded-xl border-2 flex flex-col gap-2 transition-all text-left min-h-[160px]
                                        ${!isUnlocked 
                                            ? 'bg-slate-900 border-slate-800 opacity-50 grayscale cursor-not-allowed' 
                                            : isEquipped 
                                                ? 'bg-fuchsia-900/30 border-fuchsia-400 shadow-[0_0_15px_rgba(192,38,211,0.3)]' 
                                                : 'bg-slate-800 border-slate-700 hover:border-slate-500'
                                        }
                                    `}
                                >
                                    <div className="flex justify-between items-start w-full">
                                        <h3 className={`font-bold text-lg ${isEquipped ? 'text-fuchsia-200' : 'text-slate-300'}`}>
                                            {relic.name}
                                        </h3>
                                        <div className={`p-1 rounded-full ${isEquipped ? 'bg-fuchsia-500 text-white' : 'bg-slate-700 text-slate-500'}`}>
                                            {isUnlocked ? <Gem size={16} /> : <Lock size={16} />}
                                        </div>
                                    </div>

                                    <div className="flex-1">
                                        <p className="text-xs text-slate-400 font-medium leading-relaxed">
                                            {isUnlocked ? relic.description : "??? (Unlock in Map Mode)"}
                                        </p>
                                    </div>

                                    <div className="flex justify-between items-center mt-2 w-full">
                                        <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider
                                            ${relic.type === 'NORMAL' ? 'bg-blue-900 text-blue-300' : 
                                              relic.type === 'DARK' ? 'bg-purple-900 text-purple-300' :
                                              relic.type === 'MAGIC' ? 'bg-indigo-900 text-indigo-300' :
                                              relic.type === 'ZOMBIE' ? 'bg-green-900 text-green-300' :
                                              'bg-teal-900 text-teal-300'
                                            }
                                        `}>
                                            {relic.type}
                                        </span>
                                        {isEquipped && (
                                            <span className="text-[10px] font-bold text-fuchsia-400 animate-pulse">ACTIVE</span>
                                        )}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};
