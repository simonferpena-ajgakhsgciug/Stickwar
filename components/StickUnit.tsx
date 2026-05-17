import React from "react";
import { UnitType } from "../types";
import { UNIT_DATA } from "../constants";

interface StickUnitProps {
  type: UnitType;
  side: "player" | "enemy";
  state: "idle" | "walking" | "attacking" | "mining";
  isFrozen: boolean;
  attackType?: "melee" | "ranged"; // New prop for hybrid units
  nextAttackVariant?: 0 | 1; // For alternating animations (Yokai)
  shadowActive?: boolean; // For Yokai visual effect
  shogunStack?: number; // 0-3 counter for Shogun
  skinColorOverride?: string; // NEW: For Character Creator
  isGoldenMode?: boolean; // NEW: For Golden weapons
  isPreview?: boolean; // NEW: For scaling down in menus
  shieldHp?: number; // Added shieldHp
}

export const StickUnit: React.FC<StickUnitProps> = ({
  type,
  side,
  state,
  isFrozen,
  attackType,
  nextAttackVariant,
  shadowActive,
  shogunStack,
  skinColorOverride,
  isGoldenMode = false,
  isPreview = false,
  shieldHp = 0,
}) => {
  const isPlayer = side === "player";
  const flip = isPlayer ? "scale-x-100" : "-scale-x-100";
  const stats = UNIT_DATA[type];

  // Golden Visual Constant
  const GOLD_COLOR = "#facc15";

  // Dynamic Attack Duration
  // For Musketeer, override duration based on attack type
  let animationDuration = `${stats.attackSpeed}s`;
  if (type === "MUSKETEER") {
    if (attackType === "melee") animationDuration = "1.7s";
    else animationDuration = "3.2s";
  }

  const attackDurationStyle = { animationDuration };

  // --- Animation Logic ---
  // Determine movement style based on unit type
  let movementClass = "animate-walk-standard"; // Default

  switch (type) {
    case "SWORDSMAN":
    case "SAMURAI":
    case "NINJA":
    case "MINION":
    case "YOKAI":
    case "MINI_ZOMBIE":
    case "SHOGUN":
    case "ARTEMIS":
    case "SKELETON":
    case "GLADIUS_ELF":
    case "ASSASSIN":
    case "MAGIC_ARCHER":
    case "HUNTER":
    case "SHADOW":
      movementClass = "animate-run-fast";
      break;
    case "GIANT":
    case "GRAND_ZOMBIE":
    case "ROCK_GOLEM":
    case "ROBOT_1":
    case "ROBOT_2":
      movementClass = "animate-walk-heavy";
      break;
    case "REAPER":
      movementClass = "animate-reaper-glide";
      break;
    case "WIND_MAGE":
    case "AMATERASU":
    case "GHOST":
    case "CONDESS":
    case "SHADOW_MINION":
    case "SHADOW_SOUL":
    case "SERAPHINE_001":
    case "SERAPHINE_002":
    case "SERAPHINE_003":
      movementClass = "animate-hover-legs";
      break;
    case "KNIGHT":
    case "VIKING":
    case "DRAGON_HUNTER":
    case "DRAGON_KILLER":
    case "GRAND_MINER":
    case "MONK":
    case "TANK_ZOMBIE":
    case "BOMBER":
    case "SUICIDE":
    case "NECROMANCER":
    case "EVERSOR_ELF":
    case "GOLEM_MASTER":
    case "MAGIC_WARRIOR":
      movementClass = "animate-walk-march";
      break;
    case "LADY_DAGGER":
    case "TRIGGER_ELF":
    case "POTION_DART":
    case "ELF_WIZARD":
      movementClass = "animate-walk-standard";
      break;
    case "ALCHEMIST":
      movementClass = "animate-walk-march";
      break;
    case "FAST_ZOMBIE":
      movementClass = "animate-zombie-lurch-fast";
      break;
    case "CRAWLER_ZOMBIE":
      movementClass = "animate-crawl";
      break;
    case "ZOMBIE":
      movementClass = "animate-zombie-shamble";
      break;
    default:
      movementClass = "animate-walk-standard";
      break;
  }

  const legAnimClass = state === "walking" ? movementClass : "";

  // Reaper and Wind Mage float, others bob
  let bodyAnimClass = "";
  if (state === "walking") {
    if (type === "REAPER") bodyAnimClass = "animate-reaper-bob";
    else if (
      type === "WIND_MAGE" ||
      type === "AMATERASU" ||
      type === "GHOST" ||
      type === "CONDESS" ||
      type === "SHADOW_MINION" ||
      type === "SHADOW_SOUL" ||
      type.startsWith("SERAPHINE_")
    )
      bodyAnimClass = "animate-float-move";
    else if (type === "CRAWLER_ZOMBIE") bodyAnimClass = "animate-crawl-body";
    else if (type === "FAST_ZOMBIE" || type === "MINI_ZOMBIE")
      bodyAnimClass = "animate-bob-fast";
    else bodyAnimClass = "animate-bob";
  } else if (
    type === "REAPER" ||
    type === "WIND_MAGE" ||
    type === "AMATERASU" ||
    type === "GHOST" ||
    type === "CONDESS" ||
    type === "SHADOW_MINION" ||
    type === "SHADOW_SOUL" ||
    type.startsWith("SERAPHINE_")
  ) {
    // Idle float
    bodyAnimClass = "animate-float-idle";
  }

  // Yokai special attack body lunge
  let extraTransform = "";
  if (type === "YOKAI" && state === "attacking") {
    extraTransform = "animate-yokai-lunge";
  }

  // Determine specific attack animation based on type
  let attackAnim = "";
  if (state === "attacking" || state === "mining") {
    switch (type) {
      case "KNIGHT":
        attackAnim = "animate-spear-thrust";
        break;
      case "MINER":
        attackAnim = "animate-pickaxe";
        break;
      case "GRAND_MINER":
        attackAnim = "animate-drill";
        break;
      case "GIANT":
      case "ROCK_GOLEM":
        attackAnim = "animate-giant-smash";
        break;
      case "ARCHER":
      case "DRAGON_ASSASSIN":
      case "TRIGGER_ELF":
      case "ARTEMIS":
      case "MAGIC_ARCHER":
      case "SERAPHINE_001":
        attackAnim = "animate-bow-shoot";
        break;
      case "WIZARD":
      case "ELF_WIZARD":
        attackAnim = "animate-cast-spell";
        break;
      case "DRAGON_EMPRESS":
        attackAnim = "animate-empress-attack";
        break;
      case "NECROMANCER":
        attackAnim = "animate-cast-spell";
        break;
      case "DRAGON_EMPRESS":
        attackAnim = "animate-empress-attack";
        break;
      case "AMATERASU":
        attackAnim = "animate-pray-cast";
        break;
      case "WIND_MAGE":
        attackAnim = "animate-wind-strike";
        break;
      case "REAPER":
        attackAnim = "animate-reaper-slash";
        break;
      case "CONDESS":
        attackAnim = "animate-condess-claw";
        break;
      case "NINJA":
        attackAnim = "animate-ninja-attack";
        break;
      case "SHOGUN":
        attackAnim = "animate-ninja-attack";
        break;
      case "YOKAI":
        // Alternating attacks
        attackAnim =
          nextAttackVariant === 1
            ? "animate-yokai-slash-right"
            : "animate-yokai-slash-left";
        break;
      case "VIKING":
      case "MONK":
      case "EVERSOR_ELF":
      case "GHOST":
      case "GOLEM_MASTER":
      case "MAGIC_WARRIOR":
      case "SHADOW":
      case "SHADOW_MINION":
      case "SHADOW_SOUL":
      case "SERAPHINE_003":
      case "ROBOT_1":
      case "ROBOT_2":
        attackAnim = "animate-heavy-sword-swing";
        break;
      case "DRAGON_HUNTER":
        attackAnim = "animate-axe-heavy";
        break;
      case "DRAGON_KILLER":
        attackAnim = "animate-sword-slash";
        break;
      case "DRAGON":
      case "BIG_DRAGON":
      case "SMALL_DRAGON":
        attackAnim = "animate-dragon-bite";
        break;
      case "LADY_DAGGER":
        attackAnim = "animate-dagger-throw";
        break;
      case "ASSASSIN":
        attackAnim = "animate-assassin-strike";
        break;
      case "POTION_DART":
        attackAnim = "animate-bow-shoot"; // Reusing shoot animation for blowdart recoil
        break;
      case "ALCHEMIST":
        attackAnim = "animate-dagger-throw"; // Throws potion
        break;
      case "BOMBER":
        attackAnim = "animate-bomb-throw";
        break;
      case "HUNTER":
        attackAnim = "animate-sword-slash";
        break;
      case "MUSKETEER":
        attackAnim =
          attackType === "melee"
            ? "animate-rapier-stab"
            : "animate-musket-shoot";
        break;
      case "ZOMBIE":
      case "FAST_ZOMBIE":
      case "GRAND_ZOMBIE":
      case "MINI_ZOMBIE":
      case "TANK_ZOMBIE":
      case "CRAWLER_ZOMBIE":
        attackAnim = "animate-zombie-bite";
        break;
      case "GOBLIN":
        attackAnim = "animate-rapier-stab";
        break;
      default:
        attackAnim = "animate-sword-slash";
        break; // Swordsman, Samurai, Minion, Skeleton, Gladius
    }
  }

  const colorFilter = isFrozen ? "sepia(1) hue-rotate(180deg) saturate(2)" : "";

  // --- Visual Configuration ---
  const isZombie = type.includes("ZOMBIE");
  const isElf = type.includes("ELF");

  // Skin Color
  let skinColor = isPlayer ? "black" : "#ef4444";
  if (isZombie) skinColor = "#84cc16";
  if (isElf) skinColor = "#60a5fa"; // Blue Elves
  if (type === "SHADOW") skinColor = "#374151"; // Dark Grey for Shadow

  // OVERRIDE FOR CHARACTER CREATOR
  if (skinColorOverride) skinColor = skinColorOverride;

  // CONDESS Specific Skin (Very Pale)
  if (type === "CONDESS" && !skinColorOverride) skinColor = "#e5e7eb"; // cool gray 200

  const skeletonColor = "#f3f4f6"; // Bone white

  // Scale Logic
  let scale = 1;
  let translateY = 0;

  // Elves are taller/longer
  if (isElf) {
    scale = 1.1; // Base scale increase for all elves
  }

  switch (type) {
    case "KNIGHT":
      scale = 1.2;
      break;
    case "GRAND_MINER":
      scale = 1.15; // Slightly bulky
      break;
    case "GIANT":
      scale = 2.6; // Much bigger
      translateY = -15;
      break;
    case "ROCK_GOLEM":
      scale = 2.4; // Big
      translateY = -12;
      break;
    case "GOLEM_MASTER":
      scale = 1.1;
      break;
    case "VIKING":
    case "DRAGON_ASSASSIN":
      scale = 1.15;
      break;
    case "DRAGON_HUNTER":
      scale = 1.25;
      break;
    case "DRAGON_KILLER":
      scale = 1.15;
      break;
    case "NINJA":
    case "SHOGUN":
    case "ARTEMIS":
    case "MAGIC_ARCHER":
    case "SKELETON":
    case "SHADOW":
      scale = 1.0;
      break;
    case "GOBLIN":
      scale = 0.65;
      break;
    case "YOKAI":
      scale = 1.15;
      break;
    case "WIND_MAGE":
      translateY = -12; // Levitating higher
      scale = 1.1;
      break;
    case "AMATERASU":
      translateY = -12; // Levitating higher
      scale = 1.1;
      break;
    case "REAPER":
      scale = 1.35;
      translateY = -10; // Levitating
      break;
    case "CONDESS":
      scale = 1.25;
      translateY = -8; // Levitating slightly
      break;
    case "GHOST":
    case "SHADOW_MINION":
    case "SHADOW_SOUL":
      translateY = -8;
      scale = 1.1;
      break;
    case "NECROMANCER":
      scale = 1.1;
      break;
    case "MONK":
      scale = 1.1;
      break;
    case "ASSASSIN":
      scale = 1.05;
      break;
    case "HUNTER":
      scale = 1.1; // Slightly imposing
      break;
    case "MAGIC_WARRIOR":
      scale = 1.15;
      break;
    // Zombie Scales
    case "GRAND_ZOMBIE":
      scale = 2.8; // Massive
      translateY = -18;
      break;
    case "FAST_ZOMBIE":
      scale = 1.15; // Taller
      break;
    case "MINI_ZOMBIE":
      scale = 0.65; // Small but proportionate stickman
      translateY = 25; // Adjusted to stay on ground
      break;
    case "TANK_ZOMBIE":
      scale = 1.4; // Wide
      translateY = -5;
      break;
    case "CRAWLER_ZOMBIE":
      scale = 1.0;
      translateY = 20;
      break;
    // Elf Specific Scales (additive to base if handled or just override)
    case "TRIGGER_ELF":
    case "GLADIUS_ELF":
      scale = 1.15; // Taller than standard
      break;
    case "EVERSOR_ELF":
      scale = 1.25; // Very tall
      break;
    default:
      if (!isElf) scale = 1;
      break;
  }

  // Common body parts components
  const Head = ({
    color = skinColor,
    r = 8,
  }: {
    color?: string;
    r?: number;
  }) => <circle cx="50" cy="30" r={r} fill={color} />;
  const Body = ({
    color = skinColor,
    width = 4,
  }: {
    color?: string;
    width?: number;
  }) => (
    <line
      x1="50"
      y1="38"
      x2="50"
      y2="70"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
    />
  );

  // Enhanced Legs Component
  const Legs = ({
    color = skinColor,
    width = 4,
  }: {
    color?: string;
    width?: number;
  }) => (
    <g className={legAnimClass}>
      <line
        x1="50"
        y1="70"
        x2="35"
        y2="95"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        className="leg-l"
      />
      <line
        x1="50"
        y1="70"
        x2="65"
        y2="95"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        className="leg-r"
      />
    </g>
  );

  let finalScale = scale;
  let finalTranslateY = translateY;

  if (isPreview) {
      if (scale > 1) {
          finalScale = 1; // Fit giants comfortably
          finalTranslateY = 0;
      }
      // Dragons are still naturally quite wide, decrease further
      if (type.includes("DRAGON")) {
          finalScale = 0.5;
          finalTranslateY = 25; 
      }
  }

  return (
    <div
      className={`w-24 h-24 relative ${flip}`}
      style={{
        filter: colorFilter,
        transform: `${flip} scale(${finalScale}) translateY(${finalTranslateY}px)`,
        transformOrigin: "bottom center",
      }}
    >
      <svg
        viewBox="0 0 100 100"
        className={`w-full h-full overflow-visible ${bodyAnimClass} ${extraTransform}`}
      >
        {/* --- UNIT SPECIFIC RENDERING --- */}

        {/* SHADOW */}
        {type === "SHADOW" && (
          <g>
            <Legs />
            <Body />
            {/* Dark cloak effect */}
            <path
              d="M40,38 Q30,60 25,80 L75,80 Q70,60 60,38"
              fill="#1f2937"
              opacity="0.6"
            />
            <Head />
            {/* Glowing white eyes */}
            <circle
              cx="46"
              cy="28"
              r="1.5"
              fill="white"
              className="animate-pulse"
            />
            <circle
              cx="54"
              cy="28"
              r="1.5"
              fill="white"
              className="animate-pulse"
            />

            {/* Curved Long Sword */}
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="45"
                x2="65"
                y2="50"
                stroke={skinColor}
                strokeWidth="3"
              />
              <g transform="translate(65, 50) rotate(-30)">
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-5"
                  stroke="#1f2937"
                  strokeWidth="2"
                />
                {/* Long Curved Blade */}
                <path
                  d="M0,-5 Q-10,-25 0,-60 L 5,-60 Q-5,-25 5,-5 Z"
                  fill="#9ca3af"
                  stroke="#4b5563"
                  strokeWidth="1"
                />
              </g>
            </g>
          </g>
        )}

        {/* ROBOTS */}
        {(type === "ROBOT_1" || type === "ROBOT_2") && (
          <g>
            <Legs color="#9ca3af" />
            {/* Metallic Square Body */}
            <path
              d="M35,38 L65,38 L65,75 L35,75 Z"
              fill="#6b7280"
              stroke="#4b5563"
              strokeWidth="2"
            />

            <Head color="#9ca3af" />

            {/* Glowing Red Eyes */}
            <circle
              cx="46"
              cy="28"
              r="2"
              fill="#ef4444"
              className="animate-pulse"
            />
            <circle
              cx="54"
              cy="28"
              r="2"
              fill="#ef4444"
              className="animate-pulse"
            />

            {/* Arms and Attack */}
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
            >
              {/* Metallic Arms */}
              <path
                d="M40,45 Q20,30 25,20"
                stroke="#9ca3af"
                strokeWidth="3"
                fill="none"
              />
              <path
                d="M60,45 Q80,30 75,20"
                stroke="#9ca3af"
                strokeWidth="3"
                fill="none"
              />
              <circle cx="25" cy="20" r="4" fill="#4b5563" />
              <circle cx="75" cy="20" r="4" fill="#4b5563" />
            </g>
          </g>
        )}

        {/* SHADOW MINION / SHADOW SOUL */}
        {(type === "SHADOW_MINION" || type === "SHADOW_SOUL") && (
          <g>
            <g className="animate-float-idle">
              {/* Spectral Tail */}
              <path
                d="M35,70 Q50,90 65,70 L65,75 Q50,95 35,75 Z"
                fill="#1f2937"
                opacity="0.5"
              />

              {/* Dark Body */}
              <path d="M35,40 L65,40 L60,75 L40,75 Z" fill="#111827" />

              <Head color="#1f2937" />

              {/* Spectral Glow Eyes - Red for Soul, White for Minion */}
              <circle
                cx="46"
                cy="28"
                r="1.5"
                fill={type === "SHADOW_SOUL" ? "#ef4444" : "white"}
              />
              <circle
                cx="54"
                cy="28"
                r="1.5"
                fill={type === "SHADOW_SOUL" ? "#ef4444" : "white"}
              />

              {/* Arms reaching */}
              <g
                className={attackAnim}
                style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
              >
                <path
                  d="M35,45 Q20,30 25,20"
                  stroke="#1f2937"
                  strokeWidth="3"
                  fill="none"
                />
                <path
                  d="M65,45 Q80,30 75,20"
                  stroke="#1f2937"
                  strokeWidth="3"
                  fill="none"
                />
              </g>
            </g>
          </g>
        )}

        {/* MAGIC WARRIOR (New) */}
        {type === "MAGIC_WARRIOR" && (
          <g>
            <Legs />
            <Body />
            {/* Magic Cape */}
            <path
              d="M40,38 L30,85 L70,85 L60,38"
              fill="#7e22ce"
              opacity="0.8"
            />
            <Head />
            {/* Purple Glow Eyes */}
            <circle
              cx="47"
              cy="28"
              r="1.5"
              fill="#d8b4fe"
              className="animate-pulse"
            />
            <circle
              cx="53"
              cy="28"
              r="1.5"
              fill="#d8b4fe"
              className="animate-pulse"
            />
            {/* Helmet Decoration */}
            <path
              d="M42,20 L50,12 L58,20"
              stroke="#a855f7"
              strokeWidth="2"
              fill="none"
            />

            {/* Magical Sword */}
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="45"
                x2="70"
                y2="55"
                stroke={skinColor}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <g transform="translate(70, 55) rotate(-45)">
                {/* Blade */}
                <path
                  d="M-5,0 L5,0 L3,-40 L0,-50 L-3,-40 Z"
                  fill="#6b21a8"
                  stroke="#a855f7"
                  strokeWidth="1"
                />
                {/* Glow on sword */}
                <path
                  d="M0,0 L0,-45"
                  stroke="#d8b4fe"
                  strokeWidth="1"
                  className="animate-pulse"
                />
                {/* Guard */}
                <line
                  x1="-10"
                  y1="0"
                  x2="10"
                  y2="0"
                  stroke="#a855f7"
                  strokeWidth="3"
                />
              </g>
            </g>
          </g>
        )}

        {/* CONDESS (New) */}
        {type === "CONDESS" && (
          <g>
            <Legs />
            {/* Flowing dark dress/robes */}
            <path
              d="M40,38 Q30,60 25,90 L75,90 Q70,60 60,38"
              fill="#18181b"
            />{" "}
            {/* Zinc-900 */}
            <path d="M25,90 L75,90" stroke="#7f1d1d" strokeWidth="2" />{" "}
            {/* Red Hem */}
            {/* High Collar */}
            <path
              d="M40,35 L30,20 L35,20 L45,35"
              fill="#450a0a"
              stroke="#7f1d1d"
              strokeWidth="1"
            />
            <path
              d="M60,35 L70,20 L65,20 L55,35"
              fill="#450a0a"
              stroke="#7f1d1d"
              strokeWidth="1"
            />
            <Body />
            <Head />
            {/* Red Eyes */}
            <circle cx="47" cy="29" r="1" fill="#dc2626" />
            <circle cx="53" cy="29" r="1" fill="#dc2626" />
            {/* Small Crown/Tiara */}
            <path
              d="M44,24 L46,20 L50,22 L54,20 L56,24"
              stroke="#fbbf24"
              fill="none"
              strokeWidth="1"
            />
            {/* Claw / Blood Attack Hand */}
            <g
              className={attackAnim}
              style={{ transformOrigin: "55px 40px", ...attackDurationStyle }}
            >
              <line
                x1="55"
                y1="40"
                x2="70"
                y2="45"
                stroke={skinColor}
                strokeWidth="3"
              />
              <g transform="translate(70, 45)">
                {/* Claws */}
                <path
                  d="M0,0 L5,-2 M0,0 L6,1 M0,0 L5,4"
                  stroke="#7f1d1d"
                  strokeWidth="1.5"
                />
                <path
                  d="M0,0 L8,1"
                  stroke="#dc2626"
                  strokeWidth="1"
                  opacity={state === "attacking" ? 1 : 0}
                />
              </g>
            </g>
          </g>
        )}

        {/* HUNTER (New) */}
        {type === "HUNTER" && (
          <g>
            <Legs />
            <Body />
            {/* Dark Armor/Cloak details */}
            <path d="M40,38 L60,38 L62,50 L38,50 Z" fill="#1f2937" />
            <Head />
            {/* Hood or Mask */}
            <path
              d="M40,20 Q50,15 60,20 L62,35 L50,40 L38,35 Z"
              fill="#1f2937"
            />
            <circle
              cx="46"
              cy="28"
              r="1.5"
              fill="#dc2626"
              className="animate-pulse"
            />
            <circle
              cx="54"
              cy="28"
              r="1.5"
              fill="#dc2626"
              className="animate-pulse"
            />

            {/* Unique Serrated Blade (Based on image) */}
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="45"
                x2="70"
                y2="55"
                stroke={skinColor}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <g transform="translate(70, 55) rotate(-45)">
                {/* Handle */}
                <path d="M-5,0 L5,0 L5,-15 L-5,-15 Z" fill="#171717" />
                <circle cx="0" cy="-10" r="2" fill="#991b1b" />
                <circle cx="0" cy="-5" r="2" fill="#991b1b" />
                {/* Blade */}
                <path
                  d="
                            M -5,0
                            Q -10,20 0,45
                            Q 10,20 5,0
                            Z
                        "
                  fill="#374151"
                  stroke="#9ca3af"
                  strokeWidth="1"
                />
                {/* Serrated/Red Spine */}
                <path
                  d="M0,0 Q-3,20 0,40"
                  fill="none"
                  stroke="#991b1b"
                  strokeWidth="1.5"
                />
                <path
                  d="M-5,10 L0,12 M-6,20 L0,22 M-4,30 L0,32"
                  stroke="#9ca3af"
                  strokeWidth="1"
                />
              </g>
            </g>
          </g>
        )}

        {/* MAGIC ARCHER */}
        {type === "MAGIC_ARCHER" && (
          <g>
            <Legs />
            {/* Purple Cape */}
            <path d="M42,38 Q30,60 25,85 L75,85 Q70,60 58,38" fill="#7e22ce" />
            <Body />
            <Head />
            {/* Glowing Eyes */}
            <circle
              cx="47"
              cy="28"
              r="1.5"
              fill="#d8b4fe"
              className="animate-pulse"
            />
            <circle
              cx="53"
              cy="28"
              r="1.5"
              fill="#d8b4fe"
              className="animate-pulse"
            />

            {/* Purple Hood */}
            <path
              d="M40,20 Q50,15 60,20 L62,35 L38,35 Z"
              fill="#6b21a8"
              opacity="0.8"
            />

            {/* Bright Purple Bow */}
            <g className={attackAnim} style={attackDurationStyle}>
              <line
                x1="50"
                y1="40"
                x2="70"
                y2="40"
                stroke={skinColor}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M66,15 Q80,40 66,65"
                fill="none"
                stroke="#d8b4fe"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <polyline
                points="66,15 58,40 66,65"
                fill="none"
                stroke="#e9d5ff"
                strokeWidth="1"
                className="bow-string"
              />
              <line
                x1="55"
                y1="40"
                x2="90"
                y2="40"
                stroke="#a855f7"
                strokeWidth="2"
              />
              {/* Glowing Arrow Tip */}
              <path
                d="M90,40 L85,37 L85,43 Z"
                fill="#d8b4fe"
                className="animate-pulse"
              />
            </g>
          </g>
        )}

        {/* POTION DART */}
        {type === "POTION_DART" && (
          <g>
            <Legs />
            <Body />
            {/* Mask: Wooden Tribal Look */}
            <path
              d="M40,20 L60,20 L62,35 L58,40 L42,40 L38,35 Z"
              fill="#a16207"
              stroke="#713f12"
              strokeWidth="1"
            />
            {/* Mask Eyes (Purple/Green glowing) */}
            <circle
              cx="45"
              cy="28"
              r="2.5"
              fill="#a855f7"
              className="animate-pulse"
            />
            <circle
              cx="55"
              cy="28"
              r="2.5"
              fill="#a855f7"
              className="animate-pulse"
            />
            {/* Feathers */}
            <path
              d="M40,20 Q30,10 35,5"
              stroke="#22c55e"
              strokeWidth="3"
              fill="none"
            />
            <path
              d="M60,20 Q70,10 65,5"
              stroke="#a855f7"
              strokeWidth="3"
              fill="none"
            />

            {/* Blowdart Gun */}
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 35px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="35"
                x2="75"
                y2="35"
                stroke="#78350f"
                strokeWidth="3"
              />
              <line
                x1="50"
                y1="35"
                x2="75"
                y2="35"
                stroke="#a855f7"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              {/* Hands */}
              <circle cx="60" cy="35" r="2" fill={skinColor} />
            </g>
          </g>
        )}

        {/* ALCHEMIST */}
        {type === "ALCHEMIST" && (
          <g>
            <Legs />
            {/* Robe */}
            <path d="M50,35 L35,80 L65,80 Z" fill="#6b21a8" />
            <path d="M35,80 L65,80" stroke="#d8b4fe" strokeWidth="2" />
            <Body />
            <Head />
            {/* Hood */}
            <path d="M42,20 Q50,10 58,20 L60,35 L40,35 Z" fill="#581c87" />

            {/* Holding Potion */}
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 40px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="40"
                x2="70"
                y2="35"
                stroke={skinColor}
                strokeWidth="3"
              />
              <g transform="translate(70, 35)">
                <path
                  d="M-3,0 L3,0 L5,8 L-5,8 Z"
                  fill="#a855f7"
                  stroke="white"
                  strokeWidth="0.5"
                />
                <rect x="-1" y="-3" width="2" height="3" fill="white" />
                <circle
                  cx="0"
                  cy="4"
                  r="1.5"
                  fill="white"
                  opacity="0.5"
                  className="animate-pulse"
                />
              </g>
            </g>
          </g>
        )}

        {/* ASSASSIN */}
        {type === "ASSASSIN" && (
          <g>
            <Legs />
            <Body />
            {/* Hood/Cloak - Darker, more ninja-like */}
            <path
              d="M40,20 Q50,12 60,20 L64,35 L50,42 L36,35 Z"
              fill="#0f172a"
            />
            <path
              d="M42,35 L50,40 L58,35"
              stroke="#334155"
              strokeWidth="1"
              fill="none"
            />
            <Head />

            {/* Dual Weapons (Ornate Curved Daggers) */}
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
            >
              {/* Left Weapon */}
              <g transform="translate(25, 45) rotate(30) scale(-1, 1)">
                {/* Handle */}
                <path d="M-2,0 L-2,10 L2,10 L2,0 Z" fill="#5D4037" />
                <circle cx="0" cy="11" r="2" fill="#5D4037" />
                {/* Guard */}
                <path d="M-4,0 L4,0 L4,-2 L-4,-2 Z" fill="#8D6E63" />
                {/* Blade */}
                <path
                  d="M0,-2 Q-8,-10 -2,-25 Q4,-10 0,-2 Z"
                  fill="#CFD8DC"
                  stroke="#90A4AE"
                  strokeWidth="0.5"
                />
                <path
                  d="M0,-5 Q-4,-10 0,-20"
                  fill="none"
                  stroke="#B0BEC5"
                  strokeWidth="0.5"
                />
              </g>
              {/* Right Weapon */}
              <g transform="translate(75, 45) rotate(-30)">
                {/* Handle */}
                <path d="M-2,0 L-2,10 L2,10 L2,0 Z" fill="#5D4037" />
                <circle cx="0" cy="11" r="2" fill="#5D4037" />
                {/* Guard */}
                <path d="M-4,0 L4,0 L4,-2 L-4,-2 Z" fill="#8D6E63" />
                {/* Blade */}
                <path
                  d="M0,-2 Q-8,-10 -2,-25 Q4,-10 0,-2 Z"
                  fill="#CFD8DC"
                  stroke="#90A4AE"
                  strokeWidth="0.5"
                />
                <path
                  d="M0,-5 Q-4,-10 0,-20"
                  fill="none"
                  stroke="#B0BEC5"
                  strokeWidth="0.5"
                />
              </g>
              {/* Arms */}
              <line
                x1="50"
                y1="40"
                x2="30"
                y2="45"
                stroke={skinColor}
                strokeWidth="3"
              />
              <line
                x1="50"
                y1="40"
                x2="70"
                y2="45"
                stroke={skinColor}
                strokeWidth="3"
              />
            </g>
          </g>
        )}

        {/* GHOST */}
        {type === "GHOST" && (
          <g>
            <g className="animate-float-idle">
              {/* Spectral Tail instead of legs */}
              <path
                d="M35,70 Q50,90 65,70 L65,75 Q50,95 35,75 Z"
                fill="#22d3ee"
                opacity="0.3"
              />

              {/* Armor Body */}
              <path d="M35,40 L65,40 L60,75 L40,75 Z" fill="#0e7490" />
              <path d="M35,40 L65,40" stroke="#22d3ee" strokeWidth="1" />

              <Head color="#cffafe" />

              {/* Spectral Glow Eyes */}
              <circle cx="46" cy="28" r="1.5" fill="#0891b2" />
              <circle cx="54" cy="28" r="1.5" fill="#0891b2" />

              {/* Weapon (Spectral Greatsword) */}
              <g
                className={attackAnim}
                style={{ transformOrigin: "55px 45px", ...attackDurationStyle }}
              >
                <line
                  x1="55"
                  y1="45"
                  x2="75"
                  y2="55"
                  stroke="#22d3ee"
                  strokeWidth="3"
                />
                <g transform="translate(75, 55) rotate(-45)">
                  <path
                    d="M0,10 L0,-40 L-5,-50 L-10,-40 L-10,10 Z"
                    fill="#a5f3fc"
                    opacity="0.6"
                    stroke="#22d3ee"
                    strokeWidth="1"
                  />
                  <line
                    x1="-5"
                    y1="10"
                    x2="-5"
                    y2="-45"
                    stroke="white"
                    strokeWidth="1"
                    opacity="0.8"
                  />
                </g>
              </g>
            </g>
          </g>
        )}

        {/* --- ELF EVENT UNITS --- */}

        {/* GLADIUS ELF (Double Sword) */}
        {type === "GLADIUS_ELF" && (
          <g>
            <Legs />
            <Body />
            <Head />
            {/* Double Sword Weapon */}
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="45"
                x2="65"
                y2="50"
                stroke={skinColor}
                strokeWidth="3"
              />
              <g transform="translate(65, 50) rotate(-45)">
                {/* Central Grip */}
                <rect x="-2" y="-5" width="4" height="10" fill="#78350f" />
                {/* Top Blade */}
                <path
                  d="M0,-5 Q-5,-20 0,-40 Q5,-20 0,-5"
                  fill="#e2e8f0"
                  stroke="#94a3b8"
                  strokeWidth="1"
                />
                {/* Bottom Blade */}
                <path
                  d="M0,5 Q-5,20 0,40 Q5,20 0,5"
                  fill="#e2e8f0"
                  stroke="#94a3b8"
                  strokeWidth="1"
                />
                {/* Decoration */}
                <circle cx="0" cy="0" r="2" fill="#2563eb" />
              </g>
            </g>
          </g>
        )}

        {/* TRIGGER ELF (Giant Bow) */}
        {type === "TRIGGER_ELF" && (
          <g>
            <Legs />
            <Body />
            <Head />
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 40px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="40"
                x2="65"
                y2="40"
                stroke={skinColor}
                strokeWidth="3"
              />
              <g transform="translate(65, 40)">
                {/* Giant Bow Body */}
                <path
                  d="M0,-45 Q20,0 0,45"
                  fill="none"
                  stroke="#5c4033"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Bow String */}
                <path
                  d="M0,-45 L-5,0 L0,45"
                  fill="none"
                  stroke="#fefce8"
                  strokeWidth="1"
                  className="bow-string"
                />
                {/* Arrow */}
                <line
                  x1="-5"
                  y1="0"
                  x2="20"
                  y2="0"
                  stroke="#334155"
                  strokeWidth="2"
                />
                <path d="M20,0 L15,-3 L15,3 Z" fill="#94a3b8" />
              </g>
            </g>
          </g>
        )}

        {/* EVERSOR ELF (Long Glaive/Axe) */}
        {type === "EVERSOR_ELF" && (
          <g>
            <Legs />
            <Body />
            <Head />
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="45"
                x2="70"
                y2="55"
                stroke={skinColor}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <g transform="translate(70, 55) rotate(-60)">
                {/* Extremely Long Handle */}
                <line
                  x1="0"
                  y1="20"
                  x2="0"
                  y2="-70"
                  stroke="#3f2c22"
                  strokeWidth="3"
                />
                {/* Glaive Head */}
                <g transform="translate(0, -70)">
                  <path
                    d="M-2,0 L-5,-20 Q0,-40 10,-25 Z"
                    fill="#cbd5e1"
                    stroke="#64748b"
                    strokeWidth="1"
                  />
                  <path d="M2,0 L15,-5 L10,-25" fill="#94a3b8" />
                  <circle cx="0" cy="0" r="3" fill="#1e3a8a" />
                </g>
                {/* Decorative wraps */}
                <line
                  x1="-2"
                  y1="-50"
                  x2="2"
                  y2="-48"
                  stroke="#fcd34d"
                  strokeWidth="2"
                />
                <line
                  x1="-2"
                  y1="-45"
                  x2="2"
                  y2="-43"
                  stroke="#fcd34d"
                  strokeWidth="2"
                />
              </g>
            </g>
          </g>
        )}

        {/* --- GOLEM DESTRUCTION UNITS --- */}

        {/* GOLEM MASTER (Warrior with Hammer) */}
        {type === "GOLEM_MASTER" && (
          <g>
            <Legs />
            <Body />
            {/* Shoulder Pad */}
            <path d="M40,38 L60,38 L62,45 L38,45 Z" fill="#44403c" />
            <Head />
            {/* Helmet Horns */}
            <path
              d="M44,25 L40,15 L45,22"
              stroke="#52525b"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M56,25 L60,15 L55,22"
              stroke="#52525b"
              strokeWidth="2"
              fill="none"
            />

            {/* Heavy Hammer */}
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="45"
                x2="70"
                y2="55"
                stroke={skinColor}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <g transform="translate(70, 55) rotate(-60)">
                {/* Handle */}
                <line
                  x1="0"
                  y1="10"
                  x2="0"
                  y2="-40"
                  stroke="#3f2c22"
                  strokeWidth="3"
                />
                {/* Hammer Head */}
                <rect
                  x="-8"
                  y="-45"
                  width="16"
                  height="25"
                  fill="#44403c"
                  stroke="#1c1917"
                  strokeWidth="2"
                />
                <path
                  d="M-8,-40 L8,-40 M-8,-25 L8,-25"
                  stroke="#78716c"
                  strokeWidth="1"
                />
                {/* Spikes on Hammer */}
                <path
                  d="M8,-35 L12,-35 M8,-30 L12,-30"
                  stroke="#78716c"
                  strokeWidth="2"
                />
              </g>
            </g>
          </g>
        )}

        {/* ROCK GOLEM */}
        {type === "ROCK_GOLEM" && (
          <g>
            {/* Heavy Stone Legs */}
            <g className={legAnimClass}>
              <line
                x1="50"
                y1="65"
                x2="35"
                y2="95"
                stroke="#57534e"
                strokeWidth="12"
                strokeLinecap="round"
                className="leg-l"
              />
              <line
                x1="50"
                y1="65"
                x2="65"
                y2="95"
                stroke="#57534e"
                strokeWidth="12"
                strokeLinecap="round"
                className="leg-r"
              />
            </g>
            {/* Massive Stone Body */}
            <path
              d="M50,75 C70,55 30,30 50,25"
              fill="none"
              stroke="#78716c"
              strokeWidth="20"
              strokeLinecap="round"
            />
            {/* Head sunk into body */}
            <circle cx="55" cy="28" r="8" fill="#57534e" />
            <rect x="52" y="26" width="6" height="2" fill="#a8a29e" />{" "}
            {/* Eyes */}
            {/* Moss/Cracks */}
            <path
              d="M45,40 L55,45 L50,55"
              fill="none"
              stroke="#292524"
              strokeWidth="1"
            />
            <circle cx="40" cy="35" r="2" fill="#4ade80" opacity="0.6" />{" "}
            {/* Moss */}
            {/* Arms */}
            <g
              className={attackAnim}
              style={{ transformOrigin: "55px 35px", ...attackDurationStyle }}
            >
              <path
                d="M55,35 Q30,50 40,75"
                fill="none"
                stroke="#57534e"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <circle cx="40" cy="75" r="10" fill="#44403c" />
            </g>
          </g>
        )}

        {/* --- NECROMANCER --- */}
        {type === "NECROMANCER" && (
          <g>
            <Legs />
            {/* Dark Robe */}
            <path d="M50,38 L30,90 L70,90 Z" fill="#171717" />
            <path d="M40,90 L60,90" stroke="#fbbf24" strokeWidth="2" />
            <path
              d="M40,38 L30,90 M60,38 L70,90"
              stroke="#facc15"
              strokeWidth="1"
              opacity="0.5"
            />

            {/* Inner Purple Garment */}
            <path d="M45,90 L55,90 L50,40 Z" fill="#581c87" />

            <Head />
            {/* Hood */}
            <path
              d="M42,20 Q50,10 58,20 L60,35 L55,40 L45,40 L40,35 Z"
              fill="#171717"
            />
            <path
              d="M42,20 Q50,35 58,20"
              stroke="#fbbf24"
              strokeWidth="1"
              fill="none"
            />

            {/* Staff */}
            <g className={attackAnim} style={attackDurationStyle}>
              <line
                x1="55"
                y1="50"
                x2="75"
                y2="45"
                stroke={skinColor}
                strokeWidth="3"
              />
              <line
                x1="75"
                y1="20"
                x2="75"
                y2="85"
                stroke="#713f12"
                strokeWidth="2"
              />
              {/* Staff Head */}
              <path
                d="M70,15 L75,25 L80,15"
                stroke="#d4d4d8"
                strokeWidth="2"
                fill="none"
              />
              <path d="M75,15 L75,10" stroke="#d4d4d8" strokeWidth="2" />
              <circle
                cx="75"
                cy="12"
                r="4"
                fill="#a855f7"
                className="animate-pulse"
              />
              <circle
                cx="75"
                cy="12"
                r="6"
                stroke="#a855f7"
                strokeWidth="1"
                fill="none"
                opacity="0.5"
              />
            </g>
          </g>
        )}

        {/* --- GOBLIN --- */}
        {(type === "GOBLIN" || type === "GOBLINS") && (
          <g>
            <Legs width={6} color="#15803d" /> {/* Thick green legs */}
            <Body width={6} color="#15803d" /> {/* Thick green body */}
            <Head color="#15803d" r={12} /> {/* Big head */}
            
            {/* Loincloth */}
            <path d="M 45 55 L 55 55 L 50 65 Z" fill="#78350f" />

            {/* Arms and Dagger */}
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="45"
                x2="65"
                y2="50"
                stroke="#15803d"
                strokeWidth="5"
              />
              <g transform="translate(65, 50) rotate(-15)">
                 {/* Triangular Dagger */}
                 <path d="M 0 -3 L 15 0 L 0 3 Z" fill="#9ca3af" />
                 {/* Handle */}
                 <line x1="-2" y1="-5" x2="-2" y2="5" stroke="#78350f" strokeWidth="2" />
              </g>
            </g>
          </g>
        )}

        {/* --- SKELETON --- */}
        {type === "SKELETON" && (
          <g>
            <Legs color={skeletonColor} width={3} />
            <Body color={skeletonColor} width={3} />
            {/* Ribs */}
            <line
              x1="45"
              y1="45"
              x2="55"
              y2="45"
              stroke={skeletonColor}
              strokeWidth="2"
            />
            <line
              x1="46"
              y1="52"
              x2="54"
              y2="52"
              stroke={skeletonColor}
              strokeWidth="2"
            />
            <line
              x1="47"
              y1="59"
              x2="53"
              y2="59"
              stroke={skeletonColor}
              strokeWidth="2"
            />

            {/* Skull Head */}
            <circle cx="50" cy="28" r="7" fill={skeletonColor} />
            <circle cx="47" cy="27" r="1.5" fill="black" />
            <circle cx="53" cy="27" r="1.5" fill="black" />
            <line
              x1="48"
              y1="32"
              x2="52"
              y2="32"
              stroke="black"
              strokeWidth="1"
            />

            {/* Sword */}
            <g
              className={attackAnim}
              style={{ transformOrigin: "45px 40px", ...attackDurationStyle }}
            >
              <line
                x1="45"
                y1="40"
                x2="65"
                y2="55"
                stroke={skeletonColor}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <g transform="translate(65, 55) rotate(-45)">
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-35"
                  stroke="#9ca3af"
                  strokeWidth="2"
                />
                <line
                  x1="-4"
                  y1="-5"
                  x2="4"
                  y2="-5"
                  stroke="#4b5563"
                  strokeWidth="2"
                />
              </g>
            </g>
          </g>
        )}

        {/* 1. GIANT: Redesigned - Bulkier, Rock Club */}
        {type === "GIANT" && (
          <g>
            {/* Heavy Legs */}
            <g className={legAnimClass}>
              <line
                x1="50"
                y1="65"
                x2="30"
                y2="95"
                stroke={skinColor}
                strokeWidth="9"
                strokeLinecap="round"
                className="leg-l"
              />
              <line
                x1="50"
                y1="65"
                x2="70"
                y2="95"
                stroke={skinColor}
                strokeWidth="9"
                strokeLinecap="round"
                className="leg-r"
              />
            </g>
            {/* Loincloth */}
            <path d="M40,65 L60,65 L50,85 Z" fill="#57534e" />

            {/* Hunchback Body */}
            <path
              d="M50,65 C50,55 40,40 50,30"
              fill="none"
              stroke={skinColor}
              strokeWidth="12"
              strokeLinecap="round"
            />

            {/* Head (Lower due to hunch) */}
            <circle cx="55" cy="28" r="10" fill={skinColor} />

            {/* Massive Arm & Club */}
            <g
              className={attackAnim}
              style={{ transformOrigin: "55px 35px", ...attackDurationStyle }}
            >
              {/* Arm */}
              <path
                d="M55,35 Q70,40 80,30"
                fill="none"
                stroke={skinColor}
                strokeWidth="8"
                strokeLinecap="round"
              />

              {/* The Club (Rock on a stick) */}
              <g transform="translate(80, 30) rotate(-20)">
                {/* Handle */}
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-30"
                  stroke={isPlayer && isGoldenMode ? GOLD_COLOR : "#78350f"}
                  strokeWidth="6"
                />
                {/* Rope binding */}
                <line
                  x1="-2"
                  y1="-25"
                  x2="2"
                  y2="-23"
                  stroke="#d4d4d8"
                  strokeWidth="2"
                />
                <line
                  x1="-2"
                  y1="-22"
                  x2="2"
                  y2="-20"
                  stroke="#d4d4d8"
                  strokeWidth="2"
                />
                {/* The Rock */}
                <path
                  d="M-10,-30 L10,-25 L15,-50 L0,-60 L-15,-50 Z"
                  fill={isPlayer && isGoldenMode ? GOLD_COLOR : "#44403c"}
                  stroke={isPlayer && isGoldenMode ? "#d97706" : "#292524"}
                  strokeWidth="2"
                />
                <path
                  d="M-5,-40 L5,-45"
                  stroke="#78716c"
                  strokeWidth="2"
                  opacity="0.5"
                />
              </g>
            </g>

            {/* Front Arm (smaller) */}
            <path
              d="M55,40 Q40,50 45,60"
              fill="none"
              stroke={skinColor}
              strokeWidth="7"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* --- ZOMBIE TYPES --- */}
        {type === "GRAND_ZOMBIE" && (
          <g>
            <g className={legAnimClass}>
              <line
                x1="50"
                y1="65"
                x2="35"
                y2="95"
                stroke="#14532d"
                strokeWidth="10"
                strokeLinecap="round"
                className="leg-l"
              />
              <line
                x1="50"
                y1="65"
                x2="65"
                y2="95"
                stroke="#14532d"
                strokeWidth="10"
                strokeLinecap="round"
                className="leg-r"
              />
            </g>
            <path
              d="M50,70 C50,50 25,30 50,20"
              fill="none"
              stroke="#166534"
              strokeWidth="18"
              strokeLinecap="round"
            />
            <circle cx="55" cy="22" r="7" fill="#166534" />
            <circle
              cx="58"
              cy="20"
              r="2"
              fill="yellow"
              className="animate-pulse"
            />
            <path
              d="M55,25 Q70,40 75,70"
              fill="none"
              stroke="#14532d"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <g
              className={attackAnim}
              style={{ transformOrigin: "55px 30px", ...attackDurationStyle }}
            >
              <path
                d="M55,30 Q30,50 40,70"
                fill="none"
                stroke="#166534"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <circle cx="40" cy="70" r="8" fill="#166534" />
            </g>
          </g>
        )}
        {type === "FAST_ZOMBIE" && (
          <g transform="rotate(15, 50, 70)">
            <g className={legAnimClass}>
              <line
                x1="50"
                y1="65"
                x2="30"
                y2="95"
                stroke="#1e293b"
                strokeWidth="3"
                strokeLinecap="round"
                className="leg-l"
              />
              <line
                x1="50"
                y1="65"
                x2="70"
                y2="95"
                stroke="#1e293b"
                strokeWidth="3"
                strokeLinecap="round"
                className="leg-r"
              />
            </g>
            <path d="M40,65 L60,65 L55,75 L45,75 Z" fill="#1e293b" />
            <line
              x1="50"
              y1="65"
              x2="50"
              y2="35"
              stroke="#86efac"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="50" cy="28" r="7" fill="#86efac" />
            <circle cx="53" cy="26" r="1.5" fill="red" />
            <path d="M53,30 L50,33 L55,33 Z" fill="#064e3b" />
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 35px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="38"
                x2="80"
                y2="30"
                stroke="#86efac"
                strokeWidth="3"
              />
              <line
                x1="50"
                y1="38"
                x2="75"
                y2="40"
                stroke="#86efac"
                strokeWidth="3"
              />
            </g>
          </g>
        )}
        {type === "TANK_ZOMBIE" && (
          <g>
            <Legs color="#3f6212" width={8} />
            <line
              x1="50"
              y1="40"
              x2="50"
              y2="70"
              stroke="#3f6212"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <rect x="42" y="45" width="16" height="15" fill="#57534e" rx="2" />
            <Head color="#3f6212" r={9} />
            <rect x="42" y="24" width="16" height="4" fill="#57534e" />
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 40px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="42"
                x2="75"
                y2="45"
                stroke="#3f6212"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <circle cx="75" cy="45" r="4" fill="#3f6212" />
            </g>
          </g>
        )}
        {type === "MINI_ZOMBIE" && (
          <g>
            <Legs color={skinColor} width={4} />
            <Body color={skinColor} width={4} />
            <Head color={skinColor} r={8} />
            <circle cx="46" cy="28" r="1.5" fill="red" />
            <circle cx="54" cy="28" r="1.5" fill="red" />
            <ellipse cx="50" cy="34" rx="2" ry="3" fill="#064e3b" />
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 40px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="40"
                x2="75"
                y2="30"
                stroke={skinColor}
                strokeWidth="4"
                strokeLinecap="round"
              />
              <line
                x1="50"
                y1="40"
                x2="70"
                y2="25"
                stroke={skinColor}
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
          </g>
        )}
        {type === "CRAWLER_ZOMBIE" && (
          <g>
            <g className="animate-crawl-legs">
              <path
                d="M40,75 Q30,80 20,75"
                stroke="#991b1b"
                strokeWidth="3"
                fill="none"
                opacity="0.8"
              />
              <path
                d="M40,75 Q35,85 25,85"
                stroke="#166534"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
            <line
              x1="40"
              y1="75"
              x2="70"
              y2="65"
              stroke="#15803d"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path d="M50,70 L60,67 L55,75" fill="#14532d" />
            <circle cx="70" cy="60" r="8" fill="#15803d" />
            <circle cx="74" cy="58" r="2" fill="white" />
            <g
              className={attackAnim}
              style={{ transformOrigin: "60px 65px", ...attackDurationStyle }}
            >
              <path
                d="M60,65 Q70,50 80,75"
                stroke="#15803d"
                strokeWidth="4"
                fill="none"
              />
              <path
                d="M60,65 Q75,55 85,70"
                stroke="#15803d"
                strokeWidth="4"
                fill="none"
              />
            </g>
          </g>
        )}
        {type === "ZOMBIE" && (
          <g>
            <Legs color="#374151" />
            <Body color={skinColor} />
            <Head color={skinColor} />
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 38px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="40"
                x2="72"
                y2="38"
                stroke={skinColor}
                strokeWidth="4"
              />
              <line
                x1="50"
                y1="40"
                x2="70"
                y2="42"
                stroke={skinColor}
                strokeWidth="4"
              />
            </g>
            <circle cx="54" cy="28" r="2.5" fill="#1f2937" />
            <circle cx="54" cy="28" r="1" fill="white" />
          </g>
        )}

        {/* --- ARTEMIS (NEW REDESIGN) --- */}
        {type === "ARTEMIS" && (
          <g>
            <Legs />
            {/* Green Cape - Simple flowing shape behind body */}
            <path d="M42,38 Q30,60 25,85 L75,85 Q70,60 58,38" fill="#15803d" />
            <Body />
            <Head />
            {/* Brown Hair - Simple Bob/Ponytail */}
            <path
              d="M40,25 Q50,15 60,25 L62,35 Q50,40 38,35 Z"
              fill="#78350f"
            />
            {/* Golden Bow */}
            <g className={attackAnim} style={attackDurationStyle}>
              <line
                x1="50"
                y1="40"
                x2="70"
                y2="40"
                stroke={skinColor}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M66,15 Q80,40 66,65"
                fill="none"
                stroke="#ca8a04"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <polyline
                points="66,15 58,40 66,65"
                fill="none"
                stroke="#fefce8"
                strokeWidth="1"
                className="bow-string"
              />
              <line
                x1="55"
                y1="40"
                x2="90"
                y2="40"
                stroke="#334155"
                strokeWidth="2"
              />
              <path d="M90,40 L85,37 L85,43 Z" fill="#94a3b8" />
            </g>
          </g>
        )}

        {/* --- EXISTING UNITS --- */}

        {/* 2. KNIGHT (SPARTAN) */}
        {type === "KNIGHT" && (
          <g>
            <Legs />
            <Body />
            <g transform="translate(0, 2)">
              <line
                x1="50"
                y1="45"
                x2="65"
                y2="50"
                stroke={skinColor}
                strokeWidth="3"
              />
              <circle
                cx="65"
                cy="50"
                r="14"
                fill="#475569"
                stroke="#94a3b8"
                strokeWidth="2"
              />
              <path
                d="M60,54 L65,42 L70,54"
                stroke="#fbbf24"
                strokeWidth="2"
                fill="none"
              />
            </g>
            <Head />
            <path
              d="M44,30 L44,22 Q50,18 56,22 L56,30 L52,35 L48,35 Z"
              fill="#ca8a04"
            />
            <path
              d="M42,22 Q50,10 58,22"
              stroke="#dc2626"
              strokeWidth="4"
              fill="none"
            />
            <g className={attackAnim} style={attackDurationStyle}>
              <line
                x1="50"
                y1="45"
                x2="70"
                y2="50"
                stroke={skinColor}
                strokeWidth="3"
              />
              <g transform="translate(70, 50) rotate(-5)">
                <line
                  x1="-10"
                  y1="0"
                  x2="60"
                  y2="0"
                  stroke="#5c4033"
                  strokeWidth="2"
                />
                <path d="M60,0 L75,0 L60,-3 Z" fill="#94a3b8" />
              </g>
            </g>
          </g>
        )}

        {/* 3. VIKING */}
        {type === "VIKING" && (
          <g>
            <Legs />
            <Body />
            <g transform="translate(0, -3)">
              <path d="M41,30 Q50,18 59,30 L59,32 L41,32 Z" fill="#94a3b8" />
              <path
                d="M43,28 L46,25 M50,22 L52,24 M54,28 L57,26"
                stroke="#475569"
                strokeWidth="1"
              />
            </g>
            <Head />
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="45"
                x2="70"
                y2="55"
                stroke={skinColor}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <g transform="translate(70, 55) rotate(-60)">
                <circle cx="0" cy="2" r="2.5" fill="#64748b" />
                <rect x="-1.5" y="-10" width="3" height="12" fill="#78350f" />
                <rect x="-2" y="-10" width="4" height="2" fill="#f59e0b" />
                <rect x="-2" y="-2" width="4" height="2" fill="#f59e0b" />
                <g transform="translate(0, -10)">
                  <path
                    d="
                            M -5,0 
                            L 5,0 
                            C 8,-15 14,-45 4,-75 
                            C -6,-65 -10,-55 -10,-45
                            C -8,-40 -10,-35 -8,-30
                            C -10,-25 -8,-20 -6,-15
                            L -5,0
                            Z
                         "
                    fill="#334155"
                    stroke="#1e293b"
                    strokeWidth="1"
                  />
                  <path
                    d="
                           M -10,-45 L -7,-42 L -10,-39
                           M -8,-30 L -5,-27 L -8,-24
                           M -6,-15 L -3,-12 L -6,-9
                         "
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="1"
                  />
                  <path
                    d="
                            M 5,0 C 8,-15 14,-45 4,-75
                         "
                    fill="none"
                    stroke="#cbd5e1"
                    strokeWidth="1.5"
                    opacity="0.4"
                  />
                  <path
                    d="M -1,-10 Q 3,-20 -1,-30 T 1,-55"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    className="animate-pulse"
                    style={{ animationDuration: "2s" }}
                  />
                  <circle cx="0" cy="-20" r="0.8" fill="#3b82f6" />
                  <circle cx="2" cy="-40" r="0.8" fill="#3b82f6" />
                </g>
              </g>
            </g>
          </g>
        )}

        {/* 3a. DRAGON ASSASSIN (Viking Crossbow) */}
        {type === "DRAGON_ASSASSIN" && (
          <g>
            <Legs />
            {/* Fur Cloak */}
            <path d="M40,35 Q30,55 35,65 Q50,60 65,65 Q70,55 60,35" fill="#451a03" />
            <Body />
            <g transform="translate(0, -3)">
              {/* Viking Helmet */}
              <path d="M41,30 Q50,18 59,30 L59,32 L41,32 Z" fill="#475569" />
              <path d="M41,29 Q35,20 30,15 L32,15 Q38,22 43,28 Z" fill="#e2e8f0" />
              <path d="M59,29 Q65,20 70,15 L68,15 Q62,22 57,28 Z" fill="#e2e8f0" />
            </g>
            <Head />
            {/* Heavy Crossbow */}
            <g className={attackAnim} style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}>
              <g transform="translate(45, 45)">
                {/* Stock */}
                <line x1="-10" y1="0" x2="25" y2="0" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
                {/* Bow */}
                <path d="M 20 -15 Q 15 0 20 15" fill="none" stroke="#2dd4bf" strokeWidth="3" />
                {/* String */}
                <line x1="20" y1="-15" x2="0" y2="0" stroke="#9ca3af" strokeWidth="1" />
                <line x1="20" y1="15" x2="0" y2="0" stroke="#9ca3af" strokeWidth="1" />
                {/* Arrow loaded */}
                <line x1="0" y1="0" x2="30" y2="0" stroke="#9ca3af" strokeWidth="2" />
                <polygon points="30,-2 35,0 30,2" fill="#2dd4bf" />
              </g>
            </g>
          </g>
        )}

        {/* 3b. DRAGON HUNTER (Oxidized Copper Axe) */}
        {type === "DRAGON_HUNTER" && (
          <g>
            <Legs />
            {/* Fur/Leather armor */}
            <path d="M38,35 Q50,55 62,35 Z" fill="#78350f" />
            <Body />
            <Head />
            <g className={attackAnim} style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}>
              {/* Arm holding heavy axe */}
              <line x1="50" y1="40" x2="60" y2="50" stroke={skinColor} strokeWidth="3" />
              {/* Huge Oxidized Copper Axe Handle */}
              <line x1="35" y1="65" x2="85" y2="15" stroke="#451a03" strokeWidth="5" />
              {/* Blade */}
              <path d="M70,30 Q95,5 105,25 Q90,30 80,40 Z" fill="#14b8a6" />
              <path d="M70,30 Q80,25 80,40 Z" fill="#0f766e" />
            </g>
          </g>
        )}

        {/* 3c. DRAGON KILLER (Oxidized Copper Sword and Shield) */}
        {type === "DRAGON_KILLER" && (
          <g>
            <Legs />
            {/* Minimal Armor */}
            <path d="M42,32 L58,32 L55,50 L45,50 Z" fill="#8b5cf6" />
            <Body />
            <Head />
            {/* Oxidized Copper Sword */}
            <g className={attackAnim} style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}>
              <line x1="50" y1="40" x2="60" y2="35" stroke={skinColor} strokeWidth="3" />
              <line x1="60" y1="35" x2="90" y2="20" stroke="#14b8a6" strokeWidth="6" strokeLinecap="round" />
              <line x1="85" y1="23" x2="98" y2="16" stroke="#14b8a6" strokeWidth="3" />
              <line x1="55" y1="30" x2="65" y2="40" stroke="#0f766e" strokeWidth="3" />
            </g>
            {/* Oxidized Cover Shield */}
            {shieldHp > 0 && (
              <g className={movementClass}>
                <circle cx="45" cy="50" r="16" fill="#0f766e" />
                <circle cx="45" cy="50" r="12" fill="#14b8a6" />
                {/* Emblem */}
                <path d="M 40 45 L 50 45 L 45 55 Z" fill="#fbbf24" />
              </g>
            )}
          </g>
        )}

        {/* 4. ASSASSIN */}

        {/* 4. WIZARD and ELF_WIZARD */}
        {(type === "WIZARD" || type === "ELF_WIZARD") && (
          <g>
            <Legs />
            {/* Robe Color Logic - UPDATED TO PURPLE */}
            <path
              d="M50,38 L30,90 L70,90 Z"
              fill={
                type === "ELF_WIZARD"
                  ? "#115e59"
                  : isPlayer
                    ? "#9333ea"
                    : "#581c87"
              }
            />
            <path
              d="M40,90 L60,90"
              stroke={type === "ELF_WIZARD" ? "#2dd4bf" : "#fcd34d"}
              strokeWidth="2"
            />
            <Head />
            {/* Hat Color Logic - UPDATED TO PURPLE */}
            <path d="M46,32 Q50,55 54,32" fill="#e2e8f0" />
            <path d="M46,32 L50,50 L54,32" fill="#e2e8f0" />
            <path
              d="M35,24 L65,24 L50,5 Z"
              fill={
                type === "ELF_WIZARD"
                  ? "#115e59"
                  : isPlayer
                    ? "#9333ea"
                    : "#581c87"
              }
            />
            <g className={attackAnim} style={attackDurationStyle}>
              <line
                x1="55"
                y1="50"
                x2="75"
                y2="45"
                stroke={skinColor}
                strokeWidth="3"
              />
              {/* Staff Color Logic */}
              <line
                x1="75"
                y1="25"
                x2="75"
                y2="80"
                stroke={type === "ELF_WIZARD" ? "#78350f" : "#cbd5e1"}
                strokeWidth="2"
              />
              {type === "ELF_WIZARD" ? (
                /* Wooden Staff Top */
                <g>
                  <circle
                    cx="75"
                    cy="20"
                    r="4"
                    fill="#2dd4bf"
                    className="animate-pulse"
                  />
                  <path
                    d="M75,25 Q70,20 75,15 Q80,20 75,25"
                    fill="none"
                    stroke="#78350f"
                    strokeWidth="2"
                  />
                </g>
              ) : (
                /* Standard Wizard Staff Top */
                <g>
                  <circle
                    cx="75"
                    cy="20"
                    r="4"
                    fill="#fcd34d"
                    className="animate-pulse"
                  />
                  <path
                    d="M75,10 L70,18 L75,26 L80,18 Z"
                    fill="#ffffff"
                    opacity="0.8"
                  />
                </g>
              )}
            </g>
          </g>
        )}

        {/* 4.4 LADY DAGGER */}
        {type === "LADY_DAGGER" && (
          <g>
            <Legs />
            <Body />
            <Head />
            <g transform="translate(0, 0)">
              <line
                x1="50"
                y1="40"
                x2="30"
                y2="30"
                stroke={skinColor}
                strokeWidth="3"
              />
              <g transform="translate(30, 30) rotate(-20)">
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
                <line
                  x1="0"
                  y1="-40"
                  x2="0"
                  y2="-35"
                  stroke="#27272a"
                  strokeWidth="1"
                />
                <line
                  x1="0"
                  y1="-40"
                  x2="-15"
                  y2="-37"
                  stroke="#27272a"
                  strokeWidth="1"
                />
                <line
                  x1="0"
                  y1="-40"
                  x2="15"
                  y2="-37"
                  stroke="#27272a"
                  strokeWidth="1"
                />
              </g>
            </g>
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 40px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="40"
                x2="70"
                y2="50"
                stroke={skinColor}
                strokeWidth="3"
              />
              <g transform="translate(70, 50) rotate(45)">
                <g transform="translate(0, -5)">
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="8"
                    stroke="#52525b"
                    strokeWidth="2"
                  />
                  <path
                    d="M-3,8 L0,15 L3,8 Z"
                    fill="#d4d4d8"
                    stroke="#52525b"
                    strokeWidth="1"
                  />
                </g>
                <g transform="translate(5, 0)">
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="8"
                    stroke="#52525b"
                    strokeWidth="2"
                  />
                  <path
                    d="M-3,8 L0,15 L3,8 Z"
                    fill="#d4d4d8"
                    stroke="#52525b"
                    strokeWidth="1"
                  />
                </g>
              </g>
            </g>
          </g>
        )}

        {/* 4.5 WINDY (WIND MAGE) */}
        {type === "WIND_MAGE" && (
          <g>
            <g
              className="animate-spin-slow"
              style={{ transformOrigin: "50px 35px", opacity: 0.7 }}
            >
              <circle cx="50" cy="5" r="3" fill="#bae6fd" />
              <circle cx="20" cy="50" r="2" fill="#bae6fd" />
              <circle cx="80" cy="50" r="2" fill="#bae6fd" />
            </g>
            <Legs color="#e0f2fe" />
            <path d="M35,40 Q25,60 20,85 L40,80" fill="#0284c7" />
            <path d="M65,40 Q75,60 80,85 L60,80" fill="#0284c7" />
            <path d="M35,35 L65,35 L70,75 L30,75 Z" fill="#bae6fd" />
            <path
              d="M30,35 L25,50 L75,50 L70,35"
              fill="#bae6fd"
              opacity="0.8"
            />
            <path
              d="M40,50 Q50,55 60,50"
              stroke="#0ea5e9"
              strokeWidth="3"
              fill="none"
            />
            <path d="M50,52 L50,70" stroke="#0ea5e9" strokeWidth="4" />
            <Head color="#334155" r={8} />
            <path
              d="M42,25 Q35,10 40,0"
              stroke="#bae6fd"
              strokeWidth="3"
              fill="none"
              className="animate-hair-flow"
            />
            <path
              d="M58,25 Q65,10 60,0"
              stroke="#bae6fd"
              strokeWidth="3"
              fill="none"
              className="animate-hair-flow-reverse"
            />
            <path
              d="M50,22 L50,-5"
              stroke="#bae6fd"
              strokeWidth="3"
              fill="none"
            />
            <circle
              cx="50"
              cy="28"
              r="10"
              fill="none"
              stroke="#bae6fd"
              strokeWidth="1"
            />
            <g className={attackAnim} style={attackDurationStyle}>
              <line
                x1="45"
                y1="40"
                x2="30"
                y2="35"
                stroke={skinColor}
                strokeWidth="3"
              />
              <line
                x1="55"
                y1="40"
                x2="70"
                y2="35"
                stroke={skinColor}
                strokeWidth="3"
              />
              <g transform="translate(70, 35)">
                <path
                  d="M-6,0 Q0,-10 6,0 Q0,10 -6,0"
                  stroke="#bae6fd"
                  fill="none"
                  strokeWidth="2"
                  className="animate-spin-fast"
                />
              </g>
            </g>
          </g>
        )}

        {/* 4.6 THE REAPER */}
        {type === "REAPER" && (
          <g>
            {state === "attacking" && (
              <path
                d="M30,30 Q90,10 90,80"
                fill="none"
                stroke="#a21caf"
                strokeWidth="6"
                className="animate-slash-show-reaper"
                style={attackDurationStyle}
                strokeLinecap="round"
                opacity="0.8"
              />
            )}
            {state === "walking" && (
              <g
                className="opacity-20 blur-sm"
                style={{ transform: "translateX(-8px)" }}
              >
                <path d="M30,30 L20,80 L80,80 L70,30" fill="#44403c" />
              </g>
            )}
            <path
              d="M35,30 Q20,60 25,90 L35,85 L45,95 L55,85 L65,95 L75,85 Q80,60 65,30"
              fill="#171717"
            />
            <path
              d="M30,35 Q20,35 15,55"
              stroke="#262626"
              strokeWidth="4"
              fill="none"
            />
            <path
              d="M70,35 Q80,35 85,55"
              stroke="#262626"
              strokeWidth="4"
              fill="none"
            />
            <circle cx="50" cy="28" r="9" fill="#000000" />
            <path d="M38,15 Q50,5 62,15 L65,35 L35,35 Z" fill="#171717" />
            <circle
              cx="53"
              cy="28"
              r="2"
              fill="#d946ef"
              className="animate-pulse"
            />
            <g
              className={attackAnim}
              style={{ transformOrigin: "55px 45px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="40"
                x2="65"
                y2="50"
                stroke="#e5e5e5"
                strokeWidth="2"
              />
              <g transform="translate(65, 50) rotate(-10) scale(-1, 1)">
                <path
                  d="M0,10 Q-5,-25 0,-60"
                  stroke="#3f3f46"
                  strokeWidth="3"
                  fill="none"
                />
                <path
                  d="M0,-60 Q-40,-50 -50,15 L-45,10 Q-35,-40 0,-55"
                  fill="#e2e8f0"
                  stroke="#94a3b8"
                  strokeWidth="1"
                />
                <path
                  d="M-5,-55 Q-35,-45 -40,0"
                  fill="none"
                  stroke="#d946ef"
                  strokeWidth="1.5"
                  opacity="0.8"
                  className="animate-pulse"
                />
              </g>
            </g>
          </g>
        )}

        {/* 4.7 YOKAI */}
        {type === "YOKAI" && (
          <g>
            {shadowActive && (
              <g className="animate-pulse">
                <circle
                  cx="50"
                  cy="50"
                  r="30"
                  fill="#7e22ce"
                  opacity="0.2"
                  filter="blur(8px)"
                />
                <path
                  d="M20,80 Q50,20 80,80"
                  stroke="#a855f7"
                  strokeWidth="2"
                  opacity="0.4"
                  fill="none"
                  className="animate-spin-slow"
                  style={{ transformOrigin: "50px 50px" }}
                />
              </g>
            )}
            <Legs color="#1f2937" />
            <g transform="translate(0, 5)">
              <path d="M35,30 Q25,60 20,85 L35,80 L40,60" fill="#4c1d95" />
              <path d="M65,30 Q75,60 80,85 L65,80 L60,60" fill="#4c1d95" />
              <path d="M35,30 L65,30 L70,80 L30,80 Z" fill="#2e1065" />
              <path
                d="M32,55 Q50,60 68,55 L68,62 Q50,67 32,62 Z"
                fill="#171717"
              />
              <path
                d="M34,58 L37,53 M40,59 L43,54 M46,60 L49,55"
                stroke="#581c87"
                strokeWidth="2"
              />
            </g>
            <Body width={0} />
            <path d="M42,18 L58,18 L55,38 L45,38 Z" fill="#171717" />
            <path
              d="M44,18 Q35,5 40,-5"
              stroke="#1f2937"
              strokeWidth="3"
              fill="none"
            />
            <path
              d="M56,18 Q65,5 60,-5"
              stroke="#1f2937"
              strokeWidth="3"
              fill="none"
            />
            <path
              d="M46,26 L54,26"
              stroke="#f43f5e"
              strokeWidth="3"
              className="animate-pulse"
            />
            <path
              d="M50,15 Q30,10 25,30"
              stroke="#f3f4f6"
              strokeWidth="4"
              fill="none"
            />
            <path
              d="M50,15 Q70,10 75,30"
              stroke="#f3f4f6"
              strokeWidth="4"
              fill="none"
            />
            <path d="M50,10 L50,0" stroke="#f3f4f6" strokeWidth="4" />
            <g
              className={
                attackAnim === "animate-yokai-slash-left"
                  ? "animate-yokai-slash-left"
                  : ""
              }
              style={{ transformOrigin: "50px 40px", ...attackDurationStyle }}
            >
              <path
                d="M45,40 Q35,45 25,50"
                stroke="#1f2937"
                strokeWidth="3"
                fill="none"
              />
              <g transform="translate(25, 50) rotate(-110)">
                <path
                  d="M0,0 Q2,-20 0,-50"
                  stroke="#374151"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M0,0 L0,-45"
                  stroke="#991b1b"
                  strokeWidth="1"
                  opacity="0.8"
                />
              </g>
            </g>
            <g
              className={
                attackAnim === "animate-yokai-slash-right"
                  ? "animate-yokai-slash-right"
                  : ""
              }
              style={{ transformOrigin: "50px 40px", ...attackDurationStyle }}
            >
              <path
                d="M55,40 Q65,45 75,50"
                stroke="#1f2937"
                strokeWidth="3"
                fill="none"
              />
              <g transform="translate(75, 50) rotate(-70)">
                <path
                  d="M0,0 Q-2,-20 0,-50"
                  stroke="#374151"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M0,0 L0,-45"
                  stroke="#991b1b"
                  strokeWidth="1"
                  opacity="0.8"
                />
              </g>
            </g>
          </g>
        )}

        {/* 4.8 AMATERASU */}
        {type === "AMATERASU" && (
          <g>
            <g
              className="animate-spin-slow"
              style={{ transformOrigin: "50px 30px" }}
            >
              <circle
                cx="50"
                cy="30"
                r="18"
                stroke="#fbbf24"
                strokeWidth="2"
                fill="none"
              />
              <line
                x1="50"
                y1="5"
                x2="50"
                y2="-5"
                stroke="#fbbf24"
                strokeWidth="2"
              />
              <line
                x1="50"
                y1="55"
                x2="50"
                y2="65"
                stroke="#fbbf24"
                strokeWidth="2"
              />
              <line
                x1="25"
                y1="30"
                x2="15"
                y2="30"
                stroke="#fbbf24"
                strokeWidth="2"
              />
              <line
                x1="75"
                y1="30"
                x2="85"
                y2="30"
                stroke="#fbbf24"
                strokeWidth="2"
              />
              <path d="M32,12 L25,5" stroke="#fbbf24" strokeWidth="2" />
              <path d="M68,12 L75,5" stroke="#fbbf24" strokeWidth="2" />
            </g>
            <Legs color="white" />
            <path
              d="M25,40 Q20,60 15,85"
              stroke="#e5e5e5"
              strokeWidth="8"
              fill="none"
              opacity="0.8"
            />
            <path
              d="M75,40 Q80,60 85,85"
              stroke="#e5e5e5"
              strokeWidth="8"
              fill="none"
              opacity="0.8"
            />
            <path d="M35,30 L20,80 L80,80 L65,30" fill="white" />
            <path d="M40,30 L50,55 L60,30" fill="#f97316" />
            <rect x="42" y="55" width="16" height="35" fill="#f97316" />
            <path
              d="M30,40 Q10,50 15,70"
              stroke="white"
              strokeWidth="6"
              fill="none"
            />
            <path
              d="M70,40 Q90,50 85,70"
              stroke="white"
              strokeWidth="6"
              fill="none"
            />
            <Head color="#171717" r={9} />
            <path
              d="M46,30 Q48,32 50,30"
              stroke="white"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M50,30 Q52,32 54,30"
              stroke="white"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M41,25 Q35,50 35,80"
              stroke="#171717"
              strokeWidth="8"
              fill="none"
            />
            <path
              d="M59,25 Q65,50 65,80"
              stroke="#171717"
              strokeWidth="8"
              fill="none"
            />
            <g className={attackAnim} style={attackDurationStyle}>
              <circle
                cx="50"
                cy="50"
                r="5"
                fill="#fbbf24"
                className="animate-pulse"
              />
              <path
                d="M45,55 Q50,45 55,55"
                stroke="white"
                strokeWidth="3"
                fill="none"
              />
            </g>
          </g>
        )}

        {/* SERAPHINES */}
        {type.startsWith("SERAPHINE_") && (
          <g>
            <Legs />
            <Body />
            {/* Gray Wings */}
            <g className="animate-hover-legs">
              <path
                d="M45,45 Q20,30 15,60 Q30,65 45,55"
                fill="#d1d5db"
                opacity="0.8"
              />
              <path
                d="M55,45 Q80,30 85,60 Q70,65 55,55"
                fill="#d1d5db"
                opacity="0.8"
              />
            </g>
            <Head color="#f8fafc" r={8} />
            {/* Halo */}
            <circle
              cx="50"
              cy="18"
              r="8"
              stroke="#fef08a"
              strokeWidth="2"
              fill="none"
              className="animate-pulse"
            />

            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="45"
                x2="70"
                y2="50"
                stroke={skinColor}
                strokeWidth="3"
              />
              <g transform="translate(70, 50) rotate(-60)">
                {type === "SERAPHINE_001" && (
                  <path d="M0,0 L0,-30" stroke="#fef08a" strokeWidth="3" />
                )}
                {type === "SERAPHINE_002" && (
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="-45"
                    stroke="#fef08a"
                    strokeWidth="4"
                    className="drop-shadow-[0_0_5px_#fef08a]"
                  />
                )}
                {type === "SERAPHINE_003" && (
                  <g>
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="-40"
                      stroke="#94a3b8"
                      strokeWidth="4"
                    />
                    <circle cx="0" cy="-40" r="10" fill="#fef08a" />
                    <circle
                      cx="0"
                      cy="-40"
                      r="12"
                      stroke="#fde047"
                      strokeWidth="2"
                      fill="none"
                      className="animate-pulse"
                    />
                  </g>
                )}
              </g>
            </g>
          </g>
        )}

        {/* 4.9 MONK */}
        {type === "MONK" && (
          <g>
            <Legs />
            <Body />
            <Head />
            <g transform="translate(0, -2)">
              <path
                d="M25,32 Q50,12 75,32"
                fill="#fcd34d"
                stroke="#b45309"
                strokeWidth="2"
              />
              <path
                d="M25,32 L75,32"
                stroke="#b45309"
                strokeWidth="1"
                fill="none"
              />
            </g>
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="45"
                x2="70"
                y2="55"
                stroke={skinColor}
                strokeWidth="3"
              />
              <g transform="translate(70, 55) rotate(-15)">
                <line
                  x1="0"
                  y1="10"
                  x2="0"
                  y2="-55"
                  stroke="#78350f"
                  strokeWidth="3"
                />
                <g transform="translate(0, -55)">
                  <path
                    d="M-8,0 Q0,-10 8,0 L10,12 L-10,12 Z"
                    fill="#fbbf24"
                    stroke="#b45309"
                    strokeWidth="1"
                  />
                  <circle cx="0" cy="12" r="2.5" fill="#b45309" />
                  <path d="M-4,2 L-2,6" stroke="#fef3c7" strokeWidth="1.5" />
                </g>
              </g>
            </g>
          </g>
        )}

        {/* 4.10 SHOGUN */}
        {type === "SHOGUN" && (
          <g>
            {state === "attacking" && shogunStack === 0 && (
              <path
                d="M70,30 Q90,50 70,70"
                fill="none"
                stroke="#facc15"
                strokeWidth="5"
                className="animate-slash-show-gold"
                style={attackDurationStyle}
                strokeLinecap="round"
              />
            )}
            <Legs color="#374151" />
            <Body color="#374151" />
            <path d="M35,35 L65,35 L60,65 L40,65 Z" fill="#166534" />
            <path d="M30,35 L25,50 L35,50 Z" fill="#166534" />
            <path d="M70,35 L75,50 L65,50 Z" fill="#166534" />
            <line
              x1="35"
              y1="65"
              x2="35"
              y2="80"
              stroke="#166534"
              strokeWidth="8"
            />
            <line
              x1="65"
              y1="65"
              x2="65"
              y2="80"
              stroke="#166534"
              strokeWidth="8"
            />
            <Head color="#f3f4f6" r={8} />
            <path
              d="M42,25 Q30,40 30,70"
              stroke="#f3f4f6"
              strokeWidth="6"
              fill="none"
            />
            <path d="M50,15 L50,8" stroke="#f3f4f6" strokeWidth="6" />
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="45"
                x2="70"
                y2="50"
                stroke={skinColor}
                strokeWidth="3"
              />
              <g transform="translate(70, 50) rotate(-60)">
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-45"
                  stroke={
                    shogunStack === 0 && state === "attacking"
                      ? "#facc15"
                      : "#cbd5e1"
                  }
                  strokeWidth="2"
                />
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="10"
                  stroke="#1f2937"
                  strokeWidth="2"
                />
                <line
                  x1="-3"
                  y1="0"
                  x2="3"
                  y2="0"
                  stroke="#facc15"
                  strokeWidth="2"
                />
              </g>
            </g>
          </g>
        )}

        {/* 5. ARCHER */}
        {type === "ARCHER" && (
          <g>
            <Legs />
            <Body />
            <Head />
            <g transform="translate(45, 45) rotate(-20)">
              <rect
                x="-3"
                y="-12"
                width="6"
                height="24"
                fill="#5c4033"
                rx="2"
              />
              <line
                x1="-1"
                y1="-12"
                x2="-2"
                y2="-18"
                stroke="white"
                strokeWidth="1.5"
              />
              <line
                x1="1"
                y1="-12"
                x2="2"
                y2="-18"
                stroke="white"
                strokeWidth="1.5"
              />
            </g>
            <g className={attackAnim} style={attackDurationStyle}>
              <line
                x1="50"
                y1="40"
                x2="70"
                y2="40"
                stroke={skinColor}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* GOLDEN MODE: Changed bow color */}
              <path
                d="M66,20 Q76,40 66,60"
                fill="none"
                stroke={isGoldenMode ? GOLD_COLOR : "#78350f"}
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <polyline
                points="66,20 58,40 66,60"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="1"
                className="bow-string"
              />
              <line
                x1="55"
                y1="40"
                x2="85"
                y2="40"
                stroke="#334155"
                strokeWidth="2"
              />
              <path d="M85,40 L80,37 L80,43 Z" fill="#94a3b8" />
              <g transform="translate(55, 40)">
                <line
                  x1="0"
                  y1="0"
                  x2="-5"
                  y2="-3"
                  stroke="#f8fafc"
                  strokeWidth="1.5"
                />
                <line
                  x1="0"
                  y1="0"
                  x2="-5"
                  y2="3"
                  stroke="#f8fafc"
                  strokeWidth="1.5"
                />
              </g>
            </g>
          </g>
        )}

        {/* 6. SAMURAI */}
        {type === "SAMURAI" && (
          <g>
            <Legs />
            <Body />
            <Head />
            <path d="M42,28 Q50,20 58,28 L58,32 L42,32 Z" fill="#1f2937" />
            <path
              d="M50,28 L50,22 L45,18 M50,22 L55,18"
              stroke="#f59e0b"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M42,32 L40,40 M58,32 L60,40"
              stroke="#1f2937"
              strokeWidth="2"
            />
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="45"
                x2="70"
                y2="50"
                stroke={skinColor}
                strokeWidth="3"
              />
              <g transform="translate(70, 50) rotate(-60)">
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-40"
                  stroke="#cbd5e1"
                  strokeWidth="2"
                />
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="10"
                  stroke="#1f2937"
                  strokeWidth="2"
                />
                <line
                  x1="-3"
                  y1="0"
                  x2="3"
                  y2="0"
                  stroke="#f59e0b"
                  strokeWidth="2"
                />
              </g>
            </g>
          </g>
        )}

        {/* 7. SWORDSMAN */}
        {type === "SWORDSMAN" && (
          <g>
            <Legs />
            <line
              x1="45"
              y1="40"
              x2="50"
              y2="70"
              stroke={skinColor}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="45" cy="32" r="8" fill={skinColor} />
            <g
              className={attackAnim}
              style={{ transformOrigin: "45px 40px", ...attackDurationStyle }}
            >
              <line
                x1="45"
                y1="40"
                x2="65"
                y2="55"
                stroke={skinColor}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <g transform="translate(65, 55) rotate(-45)">
                {/* GOLDEN MODE: Changed blade color */}
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-45"
                  stroke={isGoldenMode ? GOLD_COLOR : "#94a3b8"}
                  strokeWidth="3"
                />
                <path d="M-5,-10 L5,-10" stroke="#b45309" strokeWidth="3" />
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="8"
                  stroke="#b45309"
                  strokeWidth="3"
                />
              </g>
            </g>
          </g>
        )}

        {/* 8. NINJA */}
        {type === "NINJA" && (
          <g>
            {state === "attacking" && (
              <path
                d="M70,30 Q90,50 70,70"
                fill="none"
                stroke="#a855f7"
                strokeWidth="4"
                className="animate-slash-show"
                style={attackDurationStyle}
                strokeLinecap="round"
              />
            )}
            <Legs />
            <g transform="rotate(15, 50, 70)">
              <line
                x1="30"
                y1="80"
                x2="70"
                y2="20"
                stroke="#374151"
                strokeWidth="3"
              />
              <line
                x1="30"
                y1="80"
                x2="32"
                y2="77"
                stroke="#fbbf24"
                strokeWidth="3"
              />
              <line
                x1="70"
                y1="20"
                x2="68"
                y2="23"
                stroke="#fbbf24"
                strokeWidth="3"
              />
              <line
                x1="50"
                y1="38"
                x2="50"
                y2="70"
                stroke={skinColor}
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path d="M48,55 L52,55 L52,60 L48,60 Z" fill="#9333ea" />
            </g>
            <g transform="translate(4, 0)">
              <path
                d="M45,26 Q20,20 5,25 L0,30"
                fill="none"
                stroke="#9333ea"
                strokeWidth="3"
                className="animate-pulse"
              />
              <circle cx="50" cy="30" r="8" fill={skinColor} />
              <path d="M42,24 Q50,20 58,24 L58,28 L42,28 Z" fill="#9333ea" />
              <path d="M48,22 L52,22 L50,26 Z" fill="#fbbf24" />
              <path d="M42,30 L58,30" stroke="#9333ea" strokeWidth="3" />
            </g>
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 40px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="40"
                x2="70"
                y2="50"
                stroke={skinColor}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="60"
                y1="45"
                x2="62"
                y2="46"
                stroke="#9333ea"
                strokeWidth="4"
              />
              <g transform="translate(70, 50) rotate(-30)">
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-35"
                  stroke="#e2e8f0"
                  strokeWidth="2"
                />
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="8"
                  stroke="#1f2937"
                  strokeWidth="2"
                />
                <path
                  d="M2,-5 L2,-30"
                  stroke="#a855f7"
                  strokeWidth="1"
                  opacity="0.5"
                />
              </g>
            </g>
          </g>
        )}

        {/* 9. MINER */}
        {type === "MINER" && (
          <g>
            <Legs />
            <Body />
            <Head />
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="45"
                x2="70"
                y2="50"
                stroke={skinColor}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <g transform="translate(70, 50) rotate(-10)">
                {/* GOLDEN MODE: Changed Pickaxe Head color */}
                <path
                  d="M-10,-10 Q0,-15 10,-10 L10,0"
                  fill="none"
                  stroke={isGoldenMode ? GOLD_COLOR : "gray"}
                  strokeWidth="3"
                />
                <line
                  x1="0"
                  y1="-10"
                  x2="0"
                  y2="15"
                  stroke="#8B4513"
                  strokeWidth="2"
                />
              </g>
              <rect
                x="35"
                y="45"
                width="12"
                height="15"
                fill="#8B4513"
                rx="2"
              />
            </g>
          </g>
        )}

        {/* 10. GRAND MINER */}
        {type === "GRAND_MINER" && (
          <g>
            <Legs width={6} />
            <Body width={6} />
            <g transform="translate(25, 40)">
              <path
                d="M0,0 Q-15,10 -10,30 Q0,45 15,35"
                fill="#78350f"
                stroke="#451a03"
                strokeWidth="2"
              />
              <path d="M0,0 L5,5" stroke="#d6c2a3" strokeWidth="2" />
            </g>
            <g transform="translate(0, -2)">
              <Head r={9} />
              <path
                d="M40,28 Q50,15 60,28"
                fill="#475569"
                stroke="#334155"
                strokeWidth="2"
              />
              <rect x="38" y="28" width="24" height="4" fill="#475569" />
              <path d="M46,18 L54,18 L52,22 L48,22 Z" fill="#fbbf24" />
              <circle
                cx="50"
                cy="20"
                r="3"
                fill="#fef08a"
                className="animate-pulse"
              />
              <path
                d="M50,18 L30,-10 L70,-10 Z"
                fill="yellow"
                opacity="0.2"
                className="animate-pulse"
              />
            </g>
            <g
              className={attackAnim}
              style={{ transformOrigin: "55px 45px", ...attackDurationStyle }}
            >
              <line
                x1="55"
                y1="45"
                x2="75"
                y2="45"
                stroke={skinColor}
                strokeWidth="5"
              />
              <g transform="translate(75, 45)">
                <rect
                  x="0"
                  y="-10"
                  width="15"
                  height="20"
                  fill="#334155"
                  stroke="black"
                  strokeWidth="2"
                />
                <path
                  d="M15,-8 L50,0 L15,8 Z"
                  fill="#94a3b8"
                  stroke="#475569"
                  strokeWidth="1"
                />
                <path
                  d="M20,-6 L25,0 L20,6"
                  fill="none"
                  stroke="#475569"
                  strokeWidth="1"
                />
                <path
                  d="M30,-4 L35,0 L30,4"
                  fill="none"
                  stroke="#475569"
                  strokeWidth="1"
                />
                <path
                  d="M40,-2 L45,0 L40,2"
                  fill="none"
                  stroke="#475569"
                  strokeWidth="1"
                />
              </g>
            </g>
          </g>
        )}

        {/* 10.5 SUICIDE */}
        {type === "SUICIDE" && (
          <g>
            <Legs />
            <Body />
            <Head />
            <g transform="translate(0, 0)">
              {/* Dynamite Vest */}
              <rect x="44" y="32" width="4" height="15" fill="#ef4444" rx="1" />
              <rect x="52" y="32" width="4" height="15" fill="#ef4444" rx="1" />
              <line x1="42" y1="36" x2="58" y2="36" stroke="#fbbf24" strokeWidth="1" />
              <line x1="42" y1="42" x2="58" y2="42" stroke="#fbbf24" strokeWidth="1" />
              
              <line
                x1="50"
                y1="40"
                x2="30"
                y2="50"
                stroke={skinColor}
                strokeWidth="3"
              />
              <line
                x1="50"
                y1="40"
                x2="70"
                y2="50"
                stroke={skinColor}
                strokeWidth="3"
              />
            </g>
          </g>
        )}

        {/* 10.6 BOMBER */}
        {type === "BOMBER" && (
          <g>
            <Legs />
            <Body />
            <Head />
            <g transform="translate(0, 0)">
              {/* Helmet/Goggles */}
              <circle cx="50" cy="24" r="9" fill="#52525b" />
              <line x1="42" y1="24" x2="58" y2="24" stroke="#000" strokeWidth="2" />
              <circle cx="54" cy="24" r="3" fill="#38bdf8" stroke="#000" strokeWidth="1" />
              <circle cx="46" cy="24" r="3" fill="#38bdf8" stroke="#000" strokeWidth="1" />
              
              <line
                x1="50"
                y1="40"
                x2="35"
                y2="50"
                stroke={skinColor}
                strokeWidth="3"
              />
              {/* Arm holding Bomb */}
              <g className={state === "attacking" ? attackAnim : ""}>
                <line
                  x1="50"
                  y1="40"
                  x2="65"
                  y2="30"
                  stroke={skinColor}
                  strokeWidth="3"
                />
                <circle cx="65" cy="30" r="5" fill="#1e293b" />
                <path d="M65,25 Q68,22 72,25" fill="none" stroke="#fbbf24" strokeWidth="1" />
              </g>
            </g>
          </g>
        )}

        {/* 11. MINION */}
        {type === "MINION" && (
          <g>
            <Legs />
            <line
              x1="50"
              y1="38"
              x2="50"
              y2="70"
              stroke={isPlayer ? "#a855f7" : "#3b82f6"}
              strokeWidth="4"
            />
            <circle cx="46" cy="30" r="2" fill="white" />
            <circle cx="54" cy="30" r="2" fill="white" />
            <circle
              cx="50"
              cy="50"
              r="25"
              fill={isPlayer ? "#a855f7" : "#ef4444"}
              opacity="0.3"
              className="animate-pulse"
            />
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 45px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="45"
                x2="70"
                y2="55"
                stroke={isPlayer ? "#a855f7" : "#3b82f6"}
                strokeWidth="3"
              />
            </g>
            <circle
              cx="50"
              cy="30"
              r="8"
              fill={isPlayer ? "#a855f7" : "#3b82f6"}
            />
          </g>
        )}

        {/* 12. MUSKETEER */}
        {type === "MUSKETEER" && (
          <g>
            <Legs />
            <Body />
            <g transform="translate(50, 20)">
              <path
                d="M10,-10 Q20,-20 15,-5 Q10,0 5,-5"
                fill="#ef4444"
                stroke="#b91c1c"
                strokeWidth="1"
              />
              <ellipse cx="0" cy="5" rx="14" ry="4" fill="#4b5563" />
              <path d="M-8,5 L-6,-8 L6,-8 L8,5" fill="#374151" />
            </g>
            <Head />
            <g
              className={attackAnim}
              style={{ transformOrigin: "50px 40px", ...attackDurationStyle }}
            >
              <line
                x1="50"
                y1="40"
                x2="70"
                y2="45"
                stroke={skinColor}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {attackType === "melee" ? (
                <g transform="translate(70, 45) rotate(-15)">
                  <line
                    x1="0"
                    y1="0"
                    x2="5"
                    y2="0"
                    stroke="#78350f"
                    strokeWidth="3"
                  />
                  <path d="M5,-5 Q10,0 5,5 Z" fill="#d1d5db" stroke="#9ca3af" />
                  <line
                    x1="5"
                    y1="0"
                    x2="35"
                    y2="0"
                    stroke="#e5e7eb"
                    strokeWidth="1.5"
                  />
                </g>
              ) : (
                <g transform="translate(60, 45) rotate(-10)">
                  <path
                    d="M-10,5 L0,0 L10,0"
                    stroke="#78350f"
                    strokeWidth="4"
                    fill="none"
                  />
                  <line
                    x1="10"
                    y1="0"
                    x2="35"
                    y2="0"
                    stroke="#4b5563"
                    strokeWidth="3"
                  />
                  <line
                    x1="10"
                    y1="-2"
                    x2="35"
                    y2="-2"
                    stroke="#9ca3af"
                    strokeWidth="1"
                  />
                </g>
              )}
            </g>
          </g>
        )}

        {/* DRAGON_EMPRESS */}
        {type === "DRAGON_EMPRESS" && (
          <g>
            <Legs />
            <Body />
            <Head />
            {/* Wooden Staff & Sword */}
            <g className={attackAnim}>
              <line x1="50" y1="45" x2="65" y2="45" stroke={skinColor} strokeWidth="3" />
              <line x1="60" y1="10" x2="60" y2="70" stroke="#78350f" strokeWidth="4" />
              <circle cx="60" cy="10" r="5" fill="purple" />
            </g>
            <g className={attackAnim}>
              <line x1="50" y1="40" x2="40" y2="30" stroke={skinColor} strokeWidth="3" />
              <line x1="40" y1="30" x2="20" y2="10" stroke="#d1d5db" strokeWidth="2" />
            </g>
            {/* Crown */}
            <path d="M42,10 L45,0 L50,5 L55,0 L58,10 Z" fill="gold" />
          </g>
        )}

        {/* DRAGON / BIG_DRAGON / SMALL_DRAGON */}
        {(type === "DRAGON" || type === "BIG_DRAGON" || type === "SMALL_DRAGON") && (
          <g className={attackAnim}>
            {(() => {
              const baseColor = type === "DRAGON" ? "#eab308" : type === "BIG_DRAGON" ? "#ef4444" : "#22c55e";
              const secondaryColor = type === "DRAGON" ? "#fef08a" : type === "BIG_DRAGON" ? "#fca5a5" : "#86efac";
              const scale = (type === "DRAGON" || type === "BIG_DRAGON") ? "scale(1.2)" : "scale(0.8) translate(15, 15)";
              return (
                <g transform={scale}>
                  {/* Far Wing */}
                  <g className="animate-dragon-wing" style={{ transformOrigin: '50px 40px' }} transform="translate(0, 0)">
                     <path d="M 50 30 Q 110 -30 160 -10 Q 130 40 50 30 Z" fill={secondaryColor} opacity="0.9" stroke={baseColor} strokeWidth="2" />
                     <path d="M 50 30 Q 90 -10 130 -15" fill="none" stroke={baseColor} strokeWidth="2" opacity="0.5" />
                  </g>

                  {/* Serpentine Body (like Magic Dragon but robust) */}
                  <path
                    d="M 10 40 Q 30 20 50 40 T 90 40 T 130 40"
                    fill="none"
                    stroke={baseColor}
                    strokeWidth="16"
                    strokeLinecap="round"
                    className="drop-shadow-[0_4px_4px_rgba(0,0,0,0.3)]"
                  />
                  
                  {/* Belly Details (sine wave inset) */}
                  <path
                    d="M 10 40 Q 30 20 50 40 T 90 40 T 130 40"
                    fill="none"
                    stroke={secondaryColor}
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  
                  {/* Spine Spikes */}
                  <path
                    d="M 20 30 L 25 15 L 30 28 M 40 45 L 45 60 L 50 45 M 60 30 L 65 15 L 70 28 M 80 45 L 85 60 L 90 45 M 100 30 L 105 15 L 110 28"
                    fill="none"
                    stroke={baseColor}
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Near Wing (massive) */}
                  <g className="animate-dragon-wing-near" style={{ transformOrigin: '50px 40px' }} transform="translate(0, 0)">
                     <path d="M 50 40 Q 90 -40 140 -20 Q 110 50 50 40 Z" fill={baseColor} stroke={secondaryColor} strokeWidth="3" opacity="0.95" />
                     <path d="M 50 40 Q 80 -10 120 -10" fill="none" stroke={secondaryColor} strokeWidth="3" opacity="0.8" />
                     <path d="M 50 40 Q 90 10 130 20" fill="none" stroke={secondaryColor} strokeWidth="3" opacity="0.8" />
                  </g>

                  {/* Head */}
                  <circle cx="140" cy="35" r="16" fill={baseColor} />
                  
                  {/* Horn */}
                  <path
                    d="M 130 25 L 140 0 L 145 20 Z"
                    fill={secondaryColor}
                  />
                  {/* Second Horn */}
                  <path
                    d="M 125 28 L 130 5 L 138 22 Z"
                    fill={baseColor}
                  />
                  
                  {/* Eye */}
                  <circle cx="145" cy="32" r="3" fill="white" />
                  <circle cx="146" cy="32" r="1.5" fill="black" />
                  
                  {/* Snout */}
                  <path
                    d="M 140 35 L 165 35 L 155 48 Z"
                    fill={baseColor}
                  />
                </g>
              );
            })()}
          </g>
        )}
        {/* DEFENSE WALL */}
        {type === "DEFENSE_WALL_UNIT" && (
          <g>
            <rect x="30" y="30" width="40" height="70" fill="#64748b" stroke="black" strokeWidth="2" />
            <rect x="30" y="20" width="10" height="10" fill="#64748b" stroke="black" strokeWidth="2" />
            <rect x="45" y="20" width="10" height="10" fill="#64748b" stroke="black" strokeWidth="2" />
            <rect x="60" y="20" width="10" height="10" fill="#64748b" stroke="black" strokeWidth="2" />
            <line x1="30" y1="50" x2="70" y2="50" stroke="black" strokeWidth="1" />
            <line x1="30" y1="70" x2="70" y2="70" stroke="black" strokeWidth="1" />
            <line x1="50" y1="30" x2="50" y2="50" stroke="black" strokeWidth="1" />
            <line x1="40" y1="50" x2="40" y2="70" stroke="black" strokeWidth="1" />
            <line x1="60" y1="50" x2="60" y2="70" stroke="black" strokeWidth="1" />
            <line x1="50" y1="70" x2="50" y2="100" stroke="black" strokeWidth="1" />
          </g>
        )}

      </svg>
      <style>{`
        /* --- MOVEMENT ANIMATIONS --- */
        
        /* 1. Standard Walk (Smoother Bezier) */
        .animate-walk-standard .leg-l { animation: walkStd 0.6s infinite cubic-bezier(0.45, 0, 0.55, 1) alternate; transform-origin: 50px 70px; }
        .animate-walk-standard .leg-r { animation: walkStd 0.6s infinite cubic-bezier(0.45, 0, 0.55, 1) alternate-reverse; transform-origin: 50px 70px; }
        @keyframes walkStd { from { transform: rotate(-25deg); } to { transform: rotate(25deg); } }

        /* 2. Fast Run (Melee rushers) */
        .animate-run-fast .leg-l { animation: runFast 0.3s infinite linear alternate; transform-origin: 50px 70px; }
        .animate-run-fast .leg-r { animation: runFast 0.3s infinite linear alternate-reverse; transform-origin: 50px 70px; }
        @keyframes runFast { from { transform: rotate(-40deg); } to { transform: rotate(40deg); } }

        /* 3. Heavy Walk (Giant) */
        .animate-walk-heavy .leg-l { animation: walkHeavy 1.2s infinite ease-in-out alternate; transform-origin: 50px 65px; }
        .animate-walk-heavy .leg-r { animation: walkHeavy 1.2s infinite ease-in-out alternate-reverse; transform-origin: 50px 65px; }
        @keyframes walkHeavy { from { transform: rotate(-20deg); } to { transform: rotate(20deg); } }

        /* 4. March (Knights/Vikings - Disciplined) */
        .animate-walk-march .leg-l { animation: march 0.7s infinite linear alternate; transform-origin: 50px 70px; }
        .animate-walk-march .leg-r { animation: march 0.7s infinite linear alternate-reverse; transform-origin: 50px 70px; }
        @keyframes march { from { transform: rotate(-30deg); } to { transform: rotate(15deg); } }

        /* 5. Reaper Glide (Legs just dangle/sway) */
        .animate-reaper-glide .leg-l { animation: reaperSway 2s infinite ease-in-out alternate; transform-origin: 50px 70px; }
        .animate-reaper-glide .leg-r { animation: reaperSway 2s infinite ease-in-out alternate-reverse; transform-origin: 50px 70px; }
        @keyframes reaperSway { 
            0% { transform: rotate(-5deg); } 
            100% { transform: rotate(-15deg); } 
        }

        /* 6. Hover Legs (Wind Mage) */
        .animate-hover-legs .leg-l { animation: hoverLegs 1.5s infinite ease-in-out alternate; transform-origin: 50px 70px; }
        .animate-hover-legs .leg-r { animation: hoverLegs 1.5s infinite ease-in-out alternate-reverse; transform-origin: 50px 70px; }
        @keyframes hoverLegs { from { transform: rotate(5deg); } to { transform: rotate(-5deg); } }

        /* 7. Zombie Lurch Fast (Fast, uneven) */
        .animate-zombie-lurch-fast .leg-l { animation: zombieRunFast 0.4s infinite steps(4) alternate; transform-origin: 50px 70px; }
        .animate-zombie-lurch-fast .leg-r { animation: zombieRunFast 0.4s infinite steps(4) alternate-reverse; transform-origin: 50px 70px; }
        @keyframes zombieRunFast { from { transform: rotate(-35deg); } to { transform: rotate(35deg); } }

        /* 8. Zombie Shamble (Slow, dragging) */
        .animate-zombie-shamble .leg-l { animation: zombieWalk 1.5s infinite ease-in-out alternate; transform-origin: 50px 70px; }
        .animate-zombie-shamble .leg-r { animation: zombieWalk 1.5s infinite ease-in-out alternate-reverse; transform-origin: 50px 70px; }
        @keyframes zombieWalk { 
            0% { transform: rotate(-10deg); } 
            50% { transform: rotate(20deg); }
            100% { transform: rotate(-10deg); } 
        }

        /* 9. Crawl */
        .animate-crawl-legs .leg-l { animation: crawlLegs 0.8s infinite ease-in-out alternate; }
        .animate-crawl-body { animation: crawlBody 0.8s infinite ease-in-out alternate; }
        @keyframes crawlLegs { from { transform: translateX(0); } to { transform: translateX(-5px); } }
        @keyframes crawlBody { from { transform: translateY(20px); } to { transform: translateY(22px) translateX(2px); } }


        /* --- BODY ANIMATIONS --- */
        .animate-bob { animation: bob 0.6s infinite ease-in-out alternate; }
        @keyframes bob { from { transform: translateY(0); } to { transform: translateY(-2px); } }
        
        .animate-bob-fast { animation: bob 0.3s infinite ease-in-out alternate; }

        .animate-float-move { animation: floatMove 2s infinite ease-in-out; }
        .animate-float-idle { animation: floatIdle 3s infinite ease-in-out; }
        @keyframes floatMove { 0% { transform: translateY(-10px) rotate(2deg); } 50% { transform: translateY(-15px) rotate(-2deg); } 100% { transform: translateY(-10px) rotate(2deg); } }
        @keyframes floatIdle { 0% { transform: translateY(-8px); } 50% { transform: translateY(-12px); } 100% { transform: translateY(-8px); } }

        /* Reaper Specific Body */
        .animate-reaper-bob { animation: reaperBob 2s infinite ease-in-out; }
        @keyframes reaperBob { 
            0% { transform: translateY(-8px); } 
            50% { transform: translateY(-14px) rotate(-3deg); } 
            100% { transform: translateY(-8px); } 
        }

        .animate-hair-flow { animation: hairFlow 1s infinite ease-in-out alternate; }
        .animate-hair-flow-reverse { animation: hairFlow 1s infinite ease-in-out alternate-reverse; }
        @keyframes hairFlow { from { transform: translateY(0); } to { transform: translateY(-2px) rotate(2deg); } }

        .animate-spin-slow { animation: spin 2s infinite linear; }
        .animate-spin-fast { animation: spin 0.5s infinite linear; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        /* --- ATTACKS --- */
        
        /* 1. Sword / Generic Slash */
        .animate-sword-slash { animation: swordSlash infinite ease-in-out; }
        @keyframes swordSlash { 
           0% { transform: rotate(0deg); } 
           30% { transform: rotate(-60deg); } /* Wind up */
           50% { transform: rotate(80deg); } /* Slash */
           100% { transform: rotate(0deg); } /* Recover */
        }
        
        /* Reaper Slash (Wide Sweep) */
        .animate-reaper-slash { animation: reaperSlash infinite cubic-bezier(0.2, 0.8, 0.2, 1); transform-origin: 50px 40px; }
        @keyframes reaperSlash {
            0% { transform: rotate(0deg); }
            40% { transform: rotate(-80deg) translate(-5px, -5px); } /* Huge windup */
            50% { transform: rotate(100deg) translate(10px, 5px); } /* Slash */
            100% { transform: rotate(0deg); }
        }

        /* Reaper Slash Effect Visual */
        .animate-slash-show-reaper { animation: slashFlashReaper infinite ease-out; transform-origin: 30px 30px; }
        @keyframes slashFlashReaper {
            0% { opacity: 0; transform: scale(0.5) rotate(-10deg); }
            35% { opacity: 0; }
            40% { opacity: 1; transform: scale(1.2) rotate(10deg); } 
            60% { opacity: 0; transform: scale(1.8) rotate(30deg); }
            100% { opacity: 0; }
        }

        /* Condess Claw (Sharp scratch) */
        .animate-condess-claw { animation: condessClaw infinite ease-in; transform-origin: 50px 40px; }
        @keyframes condessClaw {
             0% { transform: rotate(0deg); }
             30% { transform: rotate(-50deg) translateX(-5px); }
             40% { transform: rotate(40deg) translateX(10px); }
             100% { transform: rotate(0deg); }
        }

        /* Wind Strike */
        .animate-wind-strike { animation: windStrike infinite ease-in-out; transform-origin: 50px 40px; }
        @keyframes windStrike {
            0% { transform: rotate(0deg); }
            40% { transform: rotate(-20deg) scale(0.9); }
            60% { transform: rotate(15deg) scale(1.1); }
            100% { transform: rotate(0deg); }
        }

        /* Yokai Slashes (Alternating) */
        .animate-yokai-slash-right { animation: yokaiSlashRight infinite ease-in-out; }
        @keyframes yokaiSlashRight {
            0% { transform: rotate(0deg); }
            20% { transform: rotate(-60deg); }
            50% { transform: rotate(90deg); }
            100% { transform: rotate(0deg); }
        }
        
        .animate-yokai-slash-left { animation: yokaiSlashLeft infinite ease-in-out; }
        @keyframes yokaiSlashLeft {
             0% { transform: rotate(0deg); }
            20% { transform: rotate(-80deg); }
            50% { transform: rotate(70deg); }
            100% { transform: rotate(0deg); }
        }
        
        /* Yokai Lunge */
        .animate-yokai-lunge { animation: yokaiLunge 0.8s infinite ease-in-out; }
        @keyframes yokaiLunge {
            0% { transform: translateX(0); }
            20% { transform: translateX(-5px); }
            50% { transform: translateX(15px); }
            100% { transform: translateX(0); }
        }
        
        /* Assassin Strike (Rapid double stab) */
        .animate-assassin-strike { animation: assassinStrike infinite ease-in-out; }
        @keyframes assassinStrike {
            0% { transform: translateX(0); }
            25% { transform: translateX(10px) translateY(-5px); }
            50% { transform: translateX(0); }
            75% { transform: translateX(10px) translateY(5px); }
            100% { transform: translateX(0); }
        }

        /* Amaterasu Pray/Cast */
        .animate-pray-cast { animation: prayCast 1.5s infinite ease-in-out; transform-origin: 50px 50px; }
        @keyframes prayCast {
            0% { transform: scale(1); }
            40% { transform: scale(1.1) translateY(-2px); }
            100% { transform: scale(1); }
        }

        /* Zombie Bite/Punch */
        .animate-zombie-bite { animation: zombieBite infinite ease-in-out; }
        @keyframes zombieBite {
            0% { transform: rotate(0deg); }
            30% { transform: rotate(-20deg) translateX(-5px); }
            60% { transform: rotate(15deg) translateX(10px); }
            100% { transform: rotate(0deg); }
        }

        /* 2. Knight Spear Thrust */
        .animate-spear-thrust { animation: spearThrust infinite cubic-bezier(0.2, 0.8, 0.2, 1); }
        @keyframes spearThrust {
            0% { transform: translateX(0); }
            30% { transform: translateX(-5px) rotate(-5deg); } /* Pull back */
            40% { transform: translateX(15px) rotate(0deg); } /* Thrust */
            100% { transform: translateX(0); }
        }

        /* 3. Miner Pickaxe */
        .animate-pickaxe { animation: pickaxeSwing infinite ease-in; }
        @keyframes pickaxeSwing {
            0% { transform: rotate(0deg); }
            40% { transform: rotate(-45deg); } /* Raise high */
            60% { transform: rotate(60deg); } /* Hit ground */
            100% { transform: rotate(0deg); }
        }
        
        /* 4. Grand Miner Drill */
        .animate-drill { animation: drillShake 0.1s infinite linear; }
        @keyframes drillShake {
            0% { transform: translateX(0); }
            50% { transform: translateX(2px) translateY(1px); }
            100% { transform: translateX(0); }
        }

        /* 5. Giant Club Smash */
        .animate-giant-smash { animation: giantSmash infinite ease-in; }
        @keyframes giantSmash {
            0% { transform: rotate(0deg); }
            40% { transform: rotate(-80deg); } /* Huge windup back */
            60% { transform: rotate(90deg); } /* SMASH */
            70% { transform: rotate(85deg); } /* Bounce */
            100% { transform: rotate(0deg); }
        }

        /* 6. Archer Bow */
        .animate-bow-shoot { animation: bowShoot infinite linear; }
        @keyframes bowShoot {
            0% { transform: rotate(0deg); }
            40% { transform: rotate(-10deg); } /* Aim up/draw */
            50% { transform: rotate(-2deg) translateX(-2px); } /* Release recoil */
            100% { transform: rotate(0deg); }
        }
        
        /* Musketeer Shoot */
        .animate-musket-shoot { animation: musketShoot infinite ease-out; }
        @keyframes musketShoot {
            0% { transform: rotate(0deg); }
            40% { transform: rotate(0deg); } /* Aim */
            50% { transform: rotate(-15deg) translateX(-4px); } /* Recoil */
            80% { transform: rotate(0deg); }
            100% { transform: rotate(0deg); }
        }
        
        /* Musketeer Rapier Stab (Fast) */
        .animate-rapier-stab { animation: rapierStab infinite ease-in-out; }
        @keyframes rapierStab {
            0% { transform: translateX(0); }
            20% { transform: translateX(-2px); }
            50% { transform: translateX(12px); } /* Poke */
            100% { transform: translateX(0); }
        }

        /* 7. Wizard Cast */
        .animate-cast-spell { animation: castSpell infinite ease-in-out; transform-origin: 50px 45px; }
        @keyframes castSpell { 
            0% { transform: rotate(0deg); } 
            25% { transform: rotate(15deg) translateY(-2px); } 
            50% { transform: rotate(-15deg) translateY(2px); } 
            100% { transform: rotate(0deg); } 
        }
        
        /* 8. Viking/Heavy Sword */
        .animate-heavy-sword-swing { animation: heavySwordSwing infinite ease-in-out; }
        @keyframes heavySwordSwing {
            0% { transform: rotate(0deg); }
            30% { transform: rotate(-30deg); } /* Slow wind up */
            60% { transform: rotate(90deg); } /* Heavy swing down */
            100% { transform: rotate(0deg); }
        }

        /* Dragon Empress Attack */
        .animate-empress-attack { animation: empressAttack infinite ease-in-out; transform-origin: 50px 45px; }
        @keyframes empressAttack {
            0% { transform: rotate(0deg); }
            40% { transform: rotate(-30deg) translateY(-5px); } 
            60% { transform: rotate(45deg) translateY(5px); } 
            100% { transform: rotate(0deg); }
        }

        /* Dragon Bite */
        .animate-dragon-bite { animation: dragonBite infinite ease-in-out; transform-origin: center; }
        @keyframes dragonBite {
            0% { transform: translateX(0) rotate(0deg); }
            30% { transform: translateX(-5px) rotate(-5deg); }
            60% { transform: translateX(15px) rotate(10deg); }
            100% { transform: translateX(0) rotate(0deg); }
        }

        /* Dragon Wing */
        .animate-dragon-wing { animation: dragonWing 1s infinite ease-in-out; }
        .animate-dragon-wing-near { animation: dragonWingNear 1s infinite ease-in-out; }
        @keyframes dragonWing {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(-30deg); }
        }
        @keyframes dragonWingNear {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(-40deg); }
        }

        .animate-axe-heavy { animation: axeHeavy infinite ease-in-out; }
        @keyframes axeHeavy {
            0% { transform: rotate(0deg); }
            30% { transform: rotate(-40deg); } 
            60% { transform: rotate(100deg); } 
            100% { transform: rotate(0deg); }
        }
        
        /* Lady Dagger Throw */
        .animate-dagger-throw { animation: daggerThrow infinite ease-out; }
        @keyframes daggerThrow {
            0% { transform: rotate(0deg); }
            40% { transform: rotate(-30deg); } /* Wind up */
            60% { transform: rotate(20deg) translateX(5px); } /* Throw */
            100% { transform: rotate(0deg); }
        }

        /* Bomb Throw */
        .animate-bomb-throw { animation: bombThrow infinite ease-out; transform-origin: 50px 40px; }
        @keyframes bombThrow {
            0% { transform: rotate(0deg); }
            40% { transform: rotate(-60deg); } /* Wind up behind */
            60% { transform: rotate(90deg); } /* Throw forward */
            100% { transform: rotate(0deg); }
        }

        /* 9. Ninja (Unchanged) */
        .animate-ninja-attack { animation: ninjaSlash infinite cubic-bezier(0.1, 0.7, 1.0, 0.1); transform-origin: 50px 40px; }
        .animate-slash-show { animation: slashFlash infinite ease-out; transform-origin: 70px 50px; }
        .animate-slash-show-gold { animation: slashFlashGold infinite ease-out; transform-origin: 70px 50px; }
        @keyframes ninjaSlash { 
           0% { transform: rotate(0deg); } 
           10% { transform: rotate(-60deg) translate(-5px, -5px); } 
           15% { transform: rotate(90deg) translate(10px, 10px); } 
           30% { transform: rotate(90deg); }
           100% { transform: rotate(0deg); } 
        }
        @keyframes slashFlash {
            0% { opacity: 0; transform: scale(0.5) rotate(-10deg); }
            12% { opacity: 0; }
            15% { opacity: 1; transform: scale(1.2) rotate(10deg); } 
            30% { opacity: 0; transform: scale(1.5) rotate(30deg); }
            100% { opacity: 0; }
        }
        @keyframes slashFlashGold {
            0% { opacity: 0; transform: scale(0.5) rotate(-10deg); }
            12% { opacity: 0; }
            15% { opacity: 1; transform: scale(1.4) rotate(10deg); } 
            30% { opacity: 0; transform: scale(1.6) rotate(30deg); }
            100% { opacity: 0; }
        }
        
        .clip-path-dagger {
             clip-path: polygon(0% 40%, 80% 40%, 100% 50%, 80% 60%, 0% 60%);
        }
      `}</style>
    </div>
  );
};
