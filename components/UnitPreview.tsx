

import React, { useEffect, useState } from 'react';
import { UnitType, CustomCharacter } from '../types';
import { UNIT_DATA, getVisualUnitType } from '../constants';
import { StickUnit } from './StickUnit';

interface UnitPreviewProps {
  type: UnitType;
  scale?: number;
  customCharacter?: CustomCharacter;
}

export const UnitPreview: React.FC<UnitPreviewProps> = ({ type, scale = 1, customCharacter }) => {
  const [action, setAction] = useState<'idle' | 'walking' | 'attacking' | 'mining'>('idle');
  const [attackVariant, setAttackVariant] = useState<0 | 1>(0);

  useEffect(() => {
    const stats = UNIT_DATA[type];
    const isMiner = stats.isMiner;
    
    // Cycle animations: Idle -> Walk -> Attack -> (Mine)
    const cycle = isMiner 
        ? ['idle', 'walking', 'mining', 'walking'] 
        : ['idle', 'walking', 'attacking', 'walking'];
    
    let index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % cycle.length;
      const nextState = cycle[index] as 'idle' | 'walking' | 'attacking' | 'mining';
      setAction(nextState);
      
      // Toggle variant for Yokai/etc
      if (nextState === 'attacking') {
          setAttackVariant(prev => prev === 0 ? 1 : 0);
      }
    }, 2000); // Change action every 2 seconds

    return () => clearInterval(interval);
  }, [type]);

  // Handle Custom Unit Visuals
  let displayType = type;
  let skinColor = undefined;
  
  if (type === 'CUSTOM_UNIT' && customCharacter) {
      displayType = getVisualUnitType(customCharacter.weapon);
      skinColor = customCharacter.race === 'ZOMBIE' ? '#84cc16' : (customCharacter.race === 'ELF' ? '#60a5fa' : 'black');
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-visible pointer-events-none">
       {/* Background circle hint */}
       <div className="absolute bottom-4 w-16 h-4 bg-black/20 rounded-full blur-sm" />
       
       <div style={{ transform: `scale(${scale})`, transformOrigin: 'bottom center', paddingBottom: '20px' }}>
         <StickUnit 
            type={displayType} 
            side="player" 
            state={action} 
            isFrozen={false} 
            attackType="melee" // Preview melee mostly, musketeer logic inside component handles animation
            nextAttackVariant={attackVariant}
            skinColorOverride={skinColor}
            isPreview
         />
       </div>
       
       {/* Action Label */}
       <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[10px] uppercase font-bold text-white/50 bg-black/30 px-2 rounded">
          {action}
       </div>
    </div>
  );
};