import {
  UnitStats,
  UnitType,
  SpellType,
  MapIsland,
  Weapon,
  Ability,
  WeaponType,
  Relic,
  RelicType,
} from "./types";

export const MAP_WIDTH = 2000; // Logical width of the battlefield
export const BASE_HEALTH = 2000;
export const STARTING_GOLD = 500;
export const PASSIVE_GOLD_INCOME = 0;
export const SPAWN_COOLDOWN = 0.5;

// Population Caps
export const MAX_POPULATION = 70;
export const MAX_MINERS = 10;
export const MAX_GRAND_MINERS = 5;

// --- RELICS ---
export const RELIC_DATA: Record<RelicType, Relic> = {
  BLOOD_DAGGER: {
    id: "BLOOD_DAGGER",
    name: "Blood Dagger",
    description: "Your troops deal 10% more damage.",
    type: "NORMAL",
  },
  KINGS_CROWN: {
    id: "KINGS_CROWN",
    name: "King's Crown",
    description: "Allows you to use 9 cards in your deck.",
    type: "NORMAL",
  },
  GOLDEN_RELIC: {
    id: "GOLDEN_RELIC",
    name: "Golden Relic",
    description:
      "Increases gold production (Miner 15->20, Grand Miner 35->40).",
    type: "NORMAL",
  },
  MOON_SHARD: {
    id: "MOON_SHARD",
    name: "Moon Shard",
    description: "+20% HP and Damage to Dark cards.",
    type: "DARK",
  },
  DRAGON_CLAW: {
    id: "DRAGON_CLAW",
    name: "Dragon Claw",
    description: "Increases melee unit damage by 15%.",
    type: "DARK",
  },
  MAGIC_ORB: {
    id: "MAGIC_ORB",
    name: "Magic Orb",
    description: "+20% HP and Damage to Magic cards.",
    type: "MAGIC",
  },
  VITALITY_POTION: {
    id: "VITALITY_POTION",
    name: "Vitality Potion",
    description: "Increases unit HP by 10%.",
    type: "MAGIC",
  },
  ELVEN_CROWN: {
    id: "ELVEN_CROWN",
    name: "Elven Crown",
    description:
      "Grants minor Elven power to all troops: 10% less magic damage taken, 50% chance to resist wizard conversion.",
    type: "ELF",
  },
  ZOMBIFIED_BRAIN: {
    id: "ZOMBIFIED_BRAIN",
    name: "Zombified Brain",
    description: "Increases HP by 35% but reduces Damage by 10%.",
    type: "ZOMBIE",
  },
  GOBLINS_AMULET: {
    id: "GOBLINS_AMULET",
    name: "Goblins Amulet",
    description: "Allies attack 15% faster. Every 15s if base is in attack mode, 50% chance to summon a goblin.",
    type: "NORMAL",
  },
};

// --- UNIT CATEGORIES FOR RELICS ---
export const DARK_UNITS: UnitType[] = [
  "REAPER",
  "YOKAI",
  "NECROMANCER",
  "ASSASSIN",
  "CONDESS",
  "HUNTER",
  "SKELETON",
  "SHADOW",
];
export const MAGIC_UNITS: UnitType[] = [
  "WIZARD",
  "WIND_MAGE",
  "MONK",
  "GHOST",
  "MAGIC_ARCHER",
  "AMATERASU",
  "LADY_DAGGER",
  "GOLEM_MASTER",
  "MAGIC_WARRIOR",
];
export const MELEE_UNITS: UnitType[] = [
  "SWORDSMAN",
  "KNIGHT",
  "VIKING",
  "SAMURAI",
  "NINJA",
  "GIANT",
  "REAPER",
  "YOKAI",
  "MONK",
  "ASSASSIN",
  "MAGIC_WARRIOR",
  "CONDESS",
  "HUNTER",
  "SHADOW",
];

// --- SPELLS ---
export const SPELL_DATA: Record<
  SpellType,
  {
    name: string;
    cost: number;
    cooldown: number;
    duration: number;
    description: string;
  }
> = {
  MINER_HUSTLE: {
    name: "Miner Hustle",
    cost: 200,
    cooldown: 30,
    duration: 10,
    description: "Miners work 50% faster for 10s.",
  },
  RAGE: {
    name: "Rage",
    cost: 300,
    cooldown: 45,
    duration: 10,
    description: "All units gain +20% movement and attack speed.",
  },
  HEAL: {
    name: "Global Heal",
    cost: 400,
    cooldown: 60,
    duration: 0,
    description: "Heals all units for 200 HP.",
  },
};

