
import React, { useState } from 'react';
import { GameMode } from '../types';
import { ArrowLeft, Skull, Mountain, Flag, Trophy, Sparkles, Calendar, Ghost, FlaskConical, Hourglass } from 'lucide-react';

interface ModeSelectionProps {
  onSelectMode: (mode: GameMode) => void;
  onBack: () => void;
  campaignProgress: number;
  hardcoreProgress: number;
}

export const ModeSelection: React.FC<ModeSelectionProps> = ({ 
  onSelectMode, 
  onBack, 
  campaignProgress, 
  hardcoreProgress 
}) => {
  const [showEvents, setShowEvents] = useState(false);

  const isCampaignComplete = campaignProgress > 50;
  const isHardcoreComplete = hardcoreProgress > 20;

  const handleBack = () => {
      if (showEvents) {
          setShowEvents(false);
      } else {
          onBack();
      }
  }

  return (
    <div className="h-screen w-full bg-slate-900 text-white p-8 flex flex-col items-center overflow-y-auto custom-scrollbar">
      <header className="w-full max-w-6xl flex items-center mb-8 shrink-0">
        <button onClick={handleBack} className="p-3 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-4xl font-black text-center flex-1 text-yellow-500">
            {showEvents ? 'EVENTS' : 'SELECT GAME MODE'}
        </h1>
        <div className="w-12"></div> 
      </header>

      {!showEvents ? (
          <div className="flex flex-col items-center w-full max-w-7xl gap-6 pb-8">
            
            {/* Main Feature: Campaign Mode (Bigger and prominent) */}
            <button 
                onClick={() => onSelectMode('CAMPAIGN')}
                className={`w-full group relative rounded-3xl overflow-hidden border-4 transition-all hover:scale-[1.01] shadow-2xl h-80 shrink-0
                    ${isCampaignComplete ? 'border-yellow-400 shadow-yellow-500/20' : 'border-green-600 hover:border-green-400'}
                `}
            >
                {isCampaignComplete && (
                    <div className="absolute top-6 left-6 z-20 text-yellow-400 drop-shadow-md animate-pulse">
                        <Trophy size={48} fill="currentColor" />
                    </div>
                )}
                {/* Dynamic Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-sky-400 via-green-600 to-emerald-800 opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30" />
                
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                    <div className="bg-white/20 p-8 rounded-full mb-6 backdrop-blur-sm border-2 border-white/30 shadow-xl">
                        <Flag size={80} className="text-white drop-shadow-lg" />
                    </div>
                    <h2 className="text-5xl font-black mb-2 shadow-black drop-shadow-lg tracking-tight">CAMPAIGN</h2>
                    <p className="font-bold text-xl text-white/90 uppercase tracking-widest bg-black/20 px-4 py-1 rounded-lg">The Classic Experience</p>
                    <div className="mt-4 text-sm font-mono bg-black/40 px-3 py-1 rounded">50 LEVELS</div>
                </div>
            </button>

            {/* Secondary Modes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full shrink-0 h-96">
                
                {/* Left Column: Hardcore + Survival Stack */}
                <div className="flex flex-col gap-4 h-full">
                    {/* Hardcore Mode (2/3 height) */}
                    <button 
                        onClick={() => onSelectMode('HARDCORE')}
                        className={`group relative rounded-3xl overflow-hidden border-4 transition-all hover:scale-[1.02] shadow-xl flex-[2]
                            ${isHardcoreComplete ? 'border-yellow-400 shadow-yellow-500/20' : 'border-orange-700 hover:border-orange-500'}
                        `}
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-orange-900 opacity-90 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute inset-0 flex flex-row items-center justify-start gap-6 p-8 z-10 text-left">
                            <div className="bg-white/10 p-4 rounded-full backdrop-blur-sm shrink-0">
                                <Mountain size={40} className="text-white drop-shadow-md" />
                            </div>
                            <div>
                                <h2 className="text-3xl font-black shadow-black drop-shadow-lg text-orange-200">HARDCORE</h2>
                                <p className="font-medium text-white/80 text-sm">Only for the Strong</p>
                            </div>
                        </div>
                    </button>

                    {/* Survival Mode (1/3 height) - Extension */}
                    <button 
                        onClick={() => onSelectMode('SURVIVAL')}
                        className="group relative rounded-3xl overflow-hidden border-4 border-red-800 transition-all hover:scale-[1.02] hover:border-red-600 shadow-xl flex-[1]"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-red-950 to-black opacity-90 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute inset-0 flex flex-row items-center justify-start gap-6 p-6 z-10 text-left">
                            <div className="bg-white/10 p-3 rounded-full backdrop-blur-sm shrink-0">
                                <Hourglass size={24} className="text-red-500 drop-shadow-md animate-pulse" />
                            </div>
                            <div className="flex items-baseline gap-2">
                                <h2 className="text-xl font-black shadow-black drop-shadow-lg text-red-400">SURVIVAL</h2>
                                <p className="font-medium text-red-200/80 text-xs hidden sm:block">- Endless Waves</p>
                            </div>
                        </div>
                    </button>
                </div>

                {/* Right Column: Zombie Mode (Full Height) */}
                <button 
                    onClick={() => onSelectMode('ZOMBIE')}
                    className="group relative rounded-3xl overflow-hidden border-4 border-purple-800 transition-all hover:scale-[1.02] hover:border-purple-500 shadow-xl h-full"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-900 to-black opacity-90 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-6 z-10 text-center">
                        <div className="bg-white/10 p-6 rounded-full backdrop-blur-sm">
                            <Skull size={64} className="text-purple-300 drop-shadow-md" />
                        </div>
                        <div>
                            <h2 className="text-4xl font-black shadow-black drop-shadow-lg text-purple-200">ZOMBIES</h2>
                            <p className="font-medium text-purple-200/80 text-lg">Survive the Horde</p>
                        </div>
                    </div>
                </button>
            </div>

            {/* Events Banner Button */}
            <button 
                onClick={() => setShowEvents(true)}
                className="w-full h-20 shrink-0 bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-900 border-2 border-indigo-500 rounded-full flex items-center justify-center gap-4 hover:scale-[1.01] transition-transform shadow-lg group relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <Calendar size={28} className="text-indigo-300" />
                <span className="text-2xl font-black tracking-widest text-indigo-100 group-hover:text-white transition-colors">EVENTS</span>
                <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded animate-pulse">NEW!</span>
            </button>
          </div>
      ) : (
          /* Events List View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl w-full h-[60vh] animate-in slide-in-from-bottom-10 fade-in duration-300">
             
             {/* Elf Event Mode */}
            <button 
                onClick={() => onSelectMode('ELF_EVENT')}
                className="group relative rounded-3xl overflow-hidden border-4 border-blue-600 transition-all hover:scale-[1.02] hover:border-blue-400 shadow-2xl h-64"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-blue-900 to-cyan-900 opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                    <div className="bg-white/10 p-4 rounded-full mb-4 backdrop-blur-sm relative">
                        <Sparkles size={48} className="text-blue-300 drop-shadow-md" />
                    </div>
                    <h2 className="text-2xl font-black mb-2 shadow-black drop-shadow-lg text-blue-200">ELF EVENT</h2>
                    <p className="font-medium text-blue-200/80 text-sm mb-4">Ancient Warriors</p>
                    <div className="bg-black/40 px-3 py-1 rounded-lg text-xs font-mono text-blue-300 border border-blue-500/30">
                        5 PHASES • UNLOCK 3 ELVES
                    </div>
                </div>
            </button>

            {/* Dead Event Mode */}
            <button 
                onClick={() => onSelectMode('DEAD_EVENT')}
                className="group relative rounded-3xl overflow-hidden border-4 border-slate-700 transition-all hover:scale-[1.02] hover:border-purple-600 shadow-2xl h-64"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-purple-950 opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                    <div className="bg-white/10 p-4 rounded-full mb-4 backdrop-blur-sm relative">
                        <Ghost size={48} className="text-purple-400 drop-shadow-md" />
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    </div>
                    <h2 className="text-2xl font-black mb-2 shadow-black drop-shadow-lg text-purple-200">DEAD EVENT</h2>
                    <p className="font-medium text-purple-200/80 text-sm mb-4">Face the Reaper</p>
                    <div className="bg-black/40 px-3 py-1 rounded-lg text-xs font-mono text-purple-300 border border-purple-500/30">
                        5 PHASES • UNLOCK REAPER
                    </div>
                </div>
            </button>

            {/* Potion Event Mode */}
            <button 
                onClick={() => onSelectMode('POTION_EVENT')}
                className="group relative rounded-3xl overflow-hidden border-4 border-green-700 transition-all hover:scale-[1.02] hover:border-green-500 shadow-2xl h-64"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-emerald-900 to-green-950 opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                    <div className="bg-white/10 p-4 rounded-full mb-4 backdrop-blur-sm relative">
                        <FlaskConical size={48} className="text-green-400 drop-shadow-md" />
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                    </div>
                    <h2 className="text-2xl font-black mb-2 shadow-black drop-shadow-lg text-green-200">POTION EVENT</h2>
                    <p className="font-medium text-green-200/80 text-sm mb-4">Toxic Mastery</p>
                    <div className="bg-black/40 px-3 py-1 rounded-lg text-xs font-mono text-green-300 border border-green-500/30">
                        5 PHASES • UNLOCK 2 UNITS
                    </div>
                </div>
            </button>

            {/* Bombardment Event Mode */}
            <button 
                onClick={() => onSelectMode('BOMBARDMENT')}
                className="group relative rounded-3xl overflow-hidden border-4 border-red-700 transition-all hover:scale-[1.02] hover:border-red-500 shadow-2xl h-64"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-orange-900 to-red-950 opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                    <div className="bg-white/10 p-4 rounded-full mb-4 backdrop-blur-sm relative">
                        <Skull size={48} className="text-red-400 drop-shadow-md" />
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                    </div>
                    <h2 className="text-2xl font-black mb-2 shadow-black drop-shadow-lg text-red-200">BOMBARDMENT</h2>
                    <p className="font-medium text-red-200/80 text-sm mb-4">EXPLOSIVE EXPERT</p>
                    <div className="bg-black/40 px-3 py-1 rounded-lg text-xs font-mono text-red-300 border border-red-500/30">
                        5 PHASES • UNLOCK 2 UNITS
                    </div>
                </div>
            </button>

            {/* Dragon Event Mode */}
            <button 
                onClick={() => onSelectMode('DRAGON_EVENT')}
                className="group relative rounded-3xl overflow-hidden border-4 border-amber-500 transition-all hover:scale-[1.02] hover:border-amber-300 shadow-2xl h-64"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-amber-900 to-red-950 opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                    <div className="bg-white/10 p-4 rounded-full mb-4 backdrop-blur-sm relative">
                        <Sparkles size={48} className="text-amber-400 drop-shadow-md" />
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
                    </div>
                    <h2 className="text-2xl font-black mb-2 shadow-black drop-shadow-lg text-amber-200">DRAGON EVENT</h2>
                    <p className="font-medium text-amber-200/80 text-sm mb-4">Rise of the Empress</p>
                    <div className="bg-black/40 px-3 py-1 rounded-lg text-xs font-mono text-amber-300 border border-amber-500/30">
                        5 PHASES • UNLOCK 2 CARDS
                    </div>
                </div>
            </button>

          </div>
      )}
    </div>
  );
};
