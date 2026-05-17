
import React, { useState, useEffect } from 'react';
import { ArrowLeft, User, Heart, Sword, Zap, Save, RefreshCw, Plus, Minus, Coins } from 'lucide-react';
import { CustomCharacter, RaceType, WeaponType, AbilityType, UnitType } from '../types';
import { StickUnit } from './StickUnit';

interface CharacterCreatorProps {
  onBack: () => void;
  onSave: (character: CustomCharacter) => void;
  maxPoints: number;
  initialCharacter?: CustomCharacter;
}

// --- 1. POINT COSTS (For Creation Budget - Low values requested) ---
const RACE_POINT_COSTS: Record<RaceType, number> = {
    NORMAL: 0,
    ZOMBIE: 20,
    ELF: 30
};

const WEAPON_POINT_COSTS: Record<WeaponType, number> = {
    SWORD: 10,
    BOW: 25,
    SPEAR: 35,
    KATANA: 30,
    DOUBLE_DAGGER: 45, // Interpolated based on scale
    STAFF: 60,
    POTION: 55,
    HAMMER: 60,
    MUSKET: 50,
    BOMBA: 80,
    VIKING_AXE: 30
};

const ABILITY_POINT_COSTS: Record<AbilityType, number> = {
    INVISIBILITY: 30,
    CRITICAL_STRIKE: 20,
    SUMMON_SKELETONS: 40,
    HEALING_AURA: 10,
    SHADOW_ABILITY: 30
};

const HP_UPGRADE_POINT_COST = 10;

// --- 2. GOLD COSTS (For In-Game Spawning - High values for balance) ---
const RACE_GOLD_COSTS: Record<RaceType, number> = {
    NORMAL: 50,
    ZOMBIE: 100,
    ELF: 120
};

const WEAPON_GOLD_COSTS: Record<WeaponType, number> = {
    SWORD: 70,
    BOW: 120,
    SPEAR: 220,
    KATANA: 90,
    DOUBLE_DAGGER: 150,
    STAFF: 250,
    POTION: 180,
    HAMMER: 200,
    MUSKET: 300,
    BOMBA: 400,
    VIKING_AXE: 150
};

const ABILITY_GOLD_COSTS: Record<AbilityType, number> = {
    INVISIBILITY: 150,
    CRITICAL_STRIKE: 180,
    SUMMON_SKELETONS: 250,
    HEALING_AURA: 200,
    SHADOW_ABILITY: 200
};

const HP_UPGRADE_GOLD_COST = 80;
const HP_UPGRADE_VALUE = 100;
const MAX_HP_UPGRADES = 10;

// STATS CALCULATION
const BASE_HP = 100;
const BASE_DMG = 10;

const getStats = (race: RaceType, weapon: WeaponType, hpUpgrades: number) => {
    let hp = BASE_HP;
    let dmg = BASE_DMG;

    // Race Modifiers
    if (race === 'ZOMBIE') hp = 150;
    if (race === 'ELF') {
        hp = 120;
        dmg += 10;
    }

    // HP Upgrades
    hp += hpUpgrades * HP_UPGRADE_VALUE;

    // Weapon Modifiers
    const wDmg: Record<WeaponType, number> = {
        SWORD: 60,
        BOW: 25,
        SPEAR: 160,
        KATANA: 30,
        DOUBLE_DAGGER: 50,
        STAFF: 120,
        POTION: 40,
        HAMMER: 240,
        MUSKET: 160,
        BOMBA: 200,
        VIKING_AXE: 80
    };
    
    dmg += wDmg[weapon];

    return { hp, dmg };
};

// HELPER FOR VISUAL PREVIEW
const getVisualUnitType = (weapon: WeaponType): UnitType => {
    switch (weapon) {
        case 'SWORD': return 'SWORDSMAN';
        case 'BOW': return 'ARCHER';
        case 'SPEAR': return 'KNIGHT';
        case 'KATANA': return 'SAMURAI';
        case 'DOUBLE_DAGGER': return 'ASSASSIN'; 
        case 'STAFF': return 'WIZARD';
        case 'POTION': return 'ALCHEMIST';
        case 'HAMMER': return 'GOLEM_MASTER';
        case 'MUSKET': return 'MUSKETEER';
        case 'BOMBA': return 'BOMBER';
        case 'VIKING_AXE': return 'VIKING';
        default: return 'SWORDSMAN';
    }
};

const getSkinColor = (race: RaceType): string => {
    if (race === 'ZOMBIE') return '#84cc16'; // Green
    if (race === 'ELF') return '#60a5fa'; // Blue
    return 'black'; // Normal
};