export const UNIT_DATA: Record<UnitType, UnitStats> = {
  SWORDSMAN: {
    id: "SWORDSMAN",
    name: "Swordsman",
    cost: 100,
    hp: 120,
    damage: 60,
    range: 40,
    attackSpeed: 1.0,
    speed: 60,
    description: "Basic infantry unit.",
  },
  MINER: {
    id: "MINER",
    name: "Miner",
    cost: 150,
    hp: 100,
    damage: 15,
    range: 30,
    attackSpeed: 1.0,
    speed: 60,
    description: "Gathers gold.",
    isMiner: true,
  },
  ARCHER: {
    id: "ARCHER",
    name: "Archer",
    cost: 150,
    hp: 80,
    damage: 25,
    range: 400,
    attackSpeed: 1.2,
    speed: 65,
    description: "Ranged attacker.",
  },
  KNIGHT: {
    id: "KNIGHT",
    name: "Spartan",
    cost: 450,
    hp: 350,
    damage: 160,
    range: 60,
    attackSpeed: 1.5,
    speed: 40,
    description: "Heavily armored tank.",
  },
  GIANT: {
    id: "GIANT",
    name: "Giant",
    cost: 700,
    hp: 1000,
    damage: 400,
    range: 50,
    attackSpeed: 2.5,
    speed: 30,
    description: "Massive siege unit.",
  },
  WIZARD: {
    id: "WIZARD",
    name: "Wizard",
    cost: 470,
    hp: 280,
    damage: 120,
    range: 350,
    attackSpeed: 3.0,
    speed: 30,
    description: "AOE mage. Can convert units.",
  },
  BOMBER: {
    id: "BOMBER",
    name: "Bomber",
    cost: 570,
    hp: 400,
    damage: 80,
    range: 150,
    attackSpeed: 1.5,
    speed: 40,
    description: "Throws bombs. Explodes into lanes on death.",
  },
  SUICIDE: {
    id: "SUICIDE",
    name: "Suicide",
    cost: 70,
    hp: 20,
    damage: 300,
    range: 30,
    attackSpeed: 1.0,
    speed: 120,
    description: "Runs to nearest enemy and explodes.",
  },
  MINION: {
    id: "MINION",
    name: "Minion",
    cost: 0,
    hp: 80,
    damage: 20,
    range: 30,
    attackSpeed: 0.8,
    speed: 70,
    description: "Summoned unit.",
  },
  VIKING: {
    id: "VIKING",
    name: "Viking",
    cost: 200,
    hp: 240,
    damage: 90,
    range: 40,
    attackSpeed: 1.2,
    speed: 50,
    description: "Aggressive axe wielder.",
  },
  SAMURAI: {
    id: "SAMURAI",
    name: "Samurai",
    cost: 200,
    hp: 200,
    damage: 30,
    range: 40,
    attackSpeed: 0.8,
    speed: 80,
    description: "Fast attacker.",
  },
  NINJA: {
    id: "NINJA",
    name: "Ninja",
    cost: 400,
    hp: 320,
    damage: 35,
    range: 40,
    attackSpeed: 0.6,
    speed: 90,
    description: "Stealthy assassin.",
  },
  MUSKETEER: {
    id: "MUSKETEER",
    name: "Musketeer",
    cost: 450,
    hp: 250,
    damage: 160,
    range: 500,
    attackSpeed: 3.5,
    speed: 50,
    description: "Long range sniper.",
  },
  GRAND_MINER: {
    id: "GRAND_MINER",
    name: "Grand Miner",
    cost: 300,
    hp: 400,
    damage: 35,
    range: 30,
    attackSpeed: 1.5,
    speed: 50,
    description: "Elite miner. Gathers more gold.",
    isMiner: true,
  },
  WIND_MAGE: {
    id: "WIND_MAGE",
    name: "Windy",
    cost: 900,
    hp: 420,
    damage: 180,
    range: 300,
    attackSpeed: 0.5,
    speed: 60,
    description: "Rapid fire mage.",
  },
  REAPER: {
    id: "REAPER",
    name: "Reaper",
    cost: 1200,
    hp: 1000,
    damage: 400,
    range: 60,
    attackSpeed: 1.5,
    speed: 75,
    description: "Harvests souls.",
  },
  YOKAI: {
    id: "YOKAI",
    name: "Yokai",
    cost: 900,
    hp: 600,
    damage: 100,
    range: 50,
    attackSpeed: 0.7,
    speed: 80,
    description: "Dual wielding demon.",
  },
  AMATERASU: {
    id: "AMATERASU",
    name: "Amaterasu",
    cost: 1000,
    hp: 290,
    damage: 0,
    range: 300,
    attackSpeed: 2.0,
    speed: 50,
    description: "Heals allies and burns enemies.",
  },
  MONK: {
    id: "MONK",
    name: "Monk",
    cost: 350,
    hp: 320,
    damage: 190,
    range: 40,
    attackSpeed: 1.2,
    speed: 50,
    description: "Sturdy brawler.",
  },
  LADY_DAGGER: {
    id: "LADY_DAGGER",
    name: "Lady Dagger",
    cost: 620,
    hp: 220,
    damage: 40,
    range: 250,
    attackSpeed: 1.0,
    speed: 70,
    description: "Throws 3 daggers.",
  },
  SHOGUN: {
    id: "SHOGUN",
    name: "Shogun",
    cost: 1200,
    hp: 720,
    damage: 180,
    range: 50,
    attackSpeed: 0.9,
    speed: 75,
    description: "Master of blades.",
  },
  ARTEMIS: {
    id: "ARTEMIS",
    name: "Artemis",
    cost: 1100,
    hp: 360,
    damage: 30,
    range: 600,
    attackSpeed: 1.0,
    speed: 60,
    description: "Goddess of the hunt.",
  },
  ASSASSIN: {
    id: "ASSASSIN",
    name: "Assassin",
    cost: 170,
    hp: 160,
    damage: 60,
    range: 40,
    attackSpeed: 0.8,
    speed: 85,
    description: "Jumps to targets.",
  },
  GHOST: {
    id: "GHOST",
    name: "Ghost",
    cost: 300,
    hp: 320,
    damage: 90,
    range: 40,
    attackSpeed: 1.0,
    speed: 60,
    description: "Becomes invisible.",
  },

  // Zombies
  ZOMBIE: {
    id: "ZOMBIE",
    name: "Zombie",
    cost: 50,
    hp: 80,
    damage: 20,
    range: 30,
    attackSpeed: 1.5,
    speed: 40,
    description: "Standard zombie.",
  },
  FAST_ZOMBIE: {
    id: "FAST_ZOMBIE",
    name: "Fast Zombie",
    cost: 100,
    hp: 60,
    damage: 15,
    range: 30,
    attackSpeed: 0.8,
    speed: 80,
    description: "Fast runner.",
  },
  GRAND_ZOMBIE: {
    id: "GRAND_ZOMBIE",
    name: "Grand Zombie",
    cost: 800,
    hp: 1500,
    damage: 100,
    range: 50,
    attackSpeed: 2.5,
    speed: 30,
    description: "Boss zombie.",
  },
  MINI_ZOMBIE: {
    id: "MINI_ZOMBIE",
    name: "Mini Zombie",
    cost: 30,
    hp: 30,
    damage: 10,
    range: 30,
    attackSpeed: 0.5,
    speed: 90,
    description: "Tiny nuisance.",
  },
  TANK_ZOMBIE: {
    id: "TANK_ZOMBIE",
    name: "Tank Zombie",
    cost: 300,
    hp: 600,
    damage: 40,
    range: 40,
    attackSpeed: 2.0,
    speed: 30,
    description: "Armored zombie.",
  },
  CRAWLER_ZOMBIE: {
    id: "CRAWLER_ZOMBIE",
    name: "Crawler",
    cost: 150,
    hp: 200,
    damage: 30,
    range: 30,
    attackSpeed: 1.2,
    speed: 50,
    description: "Crawls on ground.",
  },
  NECROMANCER: {
    id: "NECROMANCER",
    name: "Necromancer",
    cost: 750,
    hp: 310,
    damage: 180,
    range: 300,
    attackSpeed: 2.0,
    speed: 40,
    description: "Summons skeletons.",
    summonStats: { unitId: "SKELETON", interval: 8, count: 1 },
  },
  SKELETON: {
    id: "SKELETON",
    name: "Skeleton",
    cost: 0,
    hp: 100,
    damage: 25,
    range: 30,
    attackSpeed: 1.0,
    speed: 60,
    description: "Summoned undead.",
  },

  // Elves
  GLADIUS_ELF: {
    id: "GLADIUS_ELF",
    name: "Gladius Elf",
    cost: 120,
    hp: 140,
    damage: 70,
    range: 40,
    attackSpeed: 0.9,
    speed: 70,
    description: "Dual blade elf warrior.",
  },
  TRIGGER_ELF: {
    id: "TRIGGER_ELF",
    name: "Trigger Elf",
    cost: 170,
    hp: 90,
    damage: 40,
    range: 500,
    attackSpeed: 1.1,
    speed: 65,
    description: "Elf archer with giant bow.",
  },
  EVERSOR_ELF: {
    id: "EVERSOR_ELF",
    name: "Eversor Elf",
    cost: 250,
    hp: 320,
    damage: 230,
    range: 80,
    attackSpeed: 1.3,
    speed: 55,
    description: "Long reach glaive warrior.",
  },
  ELF_WIZARD: {
    id: "ELF_WIZARD",
    name: "Elf Wizard",
    cost: 1100,
    hp: 450,
    damage: 160,
    range: 350,
    attackSpeed: 3.0,
    speed: 35,
    description: "Nature mage.",
  },

  // Potion Event
  POTION_DART: {
    id: "POTION_DART",
    name: "Potion Dart",
    cost: 200,
    hp: 30,
    damage: 20,
    range: 300,
    attackSpeed: 1.5,
    speed: 70,
    description: "Shoots poison darts.",
  },
  ALCHEMIST: {
    id: "ALCHEMIST",
    name: "Alchemist",
    cost: 320,
    hp: 180,
    damage: 40,
    range: 250,
    attackSpeed: 2.0,
    speed: 50,
    description: "Throws potions.",
  },

  // New Specials
  GOLEM_MASTER: {
    id: "GOLEM_MASTER",
    name: "Golem Master",
    cost: 950,
    hp: 190,
    damage: 300,
    range: 50,
    attackSpeed: 1.5,
    speed: 20,
    description: "Summons a Rock Golem.",
  },
  ROCK_GOLEM: {
    id: "ROCK_GOLEM",
    name: "Rock Golem",
    cost: 0,
    hp: 2000,
    damage: 100,
    range: 50,
    attackSpeed: 2.5,
    speed: 35,
    description: "Summoned construct.",
  },
  MAGIC_ARCHER: {
    id: "MAGIC_ARCHER",
    name: "Magic Archer",
    cost: 1000,
    hp: 200,
    damage: 80,
    range: 550,
    attackSpeed: 1.0,
    speed: 60,
    description: "Shoots magic arrows.",
  },
  HUNTER: {
    id: "HUNTER",
    name: "Hunter",
    cost: 970,
    hp: 320,
    damage: 70,
    range: 50,
    attackSpeed: 1.0,
    speed: 75,
    description: "Gains power with kills.",
  },
  CONDESS: {
    id: "CONDESS",
    name: "The Condess",
    cost: 1200,
    hp: 1200,
    damage: 90,
    range: 60,
    attackSpeed: 1.5,
    speed: 70,
    description: "Vampiric noble.",
  },
  MAGIC_WARRIOR: {
    id: "MAGIC_WARRIOR",
    name: "Magic Warrior",
    cost: 950,
    hp: 540,
    damage: 160,
    range: 50,
    attackSpeed: 3.6,
    speed: 40,
    description: "Melee unit with AOE magic damage.",
  },

  // Shadow
  SHADOW: {
    id: "SHADOW",
    name: "Shadow",
    cost: 170,
    hp: 140,
    damage: 70,
    range: 40,
    attackSpeed: 1.0,
    speed: 65,
    description: "Summons shadows when damaged.",
  },
  SHADOW_MINION: {
    id: "SHADOW_MINION",
    name: "Shadow",
    cost: 0,
    hp: 30,
    damage: 60,
    range: 40,
    attackSpeed: 1.0,
    speed: 65,
    description: "Summoned shadow.",
  },
  SHADOW_SOUL: {
    id: "SHADOW_SOUL",
    name: "Shadow Soul",
    cost: 0,
    hp: 120,
    damage: 60,
    range: 40,
    attackSpeed: 1.0,
    speed: 65,
    description: "Stronger summoned shadow.",
  },

  // CUSTOM UNIT PLACEHOLDER
  CUSTOM_UNIT: {
    id: "CUSTOM_UNIT",
    name: "Custom Hero",
    cost: 0,
    hp: 100,
    damage: 10,
    range: 40,
    attackSpeed: 1.0,
    speed: 60,
    description: "Your custom created hero.",
  },

  // SERAPHINES
  SERAPHINE_001: {
    id: "SERAPHINE_001",
    name: "Seraphine-001",
    cost: 700,
    hp: 200,
    damage: 120,
    range: 600,
    attackSpeed: 1.5,
    speed: 145,
    description: "Shoots light projectiles.",
  },
  SERAPHINE_002: {
    id: "SERAPHINE_002",
    name: "Seraphine-002",
    cost: 700,
    hp: 600,
    damage: 90,
    range: 50,
    attackSpeed: 0.8,
    speed: 145,
    description: "Fast light sword attacks.",
  },
  SERAPHINE_003: {
    id: "SERAPHINE_003",
    name: "Seraphine-003",
    cost: 700,
    hp: 600,
    damage: 450,
    range: 50,
    attackSpeed: 3.0,
    speed: 145,
    description: "Creates shockwaves with mace.",
  },
  ROBOT_1: {
    id: "ROBOT_1",
    name: "Robot Basic",
    cost: 0,
    hp: 100,
    damage: 50,
    range: 50,
    attackSpeed: 1.5,
    speed: 65,
    description: "Metal body, basic stats.",
  },
  ROBOT_2: {
    id: "ROBOT_2",
    name: "Robot Advanced",
    cost: 0,
    hp: 200,
    damage: 100,
    range: 50,
    attackSpeed: 1.5,
    speed: 65,
    description: "Metal body, advanced stats.",
  },
  DRAGON_EMPRESS: {
    id: "DRAGON_EMPRESS",
    name: "Dragon Empress",
    cost: 400,
    hp: 200,
    damage: 70,
    range: 60,
    attackSpeed: 1.5,
    speed: 50,
    description: "Summons dragons. Buffs dragons.",
  },
  DRAGON: {
    id: "DRAGON",
    name: "Dragon",
    cost: 600,
    hp: 700,
    damage: 250,
    range: 40,
    attackSpeed: 1.8,
    speed: 60,
    description: "A mighty yellow dragon.",
  },
  BIG_DRAGON: {
    id: "BIG_DRAGON",
    name: "Big Dragon",
    cost: 300,
    hp: 300,
    damage: 100,
    range: 40,
    attackSpeed: 1.5,
    speed: 60,
    description: "A large red asian dragon.",
  },
  SMALL_DRAGON: {
    id: "SMALL_DRAGON",
    name: "Small Dragon",
    cost: 200,
    hp: 200,
    damage: 70,
    range: 40,
    attackSpeed: 1.5,
    speed: 65,
    description: "A small green dragon.",
  },
  DRAGON_ASSASSIN: {
    id: "DRAGON_ASSASSIN",
    name: "Dragon Assassin",
    cost: 240,
    hp: 160,
    damage: 30, // 5 fast attacks, 30 each
    range: 250,
    attackSpeed: 0.2, // Will handle custom burst logic
    speed: 65,
    description: "Viking with a burst crossbow. 5 rapid shots then slow reload.",
  },
  DRAGON_HUNTER: {
    id: "DRAGON_HUNTER",
    name: "Dragon Hunter",
    cost: 310,
    hp: 350,
    damage: 180,
    range: 50,
    attackSpeed: 1.8,
    speed: 55,
    description: "Wields a massive oxidized copper axe. Huge damage.",
  },
  DRAGON_KILLER: {
    id: "DRAGON_KILLER",
    name: "Dragon Killer",
    cost: 290,
    hp: 220, // + 80 shield (300 total)
    damage: 55,
    range: 40,
    attackSpeed: 0.6,
    speed: 70,
    description: "Sword and shield. Shield absorbs 80 damage before breaking.",
  },
  GOBLINS: {
    id: "GOBLINS",
    name: "Goblins",
    cost: 120,
    hp: 60,
    damage: 15,
    range: 30,
    attackSpeed: 0.5,
    speed: 65,
    description: "Spawns 3 fast attacking goblins with daggers.",
  },
  GOBLIN: {
    id: "GOBLIN",
    name: "Goblin",
    cost: 40,
    hp: 60,
    damage: 15,
    range: 30,
    attackSpeed: 0.5,
    speed: 65,
    description: "Fast attacking goblin.",
  },
  DEFENSE_WALL_UNIT: {
    id: "DEFENSE_WALL_UNIT",
    name: "Defense Wall",
    cost: 0,
    hp: 500,
    damage: 0,
    range: 0,
    attackSpeed: 999,
    speed: 0,
    description: "A defensive wall that protects the base.",
  },
};

