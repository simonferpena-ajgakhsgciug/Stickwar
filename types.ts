export type TowerUpgradeType = 
  | "ARCHERY_I"
  | "ARCHERY_II"
  | "ARCHERY_III"
  | "REINFORCEMENT_I"
  | "REINFORCEMENT_II"
  | "REINFORCEMENT_III"
  | "DEFENSE_WALL"
  | "MONEY_I"
  | "MONEY_II"
  | "ARMORY"
  | "SPIKES_I"
  | "SPIKES_II";

export type UnitType =
  | "SWORDSMAN"
  | "MINER"
  | "VIKING"
  | "ARCHER"
  | "KNIGHT"
  | "WIZARD"
  | "BOMBER"
  | "SUICIDE"
  | "MINION"
  | "GIANT"
  | "SAMURAI"
  | "NINJA"
  | "MUSKETEER"
  | "GRAND_MINER"
  | "WIND_MAGE"
  | "REAPER"
  | "YOKAI"
  | "AMATERASU"
  | "MONK"
  | "LADY_DAGGER"
  | "SHOGUN"
  | "ARTEMIS"
  | "ASSASSIN"
  | "GHOST"
  | "ZOMBIE"
  | "FAST_ZOMBIE"
  | "GRAND_ZOMBIE"
  | "MINI_ZOMBIE"
  | "TANK_ZOMBIE"
  | "CRAWLER_ZOMBIE"
  | "NECROMANCER"
  | "SKELETON"
  | "GLADIUS_ELF"
  | "TRIGGER_ELF"
  | "EVERSOR_ELF"
  | "ELF_WIZARD"
  | "POTION_DART"
  | "ALCHEMIST"
  | "GOLEM_MASTER"
  | "ROCK_GOLEM"
  | "MAGIC_ARCHER"
  | "HUNTER"
  | "CONDESS"
  | "MAGIC_WARRIOR"
  | "SHADOW"
  | "SHADOW_MINION"
  | "SHADOW_SOUL"
  | "CUSTOM_UNIT"
  | "SERAPHINE_001"
  | "SERAPHINE_002"
  | "SERAPHINE_003"
  | "ROBOT_1"
  | "ROBOT_2"
  | "DRAGON_EMPRESS"
  | "DRAGON"
  | "BIG_DRAGON"
  | "SMALL_DRAGON"
  | "DRAGON_ASSASSIN"
  | "DRAGON_HUNTER"
  | "DRAGON_KILLER"
  | "GOBLINS"
  | "GOBLIN"
  | "DEFENSE_WALL_UNIT";

export type SpellType = "MINER_HUSTLE" | "RAGE" | "HEAL";

export type GameMode =
  | "CAMPAIGN"
  | "HARDCORE"
  | "ZOMBIE"
  | "ELF_EVENT"
  | "DEAD_EVENT"
  | "POTION_EVENT"
  | "DRAGON_EVENT"
  | "BOMBARDMENT"
  | "SURVIVAL"
  | "CONQUEST"
  | "MAP_MODE";

export type TowerType =
  | "NORMAL"
  | "DARK"
  | "MAGIC"
  | "ZOMBIE"
  | "ELF"
  | "SECRET"
  | "LABORATORY"
  | "DRAGON_HUNTER";

export type RelicType =
  | "BLOOD_DAGGER"
  | "KINGS_CROWN"
  | "GOLDEN_RELIC"
  | "MOON_SHARD"
  | "DRAGON_CLAW"
  | "MAGIC_ORB"
  | "VITALITY_POTION"
  | "ELVEN_CROWN"
  | "ZOMBIFIED_BRAIN"
  | "GOBLINS_AMULET";

export interface Relic {
  id: RelicType;
  name: string;
  description: string;
  type: "NORMAL" | "DARK" | "MAGIC" | "ELF" | "ZOMBIE";
}

// --- NEW UNUSED TYPES (WEAPONS & ABILITIES) ---
export type WeaponType =
  | "SWORD"
  | "BOW"
  | "SPEAR"
  | "KATANA"
  | "DOUBLE_DAGGER"
  | "STAFF"
  | "POTION"
  | "HAMMER"
  | "MUSKET"
  | "BOMBA"
  | "VIKING_AXE";

export interface Weapon {
  id: WeaponType;
  name: string;
  damage: number;
  attackSpeed: number; // Inherited from the wielder usually, but defined here for the weapon object
}

export type AbilityType =
  | "INVISIBILITY"
  | "HEALING_AURA"
  | "CRITICAL_STRIKE"
  | "SUMMON_SKELETONS"
  | "SHADOW_ABILITY";

export interface Ability {
  id: AbilityType;
  name: string;
  description: string;
  config: {
    cooldown?: number; // Time between activations
    duration?: number; // How long effects last
    value?: number; // Magnitude (e.g. heal amount, multiplier)
    count?: number; // For summons or stacks
    triggerCount?: number; // Attacks required to trigger (e.g. crit)
    unitId?: UnitType; // For summons
  };
}

export type RaceType = "NORMAL" | "ZOMBIE" | "ELF";

export interface CustomCharacter {
  race: RaceType;
  weapon: WeaponType;
  abilities: AbilityType[];
  hpUpgrades: number; // Added: Number of HP upgrades (0-10)
  totalCost: number;
}
// ----------------------------------------------

