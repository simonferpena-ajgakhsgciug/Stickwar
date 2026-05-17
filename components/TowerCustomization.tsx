import React, { useState } from 'react';
import { TowerUpgradeType } from '../types';
import { ArrowLeft, RefreshCw, Castle } from 'lucide-react';
import { BaseTower } from './BaseTower';

interface TowerCustomizationProps {
  onBack: () => void;
  towerUpgrades: TowerUpgradeType[];
  towerPoints: number;
  onUpgradeSpent: (upgrade: TowerUpgradeType) => void;
}

const UPGRADES_INFO: Record<TowerUpgradeType, { name: string; description: string; req?: TowerUpgradeType; tier: number }> = {
  ARCHERY_I: { name: "Archery I", description: "Adds 1 archer to the tower.", tier: 1 },
  ARCHERY_II: { name: "Archery II", description: "Adds a 2nd archer.", req: "ARCHERY_I", tier: 2 },
  ARCHERY_III: { name: "Archery III - Crossbow", description: "Replaces archers with a crossbow (+50% dmg, x2 speed).", req: "ARCHERY_II", tier: 3 },
  REINFORCEMENT_I: { name: "Reinforcement I", description: "+200 Tower HP.", tier: 1 },
  REINFORCEMENT_II: { name: "Reinforcement II", description: "Tower gets taller, +600 extra HP.", req: "REINFORCEMENT_I", tier: 2 },
  REINFORCEMENT_III: { name: "Reinforcement III", description: "Darker gray, +1200 extra HP.", req: "REINFORCEMENT_II", tier: 3 },
  DEFENSE_WALL: { name: "Defense Wall", description: "Adds a wall on the field (500 HP).", tier: 1 },
  MONEY_I: { name: "Silver Mines [Money I]", description: "+10% gold earned.", tier: 1 },
  MONEY_II: { name: "Diamond Mines [Money II]", description: "+50% gold earned.", req: "MONEY_I", tier: 2 },
  ARMORY: { name: "Armory", description: "Spawns 1 common warrior free every 10s.", tier: 1 },
  SPIKES_I: { name: "Spikes I", description: "Adds green spikes (weak poison) near tower.", tier: 1 },
  SPIKES_II: { name: "Spikes II", description: "Spikes become purple (strong poison).", req: "SPIKES_I", tier: 2 },
};

export const TowerCustomization: React.FC<TowerCustomizationProps> = ({
  onBack,
  towerUpgrades,
  towerPoints,
  onUpgradeSpent
}) => {
  const [rollingOptions, setRollingOptions] = useState<TowerUpgradeType[]>([]);
  const [isRolling, setIsRolling] = useState(false);

  const handleRoll = () => {
    if (towerPoints <= 0) return;
    
    // Determine eligible
    const eligible: TowerUpgradeType[] = [];
    const allKeys = Object.keys(UPGRADES_INFO) as TowerUpgradeType[];
    
    for (const key of allKeys) {
      if (!towerUpgrades.includes(key)) {
        const req = UPGRADES_INFO[key].req;
        if (!req || towerUpgrades.includes(req)) {
          eligible.push(key);
        }
      }
    }

    // Pick 3 random
    let picked: TowerUpgradeType[] = [];
    let _eligible = [...eligible];
    while (picked.length < 3 && _eligible.length > 0) {
      const idx = Math.floor(Math.random() * _eligible.length);
      picked.push(_eligible[idx]);
      _eligible.splice(idx, 1);
    }
    
    setRollingOptions(picked);
    setIsRolling(true);
  };

  const handleSelectUpgrade = (upgrade: TowerUpgradeType) => {
    onUpgradeSpent(upgrade);
    setIsRolling(false);
    setRollingOptions([]);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col p-6 items-center">
      {/* Header */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-8">
        <button onClick={onBack} className="bg-slate-700 hover:bg-slate-600 text-white rounded-full p-2">
           <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-black text-white px-4 uppercase tracking-wider text-center flex-1">
          TOWER CUSTOMIZATION
        </h1>
        <div className="flex items-center gap-2 bg-black/60 px-4 py-2 rounded-full border border-blue-500/50">
           <Castle size={16} className="text-blue-400" />
           <span className="text-blue-400 font-bold text-sm">TWR PTS:</span>
           <span className="text-white font-mono text-xl">{towerPoints}</span>
        </div>
      </div>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
         {/* Preview Column */}
         <div className="bg-slate-800 rounded-3xl p-6 border-2 border-slate-700 flex flex-col items-center">
            <h2 className="text-white font-bold mb-4 uppercase">Tower Preview</h2>
            <div className="relative w-full h-[400px] border border-slate-600 rounded-xl overflow-hidden bg-sky-200">
                {/* Grass */}
                <div className="absolute bottom-0 w-full h-1/4 bg-green-500 border-t-4 border-green-600"></div>
                
                {/* Tower Center */}
                <div className="absolute bottom-[25%] left-1/2 transform -translate-x-1/2 scale-150 transform-origin-bottom">
                   {/* In order to use BaseTower here as preview, we'd need to mock it. */}
                   {/* We'll use a mocked preview representing actual BaseTower for now */}
                   <BaseTower side="player" hp={100} maxHp={100} type="NORMAL" towerUpgrades={towerUpgrades} />
                </div>
            </div>
         </div>

         {/* Upgrades Column */}
         <div className="flex flex-col gap-4">
            {!isRolling ? (
                 <div className="bg-slate-800 rounded-3xl p-8 border-2 border-slate-700 flex flex-col justify-center items-center h-full">
                    <p className="text-slate-400 font-medium mb-6 text-center max-w-xs">
                        Spend 1 Tower Point to discover 3 random upgrades. You can choose exactly one.
                    </p>
                    <button 
                       onClick={handleRoll}
                       disabled={towerPoints <= 0}
                       className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-black text-xl py-4 px-8 rounded-2xl shadow-lg border-b-4 border-blue-800 active:border-b-0 active:translate-y-1 transition-all uppercase flex items-center gap-3"
                    >
                       <RefreshCw size={24} /> NEW UPGRADES
                    </button>
                    {towerPoints <= 0 && <span className="text-red-400 font-bold mt-4 text-sm animate-pulse">Not enough points! Need Lv. 5 interval.</span>}
                 </div>
            ) : (
                <div className="bg-slate-800 rounded-3xl p-6 border-2 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)] flex flex-col h-full overflow-y-auto">
                    <h3 className="text-white font-black uppercase text-center mb-4">Choose 1 Upgrade</h3>
                    {rollingOptions.length === 0 && <span className="text-white text-center">Maxed Out!</span>}
                    <div className="flex flex-col gap-4">
                        {rollingOptions.map(opt => {
                            const info = UPGRADES_INFO[opt];
                            return (
                                <button
                                   key={opt}
                                   onClick={() => handleSelectUpgrade(opt)}
                                   className="group bg-slate-700 hover:bg-slate-600 border border-slate-600 hover:border-yellow-400 p-4 rounded-xl text-left transition-all relative overflow-hidden"
                                >
                                   <div className="absolute right-[-20px] top-[10px] transform rotate-45 bg-blue-500 text-white font-bold text-[10px] py-1 px-8">TIER {info.tier}</div>
                                   <div className="text-white font-black text-lg group-hover:text-yellow-400">{info.name}</div>
                                   <div className="text-gray-400 text-sm mt-1">{info.description}</div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
         </div>
      </div>
    </div>
  );
};