// Helper for Visual Mapping
export const getVisualUnitType = (weapon: WeaponType): UnitType => {
  switch (weapon) {
    case "SWORD":
      return "SWORDSMAN";
    case "BOW":
      return "ARCHER";
    case "SPEAR":
      return "KNIGHT";
    case "KATANA":
      return "SAMURAI";
    case "DOUBLE_DAGGER":
      return "ASSASSIN";
    case "STAFF":
      return "WIZARD";
    case "POTION":
      return "ALCHEMIST";
    case "HAMMER":
      return "GOLEM_MASTER";
    case "MUSKET":
      return "MUSKETEER";
    default:
      return "SWORDSMAN";
  }
};

// --- UNUSED MECHANICS (Requested Implementation) ---
// These are currently dormant but defined for future assignment

export const WEAPON_REGISTRY: Record<string, Weapon> = {
  SWORD: { id: "SWORD", name: "Espada", damage: 60, attackSpeed: 1.0 }, // Same as Swordsman
  BOW: { id: "BOW", name: "Arco", damage: 25, attackSpeed: 1.2 }, // Same as Archer
  SPEAR: { id: "SPEAR", name: "Lanza", damage: 160, attackSpeed: 1.5 }, // Same as Knight
  KATANA: { id: "KATANA", name: "Katana", damage: 30, attackSpeed: 0.8 }, // Same as Samurai
  DOUBLE_DAGGER: {
    id: "DOUBLE_DAGGER",
    name: "Double Dagger",
    damage: 50,
    attackSpeed: 1.0,
  }, // Custom (similar to Lady Dagger but 50 dmg)
  STAFF: { id: "STAFF", name: "Báculo", damage: 120, attackSpeed: 3.0 }, // Same as Wizard
  POTION: { id: "POTION", name: "Potion", damage: 40, attackSpeed: 2.0 }, // Same as Alchemist
  HAMMER: { id: "HAMMER", name: "Hammer", damage: 240, attackSpeed: 4.2 },
  MUSKET: { id: "MUSKET", name: "Musket", damage: 160, attackSpeed: 3.5 },
};