export interface MapTower {
  id: number;
  x?: number; // Deprecated in favor of Island positioning
  y?: number; // Deprecated in favor of Island positioning
  rating: number; // 10 - 1000
  type: TowerType;
  isDefeated?: boolean;
}

export interface MapIsland {
  id: string;
  name?: string;
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  size: "small" | "medium" | "large";
  type: TowerType; // Dominant biome type
  towers: MapTower[];
}

export interface SummonStats {
  unitId: UnitType;
  interval: number; // Seconds between summons
  count: number; // Number of units to summon
}

export interface UnitStats {
  id: UnitType;
  name: string;
  cost: number;
  hp: number;
  damage: number;
  range: number; // Attack range
  attackSpeed: number; // Seconds between attacks
  speed: number; // Movement speed
  description: string;
  isMiner?: boolean;
  summonStats?: SummonStats; // New property for summoning units
}

export interface PoisonEffect {
  id: string; // Unique ID to track stacks or sources
  damagePerTick: number; // Damage per interval
  tickInterval: number; // Seconds between ticks (e.g. 0.1)
  nextTick: number; // Timestamp for next damage
  sourceType: string; // To differentiate types
}

export interface GameUnit {
  instanceId: string;
  type: UnitType;
  side: "player" | "enemy";
  x: number; // Position on the map (0 to MAP_WIDTH)
  y: number; // Vertical offset (lane)
  lane: number; // 0-4
  hp: number;
  maxHp: number;
  currentDamage?: number; // For units that scale damage (Hunter)
  lastAttackTime: number;
  lastSpecialAttackTime?: number; // For Amaterasu's 10s cooldown
  lastSpawnTime?: number; // For Summoners like Necromancer
  isFrozen: number; // Timestamp until when frozen
  state: "idle" | "walking" | "attacking" | "mining";
  targetId?: string | null;
  attackType?: "melee" | "ranged"; // For hybrid units like Musketeer
  shieldHp?: number; // Used by DRAGON_KILLER
  wizardHitCount: number; // Tracks how many times a wizard has hit this unit
  killCount: number; // Tracks enemies defeated by this unit
  hunterKills?: number; // Specific tracker for Hunter scaling
  windMageHitIds: string[]; // Tracks which wind mages have hit this unit

  // Yokai Specifics
  nextAttackVariant?: 0 | 1; // 0 for left sword, 1 for right sword
  shadowActiveUntil?: number; // Timestamp for how long Shadow effect lasts
  badShadow?: boolean; // Debuff flag: -10% dmg and hp permanently

  // Shogun Specifics
  shogunStack?: number; // Counts attacks to trigger Golden Cut (0-3)

  dragonAssassinStack?: number; // Counts attacks for cross-bow burst (0-5)

  // Magic Archer Specifics
  magicArcherStack?: number; // Counts shots for Dragon (0-4)

  // Condess Specifics
  condessStack?: number; // Tracks how many times she has attacked/scaled

  // Assassin Specifics
  lastJumpTime?: number;

  // Ghost Specifics
  isInvisible?: boolean;
  nextInvisibilityToggleTime?: number;

  // Shadow Specifics
  hasSummonedShadow?: boolean;

  // Poison Mechanic
  activePoisons: PoisonEffect[];

  // Golem Mechanic
  masterId?: string; // If this unit is a summon (like Rock Golem), who controls it?

  // Custom Character Logic
  visualType?: UnitType; // For StickUnit to render the correct animation set

  // Relic Flags (To prevent re-calc or handle logic)
  hasElvenProtection?: boolean;
}

export interface Projectile {
  id: string;
  x: number;
  y: number; // Visual height
  targetX: number;
  damage: number;
  speed: number;
  side: "player" | "enemy";
  type:
    | "arrow"
    | "orb"
    | "bullet"
    | "tornado"
    | "wind_bolt"
    | "dagger"
    | "umbrella"
    | "shadow_bolt"
    | "poison_dart"
    | "potion"
    | "magic_arrow"
    | "magic_dragon"
    | "light_projectile"
    | "bomb";
  lane: number; // Projectiles should generally track the lane or hit area
  life?: number; // For timed projectiles like Tornado
  sourceId?: string; // ID of the unit that fired the projectile
  isDeadlyPotion?: boolean; // For Alchemist

  // Piercing Mechanics
  piercing?: boolean;
  hitIds?: string[]; // IDs of units already hit by this projectile
  y?: number;
  startX?: number;
  startY?: number;
  targetY?: number;

  // Magic Mechanics
  canConvert?: boolean; // If true, hits count towards turning unit into minion (Wizard only)
}

export interface Trap {
  id: string;
  x: number;
  lane: number;
  side: "player" | "enemy"; // Usually "enemy" for traps that hit players
  type: "landmine";
  isTriggered?: boolean;
}

export interface Particle {
  id: string;
  x: number;
  y: number;
  vx: number; // Velocity X
  vy: number; // Velocity Y
  life: number; // Current life in seconds
  maxLife: number; // Total duration
  size: number;
  color: string;
  type:
    | "circle"
    | "square"
    | "heart"
    | "star"
    | "soul"
    | "sun_beam"
    | "sound_wave"
    | "poison_bubble"
    | "explosion";
}

export interface Loadout {
  units: UnitType[];
}

// NEW: For passing stats from GameView to App
export interface LevelStats {
  score?: number; // Survival seconds or generic score
  kills: number;
  monkKills: number;
  baseHp: number;
}
