
import React, { useState } from 'react';
import { ArrowLeft, Check, Lock } from 'lucide-react';
import { UnitType, Loadout, CustomCharacter, WeaponType } from '../types';
import { UNIT_DATA, CUSTOMIZATION_ORDER } from '../constants';
import { UnitIcon } from './UnitIcon';
import { UnitPreview } from './UnitPreview';

interface CustomizationProps {
  currentLoadout: Loadout;
  unlockedUnits: UnitType[];
  onSave: (loadout: Loadout) => void;
  onBack: () => void;
  customCharacter?: CustomCharacter;
  maxDeckSize?: number; // New optional prop
}

export const Customization: React.FC<CustomizationProps> = ({ currentLoadout, unlockedUnits, onSave, onBack, customCharacter, maxDeckSize = 8 }) => {
  // Ensure we only start with units that are actually unlocked in the current loadout (sanity check)
  const validStartingUnits = currentLoadout.units.filter(u => unlockedUnits.includes(u));
  const [units, setUnits] = useState<UnitType[]>(validStartingUnits);

  const toggleUnit = (id: UnitType) => {
    if (!unlockedUnits.includes(id)) return; // Prevent selecting locked units

    if (units.includes(id)) {
      setUnits(units.filter(u => u !== id));
    } else {
      if (units.length < maxDeckSize) setUnits([...units, id]);
    }
  };

  const handleSave = () => {
    onSave({ units });
    onBack();
  };

  // 1. Filter Units first (Hide internals/Secret units)
  const visibleUnits = Object.values(UNIT_DATA).filter(unit => {
      // Exclude internal summons and specific visual-only units
      if (unit.id === 'MINION' || unit.id === 'SKELETON' || unit.id === 'ROCK_GOLEM' || unit.id === 'ELF_WIZARD') return false;
      
      const isZombie = unit.id.includes('ZOMBIE');
      const isElf = unit.id.includes('ELF');
      const isShadow = unit.id.includes('SHADOW');
      const isRobot = unit.id.includes('ROBOT');
      const isSeraphine = unit.id.includes('SERAPHINE');
      const isUnlocked = unlockedUnits.includes(unit.id as UnitType);

      // If it's a zombie, elf, shadow, robot or seraphine and NOT unlocked, hide it completely (Secret)
      if ((isZombie || isElf || isShadow || isRobot || isSeraphine) && !isUnlocked) return false;
      
      // If it's CUSTOM_UNIT, only show if customCharacter exists
      if (unit.id === 'CUSTOM_UNIT' && !customCharacter) return false;

      return true;
  });

  // 2. Sort Units based on User Request
  // Priority 1: Unlocked units at the top
  // Priority 2: Follow CUSTOMIZATION_ORDER list
  visibleUnits.sort((a, b) => {
      const aUnlocked = unlockedUnits.includes(a.id as UnitType);
      const bUnlocked = unlockedUnits.includes(b.id as UnitType);

      // If one is unlocked and the other isn't, Unlocked goes first (-1)
      if (aUnlocked && !bUnlocked) return -1;
      if (!aUnlocked && bUnlocked) return 1;

      // If unlock status is the same, use predefined order
      const aIndex = CUSTOMIZATION_ORDER.indexOf(a.id as UnitType);
      const bIndex = CUSTOMIZATION_ORDER.indexOf(b.id as UnitType);
      
      // Fallback for missing items (end of list)
      const aRank = aIndex === -1 ? 999 : aIndex;
      const bRank = bIndex === -1 ? 999 : bIndex;

      return aRank - bRank;
  });

  // Helper to get stats for Custom Character
  const getCustomStats = (char: CustomCharacter) => {
      // Re-calculate stats to show
      const baseHp = char.race === 'ZOMBIE' ? 150 : char.race === 'ELF' ? 120 : 100;
      const hp = baseHp + (char.hpUpgrades * 100);
      
      let dmg = 10 + (char.race === 'ELF' ? 10 : 0);
      const wDmg: Record<WeaponType, number> = {
          SWORD: 60, BOW: 25, SPEAR: 160, KATANA: 30, DOUBLE_DAGGER: 50, STAFF: 120, POTION: 40,
          HAMMER: 240, MUSKET: 160
      };
      dmg += wDmg[char.weapon];

      return { hp, dmg, cost: char.totalCost };
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 md:p-8 flex flex-col items-center">
      <div className="max-w-5xl w-full h-full flex flex-col">
        <header className="flex items-center justify-between mb-8 shrink-0">
          <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-full">
            <ArrowLeft size={32} />
          </button>
          <h1 className="text-3xl font-bold text-yellow-500">Customize Army</h1>
          <div className="w-10" /> 
        </header>

        <section className="mb-8 flex-1 overflow-y-auto pr-2 custom-scrollbar" style={{ maxHeight: '65vh' }}>
          <h2 className="text-xl font-bold mb-4 border-b border-slate-700 pb-2 flex justify-between sticky top-0 bg-slate-900 z-10">
            <span>Unlocked Troops</span>
            <span className={`text-sm ${units.length === maxDeckSize ? 'text-green-400' : 'text-gray-400'}`}>{units.length} / {maxDeckSize} Selected</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
            {visibleUnits.map((unit) => {
              const isUnlocked = unlockedUnits.includes(unit.id as UnitType);
              const isSelected = units.includes(unit.id as UnitType);
              
              // Handle Custom Unit Display Data
              let displayName = unit.name;
              let displayCost = unit.cost;
              let displayDesc = unit.description;
              let displayHp = unit.hp;
              let displayDmg = unit.damage;

              if (unit.id === 'CUSTOM_UNIT' && customCharacter) {
                  const cStats = getCustomStats(customCharacter);
                  displayName = "Custom Hero";
                  displayCost = cStats.cost;
                  displayHp = cStats.hp;
                  displayDmg = cStats.dmg;
                  displayDesc = `${customCharacter.race} | ${customCharacter.weapon.replace('_',' ')}`;
              }

              return (
                <div 
                  key={unit.id}
                  onClick={() => toggleUnit(unit.id as UnitType)}
                  className={`relative p-3 rounded-xl border-2 transition-all flex items-center gap-3 overflow-hidden
                    ${!isUnlocked 
                        ? 'bg-slate-900 border-slate-800 opacity-50 cursor-not-allowed grayscale' 
                        : isSelected 
                            ? 'bg-slate-800 border-yellow-500 cursor-pointer shadow-[0_0_15px_rgba(234,179,8,0.2)]' 
                            : 'bg-slate-800/50 border-transparent cursor-pointer hover:bg-slate-800 hover:border-slate-600'
                    }
                  `}
                >
                  {/* Unit Image / Preview */}
                  <div className={`w-20 h-20 rounded-lg shrink-0 overflow-hidden flex items-center justify-center
                     ${isSelected ? 'bg-yellow-500/10' : (isUnlocked ? 'bg-slate-700/50' : 'bg-slate-800')}
                  `}>
                    {isUnlocked ? (
                         // Show Animated Preview for unlocked units
                         <div className="w-full h-full transform scale-75 translate-y-2">
                             <UnitPreview type={unit.id as UnitType} customCharacter={unit.id === 'CUSTOM_UNIT' ? customCharacter : undefined} />
                         </div>
                    ) : (
                        <Lock size={28} className="text-gray-600" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0 z-10">
                    <div className="flex justify-between items-center mb-1">
                        <h3 className="font-bold text-sm truncate pr-2">{displayName}</h3>
                        {isUnlocked && <span className="text-yellow-400 text-xs font-mono">{displayCost}g</span>}
                    </div>
                    
                    {isUnlocked ? (
                        <>
                            <p className="text-[10px] text-gray-400 leading-tight mb-1 truncate">{displayDesc}</p>
                            <div className="flex gap-2 text-[10px] text-gray-500 font-mono">
                                <span>HP:{displayHp}</span>
                                {unit.id === 'AMATERASU' ? (
                                     <span className="text-green-400">Heal 10/s</span>
                                ) : unit.id === 'LADY_DAGGER' ? (
                                     <span className="text-red-400">DMG: 40x3/120</span>
                                ) : (unit.id === 'MINER' || unit.id === 'GRAND_MINER') ? (
                                    <span className="text-yellow-500">Gold:{unit.damage}</span>
                                ) : (
                                    <span>DMG:{displayDmg}</span>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="text-xs text-red-500 font-bold tracking-widest mt-2">LOCKED</div>
                    )}
                  </div>
                  
                  {isSelected && isUnlocked && (
                      <div className="absolute top-2 right-2 bg-yellow-500 text-black rounded-full p-1 shadow-md z-20">
                          <Check size={14} strokeWidth={4} />
                      </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <div className="shrink-0 mt-auto pt-4 border-t border-slate-800">
          <button 
            onClick={handleSave}
            className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-4 rounded-xl text-xl shadow-lg transition-transform active:scale-[0.99]"
          >
            CONFIRM LOADOUT
          </button>
        </div>
      </div>
    </div>
  );
};