export const ABILITY_REGISTRY: Record<string, Ability> = {
  INVISIBILITY: {
    id: "INVISIBILITY",
    name: "Invisibility",
    description: "Becomes invisible for 4s every 5s",
    config: { cooldown: 5, duration: 4 },
  },
  HEALING_AURA: {
    id: "HEALING_AURA",
    name: "Healing Aura",
    description: "Heals allies 10 HP per second",
    config: { value: 10, duration: 1 }, // duration 1 indicates tick interval
  },
  CRITICAL_STRIKE: {
    id: "CRITICAL_STRIKE",
    name: "Critical Strike",
    description: "Every 3rd attack deals double damage",
    config: { triggerCount: 3, value: 2 }, // value 2 indicates 2x multiplier
  },
  SUMMON_SKELETONS: {
    id: "SUMMON_SKELETONS",
    name: "Summon Skeletons",
    description: "Summons 2 skeletons every 5s",
    config: { cooldown: 5, count: 2, unitId: "SKELETON" },
  },
};

// Unused function to "save" them in code
export const getUnusedMechanics = () => {
  return {
    weapons: WEAPON_REGISTRY,
    abilities: ABILITY_REGISTRY,
  };
};
// ----------------------------------------------

// --- DISPLAY ORDER FOR CUSTOMIZATION ---
export const CUSTOMIZATION_ORDER: UnitType[] = [
  // 1. BASICS
  "SWORDSMAN",
  "MINER",
  "ARCHER",
  "KNIGHT",
  "GIANT",
  "WIZARD",
  // 2. NORMAL CAMPAIGN
  "VIKING",
  "SAMURAI",
  "MUSKETEER",
  "GRAND_MINER",
  "LADY_DAGGER",
  "ASSASSIN",
  "GOLEM_MASTER",
  "GHOST",
  "MONK",
  "NINJA",
  // 3. SPECIALS (HARDCORE + SURVIVAL)
  "WIND_MAGE",
  "YOKAI",
  "AMATERASU",
  "SHOGUN",
  "ARTEMIS",
  "HUNTER",
  "CONDESS",
  "SHADOW",
  // 4. POTION EVENT
  "POTION_DART",
  "ALCHEMIST",
  // 5. DEAD EVENT
  "NECROMANCER",
  "REAPER",
  // 6. MAGIC MAP
  "MAGIC_WARRIOR",
  "MAGIC_ARCHER",
  // 7. ZOMBIES
  "ZOMBIE",
  "FAST_ZOMBIE",
  "TANK_ZOMBIE",
  "CRAWLER_ZOMBIE",
  "GRAND_ZOMBIE",
  "MINI_ZOMBIE",
  // 8. ELVES
  "GLADIUS_ELF",
  "TRIGGER_ELF",
  "EVERSOR_ELF",
  "ELF_WIZARD",
  // 9. CUSTOM
  "CUSTOM_UNIT",
];

