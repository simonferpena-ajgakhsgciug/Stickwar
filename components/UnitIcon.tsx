import React from "react";
import {
  Sword,
  Pickaxe,
  Axe,
  Crosshair,
  Shield,
  Bomb,
  Flame,
  Wand2,
  Ghost,
  Hammer,
  Zap,
  Wind,
  Feather,
  HardHat,
  Cloud,
  Skull,
  Sun,
  Bell,
  Bug,
  User,
  Users,
  Circle,
  Umbrella,
  Crown,
  Target,
  Gem,
  Scissors,
  FlaskConical,
  Syringe,
  Mountain,
  Heart,
  Moon,
} from "lucide-react";
import { UnitType } from "../types";

interface UnitIconProps {
  type: UnitType;
  size?: number;
  className?: string;
}

export const UnitIcon: React.FC<UnitIconProps> = ({
  type,
  size = 24,
  className = "",
}) => {
  const props = { size, className };
  switch (type) {
    case "SWORDSMAN":
      return <Sword {...props} />;
    case "MINER":
      return <Pickaxe {...props} />;
    case "GRAND_MINER":
      return <HardHat {...props} />;
    case "VIKING":
      return <Axe {...props} />;
    case "ARCHER":
      return <Crosshair {...props} />;
    case "ARTEMIS":
      return <Target {...props} />;
    case "MAGIC_ARCHER":
      return (
        <Crosshair {...props} className={`${className} text-purple-400`} />
      );
    case "KNIGHT":
      return <Shield {...props} />;
    case "WIZARD":
      return <Wand2 {...props} />;
    case "BOMBER":
      return <Bomb {...props} className={`${className} text-orange-400`} />;
    case "SUICIDE":
      return <Bomb {...props} className={`${className} text-red-500`} />;
    case "ELF_WIZARD":
      return <Wand2 {...props} className={`${className} text-teal-400`} />;
    case "NECROMANCER":
      return <Gem {...props} />;
    case "SKELETON":
      return <Skull {...props} />;
    case "WIND_MAGE":
      return <Cloud {...props} />;
    case "REAPER":
      return <Skull {...props} />;
    case "YOKAI":
      return <Flame {...props} />;
    case "AMATERASU":
      return <Sun {...props} />;
    case "MONK":
      return <Bell {...props} />;
    case "LADY_DAGGER":
      return <Umbrella {...props} />;
    case "SHOGUN":
      return <Crown {...props} />;
    case "CONDESS":
      return <Heart {...props} className={`${className} text-red-700`} />;
    case "MINION":
      return <Ghost {...props} />;
    case "GIANT":
      return <Hammer {...props} />;
    case "SAMURAI":
      return <Zap {...props} />;
    case "NINJA":
      return <Wind {...props} />;
    case "MUSKETEER":
      return <Feather {...props} />;
    case "ASSASSIN":
      return <Scissors {...props} />;
    case "GHOST":
      return <Ghost {...props} className={`${className} text-cyan-300`} />;
    case "POTION_DART":
      return <Syringe {...props} className={`${className} text-green-400`} />;
    case "ALCHEMIST":
      return (
        <FlaskConical {...props} className={`${className} text-purple-400`} />
      );
    case "GOLEM_MASTER":
      return <Hammer {...props} className={`${className} text-stone-400`} />;
    case "HUNTER":
      return <Sword {...props} className={`${className} text-red-500`} />;
    case "MAGIC_WARRIOR":
      return <Sword {...props} className={`${className} text-purple-500`} />;
    case "SHADOW":
      return <Moon {...props} className={`${className} text-gray-500`} />;

    // Zombie Icons
    case "ZOMBIE":
      return <User {...props} className={`${className} text-green-500`} />;
    case "FAST_ZOMBIE":
      return <Wind {...props} className={`${className} text-green-400`} />;
    case "GRAND_ZOMBIE":
      return <Skull {...props} className={`${className} text-green-800`} />;
    case "MINI_ZOMBIE":
      return <Circle {...props} className={`${className} text-green-300`} />;
    case "TANK_ZOMBIE":
      return <Shield {...props} className={`${className} text-green-700`} />;
    case "CRAWLER_ZOMBIE":
      return <Bug {...props} className={`${className} text-green-600`} />;

    // Elf Icons (Blue versions of base classes)
    case "GLADIUS_ELF":
      return <Sword {...props} className={`${className} text-blue-400`} />;
    case "TRIGGER_ELF":
      return <Crosshair {...props} className={`${className} text-blue-400`} />;
    case "EVERSOR_ELF":
      return <Axe {...props} className={`${className} text-blue-400`} />;

    // Seraphines
    case "SERAPHINE_001":
      return <Sun {...props} className={`${className} text-yellow-200`} />;
    case "SERAPHINE_002":
      return <Sun {...props} className={`${className} text-yellow-200`} />;
    case "SERAPHINE_003":
      return <Sun {...props} className={`${className} text-yellow-200`} />;

    // Robots
    case "ROBOT_1":
      return <Shield {...props} className={`${className} text-gray-400`} />;
    case "ROBOT_2":
      return <Shield {...props} className={`${className} text-gray-400`} />;

    // Dragon Hunters
    case "DRAGON_HUNTER":
      return <Axe {...props} className={`${className} text-teal-400`} />;
    case "DRAGON_KILLER":
      return <Sword {...props} className={`${className} text-teal-400`} />;
    case "DRAGON_ASSASSIN":
      return <Crosshair {...props} className={`${className} text-teal-400`} />;

    // Dragons
    case "DRAGON_EMPRESS":
      return <Crown {...props} className={`${className} text-amber-500`} />;
    case "DRAGON":
      return <Flame {...props} className={`${className} text-yellow-500`} />;
    case "BIG_DRAGON":
      return <Flame {...props} className={`${className} text-red-500`} />;
    case "SMALL_DRAGON":
      return <Flame {...props} className={`${className} text-green-500`} />;

    // Goblins
    case "GOBLINS":
    case "GOBLIN":
      return <Users {...props} className={`${className} text-green-700`} />;

    // Custom
    case "CUSTOM_UNIT":
      return <User {...props} className={`${className} text-yellow-500`} />;

    default:
      return null;
  }
};
