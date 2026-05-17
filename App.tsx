import React, { useState, useEffect, useRef } from "react";
import { MainMenu } from "./components/MainMenu";
import { Customization } from "./components/Customization";
import { GameView } from "./components/GameView";
import { ModeSelection } from "./components/ModeSelection";
import { LevelMap } from "./components/LevelMap";
import { MapCampaign } from "./components/MapCampaign";
import { UnlockModal } from "./components/UnlockModal";
import { CharacterCreator } from "./components/CharacterCreator";
import { ConquestMenu } from "./components/ConquestMenu";
import { CreatorMenu } from "./components/CreatorMenu";
import { TowerCustomization } from "./components/TowerCustomization";
import {
  AchievementsModal,
  ACHIEVEMENTS_LIST,
} from "./components/AchievementsModal";
import { RelicsModal } from "./components/RelicsModal";
import {
  Loadout,
  GameMode,
  UnitType,
  MapTower,
  CustomCharacter,
  LevelStats,
  RelicType,
} from "./types";
import {
  UNIT_DATA,
  BASE_UNITS,
  CAMPAIGN_POOL,
  CAMPAIGN_ADVANCED_POOL,
  HARDCORE_POOL,
  PLAYER_ZOMBIE_POOL,
  RELIC_DATA,
  MAP_ISLANDS,
} from "./constants";

const DEFAULT_LOADOUT: Loadout = {
  units: ["SWORDSMAN", "MINER", "ARCHER", "KNIGHT", "GIANT", "WIZARD"],
};

import { TowerUpgradeType } from "./types";

type ViewState =
  | "MENU"
  | "CUSTOMIZE"
  | "MODE_SELECT"
  | "LEVEL_SELECT"
  | "GAME"
  | "MAP"
  | "CONQUEST_MENU"
  | "CREATOR_MENU"
  | "CHARACTER_CREATOR"
  | "TOWER_CUSTOMIZATION";