export const BASE_UNITS: UnitType[] = [
  "SWORDSMAN",
  "MINER",
  "ARCHER",
  "KNIGHT",
  "GIANT",
  "WIZARD",
];

// Common units available in Campaign from start to level 20
export const CAMPAIGN_POOL: UnitType[] = [
  "VIKING",
  "SAMURAI",
  "MUSKETEER",
  "GRAND_MINER",
  "LADY_DAGGER",
  "ASSASSIN",
];

// Advanced units available in Campaign starting level 20+
export const CAMPAIGN_ADVANCED_POOL: UnitType[] = [
  "GOLEM_MASTER",
  "GHOST",
  "MONK",
  "NINJA",
];

// Special Units for Hardcore
export const HARDCORE_POOL: UnitType[] = [
  "WIND_MAGE",
  "YOKAI",
  "AMATERASU",
  "SHOGUN",
  "ARTEMIS",
];

export const FULL_ZOMBIE_ROSTER: UnitType[] = [
  "ZOMBIE",
  "FAST_ZOMBIE",
  "GRAND_ZOMBIE",
  "MINI_ZOMBIE",
  "TANK_ZOMBIE",
  "CRAWLER_ZOMBIE",
];

export const SURVIVAL_TIER_1: UnitType[] = [
  "SWORDSMAN",
  "ARCHER",
  "ZOMBIE",
  "FAST_ZOMBIE",
  "MINI_ZOMBIE",
];

