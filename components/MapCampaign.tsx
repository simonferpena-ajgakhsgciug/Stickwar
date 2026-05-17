import React from "react";
import {
  ArrowLeft,
  Castle,
  Skull,
  Wand2,
  Moon,
  Sprout,
  Sparkles,
  Beaker,
  Crosshair,
} from "lucide-react";
import { MAP_ISLANDS } from "../constants";
import { MapTower, TowerType, MapIsland } from "../types";

interface MapCampaignProps {
  onBack: () => void;
  onSelectTower: (tower: MapTower) => void;
  clearedMapTowers: number[];
  isAutoBattle?: boolean;
  onInstantComplete?: (tower: MapTower) => void;
}

export const MapCampaign: React.FC<MapCampaignProps> = ({
  onBack,
  onSelectTower,
  clearedMapTowers,
  isAutoBattle,
  onInstantComplete,
}) => {
  const getTowerColor = (type: TowerType) => {
    switch (type) {
      case "ZOMBIE":
        return "text-green-800";
      case "ELF":
        return "text-teal-700";
      case "MAGIC":
        return "text-blue-700";
      case "DARK":
        return "text-purple-800";
      case "SECRET":
        return "text-fuchsia-400";
      case "LABORATORY":
        return "text-gray-300";
      case "DRAGON_HUNTER":
        return "text-orange-900";
      default:
        return "text-gray-700";
    }
  };

  const getTowerIcon = (type: TowerType) => {
    switch (type) {
      case "ZOMBIE":
        return (
          <Skull size={20} fill="currentColor" className="text-green-300" />
        );
      case "ELF":
        return (
          <Sprout size={20} fill="currentColor" className="text-teal-300" />
        );
      case "MAGIC":
        return (
          <Wand2 size={20} fill="currentColor" className="text-blue-300" />
        );
      case "DARK":
        return (
          <Moon size={20} fill="currentColor" className="text-purple-300" />
        );
      case "SECRET":
        return (
          <Sparkles
            size={20}
            fill="currentColor"
            className="text-fuchsia-200 animate-pulse"
          />
        );
      case "LABORATORY":
        return (
          <Beaker
            size={20}
            fill="currentColor"
            className="text-cyan-200 animate-pulse"
          />
        );
      case "DRAGON_HUNTER":
        return (
          <Crosshair 
            size={20} 
            className="text-orange-500" 
          />
        );
      default:
        return (
          <Castle size={20} fill="currentColor" className="text-gray-300" />
        );
    }
  };

  const getIslandStyle = (type: TowerType) => {
    switch (type) {
      case "ZOMBIE":
        return "bg-[#3f6212] border-green-900 rounded-[30%_70%_40%_60%/50%]"; // Swampy
      case "ELF":
        return "bg-[#065f46] border-teal-900 rounded-[60%_40%_70%_30%/60%]"; // Foresty
      case "MAGIC":
        return "bg-[#1e40af] border-blue-900 rounded-[50%]"; // Mystical/Perfect
      case "DARK":
        return "bg-[#4c1d95] border-purple-950 rounded-[40%_60%_30%_70%/40%]"; // Dark/Jagged
      case "SECRET":
        return "bg-neutral-900 border-fuchsia-900 rounded-[50%] shadow-[0_0_30px_rgba(192,38,211,0.5)]"; // Secret
      case "LABORATORY":
        return "bg-slate-700 border-cyan-900 rounded-[40%_60%_50%_50%] shadow-[0_0_20px_rgba(34,211,238,0.4)]";
      case "DRAGON_HUNTER":
        return "bg-[#78350f] border-orange-950 rounded-[70%_30%_50%_50%/60%] shadow-[0_0_25px_#ea580c]"; // Rugged fiery
      default:
        return "bg-[#d4b483] border-[#8d6e63] rounded-[60%_40%_50%_50%/50%_40%_60%_50%]"; // Sandy
    }
  };

  const getIslandDimensions = (size: "small" | "medium" | "large") => {
    switch (size) {
      case "large":
        return "w-48 h-32";
      case "medium":
        return "w-36 h-24";
      case "small":
        return "w-24 h-20";
      default:
        return "w-32 h-24";
    }
  };

  return (
    <div className="min-h-screen bg-blue-500 overflow-hidden relative select-none">
      {/* Ocean Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-blue-600 to-blue-900 animate-pulse-slow">
        {/* Wave Patterns */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>

      {/* Header */}
      <div className="absolute top-4 left-4 z-50">
        <button
          onClick={onBack}
          className="p-3 bg-white/20 text-white rounded-full hover:bg-white/40 transition-colors border border-white/30 backdrop-blur-sm shadow-lg"
        >
          <ArrowLeft size={24} />
        </button>
      </div>

      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center">
        <h1
          className="text-4xl font-black text-white tracking-widest drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]"
          style={{ textShadow: "2px 2px 0px #1e3a8a" }}
        >
          WORLD MAP
        </h1>
        {isAutoBattle && (
          <div className="mt-2 bg-purple-600 text-white px-3 py-1 rounded text-xs font-bold animate-pulse">
            AUTO BATTLE ON
          </div>
        )}
      </div>

      {/* Map Container - Increased size for easier navigation */}
      <div className="w-full h-full absolute inset-0 overflow-auto cursor-grab active:cursor-grabbing">
        <div className="relative min-w-[2400px] min-h-[1800px]">
          {MAP_ISLANDS.map((island) => (
            <div
              key={island.id}
              className={`absolute flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-105 group z-10`}
              style={{ left: `${island.x}%`, top: `${island.y}%` }}
            >
              {/* Island Base */}
              <div
                className={`${getIslandDimensions(island.size)} shadow-2xl relative flex items-center justify-center border-b-[10px] transition-colors ${getIslandStyle(island.type)}`}
              >
                {/* Water Ripples under island */}
                <div className="absolute -bottom-4 -z-10 w-[120%] h-[50%] bg-white/20 rounded-full blur-xl animate-pulse"></div>

                {/* Towers Container - Centered */}
                <div className="flex gap-6 items-end justify-center h-full pb-6 px-4 w-full">
                  {island.towers.map((tower, idx) => {
                    const isCleared = clearedMapTowers.includes(tower.id);
                    return (
                      <button
                        key={tower.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isAutoBattle && onInstantComplete) {
                            onInstantComplete(tower);
                          } else {
                            onSelectTower(tower);
                          }
                        }}
                        className={`relative flex flex-col items-center hover:scale-125 transition-transform duration-200 z-20 ${island.towers.length > 1 ? "flex-1 max-w-[50%]" : "flex-none"} ${isCleared ? "opacity-50 grayscale" : ""}`}
                      >
                        <div
                          className={`relative ${getTowerColor(tower.type)} drop-shadow-lg flex justify-center`}
                        >
                          {getTowerIcon(tower.type)}
                          {isCleared && (
                            <div className="absolute -top-1 -right-1 bg-green-500 rounded-full w-4 h-4 flex flex-col items-center justify-center shadow">
                              <span className="text-[10px] text-white leading-none">
                                ✓
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Rating Badge */}
                        <div
                          className={`absolute -bottom-4 bg-black/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border border-white/20 shadow-md whitespace-nowrap ${isCleared ? "line-through text-gray-400" : ""}`}
                        >
                          {tower.rating}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Hover Tooltip for Island Type */}
              <span className="opacity-0 group-hover:opacity-100 absolute -top-10 bg-white text-black font-bold text-xs px-3 py-1 rounded shadow-xl whitespace-nowrap transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 pointer-events-none z-30">
                {island.name || `${island.type} ARCHIPELAGO`}
              </span>
            </div>
          ))}
        </div>
      </div>
      <style>{`
            .animate-pulse-slow {
                animation: pulseSlow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
            }
            @keyframes pulseSlow {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.9; }
            }
        `}</style>
    </div>
  );
};