interface SaveData {
  campaignProgress: number;
  hardcoreProgress: number;
  zombieProgress: number;
  elfEventProgress: number;
  deadEventProgress: number;
  potionEventProgress: number;
  dragonEventProgress: number;
  bombardmentProgress: number;
  survivalHighScore: number;
  totalPoints: number;
  unlockedUnits: UnitType[];
  customCharacter?: CustomCharacter;
  towerUpgrades?: TowerUpgradeType[];
  spentTowerPoints?: number;
  loadout: Loadout;
  timestamp: number;
  achievements: Record<string, boolean>;
  gameStats: {
    totalKills: number;
    monkKills: number;
  };
  unlockedRelics: RelicType[];
  equippedRelics: RelicType[];
  clearedMapTowers?: number[];
}

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>("MENU");
  const [previousView, setPreviousView] = useState<ViewState>("MENU");

  const navigateTo = (newView: ViewState) => {
    setPreviousView(view);
    setView(newView);
  };
  const [loadout, setLoadout] = useState<Loadout>(DEFAULT_LOADOUT);
  const [gameMode, setGameMode] = useState<GameMode>("CAMPAIGN");

  // Progression State
  const [campaignProgress, setCampaignProgress] = useState(1);
  const [hardcoreProgress, setHardcoreProgress] = useState(1);
  const [zombieProgress, setZombieProgress] = useState(1);
  const [elfEventProgress, setElfEventProgress] = useState(1);
  const [deadEventProgress, setDeadEventProgress] = useState(1);
  const [potionEventProgress, setPotionEventProgress] = useState(1);
  const [dragonEventProgress, setDragonEventProgress] = useState(1);
  const [bombardmentProgress, setBombardmentProgress] = useState(1);
  const [survivalHighScore, setSurvivalHighScore] = useState(0); // Seconds survived
  const [currentLevelToPlay, setCurrentLevelToPlay] = useState(1);

  // POINTS SYSTEM
  const [totalPoints, setTotalPoints] = useState(0);
  const [towerUpgrades, setTowerUpgrades] = useState<TowerUpgradeType[]>([]);
  const [spentTowerPoints, setSpentTowerPoints] = useState(0);

  // CUSTOM CHARACTER
  const [customCharacter, setCustomCharacter] = useState<
    CustomCharacter | undefined
  >(undefined);

  // Map Mode State
  const [selectedMapTower, setSelectedMapTower] = useState<
    MapTower | undefined
  >(undefined);

  // Unlocked Units State
  const [unlockedUnits, setUnlockedUnits] = useState<UnitType[]>(BASE_UNITS);

  // Notifications State
  const [newlyUnlocked, setNewlyUnlocked] = useState<UnitType[]>([]);

  // Cheats / Modes
  const [isSimplyMode, setIsSimplyMode] = useState(false);
  const [isUnlimited, setIsUnlimited] = useState(false);
  const [isAutoBattle, setIsAutoBattle] = useState(false);

  // Save System State
  const [saveCode, setSaveCode] = useState<string | null>(null);

  // Achievements State
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);
  const [achievements, setAchievements] = useState<Record<string, boolean>>({});
  const [gameStats, setGameStats] = useState({ totalKills: 0, monkKills: 0 });

  // Relics State
  const [isRelicsOpen, setIsRelicsOpen] = useState(false);
  const [unlockedRelics, setUnlockedRelics] = useState<RelicType[]>([]);
  const [equippedRelics, setEquippedRelics] = useState<RelicType[]>([]);

  // Map Progress State
  const [clearedMapTowers, setClearedMapTowers] = useState<number[]>([]);
  const processedMapTowersRef = useRef<number[]>([]);

  // CHECK GOLDEN MODE (All Achievements Unlocked)
  const isGoldenMode = ACHIEVEMENTS_LIST.every((a) => achievements[a.id]);

  const handleStartClick = () => setView("MODE_SELECT");
  const handleCustomize = () => setView("CUSTOMIZE");
  const handleBackToMenu = () => setView("MENU");
  const handleMapClick = () => setView("MAP");
  const handleCreatorMenuClick = () => setView("CREATOR_MENU");
  const handleConquestClick = () => setView("CONQUEST_MENU");

  const handleModeSelect = (mode: GameMode) => {
    setGameMode(mode);
    setView("LEVEL_SELECT");
  };

  const handleLevelSelect = (level: number) => {
    setCurrentLevelToPlay(level);
    setPreviousView("LEVEL_SELECT");
    setView("GAME");
  };

  const handleMapTowerSelect = (tower: MapTower) => {
    setSelectedMapTower(tower);
    setGameMode("MAP_MODE");
    setView("GAME");
  };

  const handleSaveCharacter = (character: CustomCharacter) => {
    setCustomCharacter(character);
    // Auto unlock CUSTOM_UNIT for use
    if (!unlockedUnits.includes("CUSTOM_UNIT")) {
      setUnlockedUnits((prev) => [...prev, "CUSTOM_UNIT"]);
    }
    checkAchievements(); // Check "It's Unique" achievement
    setView("MENU");
  };

  const toggleRelicEquip = (relicId: RelicType) => {
    if (equippedRelics.includes(relicId)) {
      setEquippedRelics((prev) => prev.filter((id) => id !== relicId));
    } else {
      if (equippedRelics.length < 3) {
        setEquippedRelics((prev) => [...prev, relicId]);
      }
    }
  };

  const unlockRelic = (relicId: RelicType) => {
    if (!unlockedRelics.includes(relicId)) {
      setUnlockedRelics((prev) => [...prev, relicId]);
      // Ideally show notification
      alert(`RELIC UNLOCKED: ${RELIC_DATA[relicId].name}`);
    }
  };

  // --- SAVE / LOAD SYSTEM ---
  const handleSaveGame = () => {
    // 1. Get existing code or Generate new 5 digit code
    let code = saveCode;
    if (!code) {
      code = Math.floor(10000 + Math.random() * 90000).toString();
      setSaveCode(code);
    }

    // 2. Create Save Object
    const saveData: SaveData = {
      campaignProgress,
      hardcoreProgress,
      zombieProgress,
      elfEventProgress,
      deadEventProgress,
      potionEventProgress,
      dragonEventProgress,
      bombardmentProgress,
      survivalHighScore,
      totalPoints,
      unlockedUnits,
      customCharacter,
      towerUpgrades,
      spentTowerPoints,
      loadout,
      achievements,
      gameStats,
      unlockedRelics,
      equippedRelics,
      clearedMapTowers,
      timestamp: Date.now(),
    };

    // 3. Save to LocalStorage
    try {
      localStorage.setItem(`stickwar_save_${code}`, JSON.stringify(saveData));
    } catch (e) {
      alert("Failed to save game. LocalStorage might be full.");
    }
  };

  const handleLoadGame = (code: string) => {
    try {
      const dataStr = localStorage.getItem(`stickwar_save_${code}`);
      if (!dataStr) {
        alert("Save code not found!");
        return;
      }

      const data: SaveData = JSON.parse(dataStr);

      // Restore State
      setCampaignProgress(data.campaignProgress || 1);
      setHardcoreProgress(data.hardcoreProgress || 1);
      setZombieProgress(data.zombieProgress || 1);
      setElfEventProgress(data.elfEventProgress || 1);
      setDeadEventProgress(data.deadEventProgress || 1);
      setPotionEventProgress(data.potionEventProgress || 1);
      setDragonEventProgress(data.dragonEventProgress || 1);
      setBombardmentProgress(data.bombardmentProgress || 1);
      setSurvivalHighScore(data.survivalHighScore || 0);
      setTotalPoints(data.totalPoints || 0);
      setTowerUpgrades(data.towerUpgrades || []);
      setSpentTowerPoints(data.spentTowerPoints || 0);
      setUnlockedUnits(data.unlockedUnits || BASE_UNITS);
      setCustomCharacter(data.customCharacter);
      setLoadout(data.loadout || DEFAULT_LOADOUT);
      setAchievements(data.achievements || {});
      setGameStats(data.gameStats || { totalKills: 0, monkKills: 0 });
      setUnlockedRelics(data.unlockedRelics || []);
      setEquippedRelics(data.equippedRelics || []);
      setClearedMapTowers(data.clearedMapTowers || []);
      processedMapTowersRef.current = data.clearedMapTowers || [];

      // Update current save code
      setSaveCode(code);

      alert(`Game loaded successfully! (Code: ${code})`);
    } catch (e) {
      alert("Error loading save file. Data might be corrupted.");
    }
  };

  // --- ACHIEVEMENT LOGIC ---
  const unlockAchievement = (id: string) => {
    if (!achievements[id]) {
      setAchievements((prev) => ({ ...prev, [id]: true }));
      // Ideally show a toast notification here
    }
  };

  const checkAchievements = () => {
    // 1. First Kill
    if (gameStats.totalKills >= 1) unlockAchievement("first_kill");

    // 2. Shiny and New (Unlock 1st unit) - Base units are 6
    if (unlockedUnits.length > 6) unlockAchievement("first_unlock");

    // 3. Fighter
    if (gameStats.totalKills >= 10) unlockAchievement("fighter");

    // 4. Assassin
    if (gameStats.totalKills >= 100) unlockAchievement("assassin");

    // 6. Magical
    if (
      unlockedUnits.includes("MAGIC_ARCHER") &&
      unlockedUnits.includes("MAGIC_WARRIOR")
    )
      unlockAchievement("magical");

    // 7. Campaign
    if (campaignProgress > 50) unlockAchievement("campaign_done");

    // 8. Land Conqueror - Simple proxy: if you have Magic Units you likely beat map towers
    // Better proxy: totalPoints. Map wins give 5 points.
    // Or just check if totalPoints > 0 assuming Campaign wins give 100 at end.
    // Let's use a loose check: if user has any map-specific unit unlocked via map
    if (
      unlockedUnits.includes("MAGIC_ARCHER") ||
      unlockedUnits.includes("MAGIC_WARRIOR")
    )
      unlockAchievement("land_conqueror");

    // 9. World Conqueror - Hard to track precisely without specific map state in save.
    // Proxy: If you have unlocked ALL map secret units + substantial points.
    // Let's skip strict enforcement or rely on a "points" threshold or manual trigger in map logic
    // For now, let's tie it to unlocking key map units (Magic Archer + Magic Warrior) + high points
    if (
      unlockedUnits.includes("MAGIC_ARCHER") &&
      unlockedUnits.includes("MAGIC_WARRIOR") &&
      totalPoints > 150
    )
      unlockAchievement("world_conqueror");

    // 10. Brains
    const zombies = [
      "ZOMBIE",
      "FAST_ZOMBIE",
      "GRAND_ZOMBIE",
      "MINI_ZOMBIE",
      "TANK_ZOMBIE",
      "CRAWLER_ZOMBIE",
    ];
    if (unlockedUnits.some((u) => zombies.includes(u)))
      unlockAchievement("brains");

    // 11. Elf Event
    if (elfEventProgress > 5) unlockAchievement("elf_event");

    // 12. Dead Event
    if (deadEventProgress > 5) unlockAchievement("dead_event");

    // 13. Potion Event
    if (potionEventProgress > 5) unlockAchievement("potion_event");

    // 13.5 Bombardment Event
    if (bombardmentProgress > 5) unlockAchievement("bombardment_event");

    // 14. Unique
    if (customCharacter) unlockAchievement("unique");

    // 15. Survival (10 mins = 600s)
    if (survivalHighScore >= 600) unlockAchievement("free_time");

    // 16. 5 Chimes
    if (gameStats.monkKills >= 5) unlockAchievement("five_chimes");
  };

  // Run checks whenever relevant state changes
  useEffect(() => {
    checkAchievements();
  }, [
    gameStats,
    unlockedUnits,
    campaignProgress,
    elfEventProgress,
    deadEventProgress,
    potionEventProgress,
    bombardmentProgress,
    survivalHighScore,
    customCharacter,
  ]);

  // --- UNIT UNLOCK LOGIC ---
  const unlockRandomUnit = (
    pool: UnitType[],
    restrictions: UnitType[] = [],
    ignoreList: UnitType[] = [],
  ) => {
    let available = pool.filter(
      (u) => !unlockedUnits.includes(u) && !ignoreList.includes(u),
    );
    if (restrictions.length > 0) {
      available = available.filter((u) => !restrictions.includes(u));
    }

    if (available.length === 0) return null;

    const randomUnit = available[Math.floor(Math.random() * available.length)];
    setUnlockedUnits((prev) => [...prev, randomUnit]);
    return randomUnit;
  };

  const unlockSpecificUnit = (unit: UnitType) => {
    if (!unlockedUnits.includes(unit)) {
      setUnlockedUnits((prev) => [...prev, unit]);
      return unit;
    }
    return null;
  };

  // Handle Game Over / Win Logic from GameView
  const handleGameEnd = (
    result: "win" | "lose" | "survival_end",
    stats?: LevelStats,
  ) => {
    // Update Global Stats from Session Stats
    if (stats) {
      setGameStats((prev) => ({
        totalKills: prev.totalKills + stats.kills,
        monkKills: prev.monkKills + stats.monkKills,
      }));

      // Check "Resilient" Achievement
      if (result === "win" && stats.baseHp < 100) {
        unlockAchievement("resilient");
      }
    }

    if (result === "survival_end" && stats?.score !== undefined) {
      if (stats.score > survivalHighScore) {
        setSurvivalHighScore(stats.score);
      }

      const unlockedThisRun: UnitType[] = [];
      if (stats.score >= 240 && !unlockedUnits.includes("HUNTER")) {
        const u = unlockSpecificUnit("HUNTER");
        if (u) unlockedThisRun.push(u);
      }
      if (stats.score >= 480 && !unlockedUnits.includes("CONDESS")) {
        const u = unlockSpecificUnit("CONDESS");
        if (u) unlockedThisRun.push(u);
      }
      if (unlockedThisRun.length > 0) {
        setNewlyUnlocked(unlockedThisRun);
      }
      setView("LEVEL_SELECT");
      return;
    }

    if (result === "win") {
      if (gameMode === "MAP_MODE") {
        if (selectedMapTower) {
          processMapTowerWin(selectedMapTower);
        }
        setView("MAP");
      } else {
        handleLevelWin();
      }
    } else {
      // Lose logic
    }
  };

  const processMapTowerWin = (tower: MapTower) => {
    if (processedMapTowersRef.current.includes(tower.id)) return;

    let unlockedThisRun: UnitType[] = [];
    setTotalPoints((prev) => prev + 5);

    unlockAchievement("land_conqueror");

    if (tower.type === "SECRET") {
      let unlocked: UnitType | null = null;
      if (tower.id === 901) unlocked = unlockSpecificUnit("MAGIC_ARCHER");
      if (tower.id === 902) unlocked = unlockSpecificUnit("MAGIC_WARRIOR");
      if (unlocked) unlockedThisRun.push(unlocked);
    }

    if (tower.type === "LABORATORY") {
      const u = unlockRandomUnit([
        "SERAPHINE_001",
        "SERAPHINE_002",
        "SERAPHINE_003",
      ]);
      if (u) unlockedThisRun.push(u);
    }

    if (tower.id === 1001) {
      const u = unlockSpecificUnit("DRAGON_HUNTER");
      if (u) unlockedThisRun.push(u);
    }
    if (tower.id === 1002) {
      const u = unlockSpecificUnit("DRAGON_ASSASSIN");
      if (u) unlockedThisRun.push(u);
    }
    if (tower.id === 1003) {
      const u = unlockSpecificUnit("DRAGON_KILLER");
      if (u) unlockedThisRun.push(u);
    }

    if (tower.id === 38) {
      unlockRelic("GOBLINS_AMULET");
      const u = unlockSpecificUnit("GOBLINS");
      if (u) unlockedThisRun.push(u);
    }

    if (tower.id === 37) unlockRelic("KINGS_CROWN");
    if (tower.id === 36) unlockRelic("BLOOD_DAGGER");
    if (tower.id === 35) unlockRelic("GOLDEN_RELIC");
    if (tower.id === 20) unlockRelic("MOON_SHARD");
    if (tower.id === 14) unlockRelic("DRAGON_CLAW");
    if (tower.id === 11) unlockRelic("MAGIC_ORB");
    if (tower.id === 10) unlockRelic("VITALITY_POTION");
    if (tower.id === 25) unlockRelic("ZOMBIFIED_BRAIN");
    if (tower.id === 3) unlockRelic("ELVEN_CROWN");

    if (!processedMapTowersRef.current.includes(tower.id)) {
      const newCleared = [...clearedMapTowers, tower.id];
      processedMapTowersRef.current.push(tower.id);
      setClearedMapTowers(newCleared);

      const countConqueredIslands = (towersList: number[]) => {
        return MAP_ISLANDS.filter((island) =>
          island.towers.every((t) => towersList.includes(t.id)),
        ).length;
      };

      const oldScore = countConqueredIslands(clearedMapTowers);
      const newScore = countConqueredIslands(newCleared);

      if (Math.floor(newScore / 5) > Math.floor(oldScore / 5)) {
        setTotalPoints((prev) => prev + 10);
      }
    }

    if (unlockedThisRun.length > 0) {
      setNewlyUnlocked(unlockedThisRun);
    }
  };

  const handleInstantMapTowerComplete = (tower: MapTower) => {
    processMapTowerWin(tower);
  };

  const handleLevelWin = () => {
    const unlockedThisLevel: UnitType[] = [];

    if (gameMode === "CAMPAIGN") {
      const triggers = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
      const MAX_CAMPAIGN_LEVEL = 50;

      if (
        currentLevelToPlay === campaignProgress &&
        campaignProgress <= MAX_CAMPAIGN_LEVEL
      ) {
        setCampaignProgress((prev) => prev + 1);
        if (currentLevelToPlay === 50) {
          setTotalPoints((prev) => prev + 170);
        }
        if (triggers.includes(currentLevelToPlay)) {
          let pool = CAMPAIGN_POOL;
          if (currentLevelToPlay >= 20) pool = CAMPAIGN_ADVANCED_POOL;

          if (currentLevelToPlay === 50) {
            const u1 = unlockSpecificUnit("GOLEM_MASTER");
            if (u1) unlockedThisLevel.push(u1);
            const u2 = unlockRandomUnit(CAMPAIGN_POOL, [], u1 ? [u1] : []);
            if (u2) unlockedThisLevel.push(u2);
          } else {
            const u = unlockRandomUnit(pool);
            if (u) unlockedThisLevel.push(u);
          }
        }
      }
    } else if (gameMode === "HARDCORE") {
      const triggers = [5, 10, 15, 20];
      const doubleTriggers = [10, 20];

      if (currentLevelToPlay === hardcoreProgress && hardcoreProgress <= 20) {
        setHardcoreProgress((prev) => prev + 1);
        if (triggers.includes(currentLevelToPlay)) {
          const u1 = unlockRandomUnit(HARDCORE_POOL);
          if (u1) unlockedThisLevel.push(u1);
          if (doubleTriggers.includes(currentLevelToPlay)) {
            const u2 = unlockRandomUnit(HARDCORE_POOL, [], unlockedThisLevel);
            if (u2) unlockedThisLevel.push(u2);
          }
        }
      }
    } else if (gameMode === "ZOMBIE") {
      const triggers = [3, 5, 8, 10, 13, 15];
      if (currentLevelToPlay === zombieProgress && zombieProgress <= 15) {
        setZombieProgress((prev) => prev + 1);
        if (triggers.includes(currentLevelToPlay)) {
          const u = unlockRandomUnit(PLAYER_ZOMBIE_POOL);
          if (u) unlockedThisLevel.push(u);
        }
      }
    } else if (gameMode === "ELF_EVENT") {
      if (currentLevelToPlay === elfEventProgress && elfEventProgress <= 5) {
        setElfEventProgress((prev) => prev + 1);
        if (currentLevelToPlay === 5) {
          ["GLADIUS_ELF", "TRIGGER_ELF", "EVERSOR_ELF"].forEach((elf) => {
            const u = unlockSpecificUnit(elf as UnitType);
            if (u) unlockedThisLevel.push(u);
          });
        }
      }
    } else if (gameMode === "DEAD_EVENT") {
      if (currentLevelToPlay === deadEventProgress && deadEventProgress <= 5) {
        setDeadEventProgress((prev) => prev + 1);
        if (currentLevelToPlay === 5) {
          const u1 = unlockSpecificUnit("REAPER");
          if (u1) unlockedThisLevel.push(u1);
          const u2 = unlockSpecificUnit("NECROMANCER");
          if (u2) unlockedThisLevel.push(u2);
        }
      }
    } else if (gameMode === "POTION_EVENT") {
      if (
        currentLevelToPlay === potionEventProgress &&
        potionEventProgress <= 5
      ) {
        setPotionEventProgress((prev) => prev + 1);
        if (currentLevelToPlay === 5) {
          const u1 = unlockSpecificUnit("POTION_DART");
          if (u1) unlockedThisLevel.push(u1);
          const u2 = unlockSpecificUnit("ALCHEMIST");
          if (u2) unlockedThisLevel.push(u2);
        }
      }
    } else if (gameMode === "DRAGON_EVENT") {
      if (
        currentLevelToPlay === dragonEventProgress &&
        dragonEventProgress <= 5
      ) {
        setDragonEventProgress((prev) => prev + 1);
        if (currentLevelToPlay === 5) {
          const u1 = unlockSpecificUnit("DRAGON_EMPRESS");
          if (u1) unlockedThisLevel.push(u1);
          const u2 = unlockSpecificUnit("DRAGON");
          if (u2) unlockedThisLevel.push(u2);
        }
      }
    } else if (gameMode === "BOMBARDMENT") {
      if (
        currentLevelToPlay === bombardmentProgress &&
        bombardmentProgress <= 5
      ) {
        setBombardmentProgress((prev) => prev + 1);
        if (currentLevelToPlay === 5) {
          const u1 = unlockSpecificUnit("BOMBER");
          if (u1) unlockedThisLevel.push(u1);
          const u2 = unlockSpecificUnit("SUICIDE");
          if (u2) unlockedThisLevel.push(u2);
        }
      }
    }

    if (unlockedThisLevel.length > 0) {
      setNewlyUnlocked(unlockedThisLevel);
    }
    setView(previousView);
  };

  const handleInstantLevelComplete = (level: number) => {
    let unlockedThisLevel: UnitType[] = [];
    let newProgress = level + 1;

    if (gameMode === "CAMPAIGN") {
      const triggers = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
      const MAX_CAMPAIGN_LEVEL = 50;
      if (
        level === campaignProgress &&
        campaignProgress <= MAX_CAMPAIGN_LEVEL
      ) {
        setCampaignProgress(newProgress);
        if (triggers.includes(level)) {
          if (level === 50) {
            setTotalPoints((prev) => prev + 170);
            const u1 = unlockSpecificUnit("GOLEM_MASTER");
            if (u1) unlockedThisLevel.push(u1);
            const u2 = unlockRandomUnit(CAMPAIGN_POOL, [], u1 ? [u1] : []);
            if (u2) unlockedThisLevel.push(u2);
          } else {
            const restrictions: UnitType[] =
              level < 20 ? ["NINJA", "MONK"] : [];
            const u = unlockRandomUnit(CAMPAIGN_POOL, restrictions);
            if (u) unlockedThisLevel.push(u);
          }
        }
      }
    } else if (gameMode === "HARDCORE") {
      const triggers = [5, 10, 15, 20];
      const doubleTriggers = [10, 20];
      if (level === hardcoreProgress && hardcoreProgress <= 20) {
        setHardcoreProgress(newProgress);
        if (triggers.includes(level)) {
          const u1 = unlockRandomUnit(HARDCORE_POOL);
          if (u1) unlockedThisLevel.push(u1);
          if (doubleTriggers.includes(level)) {
            const u2 = unlockRandomUnit(HARDCORE_POOL, [], unlockedThisLevel);
            if (u2) unlockedThisLevel.push(u2);
          }
        }
      }
    } else if (gameMode === "ZOMBIE") {
      const triggers = [3, 5, 8, 10, 13, 15];
      if (level === zombieProgress && zombieProgress <= 15) {
        setZombieProgress(newProgress);
        if (triggers.includes(level)) {
          const u = unlockRandomUnit(PLAYER_ZOMBIE_POOL);
          if (u) unlockedThisLevel.push(u);
        }
      }
    } else if (gameMode === "ELF_EVENT") {
      if (level === elfEventProgress && elfEventProgress <= 5) {
        setElfEventProgress(newProgress);
        if (level === 5) {
          ["GLADIUS_ELF", "TRIGGER_ELF", "EVERSOR_ELF"].forEach((elf) => {
            const u = unlockSpecificUnit(elf as UnitType);
            if (u) unlockedThisLevel.push(u);
          });
        }
      }
    } else if (gameMode === "DEAD_EVENT") {
      if (level === deadEventProgress && deadEventProgress <= 5) {
        setDeadEventProgress(newProgress);
        if (level === 5) {
          const u1 = unlockSpecificUnit("REAPER");
          if (u1) unlockedThisLevel.push(u1);
          const u2 = unlockSpecificUnit("NECROMANCER");
          if (u2) unlockedThisLevel.push(u2);
        }
      }
    } else if (gameMode === "POTION_EVENT") {
      if (level === potionEventProgress && potionEventProgress <= 5) {
        setPotionEventProgress(newProgress);
        if (level === 5) {
          const u1 = unlockSpecificUnit("POTION_DART");
          if (u1) unlockedThisLevel.push(u1);
          const u2 = unlockSpecificUnit("ALCHEMIST");
          if (u2) unlockedThisLevel.push(u2);
        }
      }
    } else if (gameMode === "DRAGON_EVENT") {
      if (level === dragonEventProgress && dragonEventProgress <= 5) {
        setDragonEventProgress(newProgress);
        if (level === 5) {
          const u1 = unlockSpecificUnit("DRAGON_EMPRESS");
          if (u1) unlockedThisLevel.push(u1);
          const u2 = unlockSpecificUnit("DRAGON");
          if (u2) unlockedThisLevel.push(u2);
        }
      }
    } else if (gameMode === "BOMBARDMENT") {
      if (level === bombardmentProgress && bombardmentProgress <= 5) {
        setBombardmentProgress(newProgress);
        if (level === 5) {
          const u1 = unlockSpecificUnit("BOMBER");
          if (u1) unlockedThisLevel.push(u1);
          const u2 = unlockSpecificUnit("SUICIDE");
          if (u2) unlockedThisLevel.push(u2);
        }
      }
    }

    if (unlockedThisLevel.length > 0) {
      setNewlyUnlocked(unlockedThisLevel);
    }
  };

  const handleAdminUnlock = () => {
    const allUnits = Object.keys(UNIT_DATA) as UnitType[];
    // Exclude MINION and SKELETON as they are not cards
    const allCards = allUnits.filter(
      (u) => u !== "MINION" && u !== "SKELETON" && u !== "ROCK_GOLEM",
    ) as UnitType[];
    setUnlockedUnits(allCards);
    alert("ADMIN MODE: ALL UNITS UNLOCKED");
  };

  const handleAdminAutoCampaign = () => {
    setCampaignProgress(51);
    setHardcoreProgress(21);
    const campaignUnits = [
      ...BASE_UNITS,
      ...CAMPAIGN_POOL,
      ...CAMPAIGN_ADVANCED_POOL,
      "GOLEM_MASTER",
    ];
    const uniqueUnits = Array.from(
      new Set([...unlockedUnits, ...campaignUnits]),
    );
    setUnlockedUnits(uniqueUnits);
    alert("ADMIN MODE: CAMPAIGN COMPLETED (LV 50), HARDCORE COMPLETED (LV 20) & UNITS UNLOCKED");
  };

  const handleAdminInfinitePoints = () => {
    setTotalPoints(1000);
    setSpentTowerPoints((prev) => prev - 12);
    alert("ADMIN MODE: 1000 CHAR POINTS & 12 TOWER POINTS GIVEN");
  };

  const handleAdminUnlockAchievements = () => {
    const allUnlocked: Record<string, boolean> = {};
    ACHIEVEMENTS_LIST.forEach((a) => {
      allUnlocked[a.id] = true;
    });
    setAchievements(allUnlocked);
    alert("ADMIN MODE: ALL ACHIEVEMENTS UNLOCKED");
  };

  const handleAdminUnlockRelics = () => {
    setUnlockedRelics(Object.keys(RELIC_DATA) as RelicType[]);
    alert("ADMIN MODE: ALL RELICS UNLOCKED");
  };

  const handleSaveLoadout = (newLoadout: Loadout) => setLoadout(newLoadout);

  const getDifficulty = () => {
    if (gameMode === "HARDCORE") return 1.5;
    if (gameMode === "SURVIVAL") return 1.0;
    if (gameMode === "MAP_MODE") return 1.0;
    return 1.0;
  };

  const getTotalLevels = () => {
    if (gameMode === "HARDCORE") return 20;
    if (gameMode === "ZOMBIE") return 15;
    if (gameMode === "ELF_EVENT") return 5;
    if (gameMode === "DEAD_EVENT") return 5;
    if (gameMode === "POTION_EVENT") return 5;
    if (gameMode === "DRAGON_EVENT") return 5;
    if (gameMode === "BOMBARDMENT") return 5;
    if (gameMode === "SURVIVAL") return 1;
    return 50;
  };

  const getCurrentProgress = () => {
    if (gameMode === "HARDCORE") return hardcoreProgress;
    if (gameMode === "ZOMBIE") return zombieProgress;
    if (gameMode === "ELF_EVENT") return elfEventProgress;
    if (gameMode === "DEAD_EVENT") return deadEventProgress;
    if (gameMode === "POTION_EVENT") return potionEventProgress;
    if (gameMode === "DRAGON_EVENT") return dragonEventProgress;
    if (gameMode === "BOMBARDMENT") return bombardmentProgress;
    if (gameMode === "SURVIVAL") return survivalHighScore;
    return campaignProgress;
  };

  const handleGameViewExit = () => {
    if (gameMode === "MAP_MODE") {
      setView("MAP");
    } else if (gameMode === "CONQUEST") {
      setView("CONQUEST_MENU");
    } else {
      setView(previousView || "LEVEL_SELECT");
    }
  };

  return (
    <>
      {/* Achievements Modal */}
      {isAchievementsOpen && (
        <AchievementsModal
          unlockedAchievements={achievements}
          onClose={() => setIsAchievementsOpen(false)}
        />
      )}

      {/* Relics Modal */}
      {isRelicsOpen && (
        <RelicsModal
          unlockedRelics={unlockedRelics}
          equippedRelics={equippedRelics}
          onToggleEquip={toggleRelicEquip}
          onClose={() => setIsRelicsOpen(false)}
        />
      )}

      {/* Global Unlock Modal */}
      {newlyUnlocked.length > 0 && (
        <UnlockModal
          units={newlyUnlocked}
          onClose={() => setNewlyUnlocked([])}
        />
      )}

      {view === "MENU" && (
        <MainMenu
          onStart={handleStartClick}
          onCustomize={handleCustomize}
          onMap={handleMapClick}
          onAdminUnlock={handleAdminUnlock}
          isSimplyMode={isSimplyMode}
          onToggleSimply={() => setIsSimplyMode(!isSimplyMode)}
          isUnlimited={isUnlimited}
          onToggleUnlimited={() => setIsUnlimited(!isUnlimited)}
          isAutoBattle={isAutoBattle}
          onToggleAutoBattle={() => setIsAutoBattle(!isAutoBattle)}
          points={totalPoints}
          campaignProgress={campaignProgress}
          hardcoreProgress={hardcoreProgress}
          onCreateCharacter={handleCreatorMenuClick}
          onConquest={handleConquestClick}
          onAutoCampaign={handleAdminAutoCampaign}
          onInfinitePoints={handleAdminInfinitePoints}
          onSaveGame={handleSaveGame}
          onLoadGame={handleLoadGame}
          saveCode={saveCode}
          onOpenAchievements={() => setIsAchievementsOpen(true)}
          onAdminUnlockAchievements={handleAdminUnlockAchievements}
          onOpenRelics={() => setIsRelicsOpen(true)}
          onAdminUnlockRelics={handleAdminUnlockRelics}
        />
      )}

      {view === "CUSTOMIZE" && (
        <Customization
          currentLoadout={loadout}
          unlockedUnits={unlockedUnits}
          onSave={handleSaveLoadout}
          onBack={handleBackToMenu}
          customCharacter={customCharacter}
          maxDeckSize={equippedRelics.includes("KINGS_CROWN") ? 9 : 8}
        />
      )}

      {view === "CREATOR_MENU" && (
        <CreatorMenu
          onBack={handleBackToMenu}
          onSelectCharacter={() => setView("CHARACTER_CREATOR")}
          onSelectTower={() => setView("TOWER_CUSTOMIZATION")}
          campaignProgress={campaignProgress}
          characterPoints={totalPoints}
          towerPoints={Math.floor((campaignProgress - 1) / 5) - spentTowerPoints}
        />
      )}

      {view === "TOWER_CUSTOMIZATION" && (
        <TowerCustomization
          onBack={() => setView("CREATOR_MENU")}
          towerUpgrades={towerUpgrades}
          towerPoints={Math.floor((campaignProgress - 1) / 5) - spentTowerPoints}
          onUpgradeSpent={(upgrade) => {
            setTowerUpgrades((prev) => [...prev, upgrade]);
            setSpentTowerPoints((prev) => prev + 1);
          }}
        />
      )}

      {view === "CHARACTER_CREATOR" && (
        <CharacterCreator
          onBack={() => setView("CREATOR_MENU")}
          onSave={handleSaveCharacter}
          maxPoints={totalPoints}
          initialCharacter={customCharacter}
        />
      )}

      {view === "CONQUEST_MENU" && (
        <ConquestMenu
          onBack={handleBackToMenu}
          onSelectDifficulty={(level) => {
            setGameMode("CONQUEST");
            // Set some internal state or level here if needed, e.g., current play level
            setCurrentLevelToPlay(level);
            setView("GAME");
          }}
        />
      )}

      {view === "MODE_SELECT" && (
        <ModeSelection
          onSelectMode={handleModeSelect}
          onBack={handleBackToMenu}
          campaignProgress={campaignProgress}
          hardcoreProgress={hardcoreProgress}
        />
      )}

      {view === "LEVEL_SELECT" && (
        <LevelMap
          mode={gameMode}
          currentLevel={getCurrentProgress()}
          totalLevels={getTotalLevels()}
          onSelectLevel={handleLevelSelect}
          onBack={() => setView("MODE_SELECT")}
          isAutoBattle={isAutoBattle}
          onInstantComplete={handleInstantLevelComplete}
          unlockedUnits={unlockedUnits}
        />
      )}

      {view === "MAP" && (
        <MapCampaign
          onBack={handleBackToMenu}
          onSelectTower={handleMapTowerSelect}
          clearedMapTowers={clearedMapTowers}
          isAutoBattle={isAutoBattle}
          onInstantComplete={handleInstantMapTowerComplete}
        />
      )}

      {view === "GAME" && (
        <GameView
          loadout={loadout}
          onExit={handleGameViewExit}
          onWin={(stats) =>
            handleGameEnd(
              gameMode === "SURVIVAL" ? "survival_end" : "win",
              stats,
            )
          }
          difficultyMultiplier={getDifficulty()}
          level={currentLevelToPlay}
          gameMode={gameMode}
          isSimplyMode={isSimplyMode}
          maxPopulation={isUnlimited ? 140 : 70}
          mapTower={selectedMapTower}
          customCharacter={customCharacter}
          isGoldenMode={isGoldenMode}
          equippedRelics={equippedRelics}
          towerUpgrades={towerUpgrades}
        />
      )}
    </>
  );
};

export default App;