export const SURVIVAL_TIER_2: UnitType[] = [
  "KNIGHT",
  "VIKING",
  "WIZARD",
  "TANK_ZOMBIE",
  "CRAWLER_ZOMBIE",
  "NINJA",
  "SAMURAI",
];

export const SURVIVAL_TIER_3: UnitType[] = [
  "GIANT",
  "GRAND_ZOMBIE",
  "REAPER",
  "YOKAI",
  "SHOGUN",
  "NECROMANCER",
  "MAGIC_WARRIOR",
];

export const PLAYER_ZOMBIE_POOL: UnitType[] = [
  "ZOMBIE",
  "FAST_ZOMBIE",
  "TANK_ZOMBIE",
  "CRAWLER_ZOMBIE",
  "GRAND_ZOMBIE",
  "MINI_ZOMBIE",
];

export const BOMBARDMENT_POOL: UnitType[] = [
  "SWORDSMAN",
  "VIKING",
  "GIANT",
  "ASSASSIN",
  "ARCHER",
  "BOMBER",
  "SUICIDE"
];

// --- MAP MODE DATA ---

export const AI_ROSTER_POOLS: Record<
  "NORMAL" | "DARK" | "MAGIC" | "ZOMBIE" | "ELF" | "SECRET" | "LABORATORY" | "BOMBARDMENT",
  UnitType[]
