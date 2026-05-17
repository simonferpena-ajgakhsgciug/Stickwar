
import React, { useState } from 'react';
import { Sword, ShieldAlert, Zap, Lock, Users, ArrowRight, PlayCircle, Map as MapIcon, Star, UserPlus, Flag, Infinity, Save, Download, X, Trophy, Gem } from 'lucide-react';

interface MainMenuProps {
  onStart: () => void;
  onCustomize: () => void;
  onMap: () => void;
  onAdminUnlock: () => void;
  isSimplyMode: boolean;
  onToggleSimply: () => void;
  isUnlimited: boolean;
  onToggleUnlimited: () => void;
  isAutoBattle: boolean;
  onToggleAutoBattle: () => void;
  points: number; 
  campaignProgress: number; 
  hardcoreProgress: number;
  onCreateCharacter: () => void;
  onConquest: () => void;
  onAutoCampaign: () => void; 
  onInfinitePoints: () => void; 
  onSaveGame: () => void;
  onLoadGame: (code: string) => void;
  saveCode: string | null;
  onOpenAchievements?: () => void;
  onAdminUnlockAchievements?: () => void;
  onOpenRelics?: () => void; // New
  onAdminUnlockRelics?: () => void; // New
}

export const MainMenu: React.FC<MainMenuProps> = ({ 
    onStart, 
    onCustomize, 
    onMap,
    onAdminUnlock, 
    isSimplyMode, 
    onToggleSimply,
    isUnlimited,
    onToggleUnlimited,
    isAutoBattle,
    onToggleAutoBattle,
    points,
    campaignProgress,
    hardcoreProgress,
    onCreateCharacter,
    onConquest,
    onAutoCampaign,
    onInfinitePoints,
    onSaveGame,
    onLoadGame,
    saveCode,
    onOpenAchievements,
    onAdminUnlockAchievements,
    onOpenRelics,
    onAdminUnlockRelics
}) => {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  
  // Load Game Modal State
  const [isLoadModalOpen, setIsLoadModalOpen] = useState(false);
  const [loadCodeInput, setLoadCodeInput] = useState("");

  const isCreatorMenuUnlocked = campaignProgress >= 5;
  const isMapUnlocked = campaignProgress > 50;
  const isConquestUnlocked = campaignProgress > 50 && hardcoreProgress > 20;

  const handleAdminToggle = () => {
    setIsAdminOpen(!isAdminOpen);
    setErrorMsg("");
    setPasswordInput("");
  };

  const handleLogin = () => {
    if (passwordInput === "ADMIN144") {
        setIsAuthenticated(true);
        setErrorMsg("");
    } else {
        setErrorMsg("Access Denied");
        setPasswordInput("");
    }
  };

  const submitLoadCode = () => {
      if (loadCodeInput.length === 5) {
          onLoadGame(loadCodeInput);
          setIsLoadModalOpen(false);
          setLoadCodeInput("");
      }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-start p-4 relative overflow-y-auto no-scrollbar">
      
      {/* Admin Dropdown Container (Top Left) */}
      <div className="absolute top-4 left-4 z-50 flex flex-col gap-2 items-start w-64">
          <button 
            onClick={handleAdminToggle}
            className={`text-xs font-bold px-3 py-2 rounded border flex items-center gap-2 transition-colors shadow-lg
                ${isAdminOpen ? 'bg-red-600 text-white border-red-400' : 'bg-red-900/50 text-white/80 border-red-800 hover:bg-red-800'}
            `}
          >
            <ShieldAlert size={14} /> ADMIN MODE
          </button>

          {isAdminOpen && (
              <div className="flex flex-col gap-2 p-3 bg-black/90 rounded-lg border border-red-900/50 backdrop-blur-md animate-in slide-in-from-top-2 fade-in duration-200 w-full shadow-2xl h-[400px] overflow-y-auto custom-scrollbar">
                  
                  {!isAuthenticated ? (
                      <div className="flex flex-col gap-2">
                          <label className="text-[10px] text-gray-400 font-mono uppercase">Security Clearance</label>
                          <div className="flex gap-2">
                              <input 
                                type="password" 
                                value={passwordInput}
                                onChange={(e) => setPasswordInput(e.target.value)}
                                placeholder="Password..."
                                className="w-full bg-slate-800 border border-slate-600 rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-red-500"
                              />
                              <button 
                                onClick={handleLogin}
                                className="bg-red-600 hover:bg-red-500 text-white rounded px-2 flex items-center justify-center"
                              >
                                <ArrowRight size={14} />
                              </button>
                          </div>
                          {errorMsg && <span className="text-[10px] text-red-500 font-bold animate-pulse">{errorMsg}</span>}
                      </div>
                  ) : (
                      <>
                        <div className="text-[10px] text-green-500 font-mono mb-1">ACCESS GRANTED</div>
                        
                        {/* Option 1: Unlock All Units */}
                        <button 
                            onClick={onAdminUnlock}
                            className="flex items-center gap-2 text-xs font-bold px-3 py-2 rounded bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 transition-all w-full text-left shrink-0"
                        >
                            <Lock size={12} className="text-yellow-400" /> 
                            <span>UNLOCK ALL</span>
                        </button>

                        {/* Option 2: Unlock Trophies */}
                        <button 
                            onClick={onAdminUnlockAchievements}
                            className="flex items-center gap-2 text-xs font-bold px-3 py-2 rounded bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 transition-all w-full text-left shrink-0"
                        >
                            <Trophy size={12} className="text-yellow-400" /> 
                            <span>UNLOCK TROPHIES</span>
                        </button>

                        {/* Option 2.5: Unlock Relics */}
                        <button 
                            onClick={onAdminUnlockRelics}
                            className="flex items-center gap-2 text-xs font-bold px-3 py-2 rounded bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 transition-all w-full text-left shrink-0"
                        >
                            <Gem size={12} className="text-fuchsia-400" /> 
                            <span>UNLOCK RELICS</span>
                        </button>

                        {/* Option 3: Auto Campaign */}
                        <button 
                            onClick={onAutoCampaign}
                            className="flex items-center gap-2 text-xs font-bold px-3 py-2 rounded bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 transition-all w-full text-left shrink-0"
                        >
                            <Flag size={12} className="text-green-400" /> 
                            <span>AUTO CAMPAIGN</span>
                        </button>

                        {/* Option 4: Infinite Points */}
                        <button 
                            onClick={onInfinitePoints}
                            className="flex items-center gap-2 text-xs font-bold px-3 py-2 rounded bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 transition-all w-full text-left shrink-0"
                        >
                            <Infinity size={12} className="text-blue-400" /> 
                            <span>INFINITE POINTS</span>
                        </button>

                        {/* Option 5: Simply Mode */}
                        <button 
                            onClick={onToggleSimply}
                            className={`flex items-center gap-2 text-xs font-bold px-3 py-2 rounded border transition-all w-full text-left shrink-0
                                ${isSimplyMode ? 'bg-green-900/80 border-green-500 text-white' : 'bg-slate-800 border-slate-600 text-gray-400 hover:bg-slate-700'}
                            `}
                        >
                            <Zap size={12} className={isSimplyMode ? 'fill-yellow-300 text-yellow-300' : 'text-gray-500'} /> 
                            <span>SIMPLY: {isSimplyMode ? 'ON' : 'OFF'}</span>
                        </button>

                        {/* Option 6: Unlimited Mode */}
                        <button 
                            onClick={onToggleUnlimited}
                            className={`flex items-center gap-2 text-xs font-bold px-3 py-2 rounded border transition-all w-full text-left shrink-0
                                ${isUnlimited ? 'bg-blue-900/80 border-blue-500 text-white' : 'bg-slate-800 border-slate-600 text-gray-400 hover:bg-slate-700'}
                            `}
                        >
                            <Users size={12} className={isUnlimited ? 'text-blue-300' : 'text-gray-500'} /> 
                            <span>UNLIMITED: {isUnlimited ? 'ON' : 'OFF'}</span>
                        </button>
                        
                        {/* Option 7: Auto Battle Mode */}
                         <button 
                            onClick={onToggleAutoBattle}
                            className={`flex items-center gap-2 text-xs font-bold px-3 py-2 rounded border transition-all w-full text-left shrink-0
                                ${isAutoBattle ? 'bg-purple-900/80 border-purple-500 text-white' : 'bg-slate-800 border-slate-600 text-gray-400 hover:bg-slate-700'}
                            `}
                        >
                            <PlayCircle size={12} className={isAutoBattle ? 'text-purple-300' : 'text-gray-500'} /> 
                            <span>AUTO BATTLE: {isAutoBattle ? 'ON' : 'OFF'}</span>
                        </button>
                      </>
                  )}
              </div>
          )}
      </div>

      {/* Points display moved to CreatorMenu */}
      
      {/* Achievements & Relics Button (Bottom Left) */}
      <div className="absolute bottom-4 left-4 z-50 flex flex-col gap-2">
          {/* Relics Button */}
          <button 
            onClick={onOpenRelics}
            className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-fuchsia-400 font-bold py-3 px-6 rounded-xl shadow-lg border-2 border-fuchsia-600 transition-transform active:scale-95"
            title="Relics"
          >
              <Gem size={20} /> RELICS
          </button>

          <button 
            onClick={onOpenAchievements}
            className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-yellow-400 font-bold py-3 px-6 rounded-xl shadow-lg border-2 border-yellow-600 transition-transform active:scale-95"
            title="Achievements"
          >
              <Trophy size={20} /> TROPHIES
          </button>
      </div>

      {/* SAVE / LOAD Buttons (Bottom Right) */}
      <div className="absolute bottom-4 right-4 z-50 flex flex-col gap-2 items-end">
          {saveCode && (
              <div className="bg-black/80 text-white px-3 py-2 rounded-lg border border-emerald-500 font-mono text-sm text-center mb-1 animate-in fade-in slide-in-from-bottom-2 shadow-2xl">
                  <div className="text-[10px] text-emerald-400 uppercase font-bold tracking-wider mb-1">Session Code</div>
                  <div className="text-xl tracking-[0.2em] font-black text-white select-all">{saveCode}</div>
              </div>
          )}
          <button 
            onClick={onSaveGame}
            className="flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-2 px-4 rounded-lg shadow-lg border border-emerald-500 transition-transform active:scale-95 w-32"
            title="Save Game"
          >
              <Save size={18} /> SAVE
          </button>
          <button 
            onClick={() => setIsLoadModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-lg border border-blue-500 transition-transform active:scale-95 w-32"
            title="Load Game"
          >
              <Download size={18} /> LOAD
          </button>
      </div>

      {/* LOAD GAME MODAL */}
      {isLoadModalOpen && (
          <div className="absolute inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in">
              <div className="bg-slate-800 p-6 rounded-2xl border-2 border-blue-500 shadow-2xl w-80 text-center relative">
                  <button onClick={() => setIsLoadModalOpen(false)} className="absolute top-2 right-2 text-gray-400 hover:text-white">
                      <X size={20} />
                  </button>
                  <h3 className="text-xl font-black text-blue-400 mb-4 uppercase">Load Game</h3>
                  <p className="text-xs text-gray-300 mb-4">Enter your 5-digit save code:</p>
                  
                  <input 
                    type="text" 
                    maxLength={5}
                    value={loadCodeInput}
                    onChange={(e) => setLoadCodeInput(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full bg-black/50 border border-slate-600 rounded-lg p-3 text-center text-2xl font-mono text-white tracking-widest focus:border-blue-500 focus:outline-none mb-4"
                    placeholder="00000"
                  />
                  
                  <button 
                    onClick={submitLoadCode}
                    disabled={loadCodeInput.length !== 5}
                    className={`w-full font-bold py-3 rounded-xl transition-all
                        ${loadCodeInput.length === 5 
                            ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg active:scale-95' 
                            : 'bg-slate-700 text-gray-500 cursor-not-allowed'}
                    `}
                  >
                      LOAD SAVE
                  </button>
              </div>
          </div>
      )}

      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 transform -rotate-12"><Sword size={200} /></div>
        <div className="absolute bottom-10 right-10 transform rotate-45"><Sword size={200} /></div>
      </div>

      <div className="z-10 text-center space-y-12 max-w-md w-full">
        <div>
            <h1 className="text-6xl font-black text-white tracking-tighter mb-2" style={{ textShadow: '0 4px 0 #ca8a04' }}>
            STICK WAR
            </h1>
            <p className="text-xl text-yellow-500 font-medium tracking-widest uppercase">Strategy Simplified</p>
        </div>

        <div className="flex flex-col gap-4">
            <div className="w-full flex gap-2">
                <button 
                    onClick={onStart}
                    className={`${isConquestUnlocked ? 'flex-[4]' : 'w-full'} bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-black text-2xl font-black py-6 rounded-2xl shadow-[0_6px_0_rgb(161,98,7)] active:shadow-none active:translate-y-[6px] transition-all uppercase`}
                >
                    START
                </button>
                {isConquestUnlocked && (
                    <button 
                        onClick={onConquest}
                        className="flex-[1] bg-red-600 hover:bg-red-500 text-white text-xl font-bold py-6 rounded-2xl shadow-[0_6px_0_rgb(153,27,27)] active:shadow-none active:translate-y-[6px] transition-all flex items-center justify-center"
                        title="Conquest Mode"
                    >
                        <Flag size={28} />
                    </button>
                )}
            </div>
            
            {/* Map Button */}
            {isMapUnlocked ? (
                <button 
                    onClick={onMap}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xl font-bold py-4 rounded-2xl shadow-[0_6px_0_rgb(79,70,229)] active:shadow-none active:translate-y-[6px] transition-all flex items-center justify-center gap-2"
                >
                    <MapIcon size={24} /> MAP
                </button>
            ) : (
                <div className="w-full bg-slate-800 text-gray-500 text-xl font-bold py-4 rounded-2xl border-2 border-slate-700 flex items-center justify-center gap-2 opacity-50 cursor-not-allowed">
                     <Lock size={20} /> MAP <span className="text-xs font-normal">(Lv 50)</span>
                </div>
            )}
            
            {/* Customization Row */}
            <div className="w-full flex gap-2">
                <button 
                    onClick={onCustomize}
                    className={`${isCreatorMenuUnlocked ? 'flex-[2]' : 'w-full'} bg-slate-700 hover:bg-slate-600 text-white text-xl font-bold py-4 rounded-2xl shadow-[0_6px_0_rgb(51,65,85)] active:shadow-none active:translate-y-[6px] transition-all uppercase`}
                >
                    CUSTOMIZE
                </button>
                
                {isCreatorMenuUnlocked && (
                    <button 
                        onClick={onCreateCharacter}
                        className="flex-[1] bg-blue-600 hover:bg-blue-500 text-white text-xl font-bold py-4 rounded-2xl shadow-[0_6px_0_rgb(37,99,235)] active:shadow-none active:translate-y-[6px] transition-all flex items-center justify-center"
                        title="Creation Menu"
                    >
                        <UserPlus size={24} />
                    </button>
                )}
            </div>
        </div>
      </div>

      <div className="absolute bottom-4 text-slate-500 text-xs">
        v1.6.0 - Relics & Trophies
      </div>
    </div>
  );
};
