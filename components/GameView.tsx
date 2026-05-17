import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  Skull,
  Coins,
  ArrowRight,
  ArrowLeft,
  Sword,
  Shield,
  Users,
  Tornado,
  Wind,
  Umbrella,
  LogOut,
  Flame,
  Hourglass,
  MoveHorizontal,
  FastForward,
  Play,
} from "lucide-react";
import {
  UnitType,
  GameUnit,
  Loadout,
  Projectile,
  Trap,
  Particle,
  GameMode,
  MapTower,
  CustomCharacter,
  LevelStats,
  RelicType,
  TowerUpgradeType,
} from "../types";
import {
  MAP_WIDTH,
  BASE_HEALTH,
  STARTING_GOLD,
  PASSIVE_GOLD_INCOME,
  UNIT_DATA,
  SPAWN_COOLDOWN,
  MAX_POPULATION,
  MAX_MINERS,
  MAX_GRAND_MINERS,
  BASE_UNITS,
  CAMPAIGN_POOL,
  HARDCORE_POOL,
  FULL_ZOMBIE_ROSTER,
  SURVIVAL_TIER_1,
  SURVIVAL_TIER_2,
  SURVIVAL_TIER_3,
  AI_ROSTER_POOLS,
  getVisualUnitType,
  DARK_UNITS,
  MAGIC_UNITS,
  MELEE_UNITS,
} from "../constants";
import { UnitIcon } from "./UnitIcon";
import { StickUnit } from "./StickUnit";
import { BaseTower } from "./BaseTower";

let globalIdCounter = 0;
const generateId = () => {
  globalIdCounter++;
  return `id_${Date.now()}_${globalIdCounter}_${Math.random().toString(36).substring(2, 9)}`;
};

interface GameViewProps {
  loadout: Loadout;
  onExit: () => void;
  onWin: (stats?: LevelStats) => void;
  difficultyMultiplier?: number;
  level?: number;
  gameMode: GameMode;
  isSimplyMode?: boolean;
  maxPopulation?: number;
  mapTower?: MapTower;
  customCharacter?: CustomCharacter;
  isGoldenMode?: boolean;
  equippedRelics?: RelicType[]; // New Prop
  towerUpgrades?: TowerUpgradeType[];
}

const GroundTrap: React.FC<{ trap: Trap }> = ({ trap }) => {
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: trap.x,
        bottom: 80 + trap.lane * 25,
        transform: "translate(-50%, 50%)",
        zIndex: 50 + trap.lane,
      }}
    >
      <svg width="40" height="40" viewBox="0 0 100 100">
        <circle cx="50" cy="70" r="10" fill="#1e293b" />
        <path d="M50,60 Q55,55 60,60" fill="none" stroke="#fbbf24" strokeWidth="2" className="animate-pulse" />
        {/* Glow */}
        <circle cx="50" cy="70" r="15" fill="#fbbf24" opacity="0.2" className="animate-pulse" />
      </svg>
    </div>
  );
};