export const CharacterCreator: React.FC<CharacterCreatorProps> = ({ onBack, onSave, maxPoints, initialCharacter }) => {
  const [race, setRace] = useState<RaceType>(initialCharacter?.race || 'NORMAL');
  const [weapon, setWeapon] = useState<WeaponType>(initialCharacter?.weapon || 'SWORD');
  const [abilities, setAbilities] = useState<AbilityType[]>(initialCharacter?.abilities || []);
  const [hpUpgrades, setHpUpgrades] = useState<number>(initialCharacter?.hpUpgrades || 0);
  
  // Animation State for Preview
  const [previewAction, setPreviewAction] = useState<'idle' | 'walking' | 'attacking'>('idle');

  useEffect(() => {
      const interval = setInterval(() => {
          setPreviewAction(prev => {
              if (prev === 'idle') return 'walking';
              if (prev === 'walking') return 'attacking';
              return 'idle';
          });
      }, 1500);
      return () => clearInterval(interval);
  }, []);

  // Calculate COSTS
  // 1. Budget Cost (Points)
  const currentPointsCost = RACE_POINT_COSTS[race] + WEAPON_POINT_COSTS[weapon] + abilities.reduce((acc, a) => acc + ABILITY_POINT_COSTS[a], 0) + (hpUpgrades * HP_UPGRADE_POINT_COST);
  
  // 2. Spawn Cost (Gold - Calculated separately for balance)
  const currentGoldCost = RACE_GOLD_COSTS[race] + WEAPON_GOLD_COSTS[weapon] + abilities.reduce((acc, a) => acc + ABILITY_GOLD_COSTS[a], 0) + (hpUpgrades * HP_UPGRADE_GOLD_COST);

  const remainingPoints = maxPoints - currentPointsCost;
  const stats = getStats(race, weapon, hpUpgrades);

  const toggleAbility = (ability: AbilityType) => {
      if (abilities.includes(ability)) {
          setAbilities(abilities.filter(a => a !== ability));
      } else {
          if (abilities.length < 2) {
              setAbilities([...abilities, ability]);
          }
      }
  };

  const incrementHp = () => {
      if (hpUpgrades < MAX_HP_UPGRADES) {
          setHpUpgrades(prev => prev + 1);
      }
  };

  const decrementHp = () => {
      if (hpUpgrades > 0) {
          setHpUpgrades(prev => prev - 1);
      }
  };

  const handleSave = () => {
      if (remainingPoints >= 0) {
          // IMPORTANT: we save `currentGoldCost` as the `totalCost` property, 
          // because GameView uses `totalCost` to determine how much Gold to deduct when spawning.
          onSave({ 
              race, 
              weapon, 
              abilities, 
              hpUpgrades, 
              totalCost: currentGoldCost 
          });
      }
  };

  return (
    <div className="h-screen w-full bg-slate-900 text-white flex flex-col overflow-hidden">
        {/* Header */}
        <header className="p-4 flex items-center justify-between border-b border-slate-700 bg-slate-950/50">
            <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
                <ArrowLeft size={24} />
            </button>
            <h1 className="text-2xl font-black text-yellow-500 tracking-wider">CHARACTER CREATOR</h1>
            <div className="w-10"></div> 
        </header>

        <div className="flex-1 flex flex-col md:flex-row overflow-y-auto md:overflow-hidden custom-scrollbar">
            
            {/* LEFT COLUMN: Controls */}
            <div className="flex-none md:flex-1 md:overflow-y-auto p-6 custom-scrollbar">
                
                {/* 1. RACE SECTION */}
                <section className="mb-8">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-blue-300">
                        <User size={20} /> RACE
                    </h2>
                    <div className="grid grid-cols-3 gap-4">
                        {(['NORMAL', 'ZOMBIE', 'ELF'] as RaceType[]).map(r => (
                            <button
                                key={r}
                                onClick={() => setRace(r)}
                                className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2
                                    ${race === r ? 'bg-blue-900/50 border-blue-400' : 'bg-slate-800 border-slate-700 hover:border-slate-500'}
                                `}
                            >
                                <div className={`w-8 h-8 rounded-full`} style={{ backgroundColor: getSkinColor(r) }}></div>
                                <span className="font-bold text-sm">{r}</span>
                                <span className="text-xs text-yellow-400 font-mono">{RACE_POINT_COSTS[r]} PTS</span>
                            </button>
                        ))}
                    </div>
                    <div className="mt-2 text-xs text-gray-400 font-mono px-2">
                        {race === 'NORMAL' && "Base Stats. 0 PTS."}
                        {race === 'ZOMBIE' && "High Health (150 HP)."}
                        {race === 'ELF' && "Agile. +10 Base Damage. 120 HP."}
                    </div>
                </section>

                {/* 1.5 VITALITY UPGRADE */}
                <section className="mb-8">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-green-400">
                        <Heart size={20} /> VITALITY UPGRADE
                    </h2>
                    <div className="bg-slate-800 border-2 border-slate-700 rounded-xl p-4 flex items-center justify-between">
                        <div className="flex flex-col">
                            <span className="font-bold text-sm text-gray-200">Extra Health</span>
                            <span className="text-xs text-gray-400">+{HP_UPGRADE_VALUE} HP per upgrade ({HP_UPGRADE_POINT_COST} PTS)</span>
                        </div>
                        
                        <div className="flex items-center gap-4 bg-slate-900 rounded-lg p-1">
                            <button 
                                onClick={decrementHp}
                                disabled={hpUpgrades <= 0}
                                className={`p-2 rounded bg-slate-800 text-white hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed`}
                            >
                                <Minus size={16} />
                            </button>
                            <span className="font-mono font-bold w-16 text-center text-green-400">
                                +{hpUpgrades * HP_UPGRADE_VALUE}
                            </span>
                            <button 
                                onClick={incrementHp}
                                disabled={hpUpgrades >= MAX_HP_UPGRADES}
                                className={`p-2 rounded bg-slate-800 text-white hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed`}
                            >
                                <Plus size={16} />
                            </button>
                        </div>
                    </div>
                    <div className="text-right mt-1">
                        <span className="text-xs text-yellow-400 font-mono font-bold">{hpUpgrades * HP_UPGRADE_POINT_COST} PTS Used</span>
                    </div>
                </section>

                {/* 2. WEAPON SECTION */}
                <section className="mb-8">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-red-300">
                        <Sword size={20} /> WEAPON
                    </h2>
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                        {Object.keys(WEAPON_POINT_COSTS).map((wKey) => {
                            const w = wKey as WeaponType;
                            return (
                                <button
                                    key={w}
                                    onClick={() => setWeapon(w)}
                                    className={`p-3 rounded-xl border-2 transition-all flex flex-col items-start gap-1 relative overflow-hidden
                                        ${weapon === w ? 'bg-red-900/30 border-red-400' : 'bg-slate-800 border-slate-700 hover:border-slate-500'}
                                    `}
                                >
                                    <div className="flex justify-between w-full">
                                        <span className="font-bold text-sm">{w.replace('_', ' ')}</span>
                                        <span className="text-xs text-yellow-400 font-mono">{WEAPON_POINT_COSTS[w]}p</span>
                                    </div>
                                    <div className="text-xs text-gray-400">
                                        +{
                                            w === 'SWORD' ? 60 : w === 'BOW' ? 25 : w === 'SPEAR' ? 160 : w === 'KATANA' ? 30 : w === 'DOUBLE_DAGGER' ? 50 : w === 'STAFF' ? 120 : w === 'POTION' ? 40 : w === 'HAMMER' ? 240 : 160
                                        } Dmg
                                    </div>
                                </button>
                            )
                        })}
                    </div>
                </section>

                {/* 3. ABILITIES SECTION */}
                <section className="mb-20">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-purple-300">
                        <Zap size={20} /> ABILITIES <span className="text-xs text-gray-500 ml-2">(Max 2)</span>
                    </h2>
                    <div className="space-y-3">
                        {Object.keys(ABILITY_POINT_COSTS).map((aKey) => {
                            const a = aKey as AbilityType;
                            const isSelected = abilities.includes(a);
                            const isDisabled = !isSelected && abilities.length >= 2;
                            
                            return (
                                <button
                                    key={a}
                                    onClick={() => !isDisabled && toggleAbility(a)}
                                    className={`w-full p-4 rounded-xl border-2 transition-all flex items-center justify-between
                                        ${isSelected ? 'bg-purple-900/30 border-purple-400' : 'bg-slate-800 border-slate-700'}
                                        ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-slate-500'}
                                    `}
                                >
                                    <div className="text-left">
                                        <div className="font-bold text-sm">{a.replace('_', ' ')}</div>
                                        <div className="text-xs text-gray-400 mt-1">
                                            {a === 'INVISIBILITY' && "Becomes invisible for 4s every 5s"}
                                            {a === 'CRITICAL_STRIKE' && "Double damage every 3rd attack"}
                                            {a === 'SUMMON_SKELETONS' && "Summons 2 skeletons every 7s"}
                                            {a === 'HEALING_AURA' && "Heals nearby allies 10 HP/s"}
                                            {a === 'SHADOW_ABILITY' && "Summons shadow, teleports"}
                                        </div>
                                    </div>
                                    <span className="text-sm text-yellow-400 font-mono font-bold">{ABILITY_POINT_COSTS[a]}p</span>
                                </button>
                            );
                        })}
                    </div>
                </section>
            </div>

            {/* RIGHT COLUMN: Preview & Stats */}
            <div className="w-full shrink-0 md:w-[400px] bg-slate-950 border-t md:border-t-0 md:border-l border-slate-800 flex flex-col md:overflow-y-auto custom-scrollbar">
                
                {/* 1. Point Budget */}
                <div className="p-6 border-b border-slate-800 bg-black/20">
                    <div className="flex justify-between items-end mb-2">
                        <span className="text-gray-400 text-sm font-bold uppercase tracking-widest">Budget</span>
                        <div className={`text-3xl font-mono font-black ${remainingPoints < 0 ? 'text-red-500' : 'text-green-400'}`}>
                            {remainingPoints} <span className="text-lg text-gray-500">/ {maxPoints}</span>
                        </div>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                            className={`h-full transition-all duration-300 ${remainingPoints < 0 ? 'bg-red-500' : 'bg-yellow-500'}`} 
                            style={{ width: `${Math.min(100, (currentPointsCost / maxPoints) * 100)}%` }}
                        />
                    </div>
                    {remainingPoints < 0 && <div className="text-red-500 text-xs mt-2 font-bold animate-pulse text-center">BUDGET EXCEEDED</div>}
                </div>

                {/* 2. Character Preview */}
                <div className="flex-1 min-h-[300px] relative flex items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-transparent to-slate-900 opacity-80" />
                    
                    <div className="relative z-10 w-64 h-64 border-b-4 border-slate-700 flex items-end justify-center pb-8">
                         {/* We use StickUnit directly with overrides for the composite preview */}
                         <div style={{ transform: 'scale(2.5)' }}>
                            <StickUnit 
                                type={getVisualUnitType(weapon)}
                                side="player"
                                state={previewAction}
                                isFrozen={false}
                                skinColorOverride={getSkinColor(race)}
                                attackType="melee" // Default
                                isPreview
                            />
                         </div>
                    </div>
                </div>

                {/* 3. Stats Summary */}
                <div className="p-6 bg-slate-900 border-t border-slate-800">
                     <h3 className="text-gray-400 text-xs font-bold uppercase mb-4 tracking-widest">Estimated Stats</h3>
                     <div className="grid grid-cols-3 gap-2 mb-4">
                         <div className="bg-slate-800 p-2 rounded-lg flex flex-col items-center">
                             <div className="text-green-400 mb-1"><Heart size={16} /></div>
                             <div className="text-xl font-black text-white">{stats.hp}</div>
                             <div className="text-[9px] text-gray-400 uppercase">HP</div>
                         </div>
                         <div className="bg-slate-800 p-2 rounded-lg flex flex-col items-center">
                             <div className="text-red-400 mb-1"><Sword size={16} /></div>
                             <div className="text-xl font-black text-white">{stats.dmg}</div>
                             <div className="text-[9px] text-gray-400 uppercase">DMG</div>
                         </div>
                         <div className="bg-slate-800 p-2 rounded-lg flex flex-col items-center border border-yellow-500/30">
                             <div className="text-yellow-400 mb-1"><Coins size={16} /></div>
                             <div className="text-xl font-black text-yellow-400">{currentGoldCost}</div>
                             <div className="text-[9px] text-yellow-500/70 uppercase">In-Game Cost</div>
                         </div>
                     </div>
                </div>

                {/* 4. Action Button */}
                <div className="p-6 border-t border-slate-800">
                    <button 
                        onClick={handleSave}
                        disabled={remainingPoints < 0}
                        className={`w-full py-4 rounded-xl font-black text-lg flex items-center justify-center gap-2 transition-all
                            ${remainingPoints >= 0 ? 'bg-yellow-500 text-black hover:bg-yellow-400 hover:scale-[1.02] shadow-lg' : 'bg-slate-800 text-gray-500 cursor-not-allowed'}
                        `}
                    >
                        <Save size={20} /> SAVE CHARACTER
                    </button>
                </div>
            </div>

        </div>
    </div>
  );
};
