
import React from 'react';
import { GameMode, UnitType } from '../types';
import { ArrowLeft, Lock, Star, Trophy, Hourglass, Check } from 'lucide-react';

interface LevelMapProps {
  mode: GameMode;
  currentLevel: number; // For Survival, this will be high score (seconds) or generic 1
  totalLevels: number;
  onSelectLevel: (level: number) => void;
  onBack: () => void;
  isAutoBattle?: boolean;
  onInstantComplete?: (level: number) => void;
  unlockedUnits?: UnitType[]; // To check for Hunter/Condess unlock status
}

export const LevelMap: React.FC<LevelMapProps> = ({ mode, currentLevel, totalLevels, onSelectLevel, onBack, isAutoBattle, onInstantComplete, unlockedUnits = [] }) => {
  const levels = Array.from({ length: totalLevels }, (_, i) => i + 1);

  const isHardcore = mode === 'HARDCORE';
  const isSurvival = mode === 'SURVIVAL';
  
  let bgColor = 'bg-green-800';
  let accentColor = 'text-yellow-400';

  if (isHardcore) {
      bgColor = 'bg-slate-800';
      accentColor = 'text-orange-500';
  } else if (isSurvival) {
      bgColor = 'bg-red-950';
      accentColor = 'text-red-500';
  }

  const handleLevelInteraction = (lvl: number, isUnlocked: boolean) => {
      if (!isUnlocked) return;
      
      // If Auto Battle is active, win immediately (Not for Survival)
      if (isAutoBattle && onInstantComplete && mode !== 'SURVIVAL') {
          onInstantComplete(lvl);
      } else {
          // Normal mode: enter game
          onSelectLevel(lvl);
      }
  }

  // Double click fallback
  const handleDoubleClick = (lvl: number, isUnlocked: boolean) => {
     if (isAutoBattle && isUnlocked && onInstantComplete && mode !== 'SURVIVAL') {
         onInstantComplete(lvl);
     }
  }

  // Survival Mode Special View
  if (isSurvival) {
      const hasHunter = unlockedUnits.includes('HUNTER');
      const hasCondess = unlockedUnits.includes('CONDESS');

      return (
        <div className={`min-h-screen ${bgColor} p-8 flex flex-col items-center justify-center overflow-hidden`}>
            <header className="absolute top-8 w-full max-w-5xl flex items-center z-10">
                <button onClick={onBack} className="p-3 bg-black/30 text-white rounded-full hover:bg-black/50 transition-colors">
                    <ArrowLeft size={24} />
                </button>
                <div className="flex-1 text-center">
                    <h1 className={`text-4xl font-black ${accentColor} drop-shadow-md inline-block`}>SURVIVAL</h1>
                </div>
                <div className="w-12"></div>
            </header>

            <div className="flex flex-col items-center animate-in zoom-in duration-300">
                <div 
                    onClick={() => onSelectLevel(1)}
                    className="w-64 h-64 rounded-full border-8 border-red-600 bg-black flex flex-col items-center justify-center shadow-[0_0_50px_rgba(220,38,38,0.5)] cursor-pointer hover:scale-105 transition-transform group relative overflow-hidden"
                >
                    {/* Pulsing Background */}
                    <div className="absolute inset-0 bg-red-900/20 animate-pulse group-hover:bg-red-900/40"></div>
                    
                    <Hourglass size={80} className="text-red-500 mb-4 animate-[spin_4s_linear_infinite]" />
                    <h2 className="text-3xl font-black text-white z-10 uppercase tracking-widest">START</h2>
                    <p className="text-red-400 text-xs font-mono mt-2 z-10">Endless Waves</p>
                </div>

                <div className="mt-8 flex flex-col items-center gap-4">
                    <div className="bg-black/40 p-6 rounded-2xl border border-red-900/50 backdrop-blur-sm text-center w-full max-w-sm">
                        <div className="text-red-200 text-sm font-bold uppercase tracking-wider mb-2">Best Survival Time</div>
                        <div className="text-4xl font-mono text-white">
                            {Math.floor(currentLevel / 60)}m {currentLevel % 60}s
                        </div>
                    </div>

                    <div className="bg-black/60 p-4 rounded-xl border border-red-800/30 backdrop-blur-md w-full max-w-sm">
                        <div className="text-red-400 text-xs font-bold uppercase tracking-widest mb-3 text-center border-b border-red-800/50 pb-2">Unlocks</div>
                        
                        <div className={`flex items-center justify-between p-2 rounded ${hasHunter ? 'bg-green-900/30' : ''}`}>
                            <span className={`font-mono font-bold ${hasHunter ? 'text-green-400 line-through opacity-70' : 'text-yellow-400'}`}>
                                4:00
                            </span>
                            <span className={`text-sm ${hasHunter ? 'text-green-300' : 'text-gray-300'}`}>
                                {hasHunter ? 'UNLOCKED' : 'HUNTER'}
                            </span>
                            {hasHunter && <Check size={16} className="text-green-400" />}
                        </div>

                        <div className={`flex items-center justify-between p-2 rounded ${hasCondess ? 'bg-green-900/30' : ''}`}>
                            <span className={`font-mono font-bold ${hasCondess ? 'text-green-400 line-through opacity-70' : 'text-red-500'}`}>
                                8:00
                            </span>
                            <span className={`text-sm ${hasCondess ? 'text-green-300' : 'text-gray-300'}`}>
                                {hasCondess ? 'UNLOCKED' : 'CONDESS'}
                            </span>
                            {hasCondess && <Check size={16} className="text-green-400" />}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      );
  }

  return (
    <div className={`min-h-screen ${bgColor} p-8 flex flex-col items-center overflow-hidden`}>
       <header className="w-full max-w-5xl flex items-center mb-12 z-10">
        <button onClick={onBack} className="p-3 bg-black/30 text-white rounded-full hover:bg-black/50 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className={`text-4xl font-black text-center flex-1 ${accentColor} drop-shadow-md`}>
            {mode} TIMELINE
        </h1>
        {isAutoBattle && <div className="bg-purple-600 text-white px-3 py-1 rounded text-xs font-bold animate-pulse">AUTO BATTLE ON</div>}
        <div className="w-12"></div> 
      </header>

      {/* Timeline Container */}
      <div className="flex-1 w-full max-w-6xl overflow-x-auto pb-12 custom-scrollbar">
         <div className="flex items-center min-w-max px-12 pt-20 h-full gap-8 relative">
            
            {/* The Line */}
            <div className="absolute top-1/2 left-0 w-full h-2 bg-black/30 -translate-y-1/2 rounded-full" />

            {levels.map((lvl) => {
                const isUnlocked = lvl <= currentLevel;
                const isCompleted = lvl < currentLevel;
                const isCurrent = lvl === currentLevel;

                return (
                    <button
                        key={lvl}
                        disabled={!isUnlocked}
                        onClick={() => handleLevelInteraction(lvl, isUnlocked)}
                        onDoubleClick={() => handleDoubleClick(lvl, isUnlocked)}
                        className={`relative group flex flex-col items-center justify-center w-24 h-24 rounded-full border-4 shadow-xl transition-all duration-300 z-10
                            ${isCurrent 
                                ? 'scale-125 border-white bg-blue-500 text-white animate-bounce' 
                                : isCompleted 
                                    ? 'bg-yellow-500 border-yellow-600 text-black scale-100 hover:scale-110' 
                                    : 'bg-slate-700 border-slate-600 text-slate-500 scale-90 cursor-not-allowed'
                            }
                        `}
                    >
                        {isCompleted ? (
                            <Star size={32} fill="black" />
                        ) : !isUnlocked ? (
                            <Lock size={24} />
                        ) : (
                            <span className="text-2xl font-black">{lvl}</span>
                        )}

                        {/* Level Tooltip/Label */}
                        <div className={`absolute -bottom-10 whitespace-nowrap font-bold text-sm
                            ${isUnlocked ? 'text-white' : 'text-white/30'}
                        `}>
                            Level {lvl}
                        </div>
                    </button>
                );
            })}

            {/* End Trophy */}
            <div className="relative flex flex-col items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-600 border-4 border-white shadow-2xl z-10 ml-8">
                 <Trophy size={48} className="text-white drop-shadow-md" />
                 <span className="text-xs font-black text-white mt-1">VICTORY</span>
            </div>
         </div>
      </div>
    </div>
  );
};