export const GameView: React.FC<GameViewProps> = ({
  loadout,
  onExit,
  onWin,
  difficultyMultiplier = 1.0,
  level = 1,
  gameMode,
  isSimplyMode = false,
  maxPopulation = MAX_POPULATION,
  mapTower,
  customCharacter,
  isGoldenMode = false,
  equippedRelics = [], // Default empty
  towerUpgrades = [],
}) => {
  // Game State Refs
  const lastTimeRef = useRef<number>(0);
  const unitsRef = useRef<GameUnit[]>([]);
  const projectilesRef = useRef<Projectile[]>([]);
  const trapsRef = useRef<Trap[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const goldRef = useRef<number>(isSimplyMode ? 4000 : STARTING_GOLD);
  const baseHpRef = useRef({
    player: BASE_HEALTH,
    enemy: BASE_HEALTH * difficultyMultiplier,
  });
  const baseAttackCooldownsRef = useRef({ player: 0, enemy: 0 });
  const gameOverRef = useRef<boolean>(false);
  const nextSpawnTimeRef = useRef<number>(0);
  const enemyAiTimerRef = useRef<number>(0);
  const enemyNextSpawnDelayRef = useRef<number>(2000);
  const deadEventTimerRef = useRef<number>(0);
  const survivalTimeRef = useRef<number>(0);
  const nextBombardmentTrapTimeRef = useRef<number>(0);
  const goblinsAmuletTimerRef = useRef<number>(0);
  const goblinIslandTimerRef = useRef<number>(0);
  const playerArmoryTimerRef = useRef<number>(0);
  const enemyArmoryTimerRef = useRef<number>(0);
  const playerArcheryTimerRef = useRef<number>(0);
  const enemyArcheryTimerRef = useRef<number>(0);
  const playerSpikesTimerRef = useRef<number>(0);
  const enemySpikesTimerRef = useRef<number>(0);

  const conquestStrategyRef = useRef<string>("BALANCED");

  // Stats Tracking for Achievements
  const sessionStatsRef = useRef({
    kills: 0,
    monkKills: 0,
  });

  // Time Scale Ref
  const timeScaleRef = useRef<number>(1);

  // AI Roster
  const enemyRosterRef = useRef<UnitType[]>([]);

  // AI & Logic Refs
  const enemyCommandRef = useRef<"ATTACK" | "DEFEND">("DEFEND");
  const enemyTowerUpgradesRef = useRef<TowerUpgradeType[]>([]);
  const gameStartTimeRef = useRef<number>(0);

  // Apply HP Buffs on mount
  useEffect(() => {
    // Determine Player HP Buff
    let playerHpBonus = 0;
    if (towerUpgrades.includes("REINFORCEMENT_III")) playerHpBonus = 1200;
    else if (towerUpgrades.includes("REINFORCEMENT_II")) playerHpBonus = 600;
    else if (towerUpgrades.includes("REINFORCEMENT_I")) playerHpBonus = 200;

    // Generate random enemy tower upgrades
    const enemyUpgrades: TowerUpgradeType[] = [];
    let upgradePoints = 0;
    
    if (gameMode === "CAMPAIGN" || gameMode === "HARDCORE") {
      upgradePoints = Math.floor(level / 5);
    } else if (gameMode === "MAP_MODE" && mapTower) {
      upgradePoints = Math.floor(mapTower.rating / 100);
    }

    if (upgradePoints > 0 && gameMode !== "SURVIVAL") {
      const tier1: TowerUpgradeType[] = ["ARCHERY_I", "REINFORCEMENT_I", "DEFENSE_WALL", "ARMORY", "SPIKES_I"];
      const tier2: TowerUpgradeType[] = ["ARCHERY_II", "REINFORCEMENT_II", "SPIKES_II"];
      const tier3: TowerUpgradeType[] = ["ARCHERY_III", "REINFORCEMENT_III"];

      for (let i = 0; i < Math.min(upgradePoints, 6); i++) {
        let pool = tier1;
        if (i >= 4) pool = tier3;
        else if (i >= 2) pool = tier2;
        enemyUpgrades.push(pool[Math.floor(Math.random() * pool.length)]);
      }
    }
    
    // In laboratory, don't spam default upgrades if we want it to be unique, but it's fine.
    enemyTowerUpgradesRef.current = enemyUpgrades;

    let enemyHpBonus = 0;
    if (enemyUpgrades.includes("REINFORCEMENT_III")) enemyHpBonus = 1200;
    else if (enemyUpgrades.includes("REINFORCEMENT_II")) enemyHpBonus = 600;
    else if (enemyUpgrades.includes("REINFORCEMENT_I")) enemyHpBonus = 200;

    const baseHp = {
      player: BASE_HEALTH + playerHpBonus,
      enemy: BASE_HEALTH * difficultyMultiplier + enemyHpBonus,
    };
    baseHpRef.current = baseHp;
    setUiState(prev => ({
      ...prev,
      playerBaseHp: baseHp.player,
      enemyBaseHp: baseHp.enemy,
    }));

    // Spawn Defense Walls
    if (towerUpgrades.includes("DEFENSE_WALL")) {
      for (let i = 0; i < 5; i++) {
        unitsRef.current.push({
          instanceId: generateId(),
          type: "DEFENSE_WALL_UNIT",
          side: "player",
          x: 220, // In front of the base (tower is ~192px wide)
          y: 0,
          lane: i,
          hp: 500,
          maxHp: 500,
          lastAttackTime: 0,
          isFrozen: 0,
          state: "idle",
          wizardHitCount: 0,
          killCount: 0,
          windMageHitIds: [],
          activePoisons: [],
        });
      }
    }

    if (enemyUpgrades.includes("DEFENSE_WALL")) {
      for (let i = 0; i < 5; i++) {
        unitsRef.current.push({
          instanceId: generateId(),
          type: "DEFENSE_WALL_UNIT",
          side: "enemy",
          x: MAP_WIDTH - 220, // In front of enemy base
          y: 0,
          lane: i,
          hp: 500,
          maxHp: 500,
          lastAttackTime: 0,
          isFrozen: 0,
          state: "idle",
          wizardHitCount: 0,
          killCount: 0,
          windMageHitIds: [],
          activePoisons: [],
        });
      }
    }

  }, [towerUpgrades, level, gameMode, difficultyMultiplier]);

  const activeLoadout = loadout;

  const [uiState, setUiState] = useState({
    gold: isSimplyMode ? 4000 : STARTING_GOLD,
    playerBaseHp: BASE_HEALTH,
    enemyBaseHp: BASE_HEALTH * difficultyMultiplier,
    gameOver: false,
    winner: null as "player" | "enemy" | null,
    cameraX: -100,
    tick: 0,
    population: 0,
    minerCount: 0,
    grandMinerCount: 0,
    survivalTime: 0,
  });

  const [cameraX, setCameraX] = useState(-100);
  const [playerCommand, setPlayerCommand] = useState<"ATTACK" | "DEFEND">(
    "DEFEND",
  );
  const [timeScale, setTimeScale] = useState(1);

  // Camera Drag State
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const initialCameraX = useRef(0);

  const containerRef = useRef<HTMLDivElement>(null);

  const MIN_CAMERA_X = -300;
  const screenWidth = typeof window !== "undefined" ? window.innerWidth : 1000;
  const maxScroll = Math.max(0, MAP_WIDTH - screenWidth);

  // Drag Handlers
  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const clientX =
      "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    dragStartX.current = clientX;
    initialCameraX.current = cameraX;
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    const clientX =
      "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const delta = clientX - dragStartX.current;
    // Invert delta: Dragging left means moving view right (increasing cameraX)
    // Actually dragging left (negative delta) implies pulling the map left, so we want to see right side?
    // No, standard drag: Drag Left (Mouse moves Left) -> Camera moves Left (Value Increases? No)
    // Let's implement standard "Grab and Pull" physics.
    // If I grab and pull LEFT, the world should move LEFT.
    // World Transform is translateX(-cameraX).
    // So if I pull Left (-delta), CameraX should INCREASE (more negative transform).

    const newCamX = initialCameraX.current - delta;
    setCameraX(Math.max(MIN_CAMERA_X, Math.min(maxScroll, newCamX)));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "d") {
        setCameraX((prev) => Math.min(maxScroll, prev + 50));
      } else if (e.key === "ArrowLeft" || e.key === "a") {
        setCameraX((prev) => Math.max(MIN_CAMERA_X, prev - 50));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [maxScroll]);

  const toggleSpeed = () => {
    const newScale = timeScale === 1 ? 2 : 1;
    setTimeScale(newScale);
    timeScaleRef.current = newScale;
  };

  const generateEnemyRoster = () => {
    if (gameMode === "MAP_MODE" && mapTower) {
      let baseRoster = [...AI_ROSTER_POOLS[mapTower.type]];
      let costCap = 99999;
      if (mapTower.rating < 150) costCap = 300;
      else if (mapTower.rating < 350) costCap = 600;
      else if (mapTower.rating < 600) costCap = 1100;
      baseRoster = baseRoster.filter((u) => UNIT_DATA[u].cost <= costCap);
      if (baseRoster.length < 2) baseRoster = ["SWORDSMAN", "ARCHER", "MINER"];
      enemyRosterRef.current = baseRoster;
      return;
    }
    if (gameMode === "SURVIVAL") {
      enemyRosterRef.current = [...SURVIVAL_TIER_1];
      return;
    }
    if (gameMode === "ZOMBIE") {
      enemyRosterRef.current = FULL_ZOMBIE_ROSTER;
      return;
    }
    if (gameMode === "POTION_EVENT") {
      enemyRosterRef.current = [
        "MINER",
        "ASSASSIN",
        "MUSKETEER",
        "ZOMBIE",
        "CRAWLER_ZOMBIE",
        "POTION_DART",
        "ALCHEMIST",
      ];
      return;
    }
    if (gameMode === "DRAGON_EVENT") {
      const dragonRoster: UnitType[] = [
        "MINER",
        "SWORDSMAN",
        "GIANT",
        "VIKING",
        "ASSASSIN",
      ];
      if (level >= 2) dragonRoster.push("SMALL_DRAGON");
      if (level >= 3) dragonRoster.push("BIG_DRAGON", "DRAGON");
      if (level === 5) dragonRoster.push("DRAGON_EMPRESS");
      enemyRosterRef.current = dragonRoster;
      return;
    }
    if (gameMode === "ELF_EVENT") {
      enemyRosterRef.current = [
        "MINER",
        "GLADIUS_ELF",
        "TRIGGER_ELF",
        "EVERSOR_ELF",
        "ELF_WIZARD",
      ];
      return;
    }
    if (gameMode === "DEAD_EVENT") {
      const deadRoster: UnitType[] = [
        "MINER",
        "SKELETON",
        "NECROMANCER",
        "VIKING",
        "GIANT",
      ];
      if (level === 5) deadRoster.push("REAPER");
      enemyRosterRef.current = deadRoster;
      return;
    }
    if (gameMode === "BOMBARDMENT") {
      enemyRosterRef.current = [
        "SWORDSMAN",
        "VIKING",
        "GIANT",
        "ASSASSIN",
        "ARCHER",
        "BOMBER",
        "SUICIDE",
      ];
      return;
    }
    if (gameMode === "CONQUEST") {
      const basePools = [
        ["MINER", "SWORDSMAN", "ARCHER", "KNIGHT"],
        ["MINER", "ZOMBIE", "SKELETON", "NECROMANCER"],
        ["MINER", "BOMBER", "GIANT", "SUICIDE"],
        ["MINER", "GLADIUS_ELF", "TRIGGER_ELF", "ELF_WIZARD"],
        ["MINER", "ASSASSIN", "NINJA", "YOKAI"]
      ];
      const selectedPool = basePools[Math.floor(Math.random() * basePools.length)];
      // Add random high tier units based on difficulty level
      let extraCount = level; // level is 1-5 for Conquest
      const advancedPool = [...HARDCORE_POOL, "REAPER", "MAGIC_ARCHER", "GOLEM_MASTER", "WIND_MAGE", "LADY_DAGGER", "SERAPHINE_001"];
      const shuffledExtra = advancedPool.sort(() => 0.5 - Math.random());
      const extraUnits = shuffledExtra.slice(0, extraCount);
      
      enemyRosterRef.current = [...selectedPool, ...extraUnits];

      const strategies = ["AGGRO", "TURTLE", "BALANCED", "MINER_RUSH"];
      conquestStrategyRef.current = strategies[Math.floor(Math.random() * strategies.length)];
      return;
    }
    let roster = [...BASE_UNITS];
    let poolToUnlockFrom: UnitType[] = [];
    if (gameMode === "CAMPAIGN") {
      poolToUnlockFrom = [...CAMPAIGN_POOL];
    } else if (gameMode === "HARDCORE") {
      roster = [...BASE_UNITS, ...CAMPAIGN_POOL];
      poolToUnlockFrom = [...HARDCORE_POOL];
    }
    const unlockCount = Math.floor(level / 5);
    if (unlockCount > 0 && poolToUnlockFrom.length > 0) {
      const shuffled = poolToUnlockFrom.sort(() => 0.5 - Math.random());
      const unlocked = shuffled.slice(0, unlockCount);
      roster = [...roster, ...unlocked];
    }
    enemyRosterRef.current = roster;
  };

  const getAiDifficultyFactor = () => {
    let multiplier = 1.0;
    if (gameMode === "MAP_MODE" && mapTower) {
      multiplier = 1.0 + mapTower.rating / 250;
      return multiplier;
    }
    if (gameMode === "SURVIVAL") {
      const maxTime = 420;
      const progress = Math.min(1, survivalTimeRef.current / maxTime);
      multiplier = 1.0 + progress * 4.0;
      return multiplier;
    }
    if (gameMode === "CAMPAIGN") {
      multiplier += level * 0.05;
      if (level >= 10) multiplier += 0.2;
      if (level >= 20) multiplier += 0.2;
      if (level >= 30) multiplier += 0.3;
      if (level >= 40) multiplier += 0.4;
    } else if (gameMode === "HARDCORE") {
      multiplier = 1.5 + level * 0.1;
      if (level >= 5) multiplier += 0.3;
      if (level >= 10) multiplier += 0.3;
      if (level >= 15) multiplier += 0.4;
    } else if (gameMode === "CONQUEST") {
      multiplier = 1.0 + level * 0.4; // 1.4 to 3.0x stats depending on diff 1-5
    } else if (gameMode === "ZOMBIE") {
      multiplier = 1.2 + level * 0.05;
    } else {
      multiplier = 1.2 + level * 0.1;
      if (level === 5) multiplier += 0.8;
    }
    return multiplier;
  };

  useEffect(() => {
    generateEnemyRoster();
    unitsRef.current = [];
    projectilesRef.current = [];
    particlesRef.current = [];
    goldRef.current = isSimplyMode ? 4000 : STARTING_GOLD;
    timeScaleRef.current = 1;
    setTimeScale(1);

    // Reset Stats
    sessionStatsRef.current = { kills: 0, monkKills: 0 };

    let playerHpBonus = 0;
    if (towerUpgrades.includes("REINFORCEMENT_III")) playerHpBonus = 1200;
    else if (towerUpgrades.includes("REINFORCEMENT_II")) playerHpBonus = 600;
    else if (towerUpgrades.includes("REINFORCEMENT_I")) playerHpBonus = 200;

    let enemyHpBonus = 0;
    if (enemyTowerUpgradesRef.current.includes("REINFORCEMENT_III")) enemyHpBonus = 1200;
    else if (enemyTowerUpgradesRef.current.includes("REINFORCEMENT_II")) enemyHpBonus = 600;
    else if (enemyTowerUpgradesRef.current.includes("REINFORCEMENT_I")) enemyHpBonus = 200;

    let enemyHp = BASE_HEALTH * difficultyMultiplier;
    if (gameMode === "MAP_MODE" && mapTower) {
      if (mapTower.type === "LABORATORY") {
        enemyHp = 4000;
      } else {
        enemyHp = BASE_HEALTH * (1 + mapTower.rating / 500);
      }
    }

    baseHpRef.current = { player: BASE_HEALTH + playerHpBonus, enemy: enemyHp + enemyHpBonus };
    baseAttackCooldownsRef.current = { player: 0, enemy: 0 };
    gameOverRef.current = false;
    gameStartTimeRef.current = Date.now();
    deadEventTimerRef.current = 0;
    survivalTimeRef.current = 0;
    enemyCommandRef.current =
      gameMode === "ZOMBIE" || gameMode === "SURVIVAL" ? "ATTACK" : "DEFEND";

    if (gameMode === "MAP_MODE" && mapTower) {
      if (mapTower.rating > 500 && mapTower.type !== "ZOMBIE") {
        spawnUnit("GRAND_MINER", "enemy");
      } else if (mapTower.type !== "ZOMBIE") {
        spawnUnit("MINER", "enemy");
      }
      if (mapTower.rating > 300) {
        const roster = enemyRosterRef.current;
        const defender = roster.find((u) => !UNIT_DATA[u].isMiner);
        if (defender) spawnUnit(defender, "enemy");
      }
    } else if (gameMode !== "ZOMBIE" && gameMode !== "SURVIVAL") {
      spawnUnit("MINER", "enemy");
      if (gameMode === "ELF_EVENT") {
        const starters: UnitType[] = [
          "GLADIUS_ELF",
          "TRIGGER_ELF",
          "EVERSOR_ELF",
        ];
        spawnUnit(
          starters[Math.floor(Math.random() * starters.length)],
          "enemy",
        );
      } else if (gameMode === "DEAD_EVENT") {
        spawnUnit("SKELETON", "enemy");
        if (level >= 3) spawnUnit("NECROMANCER", "enemy");
      } else if (gameMode === "POTION_EVENT") {
        spawnUnit("ZOMBIE", "enemy");
        if (level >= 3) spawnUnit("POTION_DART", "enemy");
      } else if (gameMode === "DRAGON_EVENT") {
        spawnUnit(level >= 2 ? "SMALL_DRAGON" : "SWORDSMAN", "enemy");
        if (level >= 3) spawnUnit("BIG_DRAGON", "enemy");
        if (level >= 4) spawnUnit("VIKING", "enemy");
      } else {
        spawnUnit("SWORDSMAN", "enemy");
      }
    } else if (gameMode === "ZOMBIE") {
      spawnUnit("ZOMBIE", "enemy");
    }

    let animationFrameId: number;

    const gameLoopWithSpeed = (timestamp: number) => {
      if (gameOverRef.current) return;
      if (!lastTimeRef.current) {
        lastTimeRef.current = timestamp;
      }
      const rawDelta = (timestamp - lastTimeRef.current) / 1000;
      const scaledDelta = rawDelta * timeScaleRef.current;
      lastTimeRef.current = timestamp;
      updateGameLogic(scaledDelta, Date.now());

      const playerUnits = unitsRef.current.filter((u) => u.side === "player");
      setUiState((prev) => ({
        ...prev,
        gold: Math.floor(goldRef.current),
        playerBaseHp: Math.max(0, Math.floor(baseHpRef.current.player)),
        enemyBaseHp: Math.max(0, Math.floor(baseHpRef.current.enemy)),
        gameOver: gameOverRef.current,
        winner:
          baseHpRef.current.player <= 0
            ? "enemy"
            : baseHpRef.current.enemy <= 0
              ? "player"
              : null,
        tick: prev.tick + 1,
        population: playerUnits.filter(
          (u) =>
            u.type !== "MINION" &&
            u.type !== "SKELETON" &&
            u.type !== "SHADOW_MINION" &&
            u.type !== "SHADOW_SOUL",
        ).length,
        minerCount: playerUnits.filter((u) => u.type === "MINER").length,
        grandMinerCount: playerUnits.filter((u) => u.type === "GRAND_MINER")
          .length,
        survivalTime: Math.floor(survivalTimeRef.current),
      }));
      animationFrameId = requestAnimationFrame(gameLoopWithSpeed);
    };
    animationFrameId = requestAnimationFrame(gameLoopWithSpeed);
    return () => cancelAnimationFrame(animationFrameId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentCommandRef = useRef(playerCommand);
  useEffect(() => {
    currentCommandRef.current = playerCommand;
  }, [playerCommand]);

  const updateGameLogic = (dt: number, now: number) => {
    const timeSec = now / 1000;
    survivalTimeRef.current += dt;
    if (isSimplyMode) goldRef.current = 4000;

    // Tower Upgrades Logic
    // ARMORY check
    if (towerUpgrades.includes("ARMORY")) {
      playerArmoryTimerRef.current += dt;
      if (playerArmoryTimerRef.current >= 10) {
        playerArmoryTimerRef.current = 0;
        unitsRef.current.push({
          instanceId: generateId(),
          type: "SWORDSMAN",
          side: "player",
          x: 100,
          y: 0,
          lane: Math.floor(Math.random() * 5),
          hp: UNIT_DATA["SWORDSMAN"].hp,
          maxHp: UNIT_DATA["SWORDSMAN"].hp,
          lastAttackTime: 0,
          isFrozen: 0,
          state: "walking",
          wizardHitCount: 0,
          killCount: 0,
          windMageHitIds: [],
          activePoisons: [],
        });
      }
    }
    if (enemyTowerUpgradesRef.current.includes("ARMORY")) {
      enemyArmoryTimerRef.current += dt;
      if (enemyArmoryTimerRef.current >= 10) {
        enemyArmoryTimerRef.current = 0;
        unitsRef.current.push({
          instanceId: generateId(),
          type: "SWORDSMAN",
          side: "enemy",
          x: MAP_WIDTH - 100,
          y: 0,
          lane: Math.floor(Math.random() * 5),
          hp: UNIT_DATA["SWORDSMAN"].hp,
          maxHp: UNIT_DATA["SWORDSMAN"].hp,
          lastAttackTime: 0,
          isFrozen: 0,
          state: "walking",
          wizardHitCount: 0,
          killCount: 0,
          windMageHitIds: [],
          activePoisons: [],
        });
      }
    }

    // ARCHERY check
    const fireArchery = (side: "player" | "enemy", upg: TowerUpgradeType[], timerRef: React.MutableRefObject<number>) => {
      const isLaboratory = side === "enemy" && gameMode === "MAP_MODE" && mapTower?.type === "LABORATORY";
      
      let speed = isLaboratory ? 6.0 : 2.0; 
      let damage = isLaboratory ? 40 : 20; 
      let count = isLaboratory ? 1 : 0;
      
      if (!isLaboratory) {
        if (upg.includes("ARCHERY_III")) { speed = 1.0; damage = 30; count = 1; }
        else if (upg.includes("ARCHERY_II")) { count = 2; }
        else if (upg.includes("ARCHERY_I")) { count = 1; }
      }
      
      if (count > 0) {
        timerRef.current += dt;
        if (timerRef.current >= speed) {
           const range = isLaboratory ? 600 : 400; // Maybe bit more range for Lab?
           const baseX = side === "player" ? 100 : MAP_WIDTH - 100;
           const target = unitsRef.current.find(u => u.side !== side && u.hp > 0 && Math.abs(u.x - baseX) <= range);
           if (target) {
              timerRef.current = 0;
              const startY = 320; 
              for (let i = 0; i < count; i++) {
                 projectilesRef.current.push({
                    id: generateId(),
                    x: baseX,
                    y: startY + i * 20,
                    startX: baseX,
                    startY: startY + i * 20,
                    targetY: target.y, 
                    targetX: target.x,
                    damage,
                    speed: isLaboratory ? 400 : 300,
                    side,
                    type: isLaboratory ? "light_projectile" : "arrow",
                    lane: target.lane,
                 });
              }
           }
        }
      }
    };
    fireArchery("player", towerUpgrades, playerArcheryTimerRef);
    fireArchery("enemy", enemyTowerUpgradesRef.current, enemyArcheryTimerRef);

    // SPIKES check
    const applySpikes = (side: "player" | "enemy", upg: TowerUpgradeType[], timerRef: React.MutableRefObject<number>) => {
       if (upg.includes("SPIKES_I")) {
          const dmg = upg.includes("SPIKES_II") ? 10 : 3;
          timerRef.current += dt;
          if (timerRef.current >= 1) {
             timerRef.current = 0;
             const dangerZoneX = side === "player" ? 250 : MAP_WIDTH - 250;
             unitsRef.current.forEach(u => {
                if (u.side !== side && u.hp > 0) {
                   const inZone = side === "player" ? u.x < dangerZoneX : u.x > dangerZoneX;
                   if (inZone) {
                      u.hp -= dmg;
                      if (u.hp <= 0) checkDeathTriggers(u);
                   }
                }
             });
          }
       }
    };
    applySpikes("player", towerUpgrades, playerSpikesTimerRef);
    applySpikes("enemy", enemyTowerUpgradesRef.current, enemySpikesTimerRef);

    // Bombardment Traps Spawning
    if (gameMode === "BOMBARDMENT") {
      if (now > nextBombardmentTrapTimeRef.current) {
        // Random every 4-8 seconds for more frequency but still "long/random"
        nextBombardmentTrapTimeRef.current = now + (4000 + Math.random() * 8000);
        trapsRef.current.push({
          id: generateId(),
          x: 200 + Math.random() * (MAP_WIDTH - 400),
          lane: Math.floor(Math.random() * 5),
          side: "enemy", // Hits player
          type: "landmine",
        });
      }
    }

    // Traps Handling
    trapsRef.current.forEach((trap) => {
      if (trap.isTriggered) return;
      unitsRef.current.forEach((u) => {
        if (
          u.hp > 0 &&
          u.side === "player" &&
          Math.abs(u.x - trap.x) < 40 &&
          u.lane === trap.lane
        ) {
          trap.isTriggered = true;
          u.hp -= 300; // Heavy damage from landmine
          spawnParticle(trap.x, 30 + trap.lane * 25, "#ef4444", "explosion", 100);
          if (u.hp <= 0) checkDeathTriggers(u);
        }
      });
    });
    trapsRef.current = trapsRef.current.filter((t) => !t.isTriggered);

    if (gameMode !== "ZOMBIE" && gameMode !== "SURVIVAL") {
      if (survivalTimeRef.current > 60) enemyCommandRef.current = "ATTACK";
      if (currentCommandRef.current === "ATTACK")
        enemyCommandRef.current = "ATTACK";
      if (gameMode === "MAP_MODE") {
        const playerUnits = unitsRef.current.filter((u) => u.side === "player");
        const myUnits = unitsRef.current.filter((u) => u.side === "enemy");
        if (myUnits.length > playerUnits.length + 3)
          enemyCommandRef.current = "ATTACK";
      }
    }

    // Goblins Amulet Logic
    if (equippedRelics.includes("GOBLINS_AMULET")) {
      goblinsAmuletTimerRef.current += dt;
      if (goblinsAmuletTimerRef.current >= 15) {
        goblinsAmuletTimerRef.current = 0;
        if (currentCommandRef.current === "ATTACK" && Math.random() > 0.5) {
          spawnUnit("GOBLIN", "player", 50); // Spawn a goblin 
        }
      }
    }

    // Normal Goblin Island Logic (Tower 38)
    if (gameMode === "MAP_MODE" && mapTower?.id === 38) {
      goblinIslandTimerRef.current += dt;
      if (goblinIslandTimerRef.current >= 15) {
        goblinIslandTimerRef.current = 0;
        spawnUnit("GOBLIN", "enemy", MAP_WIDTH - 50);
      }
    }

    if (gameMode === "DEAD_EVENT") {
      deadEventTimerRef.current += dt;
      if (deadEventTimerRef.current >= 10) {
        deadEventTimerRef.current = 0;
        unitsRef.current.forEach((u) => {
          if (u.side === "player") {
            u.hp -= u.maxHp * 0.05;
            spawnParticle(u.x, u.y + 30, "#7f1d1d", "soul");
            if (u.hp <= 0) checkDeathTriggers(u);
          }
        });
      }
    }

    // Miners Logic (UPDATED FOR RELICS)
    unitsRef.current.forEach((u) => {
      if (UNIT_DATA[u.type].isMiner && !u.isFrozen) {
        const stats = UNIT_DATA[u.type];
        if (timeSec - u.lastAttackTime > stats.attackSpeed) {
          if (u.side === "player" && !isSimplyMode) {
            // Relic Logic: Golden Relic
            let miningAmount = stats.damage;
            if (equippedRelics.includes("GOLDEN_RELIC")) {
              if (u.type === "MINER") miningAmount = 20;
              if (u.type === "GRAND_MINER") miningAmount = 45;
            }
            if (towerUpgrades.includes("MONEY_II")) {
               miningAmount *= 1.5;
            } else if (towerUpgrades.includes("MONEY_I")) {
               miningAmount *= 1.1;
            }
            goldRef.current += miningAmount;
          }
          u.lastAttackTime = timeSec;
          if (Math.random() > 0.7)
            spawnParticle(u.x, u.y + 20, "yellow", "square");
        }
      }
    });

    // Enemy Spawn Logic
    enemyAiTimerRef.current += dt * 1000;
    if (enemyAiTimerRef.current > enemyNextSpawnDelayRef.current) {
      const enemyUnits = unitsRef.current.filter((u) => u.side === "enemy");
      const enemyPop = enemyUnits.filter(
        (u) =>
          u.type !== "MINION" &&
          u.type !== "SKELETON" &&
          u.type !== "SHADOW_MINION" &&
          u.type !== "SHADOW_SOUL",
      ).length;
      let unitToSpawn: UnitType | null = null;
      const difficultyFactor = getAiDifficultyFactor();

      if (gameMode === "SURVIVAL") {
        const timeSurvived = survivalTimeRef.current;
        let pool = SURVIVAL_TIER_1;
        if (timeSurvived > 120) pool = [...pool, ...SURVIVAL_TIER_2];
        if (timeSurvived > 270) pool = [...pool, ...SURVIVAL_TIER_3];
        unitToSpawn = pool[Math.floor(Math.random() * pool.length)];
        const baseDelay = 3000;
        const reduction = 1 + timeSurvived / 70;
        enemyNextSpawnDelayRef.current =
          Math.max(500, baseDelay / reduction) + Math.random() * 500;
      } else if (gameMode === "CONQUEST") {
        const strategy = conquestStrategyRef.current;
        const enemyMiners = enemyUnits.filter((u) => u.type === "MINER");
        const isLowPop = enemyPop < 5 + level;
        
        // Strategy dictates miner count
        let idealMiners = 3;
        if (strategy === "MINER_RUSH") idealMiners = 6 + level;
        else if (strategy === "AGGRO") idealMiners = 2;
        else if (strategy === "TURTLE") idealMiners = 4;
        
        if (enemyMiners.length < idealMiners && Math.random() < 0.7) {
            unitToSpawn = "MINER";
        } else if (enemyPop < maxPopulation) {
          const attackers = enemyRosterRef.current.filter((u) => u !== "MINER");
          const cheapAttackers = attackers.filter(u => UNIT_DATA[u].cost <= 300);
          const expensiveAttackers = attackers.filter(u => UNIT_DATA[u].cost > 300);
          
          if (strategy === "AGGRO") {
            // Aggro uses cheap fast units mostly
            unitToSpawn = cheapAttackers[Math.floor(Math.random() * cheapAttackers.length)] || attackers[0];
          } else if (strategy === "TURTLE") {
            // Turtle uses expensive big units and defends mostly
            if (isLowPop || Math.random() < 0.3) {
              unitToSpawn = expensiveAttackers[Math.floor(Math.random() * expensiveAttackers.length)] || attackers[0];
            } else {
               unitToSpawn = cheapAttackers[Math.floor(Math.random() * cheapAttackers.length)] || attackers[0];
            }
            if (enemyCommandRef.current === "ATTACK" && enemyPop < 15) {
                enemyCommandRef.current = "DEFEND";
            }
          } else {
             unitToSpawn = attackers[Math.floor(Math.random() * attackers.length)];
          }
        }
        
        if (unitToSpawn) {
           const factor = strategy === "AGGRO" ? 1.5 : strategy === "MINER_RUSH" ? 1.2 : 1;
           const delayReduction = (1 + level * 0.15) * factor;
           enemyNextSpawnDelayRef.current =
              (UNIT_DATA[unitToSpawn].cost / 60) * 800 / delayReduction * (0.8 + Math.random() * 0.4);
        }
      } else if (gameMode === "ZOMBIE") {
        if (enemyPop < maxPopulation) {
          const r = Math.random();
          const roster = enemyRosterRef.current;
          const cheapUnits = roster.filter((u) => UNIT_DATA[u].cost <= 250);
          const expensiveUnits = roster.filter((u) => UNIT_DATA[u].cost > 250);
          if (
            r > 1 - Math.min(0.5, level * 0.04) &&
            expensiveUnits.length > 0
          ) {
            unitToSpawn =
              expensiveUnits[Math.floor(Math.random() * expensiveUnits.length)];
          } else {
            unitToSpawn =
              cheapUnits[Math.floor(Math.random() * cheapUnits.length)];
          }
          if (!unitToSpawn) unitToSpawn = "ZOMBIE";
        }
        if (unitToSpawn) {
          enemyNextSpawnDelayRef.current =
            (UNIT_DATA[unitToSpawn].cost / 70) *
            800 *
            (0.8 + Math.random() * 0.4);
        }
      } else {
        const enemyMiners = enemyUnits.filter((u) => u.type === "MINER");
        if (gameMode === "MAP_MODE" && mapTower && mapTower.type !== "ZOMBIE") {
          // Map Mode logic preserved
          const idealMiners = Math.min(
            8,
            2 + Math.floor(mapTower.rating / 100),
          );
          if (
            enemyMiners.length < idealMiners &&
            mapTower.type !== "LABORATORY"
          )
            unitToSpawn = "MINER";
        }
        // Basic fallback spawn logic
        if (
          !unitToSpawn &&
          enemyMiners.length < Math.min(6, 2 + Math.floor(level / 5)) &&
          (!mapTower || mapTower.type !== "LABORATORY") &&
          enemyRosterRef.current.includes("MINER")
        )
          unitToSpawn = "MINER";
        else if (!unitToSpawn && enemyPop < maxPopulation) {
          const available = enemyRosterRef.current;
          unitToSpawn = available[Math.floor(Math.random() * available.length)];
        }
        
        let delayBase = 4000;
        if (unitToSpawn) {
          const cost = UNIT_DATA[unitToSpawn]?.cost || 100;
          delayBase = Math.max(3000, (cost / 50) * 1000);
        }
        let labModifier = (gameMode === "MAP_MODE" && mapTower?.type === "LABORATORY") ? 0.35 : 1.0;
        
        enemyNextSpawnDelayRef.current =
          (delayBase / (difficultyFactor * labModifier)) * (0.8 + Math.random() * 0.4);
      }
      if (unitToSpawn) spawnUnit(unitToSpawn, "enemy");
      enemyAiTimerRef.current = 0;
    }

    // Base Turrets
    if (
      gameMode !== "SURVIVAL" &&
      timeSec > baseAttackCooldownsRef.current.enemy
    ) {
      const targets = unitsRef.current.filter(
        (u) => u.side === "player" && u.x > MAP_WIDTH - 700 && !u.isInvisible,
      );
      if (targets.length > 0) {
        const target = targets.reduce((prev, current) =>
          prev.x > current.x ? prev : current,
        );
        projectilesRef.current.push({
          id: generateId(),
          x: MAP_WIDTH - 50,
          y: 350,
          targetX: target.x,
          damage:
            50 * (difficultyMultiplier > 1 ? difficultyMultiplier * 0.8 : 1),
          speed: 600,
          side: "enemy",
          type: "arrow",
          lane: target.lane,
        });
        baseAttackCooldownsRef.current.enemy = timeSec + 1.5;
      }
    }
    if (timeSec > baseAttackCooldownsRef.current.player) {
      const targets = unitsRef.current.filter(
        (u) => u.side === "enemy" && u.x < 700 && !u.isInvisible,
      );
      if (targets.length > 0) {
        const target = targets.reduce((prev, current) =>
          prev.x < current.x ? prev : current,
        );
        projectilesRef.current.push({
          id: generateId(),
          x: 50,
          y: 350,
          targetX: target.x,
          damage: 50,
          speed: 600,
          side: "player",
          type: "arrow",
          lane: target.lane,
        });
        baseAttackCooldownsRef.current.player = timeSec + 1.5;
      }
    }

    // --- MAIN UNIT LOOP ---
    const activeUnits = unitsRef.current.filter((u) => u.hp > 0);
    const realTime = now;

    activeUnits.forEach((unit) => {
      // Poison Logic
      if (unit.activePoisons.length > 0) {
        unit.activePoisons.forEach((poison) => {
          if (timeSec >= poison.nextTick) {
            unit.hp -= poison.damagePerTick;
            poison.nextTick = timeSec + poison.tickInterval;
            spawnParticle(unit.x, unit.y + 50, "#10b981", "poison_bubble");
          }
        });
        if (unit.hp <= 0) checkDeathTriggers(unit);
      }
      if (unit.hp <= 0) return;
      if (unit.isFrozen > realTime) return;

      const isPlayer = unit.side === "player";
      const stats = UNIT_DATA[unit.type];
      const direction = isPlayer ? 1 : -1;

      // Determine effective range (Custom Units can range override)
      let effectiveRange = stats.range;
      if (unit.type === "CUSTOM_UNIT" && customCharacter) {
        if (["BOW", "STAFF", "POTION"].includes(customCharacter.weapon))
          effectiveRange = 400; // Ranged
        if (customCharacter.weapon === "MUSKET") effectiveRange = 500; // Musketeer range
      }

      if (stats.isMiner) {
        const targetX = isPlayer ? -150 : MAP_WIDTH + 150;
        if (Math.abs(unit.x - targetX) > 5) {
          unit.x += stats.speed * dt * (unit.x > targetX ? -1 : 1);
          unit.state = "walking";
        } else {
          unit.state = "mining";
        }
        return;
      }

      // --- ABILITIES & SPECIAL LOGIC ---

      // Invisibility (Ghost or Custom)
      const hasInvis =
        unit.type === "GHOST" ||
        (unit.type === "CUSTOM_UNIT" &&
          customCharacter?.abilities.includes("INVISIBILITY"));
      if (hasInvis) {
        if (!unit.nextInvisibilityToggleTime) {
          unit.nextInvisibilityToggleTime = timeSec + 7;
          unit.isInvisible = false;
        }
        if (timeSec >= unit.nextInvisibilityToggleTime) {
          unit.isInvisible = !unit.isInvisible;
          unit.nextInvisibilityToggleTime =
            timeSec + (unit.isInvisible ? 4 : 7);
          if (unit.isInvisible)
            spawnParticle(unit.x, unit.y + 40, "#a5f3fc", "circle");
        }
      }

      // Summoning (Necromancer or Custom)
      let summonData = stats.summonStats;
      if (
        unit.type === "CUSTOM_UNIT" &&
        customCharacter?.abilities.includes("SUMMON_SKELETONS")
      ) {
        summonData = { unitId: "SKELETON", interval: 8, count: 1 };
      }
      
      if (unit.type === "DRAGON_EMPRESS") {
        if (!unit.lastSpawnTime) {
          unit.lastSpawnTime = timeSec;
          spawnUnit("BIG_DRAGON", unit.side, unit.x, unit.lane);
          spawnParticle(unit.x, unit.y + 40, "orange", "circle");
          if (unit.state === "idle" || unit.state === "walking")
            unit.state = "attacking";
        } else if (timeSec - unit.lastSpawnTime > 20) {
          unit.lastSpawnTime = timeSec;
          const r = Math.random();
          spawnUnit(r < 0.3 ? "BIG_DRAGON" : "SMALL_DRAGON", unit.side, unit.x, unit.lane);
          spawnParticle(unit.x, unit.y + 40, "orange", "circle");
          if (unit.state === "idle" || unit.state === "walking")
            unit.state = "attacking";
        }
      } else if (summonData) {
        if (
          !unit.lastSpawnTime ||
          timeSec - unit.lastSpawnTime > summonData.interval
        ) {
          unit.lastSpawnTime = timeSec;
          for (let i = 0; i < summonData.count; i++) {
            const offset =
              (i % 2 === 0 ? 1 : -1) * 30 * (Math.floor(i / 2) + 1);
            spawnUnit(
              summonData.unitId,
              unit.side,
              unit.x + (isPlayer ? offset : -offset),
              unit.lane,
            );
          }
          spawnParticle(unit.x, unit.y + 40, "#a855f7", "circle");
          if (unit.state === "idle" || unit.state === "walking")
            unit.state = "attacking";
        }
      }

      // Healing (Amaterasu or Custom)
      const isHealer =
        unit.type === "AMATERASU" ||
        (unit.type === "CUSTOM_UNIT" &&
          customCharacter?.abilities.includes("HEALING_AURA"));
      if (isHealer) {
        // Special logic for Amaterasu attack (Sun Beam)
        if (
          unit.type === "AMATERASU" &&
          (!unit.lastSpecialAttackTime ||
            timeSec - unit.lastSpecialAttackTime >= 20)
        ) {
          const enemies = activeUnits.filter(
            (u) => u.side !== unit.side && u.hp > 0 && !u.isInvisible,
          );
          if (enemies.length > 0) {
            const target = enemies[Math.floor(Math.random() * enemies.length)];
            target.hp = 0;
            unit.lastSpecialAttackTime = timeSec;
            spawnParticle(target.x, target.y + 100, "#fbbf24", "sun_beam");
            checkDeathTriggers(target, unit);
            return;
          }
        }

        // Healing Logic
        let healTarget: GameUnit | null = null;
        let lowestHpRatio = 1.0;
        activeUnits.forEach((other) => {
          if (
            other.side === unit.side &&
            other.instanceId !== unit.instanceId &&
            other.hp < other.maxHp
          ) {
            if (Math.abs(other.x - unit.x) <= effectiveRange) {
              const ratio = other.hp / other.maxHp;
              if (ratio < lowestHpRatio) {
                lowestHpRatio = ratio;
                healTarget = other;
              }
            }
          }
        });

        // Move if no target or distant
        if (!healTarget) {
          const enemyBasePos = isPlayer ? MAP_WIDTH : 0;
          if (Math.abs(enemyBasePos - unit.x) > 300) {
            let moveDir = direction;
            if (
              (isPlayer && currentCommandRef.current === "DEFEND") ||
              (!isPlayer && enemyCommandRef.current === "DEFEND")
            ) {
              const defLine = isPlayer ? 250 : MAP_WIDTH - 250;
              if (unit.x > defLine + 10) moveDir = -1;
              else if (unit.x < defLine - 10) moveDir = 1;
              else moveDir = 0;
            }
            if (moveDir !== 0) {
              unit.x += stats.speed * dt * moveDir;
              unit.state = "walking";
            } else unit.state = "idle";
          } else unit.state = "idle";
        } else {
          unit.state = "attacking";
          if (timeSec - unit.lastAttackTime > stats.attackSpeed) {
            unit.lastAttackTime = timeSec;
            const healAmount = healTarget.maxHp * 0.1;
            healTarget.hp = Math.min(
              healTarget.maxHp,
              healTarget.hp + healAmount,
            );
            spawnParticle(healTarget.x, healTarget.y + 40, "#4ade80", "star");
          }
        }
        return;
      }

      // --- STANDARD COMBAT ---
      const enemyBasePos = isPlayer ? MAP_WIDTH : 0;
      const distToBase = Math.abs(enemyBasePos - unit.x);

      let target: GameUnit | null = null;
      let distToTarget = Infinity;
      const isRanged = effectiveRange > 100;
      let detectionRange = isRanged ? effectiveRange * 1.5 : 300;
      if (unit.type === "SUICIDE") detectionRange = Infinity;

      for (const other of activeUnits) {
        if (other.side !== unit.side && !other.isInvisible) {
          // Do not target enemies that are at or behind the base
          if (isPlayer && other.x >= enemyBasePos - 40) continue;
          if (!isPlayer && other.x <= enemyBasePos + 40) continue;

          const distX = Math.abs(other.x - unit.x);
          const distY = Math.abs(other.y - unit.y);
          const totalDist = Math.sqrt(distX * distX + distY * distY);
          if (totalDist < detectionRange && totalDist < distToTarget) {
            if (
              (isPlayer && other.x >= unit.x - 50) ||
              (!isPlayer && other.x <= unit.x + 50)
            ) {
              target = other;
              distToTarget = totalDist;
            }
          }
        }
      }

      // Assassin Jump
      if (unit.type === "ASSASSIN" && target) {
        const dist = Math.abs(target.x - unit.x);
        if (
          dist > 40 &&
          dist < 250 &&
          (!unit.lastJumpTime || timeSec - unit.lastJumpTime > 3.0)
        ) {
          unit.lastJumpTime = timeSec;
          unit.x = target.x + (isPlayer ? -30 : 30);
          unit.lane = target.lane;
          unit.y = target.y;
          spawnParticle(unit.x, unit.y + 20, "#cbd5e1", "circle");
        }
      }

      let attackingBase =
        !target && distToBase <= effectiveRange && gameMode !== "SURVIVAL";

      let isAttacking = false;
      if (target) {
        const distX = Math.abs(target.x - unit.x);
        const distY = Math.abs(target.y - unit.y);

        if (
          unit.type === "MUSKETEER" ||
          (unit.type === "CUSTOM_UNIT" && customCharacter?.weapon === "MUSKET")
        ) {
          // Musketeer or Custom Musket Hybrid Logic
          if (distX <= 120) {
            unit.attackType = "melee";
            if (distX <= 50 && distY <= 10) isAttacking = true;
          } else {
            unit.attackType = "ranged";
            if (distX <= effectiveRange) isAttacking = true;
          }
        } else {
          if (
            isRanged
              ? distX <= effectiveRange
              : distX <= effectiveRange && distY <= 10
          )
            isAttacking = true;
        }

        if (!isAttacking) {
          const dirX = target.x > unit.x ? 1 : -1;
          const dirY = target.y > unit.y ? 1 : -1;
          if (distX > (isRanged ? effectiveRange * 0.8 : effectiveRange - 10))
            unit.x += stats.speed * dt * dirX;
          if (distY > 2) {
            unit.y += stats.speed * 0.8 * dt * dirY;
            unit.lane = Math.max(0, Math.min(4, Math.round(unit.y / 25)));
          }
          unit.state = "walking";
        }
      } else if (attackingBase) {
        if (unit.type === "SUICIDE") {
          unit.state = "idle";
          isAttacking = false;
        } else {
          isAttacking = true;
          if (
            unit.type === "MUSKETEER" ||
            (unit.type === "CUSTOM_UNIT" && customCharacter?.weapon === "MUSKET")
          )
            unit.attackType = "ranged";
        }
      } else {
        // Movement
        if (unit.type === "SUICIDE") {
          const isDefending =
            (isPlayer && currentCommandRef.current === "DEFEND") ||
            (!isPlayer && enemyCommandRef.current === "DEFEND");
          if (isDefending) {
            unit.state = "idle";
          } else {
            unit.x += stats.speed * dt * direction;
            unit.state = "walking";
          }
        } else {
          let moveDir = direction;
          if (
            (isPlayer && currentCommandRef.current === "DEFEND") ||
            (!isPlayer && enemyCommandRef.current === "DEFEND")
          ) {
            const defLine = isPlayer ? 250 : MAP_WIDTH - 250;
            if (unit.x > defLine + 10) moveDir = -1;
            else if (unit.x < defLine - 10) moveDir = 1;
            else moveDir = 0;
          }
          if (
            gameMode === "SURVIVAL" &&
            isPlayer &&
            moveDir === 1 &&
            unit.x >= MAP_WIDTH - 200
          )
            moveDir = 0;
          if (moveDir !== 0) {
            unit.x += stats.speed * dt * moveDir;
            unit.state = "walking";
          } else unit.state = "idle";
          if (
            unit.type === "MUSKETEER" ||
            (unit.type === "CUSTOM_UNIT" && customCharacter?.weapon === "MUSKET")
          )
            unit.attackType = "ranged";
        }
      }

      if (isAttacking) {
        unit.state = "attacking";
        let baseDmg = stats.damage;
        let currentSpeed = stats.attackSpeed;
        if (unit.side === "player" && equippedRelics.includes("GOBLINS_AMULET")) {
            currentSpeed *= 0.85; // 15% faster
        }
        if (unit.type === "MUSKETEER" && unit.attackType === "melee") {
          baseDmg = 45;
          currentSpeed = 1.7;
        }
        if (unit.type === "CONDESS") {
          currentSpeed += Math.floor(unit.condessStack || 0 / 2) * 0.1;
          if (currentSpeed > 2.5) currentSpeed = 2.5;
        }

        let currentDamage =
          unit.side === "enemy" ? baseDmg * difficultyMultiplier : baseDmg;
        if (unit.side === "enemy" && gameMode === "MAP_MODE")
          currentDamage = baseDmg * Math.min(2.5, difficultyMultiplier);
        if (unit.currentDamage) currentDamage = unit.currentDamage;
        if (unit.side === "enemy" && gameMode === "DEAD_EVENT")
          currentDamage *= 1.1;
        if (gameMode === "ELF_EVENT" && unit.type.includes("ELF"))
          currentDamage *= 1.1;

        let finalDamage = unit.badShadow ? currentDamage * 0.9 : currentDamage;

        if (
          unit.type.includes("DRAGON") ||
          unit.type === "DRAGON" ||
          unit.type === "BIG_DRAGON" ||
          unit.type === "SMALL_DRAGON"
        ) {
          const empressExists = activeUnits.some(
            (u) => u.side === unit.side && u.type === "DRAGON_EMPRESS"
          );
          if (empressExists) finalDamage *= 1.2;
        }

        if (timeSec - unit.lastAttackTime > currentSpeed) {
          // Custom Unit Attack Speed Overrides
          if (unit.type === "CUSTOM_UNIT" && customCharacter) {
            let overrideSpeed = currentSpeed;
            if (customCharacter.weapon === "HAMMER") overrideSpeed = 4.2;
            else if (customCharacter.weapon === "MUSKET") {
              overrideSpeed = unit.attackType === "melee" ? 1.7 : 3.5;
            }
            if (timeSec - unit.lastAttackTime <= overrideSpeed) return;
          }

          unit.lastAttackTime = timeSec;
          if (unit.type === "YOKAI")
            unit.nextAttackVariant = unit.nextAttackVariant === 0 ? 1 : 0;
          if (unit.type === "SHOGUN") {
            unit.shogunStack = (unit.shogunStack || 0) + 1;
            if (unit.shogunStack >= 4) {
              unit.shogunStack = 0;
              finalDamage = 200;
            }
          }

          if (
            unit.type === "CUSTOM_UNIT" &&
            customCharacter?.abilities.includes("CRITICAL_STRIKE")
          ) {
            unit.shogunStack = (unit.shogunStack || 0) + 1;
            if (unit.shogunStack >= 3) {
              finalDamage *= 2;
              unit.shogunStack = 0;
              spawnParticle(unit.x, unit.y + 60, "#ef4444", "star");
            }
          }

          if (unit.type === "CONDESS") {
            if ((unit.currentDamage || 90) < 300) {
              unit.condessStack = (unit.condessStack || 0) + 1;
              unit.currentDamage = Math.min(
                300,
                (unit.currentDamage || 90) + 10,
              );
              unit.maxHp = Math.max(240, unit.maxHp - 10);
              if (unit.hp > unit.maxHp) unit.hp = unit.maxHp;
              spawnParticle(unit.x, unit.y + 60, "#7f1d1d", "heart");
            }
          }

          const projProps = {
            id: generateId(),
            x: unit.x,
            y: 45 + unit.y,
            targetX: target ? target.x : enemyBasePos,
            side: unit.side,
            lane: unit.lane,
          };

          // PROJECTILE LOGIC
          if (unit.type === "CUSTOM_UNIT" && customCharacter) {
            if (customCharacter.weapon === "BOW") {
              projectilesRef.current.push({
                ...projProps,
                damage: finalDamage,
                speed: 400,
                type: "arrow",
              });
            } else if (customCharacter.weapon === "STAFF") {
              projectilesRef.current.push({
                ...projProps,
                damage: finalDamage,
                speed: 200,
                type: "orb",
              });
            } else if (customCharacter.weapon === "POTION") {
              const isDeadly = Math.random() < 0.25;
              projectilesRef.current.push({
                ...projProps,
                damage: finalDamage,
                speed: 450,
                type: "potion",
                isDeadlyPotion: isDeadly,
              });
            } else if (customCharacter.weapon === "MUSKET") {
              if (unit.attackType === "ranged") {
                projectilesRef.current.push({
                  ...projProps,
                  y: 40 + unit.y,
                  damage: finalDamage,
                  speed: 450,
                  type: "bullet",
                });
                spawnParticle(
                  unit.x + (isPlayer ? 20 : -20),
                  unit.y + 40,
                  "gray",
                  "circle",
                );
              } else {
                const meleeDmg = 45;
                if (target) applyDamageWithPoisonCheck(target, meleeDmg, unit);
                else {
                  if (isPlayer) baseHpRef.current.enemy -= meleeDmg;
                  else baseHpRef.current.player -= meleeDmg;
                  spawnParticle(enemyBasePos, 50, "orange", "circle");
                }
              }
            } else {
              if (target) applyDamageWithPoisonCheck(target, finalDamage, unit);
              else {
                if (isPlayer) baseHpRef.current.enemy -= finalDamage;
                else baseHpRef.current.player -= finalDamage;
                spawnParticle(enemyBasePos, 50, "orange", "circle");
              }
            }
          }
          // Standard Unit Logic
          else if (unit.type === "DRAGON_ASSASSIN") {
            unit.dragonAssassinStack = (unit.dragonAssassinStack || 0) + 1;
            
            projectilesRef.current.push({
              ...projProps,
              damage: finalDamage,
              speed: 550,
              type: "arrow",
            });
            spawnParticle(unit.x + (isPlayer ? 10 : -10), unit.y + 40, "#9ca3af", "circle");

            if (unit.dragonAssassinStack >= 5) {
              unit.dragonAssassinStack = 0;
              unit.lastAttackTime = timeSec + 2.5; // slow reload penalty
            }
          }
          else if (unit.type === "MAGIC_ARCHER") {
            unit.magicArcherStack = (unit.magicArcherStack || 0) + 1;
            if (unit.magicArcherStack >= 5) {
              unit.magicArcherStack = 0;
              projectilesRef.current.push({
                ...projProps,
                targetX: isPlayer ? MAP_WIDTH + 100 : -100,
                damage: 280,
                speed: 550,
                type: "magic_dragon",
                piercing: true,
                hitIds: [],
              });
              spawnParticle(unit.x, unit.y + 40, "#a855f7", "circle");
            } else {
              projectilesRef.current.push({
                ...projProps,
                targetX: isPlayer ? MAP_WIDTH + 100 : -100,
                damage: finalDamage,
                speed: 650,
                type: "magic_arrow",
                piercing: true,
                hitIds: [],
              });
            }
          } else if (unit.type === "POTION_DART")
            projectilesRef.current.push({
              ...projProps,
              damage: finalDamage,
              speed: 600,
              type: "poison_dart",
            });
          else if (unit.type === "ALCHEMIST")
            projectilesRef.current.push({
              ...projProps,
              damage: finalDamage,
              speed: 450,
              type: "potion",
              isDeadlyPotion: Math.random() < 0.25,
            });
          else if (
            unit.type === "ARCHER" ||
            unit.type === "ARTEMIS" ||
            unit.type === "TRIGGER_ELF"
          )
            projectilesRef.current.push({
              ...projProps,
              damage: finalDamage,
              speed: 400,
              type: "arrow",
            });
          else if (unit.type === "LADY_DAGGER") {
            for (let i = 0; i < 3; i++)
              setTimeout(() => {
                if (!gameOverRef.current)
                  projectilesRef.current.push({
                    ...projProps,
                    id: generateId(), // Ensure unique ID for React keys
                    damage: finalDamage,
                    speed: 500,
                    type: "dagger",
                  });
              }, i * 200);
          } else if (unit.type === "WIZARD" || unit.type === "ELF_WIZARD")
            projectilesRef.current.push({
              ...projProps,
              damage: finalDamage,
              speed: 200,
              type: "orb",
              canConvert: unit.type === "WIZARD",
            });
          else if (unit.type === "NECROMANCER")
            projectilesRef.current.push({
              ...projProps,
              damage: finalDamage,
              speed: 200,
              type: "shadow_bolt",
            });
          else if (unit.type === "WIND_MAGE")
            projectilesRef.current.push({
              ...projProps,
              damage: finalDamage,
              speed: 400,
              type: "wind_bolt",
              sourceId: unit.instanceId,
            });
          else if (unit.type === "SERAPHINE_001")
            projectilesRef.current.push({
              ...projProps,
              damage: finalDamage,
              speed: 500,
              type: "light_projectile",
            });
          else if (unit.type === "BOMBER")
            projectilesRef.current.push({
              ...projProps,
              damage: finalDamage,
              speed: 400,
              type: "bomb",
            });
          else if (unit.type === "MUSKETEER" && unit.attackType === "ranged") {
            projectilesRef.current.push({
              ...projProps,
              y: 40 + unit.y,
              damage: finalDamage,
              speed: 450,
              type: "bullet",
            });
            spawnParticle(
              unit.x + (isPlayer ? 20 : -20),
              unit.y + 40,
              "gray",
              "circle",
            );
          } else {
            // Melee logic
            if (target) {
              if (unit.type === "MAGIC_WARRIOR") {
                const affectedLanes = [unit.lane, unit.lane - 1, unit.lane + 1];
                unitsRef.current.forEach((u) => {
                  if (
                    u.side !== unit.side &&
                    u.hp > 0 &&
                    !u.isInvisible &&
                    affectedLanes.includes(u.lane) &&
                    Math.abs(u.x - unit.x) < 120
                  ) {
                    applyDamageWithPoisonCheck(
                      u,
                      finalDamage * (u.type.includes("ELF") ? 0.8 : 1),
                      unit,
                    );
                    spawnParticle(u.x, u.y + 30, "#a855f7", "circle");
                  }
                });
                spawnParticle(
                  unit.x + (isPlayer ? 30 : -30),
                  unit.y + 40,
                  "#a855f7",
                  "circle",
                );
              } else if (unit.type === "SERAPHINE_003") {
                const affectedLanes = [unit.lane, unit.lane - 1, unit.lane + 1];
                unitsRef.current.forEach((u) => {
                  if (
                    u.side !== unit.side &&
                    u.hp > 0 &&
                    !u.isInvisible &&
                    affectedLanes.includes(u.lane) &&
                    Math.abs(u.x - unit.x) < 150
                  ) {
                    applyDamageWithPoisonCheck(u, finalDamage, unit);
                    u.x += isPlayer ? 60 : -60; // Knockback
                    spawnParticle(u.x, u.y + 30, "#fef08a", "circle");
                  }
                });
                spawnParticle(
                  unit.x + (isPlayer ? 40 : -40),
                  unit.y + 10,
                  "#fef08a",
                  "sound_wave",
                );
              } else if (unit.type === "SUICIDE") {
                applyDamageWithPoisonCheck(target, finalDamage, unit);
                spawnParticle(unit.x, unit.y + 20, "#ef4444", "explosion");
                unit.hp = 0; // kill itself
                checkDeathTriggers(unit);
              } else {
                applyDamageWithPoisonCheck(target, finalDamage, unit);
              }

              if (unit.type === "MONK")
                spawnParticle(target.x, target.y + 25, "#fbbf24", "sound_wave");
              if (
                unit.type === "YOKAI" &&
                unit.shadowActiveUntil &&
                unit.shadowActiveUntil > realTime &&
                !target.badShadow
              ) {
                target.badShadow = true;
                target.hp *= 0.9;
                target.maxHp *= 0.9;
                spawnParticle(target.x, target.y + 50, "#581c87", "circle");
              }

              if (target.hp <= 0) {
                unit.killCount += 1;

                // STATS TRACKING: Kills
                if (unit.side === "player") {
                  sessionStatsRef.current.kills += 1;
                  if (unit.type === "MONK") {
                    sessionStatsRef.current.monkKills += 1;
                  }
                }

                if (
                  target.wizardHitCount >= 4 &&
                  !target.type.includes("ELF") &&
                  target.type !== "MINION"
                )
                  spawnUnit("MINION", unit.side, target.x, target.lane);
                checkDeathTriggers(target, unit);
                if (unit.type === "REAPER" && unit.killCount >= 5) {
                  unit.killCount = 0;
                  unitsRef.current
                    .filter((u) => u.side !== unit.side && u.hp > 0)
                    .sort(() => 0.5 - Math.random())
                    .slice(0, 5)
                    .forEach((t) => {
                      t.hp -= 200;
                      spawnParticle(t.x, t.y + 40, "#d946ef", "soul");
                      if (t.hp <= 0) checkDeathTriggers(t, unit);
                    });
                  spawnParticle(unit.x, unit.y + 60, "#d946ef", "soul");
                }
                if (unit.type === "YOKAI" && unit.killCount >= 6) {
                  unit.killCount = 0;
                  unit.shadowActiveUntil = realTime + 10000;
                  spawnParticle(unit.x, unit.y + 50, "#7e22ce", "star");
                }
              }
            } else {
              if (isPlayer) baseHpRef.current.enemy -= finalDamage;
              else baseHpRef.current.player -= finalDamage;
              spawnParticle(enemyBasePos, 50, "orange", "circle");
            }
          }
        }
      }
    });

    // 5. Projectiles
    projectilesRef.current.forEach((p) => {
      const dtSec = dt;
      if (p.type === "umbrella") {
        if (p.life) p.life -= dtSec;
        if (p.life && p.life <= 0) p.damage = 0;
        unitsRef.current.forEach((u) => {
          if (
            u.side !== p.side &&
            u.hp > 0 &&
            Math.abs(u.x - p.x) < 80 &&
            Math.abs(u.lane - p.lane) <= 0.5
          ) {
            u.hp -= 200 * dtSec;
            if (Math.random() > 0.8)
              spawnParticle(u.x, u.y + 20, "#fca5a5", "circle");
            if (u.hp <= 0) checkDeathTriggers(u, { side: p.side } as GameUnit);
          }
        });
        return;
      }
      if (p.type === "tornado") {
        p.x += p.speed * dtSec * (p.side === "player" ? 1 : -1);
        if (p.life) p.life -= dtSec;
        if (p.life && p.life <= 0) p.damage = 0;
        unitsRef.current.forEach((u) => {
          if (
            u.side !== p.side &&
            u.hp > 0 &&
            Math.abs(u.x - p.x) < 60 &&
            Math.abs(u.lane - p.lane) <= 0.5
          ) {
            u.hp -= 100 * dtSec;
            if (Math.random() > 0.8)
              spawnParticle(u.x, u.y + 20, "#93c5fd", "circle");
            if (u.hp <= 0) checkDeathTriggers(u, { side: p.side } as GameUnit);
          }
        });
        return;
      }

      const dir = p.targetX > p.x ? 1 : -1;
      p.x += p.speed * dtSec * dir;
      
      if (p.startX !== undefined && p.startY !== undefined && p.targetY !== undefined) {
         const totalDist = Math.abs(p.targetX - p.startX);
         if (totalDist > 0) {
             const progress = Math.min(1, Math.abs(p.x - p.startX) / totalDist);
             p.y = p.startY + (p.targetY - p.startY) * progress;
         }
      }

      let hitTarget = false;
      const collisionTypes = [
        "arrow",
        "bullet",
        "dagger",
        "wind_bolt",
        "shadow_bolt",
        "poison_dart",
        "potion",
        "orb",
        "magic_arrow",
        "magic_dragon",
      ];
      if (collisionTypes.includes(p.type)) {
        const hitUnit = unitsRef.current.find(
          (u) =>
            u.side !== p.side &&
            Math.abs(u.x - p.x) < 30 &&
            Math.abs(u.lane - p.lane) <= 0.5 &&
            u.hp > 0 &&
            !u.isInvisible &&
            (!p.hitIds || !p.hitIds.includes(u.instanceId)),
        );
        if (hitUnit) hitTarget = true;
      }
      if (
        !p.piercing &&
        !hitTarget &&
        ((dir === 1 && p.x >= p.targetX) || (dir === -1 && p.x <= p.targetX))
      )
        hitTarget = true;
      if (p.x < -200 || p.x > MAP_WIDTH + 200) {
        p.damage = 0;
        return;
      }

      if (hitTarget) {
        if (p.x <= 50 || p.x >= MAP_WIDTH - 50) {
          if (p.side === "player" && p.x >= MAP_WIDTH - 50) {
            if (gameMode !== "SURVIVAL") baseHpRef.current.enemy -= p.damage;
            p.damage = 0;
          } else if (p.side === "enemy" && p.x <= 50) {
            baseHpRef.current.player -= p.damage;
            p.damage = 0;
          }
        } else {
          const hitUnit = unitsRef.current.find(
            (u) =>
              u.side !== p.side &&
              Math.abs(u.x - p.x) < 35 &&
              Math.abs(u.lane - p.lane) <= 1 &&
              u.hp > 0 &&
              !u.isInvisible &&
              (!p.hitIds || !p.hitIds.includes(u.instanceId)),
          );
          if (hitUnit) {
            let actualDamage = p.damage;

            // Base Elf Resistance
            if (
              hitUnit.type.includes("ELF") &&
              ["orb", "magic_arrow", "magic_dragon"].includes(p.type)
            )
              actualDamage *= 0.8;

            // Relic: Elven Crown (10% less magic damage)
            if (
              hitUnit.hasElvenProtection &&
              ["orb", "magic_arrow", "magic_dragon"].includes(p.type)
            )
              actualDamage *= 0.9;

            applyDamageWithPoisonCheck(
              hitUnit,
              actualDamage,
              undefined,
              p.type,
              p.isDeadlyPotion,
            );
            spawnParticle(
              p.x,
              p.y,
              ["orb", "potion"].includes(p.type)
                ? p.isDeadlyPotion
                  ? "black"
                  : "purple"
                : p.type === "magic_arrow"
                  ? "#d8b4fe"
                  : "white",
              "circle",
            );

            if (p.type === "orb" && p.canConvert) {
              // Relic: Elven Crown Resistance Logic (50% chance to ignore count)
              if (hitUnit.hasElvenProtection) {
                if (Math.random() > 0.5) hitUnit.wizardHitCount += 1;
              } else {
                hitUnit.wizardHitCount += 1;
              }
            }
            if (
              p.type === "wind_bolt" &&
              p.sourceId &&
              !hitUnit.windMageHitIds.includes(p.sourceId)
            )
              hitUnit.windMageHitIds.push(p.sourceId);

            if (p.type === "light_projectile") {
              hitUnit.x += p.side === "player" ? 30 : -30; // Knockback
              spawnParticle(hitUnit.x, hitUnit.y + 20, "#fef08a", "circle");
            }

            if (hitUnit.hp <= 0) {
              if (
                ((p.type === "orb" && p.canConvert) ||
                  hitUnit.wizardHitCount >= 4) &&
                !hitUnit.type.includes("ELF") &&
                hitUnit.type !== "MINION"
              )
                spawnUnit("MINION", p.side, hitUnit.x, hitUnit.lane);
              checkDeathTriggers(hitUnit, { side: p.side } as GameUnit);

              // STATS TRACKING: Projectile Kills
              if (p.side === "player") {
                sessionStatsRef.current.kills += 1;
              }
            }
            // Bomb explosion (AoE)
            if (p.type === "bomb") {
              const affectedLanes = [p.lane, p.lane - 1, p.lane + 1];
              unitsRef.current.forEach((u) => {
                if (
                  u.side !== p.side &&
                  u.hp > 0 &&
                  affectedLanes.includes(u.lane) &&
                  u.instanceId !== hitUnit.instanceId &&
                  Math.abs(u.x - p.x) < 60
                ) {
                  applyDamageWithPoisonCheck(u, p.damage, undefined, p.type);
                  spawnParticle(u.x, u.y + 30, "#ef4444", "explosion", 60);
                  if (u.hp <= 0) {
                    checkDeathTriggers(u, { side: p.side } as GameUnit);
                    if (p.side === "player") sessionStatsRef.current.kills += 1;
                  }
                }
              });
              spawnParticle(p.x, p.y + 30, "#fbbf24", "explosion", 60); // main explosion
            }

            if (p.piercing) {
              if (!p.hitIds) p.hitIds = [];
              p.hitIds.push(hitUnit.instanceId);
            } else p.damage = 0;
          } else {
            if (!p.piercing) p.damage = 0;
          }
        }
      }
    });

    particlesRef.current.forEach((p) => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (
        p.type !== "sun_beam" &&
        p.type !== "sound_wave" &&
        p.type !== "poison_bubble"
      )
        p.vy -= 100 * dt;
      if (p.type === "poison_bubble") p.vy = 20;
    });

    unitsRef.current = unitsRef.current.filter((u) => u.hp > 0);
    projectilesRef.current = projectilesRef.current.filter((p) => p.damage > 0);
    particlesRef.current = particlesRef.current.filter((p) => p.life > 0);

    if (baseHpRef.current.player <= 0) gameOverRef.current = true;
    else if (gameMode !== "SURVIVAL" && baseHpRef.current.enemy <= 0)
      gameOverRef.current = true;
  };

  const applyDamageWithPoisonCheck = (
    target: GameUnit,
    damage: number,
    attacker?: GameUnit,
    projectileType?: string,
    isDeadlyPotion?: boolean,
  ) => {
    let finalDmg = damage;
    if (
        attacker && 
        (attacker.type === "DRAGON" || attacker.type === "BIG_DRAGON" || attacker.type === "SMALL_DRAGON") && 
        target.type.includes("ELF")
    ) {
        finalDmg *= 1.6;
    }

    if (
        attacker &&
        (attacker.type === "DRAGON_HUNTER" || attacker.type === "DRAGON_KILLER" || attacker.type === "DRAGON_ASSASSIN") &&
        (target.type === "DRAGON" || target.type === "BIG_DRAGON" || target.type === "SMALL_DRAGON")
    ) {
        finalDmg *= 1.4;
    }

    if (target.shieldHp && target.shieldHp > 0) {
      if (finalDmg >= target.shieldHp) {
        finalDmg -= target.shieldHp;
        target.shieldHp = 0;
        spawnParticle(target.x, target.y + 40, "cyan", "circle"); // Shield break visual
      } else {
        target.shieldHp -= finalDmg;
        spawnParticle(target.x, target.y + 40, "blue", "circle"); // Shield hit visual
        return; // Full damage absorbed
      }
    }

    target.hp -= finalDmg;
    spawnParticle(target.x, target.y + 30, "red", "circle");

    // SHADOW UNIT LOGIC: Summon Shadow Minion + Teleport
    // Trigger at 50% HP (70 HP out of 140 base)
    if (
      target.type === "SHADOW" &&
      target.hp <= target.maxHp * 0.5 &&
      !target.hasSummonedShadow
    ) {
      target.hasSummonedShadow = true;
      // Spawn minion at current location
      spawnUnit("SHADOW_MINION", target.side, target.x, target.lane);
      spawnParticle(target.x, target.y + 40, "#1f2937", "circle");

      // Teleport backward ~150px
      const teleportDist = 150;
      const newX =
        target.side === "player"
          ? Math.max(50, target.x - teleportDist)
          : Math.min(MAP_WIDTH - 50, target.x + teleportDist);

      target.x = newX;
      // Visual poof at new location
      spawnParticle(target.x, target.y + 40, "#1f2937", "circle");
    }

    if (projectileType === "poison_dart")
      addPoisonEffect(target, "dart_poison", 1, 0.1);
    if (projectileType === "potion") {
      if (isDeadlyPotion) addPoisonEffect(target, "deadly_poison", 3, 0.1);
      else addPoisonEffect(target, "normal_poison", 2, 0.1);
    }
    if (
      gameMode === "POTION_EVENT" &&
      target.side === "player" &&
      (attacker || projectileType)
    )
      addPoisonEffect(target, "weak_poison", 1, 0.2);
  };

  const addPoisonEffect = (
    target: GameUnit,
    id: string,
    damage: number,
    interval: number,
  ) => {
    const existing = target.activePoisons.find((p) => p.id === id);
    const now = Date.now() / 1000;
    if (!existing)
      target.activePoisons.push({
        id,
        damagePerTick: damage,
        tickInterval: interval,
        nextTick: now + interval,
        sourceType: id,
      });
  };

  const checkDeathTriggers = (deadUnit: GameUnit, killerUnit?: GameUnit) => {
    if (deadUnit.type === "BOMBER") {
      const explosionDamage = deadUnit.maxHp ? 80 * 5 : 400; // 5 times his regular damage of 80
      const affectedLanes = [
        deadUnit.lane,
        deadUnit.lane - 1,
        deadUnit.lane + 1,
      ];
      unitsRef.current.forEach((u) => {
        if (
          u.side !== deadUnit.side &&
          u.hp > 0 &&
          affectedLanes.includes(u.lane) &&
          Math.abs(u.x - deadUnit.x) < 80
        ) {
          u.hp -= explosionDamage;
          spawnParticle(u.x, u.y + 30, "#ef4444", "explosion", 80);
          if (u.hp <= 0) {
            checkDeathTriggers(u, deadUnit);
            if (deadUnit.side === "player") sessionStatsRef.current.kills += 1;
          }
        }
      });
      spawnParticle(deadUnit.x, deadUnit.y + 20, "#fbbf24", "explosion", 80);
    }
    if (deadUnit.type === "GOLEM_MASTER") {
      const linkedGolem = unitsRef.current.find(
        (u) => u.masterId === deadUnit.instanceId && u.hp > 0,
      );
      if (linkedGolem) {
        linkedGolem.hp = 0;
        spawnParticle(linkedGolem.x, linkedGolem.y + 50, "#78716c", "circle");
        checkDeathTriggers(linkedGolem, killerUnit);
      }
    }
    if (deadUnit.type === "LADY_DAGGER") {
      projectilesRef.current.push({
        id: generateId(),
        x: deadUnit.x,
        y: deadUnit.y,
        targetX: deadUnit.x,
        damage: 1, // Keep greater than 0 so it doesn't get filtered out
        speed: 0,
        side: deadUnit.side,
        type: "umbrella",
        lane: deadUnit.lane,
        life: 4.0,
      });
      spawnParticle(deadUnit.x, deadUnit.y + 20, "#fcd34d", "circle");
    }

    // SHADOW DEATH LOGIC: Spawn Shadow Soul
    if (deadUnit.type === "SHADOW") {
      spawnUnit("SHADOW_SOUL", deadUnit.side, deadUnit.x, deadUnit.lane);
      spawnParticle(deadUnit.x, deadUnit.y + 40, "#ef4444", "soul");
    }

    if (killerUnit && deadUnit.side !== killerUnit.side) {
      const killerType = killerUnit.type || "";
      if (killerType === "HUNTER") {
        killerUnit.hunterKills = (killerUnit.hunterKills || 0) + 1;
        const bonusStep = 10;
        if (killerUnit.hunterKills <= 8) {
          killerUnit.maxHp += bonusStep;
          killerUnit.hp += bonusStep;
          killerUnit.currentDamage =
            (killerUnit.currentDamage || UNIT_DATA["HUNTER"].damage) +
            bonusStep;
          spawnParticle(killerUnit.x, killerUnit.y + 60, "#ef4444", "star");
        }
      }

      const isCustomZombie =
        killerType === "CUSTOM_UNIT" && customCharacter?.race === "ZOMBIE";
      const isZombieType = [
        "ZOMBIE",
        "FAST_ZOMBIE",
        "GRAND_ZOMBIE",
        "MINI_ZOMBIE",
        "TANK_ZOMBIE",
        "CRAWLER_ZOMBIE",
      ].includes(killerType);

      if (isZombieType || isCustomZombie) {
        if (Math.random() < 1 / 3) {
          spawnUnit("ZOMBIE", killerUnit.side, deadUnit.x, deadUnit.lane);
          spawnParticle(deadUnit.x, deadUnit.y + 40, "#4ade80", "soul");
        }
      }
    }
    // Wind Mage Tornado (omitted for brevity, assume exists)
  };

  const spawnUnit = (
    type: UnitType,
    side: "player" | "enemy",
    specificX?: number,
    specificLane?: number,
  ) => {
    // ... (same implementation as previous)
    const currentSideUnits = unitsRef.current.filter((u) => u.side === side);
    const populationCount = currentSideUnits.filter(
      (u) =>
        u.type !== "MINION" &&
        u.type !== "SKELETON" &&
        u.type !== "SHADOW_MINION" &&
        u.type !== "SHADOW_SOUL",
    ).length;

    if (
      type !== "MINION" &&
      type !== "SKELETON" &&
      type !== "SHADOW_MINION" &&
      type !== "SHADOW_SOUL" &&
      populationCount >= maxPopulation
    )
      return;
    if (type === "MINER") {
      const miners = currentSideUnits.filter((u) => u.type === "MINER");
      if (miners.length >= MAX_MINERS) return;
    }
    if (type === "GRAND_MINER") {
      const grandMiners = currentSideUnits.filter(
        (u) => u.type === "GRAND_MINER",
      );
      if (grandMiners.length >= MAX_GRAND_MINERS) return;
    }
    if (type === "SKELETON") {
      const maxSkeletons = 30;
      const existingSkeletons = currentSideUnits.filter(
        (u) => u.type === "SKELETON",
      );
      if (existingSkeletons.length >= maxSkeletons) {
        const oldest = existingSkeletons[0];
        oldest.hp = 0;
        spawnParticle(oldest.x, oldest.y, "#f3f4f6", "circle");
      }
    }

    const stats = UNIT_DATA[type];

    let cost = stats.cost;
    let customHp = stats.hp;
    let customDmg = stats.damage;
    let visualType: UnitType | undefined = undefined;
    let attackType: "melee" | "ranged" | undefined =
      type === "MUSKETEER" ? "ranged" : undefined;

    if (type === "CUSTOM_UNIT" && customCharacter) {
      cost = customCharacter.totalCost;
      let baseHp = 100;
      if (customCharacter.race === "ZOMBIE") baseHp = 150;
      if (customCharacter.race === "ELF") baseHp = 120;
      customHp = baseHp + customCharacter.hpUpgrades * 100;

      let baseDmg = 10 + (customCharacter.race === "ELF" ? 10 : 0);
      const wDmg: Record<string, number> = {
        SWORD: 60,
        BOW: 25,
        SPEAR: 160,
        KATANA: 30,
        DOUBLE_DAGGER: 50,
        STAFF: 120,
        POTION: 40,
        HAMMER: 240,
        MUSKET: 160,
      };
      baseDmg += wDmg[customCharacter.weapon];
      customDmg = baseDmg;

      visualType = getVisualUnitType(customCharacter.weapon);

      if (["BOW", "STAFF", "POTION"].includes(customCharacter.weapon)) {
        attackType = "ranged";
      } else if (customCharacter.weapon === "MUSKET") {
        attackType = "ranged";
      } else {
        attackType = "melee";
      }
    }

    if (!specificX && side === "player") {
      if (goldRef.current < cost) return;
      goldRef.current -= cost;
      nextSpawnTimeRef.current = Date.now() + SPAWN_COOLDOWN * 1000;
    }

    const spawnX =
      specificX !== undefined
        ? specificX
        : side === "player"
          ? 30
          : MAP_WIDTH - 30;
    const lane =
      specificLane !== undefined ? specificLane : Math.floor(Math.random() * 5);
    const laneY = lane * 25;

    let unitHp = customHp;

    // --- RELIC BUFFS (Player Only) ---
    if (side === "player" && equippedRelics.length > 0) {
      let hpMult = 1.0;
      let dmgMult = 1.0;

      // 1. Blood Dagger (+10% Dmg)
      if (equippedRelics.includes("BLOOD_DAGGER")) dmgMult += 0.1;

      // 2. Moon Shard (+20% HP/Dmg for Dark)
      if (equippedRelics.includes("MOON_SHARD") && DARK_UNITS.includes(type)) {
        hpMult += 0.2;
        dmgMult += 0.2;
      }

      // 3. Dragon Claw (+15% Dmg for Melee)
      if (
        equippedRelics.includes("DRAGON_CLAW") &&
        MELEE_UNITS.includes(type)
      ) {
        dmgMult += 0.15;
      }

      // 4. Magic Orb (+20% HP/Dmg for Magic)
      if (equippedRelics.includes("MAGIC_ORB") && MAGIC_UNITS.includes(type)) {
        hpMult += 0.2;
        dmgMult += 0.2;
      }

      // 5. Vitality Potion (+10% HP for all)
      if (equippedRelics.includes("VITALITY_POTION")) {
        hpMult += 0.1;
      }

      // 6. Zombified Brain (+35% HP, -10% Dmg)
      if (equippedRelics.includes("ZOMBIFIED_BRAIN")) {
        hpMult += 0.35;
        dmgMult -= 0.1;
      }

      unitHp *= hpMult;
      customDmg *= dmgMult;
    }

    if (side === "enemy") {
      if (gameMode === "HARDCORE") unitHp *= 1.5;
      else if (gameMode === "DEAD_EVENT") unitHp *= 1.1;
      else if (gameMode === "SURVIVAL") {
        const multiplier = 1 + survivalTimeRef.current / 300;
        unitHp *= multiplier;
      } else if (gameMode === "MAP_MODE" && mapTower) {
        unitHp *= 1 + mapTower.rating / 500;
      }
    }

    const newUnitId = generateId();
    const hasElvenProtection =
      side === "player" && equippedRelics.includes("ELVEN_CROWN");

    let shieldHp = 0;
    if (type === "DRAGON_KILLER") shieldHp = 80;

    const spawnCount = type === "GOBLINS" ? 3 : 1;
    const finalType = type === "GOBLINS" ? "GOBLIN" : type;

    for (let c = 0; c < spawnCount; c++) {
      const uId = generateId();
      const uLaneY = laneY + (c * 10); // Slight offset
      unitsRef.current.push({
        instanceId: uId,
        type: finalType,
        side,
        x: spawnX + (c * 10), // also slight x offset
        y: uLaneY,
        lane: lane,
        hp: unitHp,
        maxHp: unitHp,
        shieldHp,
        currentDamage: customDmg,
        lastAttackTime: 0,
        lastSpawnTime: performance.now() / 1000,
        isFrozen: 0,
        state: "idle",
        attackType,
        wizardHitCount: 0,
        killCount: 0,
        hunterKills: 0,
        condessStack: 0,
        windMageHitIds: [],
        nextAttackVariant: 0,
        shadowActiveUntil: 0,
        badShadow: false,
        shogunStack: 0,
        magicArcherStack: 0,
        isInvisible: false,
        activePoisons: [],
        visualType,
        hasElvenProtection,
        hasSummonedShadow: false,
      });
    }

    if (specificX) spawnParticle(spawnX, 40 + laneY, "#a855f7", "circle");
    if (type === "GOLEM_MASTER") {
      const offset = side === "player" ? 80 : -80;
      const golemX = spawnX + offset;
      const currentPop = unitsRef.current.filter(
        (u) => u.side === side && u.type !== "MINION" && u.type !== "SKELETON",
      ).length;
      if (currentPop < maxPopulation) {
        // Also buffer Golem if Master is buffed
        let golemHp = UNIT_DATA["ROCK_GOLEM"].hp;
        let golemDmg = UNIT_DATA["ROCK_GOLEM"].damage;

        if (side === "player" && equippedRelics.length > 0) {
          // Check magic orb since golem is magic category
          if (equippedRelics.includes("MAGIC_ORB")) {
            golemHp *= 1.2;
            golemDmg *= 1.2;
          }
          if (equippedRelics.includes("VITALITY_POTION")) golemHp *= 1.1;
          if (equippedRelics.includes("ZOMBIFIED_BRAIN")) {
            golemHp *= 1.35;
            golemDmg *= 0.9;
          }
          if (equippedRelics.includes("BLOOD_DAGGER")) golemDmg *= 1.1;
        }

        unitsRef.current.push({
          instanceId: generateId(),
          type: "ROCK_GOLEM",
          side,
          x: golemX,
          y: laneY,
          lane: lane,
          hp: golemHp,
          maxHp: golemHp,
          currentDamage: golemDmg,
          lastAttackTime: 0,
          isFrozen: 0,
          state: "idle",
          wizardHitCount: 0,
          killCount: 0,
          windMageHitIds: [],
          activePoisons: [],
          masterId: newUnitId,
          hasElvenProtection,
        });
        spawnParticle(golemX, 40 + laneY, "#78716c", "square");
      }
    }
  };

  // ... (spawnParticle and other helper functions unchanged - omitted for brevity)

  const spawnParticle = (
    x: number,
    y: number,
    color: string,
    type: Particle["type"] = "circle",
    sizeOverride?: number,
  ) => {
    const isStationary = type === "sun_beam" || type === "sound_wave" || type === "explosion";
    particlesRef.current.push({
      id: generateId(),
      x,
      y,
      vx: isStationary ? 0 : (Math.random() - 0.5) * 100,
      vy: isStationary ? 0 : Math.random() * 100 + 50,
      life: type === "sun_beam" ? 1.5 : type === "explosion" ? 0.6 : type === "sound_wave" ? 0.5 : 0.8,
      maxLife: type === "sun_beam" ? 1.5 : type === "explosion" ? 0.6 : type === "sound_wave" ? 0.5 : 0.8,
      size:
        sizeOverride ||
        (type === "soul"
          ? 15
          : type === "sun_beam"
            ? 80
            : type === "explosion"
              ? 120
              : type === "sound_wave"
                ? 60
                : Math.random() * 5 + 3),
      color,
      type,
    });
  };

  const handleCameraChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setCameraX(val);
  };

  const getUnitStyle = (u: GameUnit) => ({
    left: `${u.x}px`,
    bottom: `${80 + u.y}px`,
    transform: `translateX(-50%)`,
    zIndex: 100 - u.lane,
    opacity: u.isInvisible ? (u.side === "player" ? 0.4 : 0) : 1,
  });

  // CSS Logic unchanged...
  let bgClass = "bg-sky-300";
  let groundClass = "bg-[#4ade80] border-[#d6c2a3]";
  let skyClass = "from-sky-400 to-sky-100";

  if (gameMode === "HARDCORE") {
    bgClass = "bg-zinc-800";
    groundClass = "bg-stone-700 border-stone-800";
    skyClass = "from-zinc-900 to-red-900/30";
  } else if (gameMode === "CONQUEST") {
    bgClass = "bg-orange-950";
    groundClass = "bg-red-950 border-orange-900";
    skyClass = "from-red-900 to-black";
  } else if (gameMode === "ZOMBIE") {
    bgClass = "bg-purple-900";
    groundClass = "bg-[#052e16] border-[#022c22]";
    skyClass = "from-purple-950 to-green-900/40";
  } else if (gameMode === "ELF_EVENT") {
    bgClass = "bg-teal-900";
    groundClass = "bg-emerald-800 border-emerald-900";
    skyClass = "from-teal-950 to-blue-900/40";
  } else if (gameMode === "DEAD_EVENT") {
    bgClass = "bg-slate-900";
    groundClass = "bg-zinc-900 border-zinc-950";
    skyClass = "from-slate-950 to-purple-950/50";
  } else if (gameMode === "POTION_EVENT") {
    bgClass = "bg-green-900";
    groundClass = "bg-emerald-950 border-emerald-900";
    skyClass = "from-green-900 to-purple-900/30";
  } else if (gameMode === "SURVIVAL") {
    bgClass = "bg-red-950";
    groundClass = "bg-stone-900 border-stone-800";
    skyClass = "from-red-950 to-black";
  } else if (gameMode === "MAP_MODE") {
    if (mapTower?.type === "DARK") {
      bgClass = "bg-gray-900";
      groundClass = "bg-gray-800 border-gray-900";
      skyClass = "from-gray-950 to-purple-900";
    } else if (mapTower?.type === "MAGIC") {
      bgClass = "bg-indigo-900";
      groundClass = "bg-indigo-950 border-blue-900";
      skyClass = "from-indigo-950 to-blue-500/20";
    } else if (mapTower?.type === "ZOMBIE") {
      bgClass = "bg-green-950";
      groundClass = "bg-[#052e16] border-[#022c22]";
    } else if (mapTower?.type === "ELF") {
      bgClass = "bg-teal-800";
      groundClass = "bg-teal-900 border-emerald-900";
    } else if (mapTower?.type === "SECRET") {
      bgClass = "bg-neutral-900";
      groundClass = "bg-neutral-800 border-purple-900";
      skyClass = "from-black to-purple-900/30";
    }
  }

  // Handle Win passing stats
  const handleWin = () => {
    onWin({
      score: uiState.survivalTime,
      kills: sessionStatsRef.current.kills,
      monkKills: sessionStatsRef.current.monkKills,
      baseHp: uiState.playerBaseHp,
    });
  };

  const handleExitClick = () => {
    if (gameMode === "SURVIVAL") {
      handleWin();
    } else {
      onExit();
    }
  };

  return (
    <div
      className={`relative w-full h-screen overflow-hidden select-none ${bgClass} ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleMouseDown}
      onTouchMove={handleMouseMove}
      onTouchEnd={handleMouseUp}
    >
      <div
        ref={containerRef}
        className="absolute top-0 h-full transition-transform duration-75 ease-linear"
        style={{
          width: `${MAP_WIDTH}px`,
          transform: `translateX(-${cameraX}px)`,
        }}
      >
        <div
          className={`absolute inset-0 bg-gradient-to-b ${skyClass}`}
          style={{ minWidth: "100%", left: MIN_CAMERA_X }}
        />
        <div
          className={`absolute bottom-0 h-52 border-t-8 ${groundClass}`}
          style={{ width: MAP_WIDTH + 600, left: -300 }}
        >
          <div className="w-full h-full opacity-20 flex flex-col pt-4">
            <div className={`border-t h-6 w-full border-black`}></div>
            <div className={`border-t h-6 w-full border-black`}></div>
            <div className={`border-t h-6 w-full border-black`}></div>
            <div className={`border-t h-6 w-full border-black`}></div>
          </div>
        </div>

        <div className="absolute bottom-32 left-0 flex flex-col items-center z-[101]">
          {" "}
          <BaseTower
            hp={uiState.playerBaseHp}
            maxHp={baseHpRef.current.player}
            side="player"
            towerUpgrades={towerUpgrades}
          />{" "}
        </div>
        {gameMode !== "SURVIVAL" && (
          <div
            className="absolute bottom-32 flex flex-col items-center z-[101]"
            style={{ left: MAP_WIDTH, transform: "translateX(-100%)" }}
          >
            {" "}
            <BaseTower
              hp={uiState.enemyBaseHp}
              maxHp={baseHpRef.current.enemy}
              side="enemy"
              towerUpgrades={enemyTowerUpgradesRef.current}
              isLaboratory={gameMode === "MAP_MODE" && mapTower?.type === "LABORATORY"}
            />{" "}
          </div>
        )}

        {/* Global Spikes rendering over 5 lanes */}
        {towerUpgrades.includes("SPIKES_I") && Array.from({ length: 5 }).map((_, lane) => (
          <div key={`p-spike-${lane}`} className="absolute flex gap-2 z-[40]" style={{ left: 200, bottom: 80 + lane * 25 }}>
            {Array.from({ length: 3 }).map((_, i) => (
               <svg key={i} width="15" height="30" viewBox="0 0 20 50" className="overflow-visible inline-block -mx-1 drop-shadow-md">
                  <polygon points="10,0 20,50 0,50" fill={towerUpgrades.includes("SPIKES_II") ? "#9333ea" : "#22c55e"} stroke="black" strokeWidth="2" />
               </svg>
            ))}
          </div>
        ))}
        {enemyTowerUpgradesRef.current.includes("SPIKES_I") && Array.from({ length: 5 }).map((_, lane) => (
          <div key={`e-spike-${lane}`} className="absolute flex gap-2 z-[40]" style={{ left: MAP_WIDTH - 250, bottom: 80 + lane * 25 }}>
            {Array.from({ length: 3 }).map((_, i) => (
               <svg key={i} width="15" height="30" viewBox="0 0 20 50" className="overflow-visible inline-block -mx-1 drop-shadow-md -scale-x-100">
                  <polygon points="10,0 20,50 0,50" fill={enemyTowerUpgradesRef.current.includes("SPIKES_II") ? "#9333ea" : "#22c55e"} stroke="black" strokeWidth="2" />
               </svg>
            ))}
          </div>
        ))}

        {particlesRef.current.map((p) => (
          <div
            key={p.id}
            className="absolute flex items-center justify-center pointer-events-none"
            style={{
              left: p.x,
              bottom: p.type === "sun_beam" ? "0" : 80 + p.y,
              width: p.size,
              height: p.size,
              opacity: p.life / p.maxLife,
              transform:
                p.type === "sun_beam"
                  ? "translateX(-50%)"
                  : p.type === "sound_wave"
                    ? `translate(-50%, 50%) scale(${1 + (p.maxLife - p.life) * 3})`
                    : `translate(-50%, 50%) rotate(${p.life * 100}deg)`,
              zIndex: 200,
              backgroundColor: p.type === "sun_beam" ? "#fbbf24" : undefined,
              color: p.color,
            }}
          >
            {p.type === "soul" ? (
              <Skull
                className="w-full h-full animate-bounce"
                style={{ color: p.color }}
              />
            ) : p.type === "sun_beam" ? (
              <div
                className="w-full h-full bg-yellow-400 blur-md animate-pulse"
                style={{ boxShadow: "0 0 20px 10px #fcd34d", height: "2000px" }}
              ></div>
            ) : p.type === "sound_wave" ? (
              <div className="w-full h-full rounded-full border-4 border-yellow-400 opacity-80" />
            ) : p.type === "explosion" ? (
              <div className="w-full h-full relative flex items-center justify-center">
                <div className="absolute rounded-full bg-orange-500 opacity-60 mix-blend-screen animate-ping" style={{width: '200%', height: '200%'}} />
                <div className="absolute rounded-full bg-red-600 blur-sm scale-150 animate-pulse" style={{width: '150%', height: '150%'}} />
                <div className="absolute rounded-full bg-yellow-300 w-full h-full" />
              </div>
            ) : p.type === "poison_bubble" ? (
              <div className="w-full h-full rounded-full border border-green-300 opacity-60 bg-green-500/30" />
            ) : p.type === "heart" ? (
              <div className="text-red-600 font-bold text-xs animate-ping">
                Blood
              </div>
            ) : (
              <div
                className="rounded-full w-full h-full"
                style={{ backgroundColor: p.color }}
              />
            )}
          </div>
        ))}

        {trapsRef.current.map((t) => (
          <GroundTrap key={t.id} trap={t} />
        ))}

        {unitsRef.current.map((u) => (
          <div
            key={u.instanceId}
            className="absolute flex flex-col items-center pointer-events-none transition-transform duration-100 ease-linear"
            style={getUnitStyle(u)}
          >
            {/* Health Bar (Only if damaged) */}
            {u.hp < u.maxHp && (
              <div className="w-8 h-1 bg-gray-700 rounded-full mb-1 overflow-hidden">
                <div
                  className="h-full bg-green-500"
                  style={{ width: `${(u.hp / u.maxHp) * 100}%` }}
                />
              </div>
            )}
            <StickUnit
              type={u.visualType || u.type}
              side={u.side}
              state={u.state}
              isFrozen={u.isFrozen > Date.now()}
              attackType={u.attackType}
              nextAttackVariant={u.nextAttackVariant}
              shadowActive={
                u.shadowActiveUntil !== undefined &&
                u.shadowActiveUntil > Date.now()
              }
              shogunStack={u.shogunStack}
              shieldHp={u.shieldHp}
              skinColorOverride={
                u.type === "CUSTOM_UNIT" && customCharacter
                  ? customCharacter.race === "ZOMBIE"
                    ? "#84cc16"
                    : customCharacter.race === "ELF"
                      ? "#60a5fa"
                      : undefined
                  : undefined
              }
              isGoldenMode={isGoldenMode}
            />
          </div>
        ))}

        {projectilesRef.current.map((p) => (
          <div
            key={p.id}
            className="absolute pointer-events-none transition-transform duration-75 linear"
            style={{
              left: p.x,
              bottom: 80 + p.y,
              transform: "translate(-50%, 50%)",
              zIndex: 150,
            }}
          >
            {p.type === "arrow" && (
              <div
                className={`w-6 h-1 bg-gray-800 rounded-full ${p.targetX > p.x ? "-rotate-12" : "rotate-12"}`}
              />
            )}
            {p.type === "bullet" && (
              <div className="w-2 h-2 bg-gray-800 rounded-full" />
            )}
            {p.type === "orb" && (
              <div
                className={`w-4 h-4 rounded-full animate-pulse ${p.canConvert ? "bg-purple-500 shadow-[0_0_10px_#a855f7]" : "bg-teal-400 shadow-[0_0_10px_#2dd4bf]"}`}
              />
            )}
            {p.type === "shadow_bolt" && (
              <div className="w-4 h-4 bg-gray-900 rounded-full shadow-[0_0_10px_#000]" />
            )}
            {p.type === "wind_bolt" && (
              <div className="w-6 h-6 text-sky-300 animate-spin">
                <Wind size={24} />
              </div>
            )}
            {p.type === "tornado" && (
              <div
                className="text-sky-400 opacity-80 animate-spin-slow"
                style={{ transform: "scale(3)" }}
              >
                <Tornado size={48} />
              </div>
            )}
            {p.type === "umbrella" && (
              <div
                className="drop-shadow-xl animate-spin"
                style={{ transform: "translateY(-40px) scale(2.5)" }}
              >
                <svg
                  width="60"
                  height="70"
                  viewBox="-35 -60 70 80"
                  className="overflow-visible"
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="-40"
                    stroke="#27272a"
                    strokeWidth="3"
                  />
                  <path
                    d="M0,0 Q-5,5 0,10"
                    stroke="#27272a"
                    strokeWidth="3"
                    fill="none"
                  />
                  <path
                    d="M-30,-35 Q0,-55 30,-35"
                    fill="#fde68a"
                    stroke="#27272a"
                    strokeWidth="2"
                  />
                  <path
                    d="M-30,-35 Q-10,-40 0,-35 Q10,-40 30,-35"
                    fill="#fde68a"
                    stroke="#27272a"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            )}
            {p.type === "dagger" && (
              <div
                className={`w-6 h-1 bg-gray-400 ${p.targetX > p.x ? "rotate-90" : "-rotate-90"}`}
              />
            )}
            {p.type === "poison_dart" && (
              <div
                className={`w-4 h-1 bg-green-500 rounded-full ${p.targetX > p.x ? "" : "rotate-180"}`}
              />
            )}
            {p.type === "potion" && (
              <div
                className={`w-4 h-4 rounded-full border-2 border-white animate-spin ${p.isDeadlyPotion ? "bg-black" : "bg-purple-600"}`}
              />
            )}
            {p.type === "magic_arrow" && (
              <div className="w-8 h-1 bg-purple-400 shadow-[0_0_8px_#d8b4fe]" />
            )}
            {p.type === "magic_dragon" && (
              <div
                className={`text-purple-500 animate-pulse flex items-center justify-center ${p.targetX < p.x ? "scale-x-[-1]" : ""}`}
              >
                <svg
                  width="160"
                  height="60"
                  viewBox="0 0 160 60"
                  className="drop-shadow-[0_0_10px_rgba(168,85,247,0.8)] overflow-visible"
                >
                  <path
                    d="M 10 30 Q 30 10 50 30 T 90 30 T 130 30"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 20 20 L 25 10 M 40 40 L 45 50 M 60 20 L 65 10 M 80 40 L 85 50 M 100 20 L 105 10 M 120 40 L 125 50"
                    fill="none"
                    stroke="#d8b4fe"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 130 20 C 145 20 155 25 145 40 C 135 40 120 40 125 30 Z"
                    fill="currentColor"
                  />
                  <path
                    d="M 130 20 Q 120 5 110 10 M 135 22 Q 130 10 120 15"
                    fill="none"
                    stroke="#d8b4fe"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 145 35 Q 160 45 155 55 M 145 35 Q 150 40 145 50"
                    fill="none"
                    stroke="#d8b4fe"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="138" cy="27" r="2" fill="#fff" />
                </svg>
              </div>
            )}
            {p.type === "light_projectile" && (
              <div className="w-6 h-2 bg-yellow-200 rounded-full shadow-[0_0_10px_#fef08a] animate-pulse" />
            )}
          </div>
        ))}
      </div>

      {/* UI Overlay */}
      <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-start pointer-events-none">
        {/* Left: Player Stats */}
        <div className="flex flex-col gap-2 pointer-events-auto">
          <div className="bg-black/60 text-white px-4 py-2 rounded-xl border-2 border-yellow-500 flex items-center gap-4 shadow-lg backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <Coins className="text-yellow-400" />
              <span className="font-mono text-2xl font-bold">
                {uiState.gold}
              </span>
            </div>
            <div className="h-8 w-px bg-white/20"></div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <Users size={16} />
              <span>
                {uiState.population} / {maxPopulation}
              </span>
            </div>
          </div>

          {/* Command Buttons */}
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => setPlayerCommand("ATTACK")}
              className={`flex-1 py-2 px-4 rounded-lg font-bold border-2 transition-all shadow-lg flex items-center justify-center gap-2
                        ${
                          playerCommand === "ATTACK"
                            ? "bg-red-600 border-red-400 text-white scale-105"
                            : "bg-black/50 border-gray-600 text-gray-300 hover:bg-black/70"
                        }
                    `}
            >
              <Sword size={16} /> ATTACK
            </button>
            <button
              onClick={() => setPlayerCommand("DEFEND")}
              className={`flex-1 py-2 px-4 rounded-lg font-bold border-2 transition-all shadow-lg flex items-center justify-center gap-2
                        ${
                          playerCommand === "DEFEND"
                            ? "bg-blue-600 border-blue-400 text-white scale-105"
                            : "bg-black/50 border-gray-600 text-gray-300 hover:bg-black/70"
                        }
                    `}
            >
              <Shield size={16} /> DEFEND
            </button>
          </div>
        </div>

        {/* Center: Status / Timer */}
        <div className="flex flex-col items-center gap-2 pointer-events-auto">
          {gameMode === "SURVIVAL" ? (
            <div className="bg-red-900/80 text-white px-6 py-2 rounded-full border border-red-500 shadow-lg font-mono text-xl font-bold flex items-center gap-2 animate-pulse">
              <Hourglass size={20} />
              {Math.floor(uiState.survivalTime / 60)}:
              {(uiState.survivalTime % 60).toFixed(0).padStart(2, "0")}
            </div>
          ) : (
            <div className="bg-black/40 text-white px-4 py-1 rounded-full text-xs font-bold border border-white/10">
              LEVEL {level}
            </div>
          )}
          {/* Speed Toggle */}
          <button
            onClick={toggleSpeed}
            className="bg-black/50 text-white p-2 rounded-full hover:bg-white/20 transition-colors"
            title="Toggle Speed"
          >
            {timeScale === 1 ? (
              <Play size={16} />
            ) : (
              <FastForward size={16} className="text-yellow-400" />
            )}
          </button>
        </div>

        {/* Right: Exit */}
        <button
          onClick={handleExitClick}
          className="bg-red-600 hover:bg-red-500 text-white p-2 rounded-lg pointer-events-auto shadow-lg transition-transform active:scale-95"
        >
          <LogOut size={24} />
        </button>
      </div>

      {/* Unit Spawner (Bottom Center) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 p-2 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl pointer-events-auto overflow-x-auto max-w-[95vw]">
        {loadout.units.map((unitId) => {
          const stats = UNIT_DATA[unitId];

          // Custom Unit Handling
          let displayCost = stats.cost;
          let displayName = stats.name;
          let displayIconType = unitId;

          if (unitId === "CUSTOM_UNIT" && customCharacter) {
            displayCost = customCharacter.totalCost;
            displayName = "Custom";
            // Visual preview handled inside UnitIcon if needed or just generic user icon
          }

          const canAfford = uiState.gold >= displayCost;
          const isCapReached =
            uiState.population >= maxPopulation && unitId !== "MINION"; // Minions usually don't count towards spawn button cap logic

          // Miner specific limits
          let isLimitReached = false;
          if (unitId === "MINER" && uiState.minerCount >= MAX_MINERS)
            isLimitReached = true;
          if (
            unitId === "GRAND_MINER" &&
            uiState.grandMinerCount >= MAX_GRAND_MINERS
          )
            isLimitReached = true;
          if (isCapReached && !stats.isMiner) isLimitReached = true;

          return (
            <button
              key={unitId}
              disabled={!canAfford || isLimitReached}
              onClick={() => spawnUnit(unitId, "player")}
              className={`relative w-16 h-20 rounded-xl border-2 flex flex-col items-center justify-between p-1 transition-all active:scale-95
                        ${
                          !canAfford
                            ? "bg-gray-800 border-gray-600 opacity-70 cursor-not-allowed"
                            : isLimitReached
                              ? "bg-red-900/50 border-red-500 cursor-not-allowed"
                              : "bg-slate-800 border-yellow-500 hover:bg-slate-700 cursor-pointer shadow-lg hover:shadow-yellow-500/20"
                        }
                    `}
            >
              <span
                className={`text-[10px] font-bold truncate w-full text-center ${!canAfford ? "text-red-400" : "text-white"}`}
              >
                {displayName}
              </span>

              <div className={!canAfford ? "grayscale opacity-50" : ""}>
                <UnitIcon
                  type={displayIconType}
                  size={28}
                  className="text-white"
                />
              </div>

              <span
                className={`text-xs font-mono font-bold ${canAfford ? "text-yellow-400" : "text-red-400"}`}
              >
                {displayCost}
              </span>

              {/* Cooldown Overlay could go here */}
            </button>
          );
        })}
      </div>

      {/* Game Over Screen */}
      {uiState.gameOver && (
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-[200] animate-in fade-in duration-500">
          <div className="bg-slate-900 p-8 rounded-3xl border-4 border-white/20 text-center shadow-2xl max-w-md w-full">
            {uiState.winner === "player" ? (
              <>
                <h2 className="text-6xl font-black text-yellow-400 mb-4 drop-shadow-lg tracking-wider">
                  VICTORY!
                </h2>
                <p className="text-gray-300 mb-8 text-lg">
                  The enemy base has fallen.
                </p>
              </>
            ) : (
              <>
                <h2 className="text-6xl font-black text-red-600 mb-4 drop-shadow-lg tracking-wider">
                  DEFEAT
                </h2>
                <p className="text-gray-300 mb-8 text-lg">
                  Your base was destroyed.
                </p>
              </>
            )}

            {gameMode === "SURVIVAL" && (
              <div className="bg-black/50 p-4 rounded-xl mb-8 border border-white/10">
                <div className="text-sm text-gray-400 uppercase font-bold tracking-widest mb-1">
                  Time Survived
                </div>
                <div className="text-4xl font-mono text-white">
                  {Math.floor(uiState.survivalTime / 60)}m{" "}
                  {uiState.survivalTime % 60}s
                </div>
              </div>
            )}

            <button
              onClick={handleWin}
              className="w-full bg-white text-black font-black py-4 rounded-xl text-xl hover:bg-gray-200 transition-transform active:scale-95 shadow-xl"
            >
              CONTINUE
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