> = {
  NORMAL: [
    "SWORDSMAN",
    "ARCHER",
    "KNIGHT",
    "VIKING",
    "SAMURAI",
    "GIANT",
    "MUSKETEER",
    "GRAND_MINER",
    "NINJA",
    "SHOGUN",
    "ARTEMIS",
    "MINER",
  ],
  DARK: [
    "MINER",
    "REAPER",
    "YOKAI",
    "NECROMANCER",
    "ASSASSIN",
    "CONDESS",
    "HUNTER",
    "SKELETON",
    "SHADOW",
  ],
  MAGIC: [
    "MINER",
    "WIZARD",
    "WIND_MAGE",
    "MONK",
    "GHOST",
    "MAGIC_ARCHER",
    "AMATERASU",
    "LADY_DAGGER",
    "GOLEM_MASTER",
  ],
  ZOMBIE: [
    "ZOMBIE",
    "FAST_ZOMBIE",
    "GRAND_ZOMBIE",
    "MINI_ZOMBIE",
    "TANK_ZOMBIE",
    "CRAWLER_ZOMBIE",
  ],
  ELF: ["MINER", "GLADIUS_ELF", "TRIGGER_ELF", "EVERSOR_ELF", "ELF_WIZARD"],
  BOMBARDMENT: ["SWORDSMAN", "VIKING", "GIANT", "ASSASSIN", "ARCHER", "BOMBER", "SUICIDE"],
  SECRET: [
    "MINER",
    "MAGIC_ARCHER",
    "MAGIC_WARRIOR",
    "WIZARD",
    "AMATERASU",
    "GIANT",
  ],
  LABORATORY: [
    "SERAPHINE_001",
    "SERAPHINE_002",
    "SERAPHINE_003",
    "ROBOT_1",
    "ROBOT_2",
  ],
  DRAGON_HUNTER: [
    "DRAGON_ASSASSIN",
    "DRAGON_HUNTER",
    "DRAGON_KILLER",
  ],
};

