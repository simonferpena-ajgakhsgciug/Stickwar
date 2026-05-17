import React from 'react';
import { User, Castle, ArrowLeft, Star, Crown } from 'lucide-react';

interface CreatorMenuProps {
  onBack: () => void;
  onSelectCharacter: () => void;
  onSelectTower: () => void;
  campaignProgress: number;
  characterPoints: number;
  towerPoints: number;
}

export const CreatorMenu: React.FC<CreatorMenuProps> = ({
  onBack,
  onSelectCharacter,
  onSelectTower,
  campaignProgress,
  characterPoints,
  towerPoints,
}) => {
  const isCharacterUnlocked = campaignProgress > 50;
  const isTowerUnlocked = campaignProgress >= 5;

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col p-6 items-center">
      {/* Header */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="bg-slate-700 hover:bg-slate-600 text-white rounded-full p-2"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-black text-white px-4 uppercase tracking-wider text-center flex-1">
          CREATION MENU
        </h1>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-black/60 px-4 py-2 rounded-full border border-yellow-500/50">
            <Star size={16} className="text-yellow-400 fill-yellow-400" />
            <span className="text-yellow-400 text-sm font-bold">CHAR PTS:</span>
            <span className="text-white font-mono text-lg">{characterPoints}</span>
          </div>
          <div className="flex items-center gap-2 bg-black/60 px-4 py-2 rounded-full border border-blue-500/50">
            <Crown size={16} className="text-blue-400 fill-blue-400" />
            <span className="text-blue-400 text-sm font-bold">TWR PTS:</span>
            <span className="text-white font-mono text-lg">{towerPoints}</span>
          </div>
        </div>
      </div>

      {/* Main Options */}
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
        
        {/* Character Creator */}
        {isCharacterUnlocked ? (
          <button
            onClick={onSelectCharacter}
            className="flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-slate-700 hover:border-yellow-500 rounded-3xl p-8 transition-all hover:-translate-y-2 shadow-xl group"
          >
            <div className="bg-yellow-500/20 p-6 rounded-full group-hover:bg-yellow-500/40 transition-colors">
              <User size={64} className="text-yellow-400" />
            </div>
            <h2 className="text-2xl font-black text-white uppercase tracking-widest text-center">
              Character Creator
            </h2>
            <p className="text-slate-400 text-center font-medium max-w-xs">
              Design a custom hero using Character Points.
            </p>
          </button>
        ) : (
          <div className="flex flex-col items-center justify-center gap-4 bg-slate-800/50 border-2 border-slate-700/50 rounded-3xl p-8 opacity-50 cursor-not-allowed">
             <div className="bg-slate-700 p-6 rounded-full">
               <User size={64} className="text-slate-500" />
             </div>
             <h2 className="text-2xl font-black text-slate-500 uppercase tracking-widest text-center">
               Locked
             </h2>
             <p className="text-slate-500 text-center font-medium max-w-xs">
               Defeat level 50 in Campaign to unlock.
             </p>
          </div>
        )}

        {/* Tower Customization */}
        {isTowerUnlocked ? (
            <button
              onClick={onSelectTower}
              className="flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-slate-700 hover:border-blue-500 rounded-3xl p-8 transition-all hover:-translate-y-2 shadow-xl group"
            >
              <div className="bg-blue-500/20 p-6 rounded-full group-hover:bg-blue-500/40 transition-colors">
                <Castle size={64} className="text-blue-400" />
              </div>
              <h2 className="text-2xl font-black text-white uppercase tracking-widest text-center">
                Tower Customization
              </h2>
              <p className="text-slate-400 text-center font-medium max-w-xs">
                Upgrade and visually modify your tower.
              </p>
            </button>
        ) : (
            <div className="flex flex-col items-center justify-center gap-4 bg-slate-800/50 border-2 border-slate-700/50 rounded-3xl p-8 opacity-50 cursor-not-allowed">
              <div className="bg-slate-700 p-6 rounded-full">
                <Castle size={64} className="text-slate-500" />
              </div>
              <h2 className="text-2xl font-black text-slate-500 uppercase tracking-widest text-center">
                Locked
              </h2>
              <p className="text-slate-500 text-center font-medium max-w-xs">
                Defeat level 5 in Campaign to unlock.
              </p>
            </div>
        )}

      </div>
    </div>
  );
};
