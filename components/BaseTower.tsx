import React from 'react';
import { TowerUpgradeType } from '../types';

interface BaseTowerProps {
  hp: number;
  maxHp: number;
  side: 'player' | 'enemy';
  type?: string; 
  towerUpgrades?: TowerUpgradeType[];
  isLaboratory?: boolean;
}

export const BaseTower: React.FC<BaseTowerProps> = ({ hp, maxHp, side, type, towerUpgrades = [], isLaboratory }) => {
  const isPlayer = side === 'player';
  const color = isPlayer ? '#3b82f6' : '#ef4444'; // Blue vs Red accent
  const flip = isPlayer ? '' : '-scale-x-100';

  const hasArchery1 = towerUpgrades.includes("ARCHERY_I");
  const hasArchery2 = towerUpgrades.includes("ARCHERY_II");
  const hasArchery3 = towerUpgrades.includes("ARCHERY_III");
  
  const hasReinforcement2 = towerUpgrades.includes("REINFORCEMENT_II");
  const hasReinforcement3 = towerUpgrades.includes("REINFORCEMENT_III");

  // Visual modifications
  const towerColor = hasReinforcement3 ? "#222" : "#444";
  const battlementColor = hasReinforcement3 ? "#333" : "#555";
  
  // Taller tower adjustment
  const towerHeightMultiplier = hasReinforcement2 ? 1.4 : 1.0;
  const svgHeight = 200 * towerHeightMultiplier;
  const scaleX = hasReinforcement2 ? "scale-x-125" : "";

  return (
    <div className={`relative w-48 h-80 ${flip}`}>
       {/* HP Bar */}
       <div className={`absolute -top-10 left-1/2 -translate-x-1/2 w-32 h-4 bg-gray-800 border-2 border-white rounded overflow-hidden ${isPlayer ? '' : 'scale-x-[-1]'}`}>
          <div 
             className="h-full transition-all duration-300"
             style={{ width: `${Math.max(0, (hp/maxHp)*100)}%`, backgroundColor: color }}
          />
       </div>
       <div className={`absolute -top-16 left-1/2 -translate-x-1/2 text-white font-bold text-lg drop-shadow-md ${isPlayer ? '' : 'scale-x-[-1]'}`}>
         {Math.floor(hp)} HP
       </div>

        {/* Tower SVG */}
       {isLaboratory ? (
         <svg viewBox="0 0 100 200" className={`w-full h-full drop-shadow-2xl overflow-visible`}>
            {/* Laboratory circular modules */}
            <circle cx="50" cy="180" r="35" fill="#64748b" stroke="#334155" strokeWidth="2" />
            <circle cx="50" cy="110" r="28" fill="#475569" stroke="#334155" strokeWidth="2" />
            <circle cx="50" cy="50" r="22" fill="#334155" stroke="#1e293b" strokeWidth="2" />
            
            {/* Connecting pipes */}
            <rect x="40" y="72" width="20" height="10" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
            <rect x="35" y="138" width="30" height="7" fill="#94a3b8" stroke="#334155" strokeWidth="2" />

            {/* Core / Window */}
            <circle cx="50" cy="50" r="8" fill="#38bdf8" className="animate-pulse" />
            <circle cx="50" cy="110" r="10" fill="#38bdf8" />
            <circle cx="50" cy="180" r="12" fill="#38bdf8" />
            
            <line x1="50" y1="28" x2="50" y2="10" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="50" cy="10" r="4" fill="#ef4444" className="animate-ping" />
         </svg>
       ) : (
         <svg viewBox="0 0 100 200" className={`w-full h-full drop-shadow-2xl overflow-visible ${scaleX}`}>
            {/* Main Tower Body */}
            <path d="M20,200 L25,50 L75,50 L80,200 Z" fill={towerColor} stroke="black" strokeWidth="2" />
            
            {/* Battlements */}
            <rect x="15" y="30" width="70" height="20" fill={battlementColor} stroke="black" strokeWidth="2" />
            <rect x="15" y="20" width="15" height="15" fill={battlementColor} stroke="black" strokeWidth="2" />
            <rect x="42.5" y="20" width="15" height="15" fill={battlementColor} stroke="black" strokeWidth="2" />
            <rect x="70" y="20" width="15" height="15" fill={battlementColor} stroke="black" strokeWidth="2" />
  
            {/* Window */}
            <rect x="45" y={"80"} width="10" height="20" rx="5" fill="black" />
  
            {/* Door */}
            <path d="M35,200 L35,160 Q50,140 65,160 L65,200 Z" fill={hasReinforcement3 ? "#111" : "#222"} stroke="black" strokeWidth="2" />
  
            {/* Flag */}
            <line x1="50" y1="30" x2="50" y2="0" stroke="black" strokeWidth="2" />
            <path d="M50,0 L80,10 L50,20 Z" fill={color} />
            
            {hasArchery3 ? (
                <g transform="translate(50, 30)">
                   {/* Stand */}
                   <line x1="0" y1="0" x2="0" y2="-15" stroke="#5c4033" strokeWidth="4" />
                   {/* Body */}
                   <line x1="-10" y1="-15" x2="15" y2="-15" stroke="#3e2723" strokeWidth="3" />
                   {/* Bow arms */}
                   <path d="M15,-15 Q10,-25 -10,-25" fill="none" stroke="#6d4c41" strokeWidth="3" />
                   <path d="M15,-15 Q10,-5 -10,-5" fill="none" stroke="#6d4c41" strokeWidth="3" />
                   {/* String */}
                   <line x1="-10" y1="-25" x2="-10" y2="-5" stroke="#ccc" strokeWidth="1" />
                   {/* Bolt */}
                   <line x1="-10" y1="-15" x2="20" y2="-15" stroke="black" strokeWidth="2" />
                </g>
            ) : (
                <>
                   {hasArchery1 && (
                       <g transform="translate(35, 30)">
                          {/* Legs */}
                          <line x1="-3" y1="0" x2="-3" y2="-10" stroke="black" strokeWidth="2" />
                          <line x1="3" y1="0" x2="3" y2="-10" stroke="black" strokeWidth="2" />
                          {/* Body */}
                          <line x1="0" y1="-10" x2="0" y2="-25" stroke="black" strokeWidth="2" />
                          {/* Head */}
                          <circle cx="0" cy="-28" r="4" fill="black" />
                          {/* Arms drawing bow */}
                          <line x1="0" y1="-20" x2="10" y2="-20" stroke="black" strokeWidth="2" />
                          <line x1="0" y1="-20" x2="5" y2="-15" stroke="black" strokeWidth="2" />
                          {/* Bow */}
                          <path d="M10,-30 Q15,-20 10,-10" fill="none" stroke="#78350f" strokeWidth="2" />
                          <line x1="10" y1="-30" x2="10" y2="-10" stroke="#ccc" strokeWidth="1" opacity="0.5" />
                       </g>
                   )}
                   {hasArchery2 && (
                       <g transform="translate(65, 30)">
                          {/* Legs */}
                          <line x1="-3" y1="0" x2="-3" y2="-10" stroke="black" strokeWidth="2" />
                          <line x1="3" y1="0" x2="3" y2="-10" stroke="black" strokeWidth="2" />
                          {/* Body */}
                          <line x1="0" y1="-10" x2="0" y2="-25" stroke="black" strokeWidth="2" />
                          {/* Head */}
                          <circle cx="0" cy="-28" r="4" fill="black" />
                          {/* Arms drawing bow */}
                          <line x1="0" y1="-20" x2="10" y2="-20" stroke="black" strokeWidth="2" />
                          <line x1="0" y1="-20" x2="5" y2="-15" stroke="black" strokeWidth="2" />
                          {/* Bow */}
                          <path d="M10,-30 Q15,-20 10,-10" fill="none" stroke="#78350f" strokeWidth="2" />
                          <line x1="10" y1="-30" x2="10" y2="-10" stroke="#ccc" strokeWidth="1" opacity="0.5" />
                       </g>
                   )}
                </>
            )}
         </svg>
       )}
    </div>
  );
};