export const MAP_ISLANDS: MapIsland[] = [
  // --- ELF ISLANDS (3) - North West ---
  {
    id: "elf-1",
    x: 10,
    y: 10,
    size: "large",
    type: "ELF",
    towers: [
      { id: 1, rating: 400, type: "ELF" },
      { id: 2, rating: 600, type: "ELF" },
    ],
  },
  {
    id: "elf-2",
    x: 25,
    y: 15,
    size: "medium",
    type: "ELF",
    towers: [{ id: 3, rating: 900, type: "ELF" }],
  },
  {
    id: "elf-3",
    x: 15,
    y: 25,
    size: "small",
    type: "ELF",
    towers: [{ id: 4, rating: 500, type: "ELF" }],
  },

  // --- MAGIC ISLANDS (7) - North East ---
  {
    id: "mag-1",
    x: 85,
    y: 10,
    size: "medium",
    type: "MAGIC",
    towers: [{ id: 5, rating: 250, type: "MAGIC" }],
  },
  {
    id: "mag-2",
    x: 70,
    y: 15,
    size: "large",
    type: "MAGIC",
    towers: [
      { id: 6, rating: 550, type: "MAGIC" },
      { id: 7, rating: 750, type: "MAGIC" },
    ],
  },
  {
    id: "mag-3",
    x: 90,
    y: 25,
    size: "small",
    type: "MAGIC",
    towers: [{ id: 8, rating: 350, type: "MAGIC" }],
  },
  {
    id: "mag-4",
    x: 75,
    y: 30,
    size: "medium",
    type: "MAGIC",
    towers: [{ id: 9, rating: 450, type: "MAGIC" }],
  },
  {
    id: "mag-5",
    x: 85,
    y: 40,
    size: "medium",
    type: "MAGIC",
    towers: [{ id: 10, rating: 850, type: "MAGIC" }],
  },
  {
    id: "mag-6",
    x: 65,
    y: 5,
    size: "small",
    type: "MAGIC",
    towers: [{ id: 11, rating: 1000, type: "MAGIC" }],
  },
  {
    id: "mag-7",
    x: 60,
    y: 35,
    size: "small",
    type: "MAGIC",
    towers: [{ id: 12, rating: 550, type: "MAGIC" }],
  },

  // --- DARK ISLANDS (7) - South West ---
  {
    id: "dark-1",
    x: 10,
    y: 80,
    size: "large",
    type: "DARK",
    towers: [
      { id: 13, rating: 600, type: "DARK" },
      { id: 14, rating: 900, type: "DARK" },
    ],
  },
  {
    id: "dark-2",
    x: 25,
    y: 75,
    size: "medium",
    type: "DARK",
    towers: [{ id: 15, rating: 500, type: "DARK" }],
  },
  {
    id: "dark-3",
    x: 15,
    y: 60,
    size: "small",
    type: "DARK",
    towers: [{ id: 16, rating: 400, type: "DARK" }],
  },
  {
    id: "dark-4",
    x: 5,
    y: 65,
    size: "medium",
    type: "DARK",
    towers: [{ id: 17, rating: 300, type: "DARK" }],
  },
  {
    id: "dark-5",
    x: 30,
    y: 90,
    size: "small",
    type: "DARK",
    towers: [{ id: 18, rating: 800, type: "DARK" }],
  },
  {
    id: "dark-6",
    x: 35,
    y: 65,
    size: "medium",
    type: "DARK",
    towers: [{ id: 19, rating: 550, type: "DARK" }],
  },
  {
    id: "dark-7",
    x: 20,
    y: 50,
    size: "small",
    type: "DARK",
    towers: [{ id: 20, rating: 999, type: "DARK" }],
  },

  // --- ZOMBIE ISLANDS (5) - South East ---
  {
    id: "zom-1",
    x: 80,
    y: 80,
    size: "large",
    type: "ZOMBIE",
    towers: [
      { id: 21, rating: 150, type: "ZOMBIE" },
      { id: 22, rating: 350, type: "ZOMBIE" },
    ],
  },
  {
    id: "zom-2",
    x: 65,
    y: 75,
    size: "medium",
    type: "ZOMBIE",
    towers: [{ id: 23, rating: 550, type: "ZOMBIE" }],
  },
  {
    id: "zom-3",
    x: 90,
    y: 70,
    size: "small",
    type: "ZOMBIE",
    towers: [{ id: 24, rating: 750, type: "ZOMBIE" }],
  },
  {
    id: "zom-4",
    x: 75,
    y: 60,
    size: "medium",
    type: "ZOMBIE",
    towers: [{ id: 25, rating: 950, type: "ZOMBIE" }],
  },
  {
    id: "zom-5",
    x: 85,
    y: 90,
    size: "small",
    type: "ZOMBIE",
    towers: [{ id: 26, rating: 450, type: "ZOMBIE" }],
  },

  // --- NORMAL ISLANDS (10) - Central/Scattered ---
  {
    id: "norm-1",
    x: 45,
    y: 45,
    size: "large",
    type: "NORMAL",
    towers: [{ id: 27, rating: 100, type: "NORMAL" }],
  },
  {
    id: "norm-2",
    x: 55,
    y: 55,
    size: "large",
    type: "NORMAL",
    towers: [
      { id: 28, rating: 300, type: "NORMAL" },
      { id: 29, rating: 500, type: "NORMAL" },
    ],
  },
  {
    id: "norm-3",
    x: 35,
    y: 35,
    size: "medium",
    type: "NORMAL",
    towers: [{ id: 30, rating: 50, type: "NORMAL" }],
  },
  {
    id: "norm-4",
    x: 65,
    y: 45,
    size: "small",
    type: "NORMAL",
    towers: [{ id: 31, rating: 200, type: "NORMAL" }],
  },
  {
    id: "norm-5",
    x: 40,
    y: 60,
    size: "medium",
    type: "NORMAL",
    towers: [{ id: 32, rating: 400, type: "NORMAL" }],
  },
  {
    id: "norm-6",
    x: 50,
    y: 20,
    size: "small",
    type: "NORMAL",
    towers: [{ id: 33, rating: 600, type: "NORMAL" }],
  },
  {
    id: "norm-7",
    x: 50,
    y: 80,
    size: "medium",
    type: "NORMAL",
    towers: [{ id: 34, rating: 700, type: "NORMAL" }],
  },
  {
    id: "norm-8",
    x: 30,
    y: 50,
    size: "small",
    type: "NORMAL",
    towers: [{ id: 35, rating: 800, type: "NORMAL" }],
  },
  {
    id: "norm-9",
    x: 70,
    y: 50,
    size: "medium",
    type: "NORMAL",
    towers: [{ id: 36, rating: 900, type: "NORMAL" }],
  },
  {
    id: "norm-10",
    x: 50,
    y: 50,
    size: "small",
    type: "NORMAL",
    towers: [{ id: 37, rating: 950, type: "NORMAL" }],
  },
  {
    id: "norm-11",
    x: 60,
    y: 35,
    size: "small",
    name: "Normal Goblin Island",
    type: "NORMAL",
    towers: [{ id: 38, rating: 870, type: "NORMAL" }],
  },

  // --- SECRET ISLANDS (2) - Hidden in corners, covered in Fog ---
  {
    id: "secret-1",
    x: 5,
    y: 5,
    size: "small",
    type: "SECRET",
    towers: [{ id: 901, rating: 850, type: "SECRET" }],
  }, // Unlocks Magic Archer
  {
    id: "secret-2",
    x: 95,
    y: 95,
    size: "small",
    type: "SECRET",
    towers: [{ id: 902, rating: 900, type: "SECRET" }],
  }, // Unlocks Magic Warrior

  // --- LABORATORY ---
  {
    id: "lab-1",
    x: 50,
    y: 5,
    size: "small",
    type: "LABORATORY",
    towers: [{ id: 999, rating: 800, type: "LABORATORY" }],
  },
  // --- DRAGON HUNTER ISLANDS (3) ---
  {
    id: "dhunter-1",
    x: 5,
    y: 20,
    size: "small",
    type: "DRAGON_HUNTER",
    towers: [{ id: 1001, rating: 400, type: "DRAGON_HUNTER" }],
  },
  {
    id: "dhunter-2",
    x: 5,
    y: 50,
    size: "medium",
    type: "DRAGON_HUNTER",
    towers: [{ id: 1002, rating: 650, type: "DRAGON_HUNTER" }],
  },
  {
    id: "dhunter-3",
    x: 20,
    y: 35,
    size: "large",
    type: "DRAGON_HUNTER",
    towers: [{ id: 1003, rating: 850, type: "DRAGON_HUNTER" }],
  },
];
