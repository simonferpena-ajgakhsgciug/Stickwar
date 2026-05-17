import React, { useState, useMemo } from 'react';
import { Flag, ArrowLeft, Skull, RefreshCcw } from 'lucide-react';

interface ConquestMenuProps {
  onBack: () => void;
  onSelectDifficulty: (level: number) => void;
}

const getRandomDifficulties = () => {
  const diffs = [1, 2, 3, 4, 5];
  const shuffled = diffs.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 3);
};

export const ConquestMenu: React.FC<ConquestMenuProps> = ({ onBack, onSelectDifficulty }) => {
  const [options, setOptions] = useState(getRandomDifficulties());

  return (
    <div className="min-h-screen bg-slate-900 bg-opacity-95 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-slate-800 rounded-3xl p-8 border-4 border-slate-700 relative">
        <button 
          onClick={onBack}
          className="absolute top-4 left-4 p-2 bg-slate-700 hover:bg-slate-600 rounded-full text-white transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <button 
          onClick={() => setOptions(getRandomDifficulties())}
          className="absolute top-4 right-4 p-2 bg-blue-700 hover:bg-blue-600 rounded-full text-white transition-colors"
        >
          <RefreshCcw size={24} />
        </button>
        
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center border-4 border-red-800 mb-4 shadow-[0_0_20px_rgba(220,38,38,0.5)]">
            <Flag size={40} className="text-white" />
          </div>
          <h2 className="text-4xl font-black text-white text-center uppercase tracking-wider mb-2">Conquest Mode</h2>
          <p className="text-slate-400 text-center text-lg max-w-md">
            Face intelligent enemy commanders with unique strategies, custom decks, and powerful relics.
          </p>
        </div>

        <div className="grid gap-4">
          {options.map((level) => {
            const isHard = level > 3;
            return (
              <button
                key={level}
                onClick={() => onSelectDifficulty(level)}
                className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                  isHard 
                    ? 'bg-red-950/30 border-red-900 hover:bg-red-900/50 hover:border-red-700' 
                    : 'bg-slate-700 border-slate-600 hover:bg-slate-600'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-black text-2xl ${
                    isHard ? 'bg-red-900 text-red-200' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {['I', 'II', 'III', 'IV', 'V'][level - 1]}
                  </div>
                  <div className="flex flex-col items-start">
                    <span className={`text-xl font-bold ${isHard ? 'text-red-400' : 'text-white'}`}>
                      Difficulty {level}
                    </span>
                    <span className="text-sm text-slate-400">
                      {level === 1 && "Basic strategies, predictable moves"}
                      {level === 2 && "Balanced decks, reactive commander"}
                      {level === 3 && "Aggressive rush tactics, powerful artifacts"}
                      {level === 4 && "Heavy siege, intelligent spell usage"}
                      {level === 5 && "Unpredictable AI, maximum difficulty"}
                    </span>
                  </div>
                </div>
                {isHard && <Skull className="text-red-500 opacity-50" size={24} />}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  );
};
