// ==========================================
// Ultimate TTD Guess Who! v3.9 (10B Toilet Clicker + Single Blaster Upgrade)
// game.js - Part 1 of 4
// ==========================================

const DEFAULT_SAVE = {
  coins: 150,
  streak: 0,
  wipes: 1,
  blasterLevel: 1,
  boosts: 0,
  activeBoost: false,
  sfxEnabled: true,
  adminUnlocked: false,
  clicks: 0,
  tcUpgrades: { plunger: 0, turbo: 0, drone: 0, press: 0, factory: 0 },
  safeTries: 3,
  safeCracked: false,
  redeemedCodes: [],
  unlockedEndings: [],
  unlockedCreators: [],
  customDeck: [],
  crates: { youtube: 1, blackmarket: 0, contraband: 0 },
  unlockedBgs: [
    "Default Dark-Red", "Camera Blue", "Speaker Red", "TV Purple",
    "Clock Gold", "Drill Orange", "Astro Galaxy", "Trading Plaza",
    "Neon Cyber", "Godly Aura", "YouTube Studio"
  ],
  activeBg: "Default Dark-Red",
  quests: { wins: 0, cratesOpened: 0, clicks: 0, claimed: [] }
};

let save = JSON.parse(localStorage.getItem("ttdGuessWho_v31")) || JSON.parse(JSON.stringify(DEFAULT_SAVE));
if (!save.blasterLevel) save.blasterLevel = 1;
if (!save.tcUpgrades) save.tcUpgrades = { plunger: 0, turbo: 0, drone: 0, press: 0, factory: 0 };

function persistSave() {
  localStorage.setItem("ttdGuessWho_v31", JSON.stringify(save));
  updateTopStats();
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("gameToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2800);
}

const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playSFX(type) {
  if (!save.sfxEnabled) return;
  try {
    if (!audioCtx) audioCtx = new AudioCtx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;
    if (type === "click") {
      osc.frequency.setValueAtTime(520, now);
      gain.gain.setValueAtTime(0.08, now);
      osc.start(now); osc.stop(now + 0.06);
    } else if (type === "spin") {
      osc.frequency.setValueAtTime(340 + Math.random() * 260, now);
      gain.gain.setValueAtTime(0.06, now);
      osc.start(now); osc.stop(now + 0.05);
    } else if (type === "win") {
      osc.frequency.setValueAtTime(523, now);
      osc.frequency.setValueAtTime(659, now + 0.1);
      osc.frequency.setValueAtTime(784, now + 0.2);
      gain.gain.setValueAtTime(0.12, now);
      osc.start(now); osc.stop(now + 0.35);
    } else if (type === "jackpot") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(587, now);
      osc.frequency.setValueAtTime(880, now + 0.12);
      osc.frequency.setValueAtTime(1174, now + 0.25);
      gain.gain.setValueAtTime(0.16, now);
      osc.start(now); osc.stop(now + 0.5);
    } else if (type === "alarm") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.setValueAtTime(160, now + 0.15);
      gain.gain.setValueAtTime(0.12, now);
      osc.start(now); osc.stop(now + 0.3);
    }
  } catch (e) {}
}

function toggleSound() {
  save.sfxEnabled = !save.sfxEnabled;
  document.getElementById("soundToggleBtn").textContent = save.sfxEnabled ? "🔊 SFX: ON" : "🔇 SFX: OFF";
  persistSave();
}

const BACKGROUNDS = {
  "Default Dark-Red": "linear-gradient(135deg, #2b0909 0%, #5c1313 50%, #7f1d1d 100%)",
  "Camera Blue": "linear-gradient(135deg, #091e3a 0%, #1d4ed8 100%)",
  "Speaker Red": "linear-gradient(135deg, #3b0712 0%, #be123c 100%)",
  "TV Purple": "linear-gradient(135deg, #1e1035 0%, #6d28d9 100%)",
  "Clock Gold": "linear-gradient(135deg, #291d05 0%, #b45309 100%)",
  "Drill Orange": "linear-gradient(135deg, #2c1205 0%, #c2410c 100%)",
  "Astro Galaxy": "linear-gradient(135deg, #050816 0%, #312e81 55%, #701a75 100%)",
  "Trading Plaza": "linear-gradient(135deg, #06281e 0%, #047857 100%)",
  "Neon Cyber": "linear-gradient(135deg, #042f2e 0%, #0284c7 100%)",
  "Godly Aura": "linear-gradient(135deg, #3b0764 0%, #db2777 50%, #f59e0b 100%)",
  "YouTube Studio": "linear-gradient(135deg, #18181b 0%, #991b1b 55%, #ef4444 100%)",
  "TROLL TROLL TROLL": "repeating-linear-gradient(45deg, #facc15 0px, #facc15 20px, #dc2626 20px, #dc2626 40px)"
};

const BASE_UNITS = [
  { id: "u01", name: "Cameraman", emojis: "📷👔", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Basic" },
  { id: "u02", name: "Large Cameraman", emojis: "📷💪", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Uncommon" },
  { id: "u03", name: "Titan Cameraman", emojis: "📷🛡️", type: "Camera", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Mythic" },
  { id: "u04", name: "Upgraded Titan Cam", emojis: "📷⚡", type: "Camera", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u05", name: "Camera Helicopter", emojis: "📷🚁", type: "Camera", titan: false, flying: true, elemental: false, food: false, youtuber: false, rarity: "Rare" },
  { id: "u06", name: "Camera Spider", emojis: "📷🕷️", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Uncommon" },
  { id: "u07", name: "Plungerman", emojis: "🪠📷", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Legendary" },
  { id: "u08", name: "Glitch Cameraman", emojis: "👾📷", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Mythic" },
  { id: "u09", name: "Santa Cameraman", emojis: "🎅📷", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Legendary" },
  { id: "u10", name: "Medic Cameraman", emojis: "➕📷", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Uncommon" },
  { id: "u11", name: "Jetpack Cameraman", emojis: "🚀📷", type: "Camera", titan: false, flying: true, elemental: false, food: false, youtuber: false, rarity: "Rare" },
  { id: "u12", name: "Green Laser Cam", emojis: "💚🔫", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Epic" },
  { id: "u13", name: "Corrupted Cameraman", emojis: "🟣📷", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u14", name: "Golden Cameraman", emojis: "🏆📷", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u15", name: "Mace Cameraman", emojis: "🔨📷", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Epic" },
  { id: "u16", name: "Saw Upgraded Cam", emojis: "🪚📷", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Legendary" },
  { id: "u17", name: "Camera Repair Drone", emojis: "🛸🔧", type: "Camera", titan: false, flying: true, elemental: false, food: false, youtuber: false, rarity: "Legendary" },
  { id: "u18", name: "Mafia Boss Cam", emojis: "🎩💼", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u19", name: "Cyber Titan Cam", emojis: "🤖📷", type: "Camera", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Ultimate" },
  { id: "u20", name: "Camerawoman", emojis: "📷🎯", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Rare" },
  { id: "u21", name: "Speakerman", emojis: "🔊🕶️", type: "Speaker", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Basic" },
  { id: "u22", name: "Large Speakerman", emojis: "🔊💪", type: "Speaker", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Uncommon" },
  { id: "u23", name: "Titan Speakerman", emojis: "🔊🔥", type: "Speaker", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Mythic" },
  { id: "u24", name: "Upgraded Titan Spk", emojis: "🔊💥", type: "Speaker", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u25", name: "Dark Speakerman", emojis: "🗡️🔊", type: "Speaker", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Legendary" },
  { id: "u26", name: "DJ Speakerman", emojis: "🎧🔊", type: "Speaker", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u27", name: "Speaker Helicopter", emojis: "🔊🚁", type: "Speaker", titan: false, flying: true, elemental: false, food: false, youtuber: false, rarity: "Rare" },
  { id: "u28", name: "Speaker Spider", emojis: "🔊🕷️", type: "Speaker", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Uncommon" },
  { id: "u29", name: "Hyper Titan Spk", emojis: "🔴🔊", type: "Speaker", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Ultimate" },
  { id: "u30", name: "Axe Upgraded Titan Spk", emojis: "🪓🔊", type: "Speaker", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u31", name: "Speakerwoman", emojis: "🔊💃", type: "Speaker", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Epic" },
  { id: "u32", name: "Announcer Cam", emojis: "📢📷", type: "Speaker", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Mythic" },
  { id: "u33", name: "TV Man", emojis: "📺🟣", type: "TV", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Rare" },
  { id: "u34", name: "Large TV Man", emojis: "📺💥", type: "TV", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Epic" },
  { id: "u35", name: "Titan TV Man", emojis: "📺⚔️", type: "TV", titan: true, flying: false, elemental: false, food: false, youtuber: false, rarity: "Mythic" },
  { id: "u36", name: "Upgraded Titan TV", emojis: "📺👑", type: "TV", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u37", name: "TV Woman", emojis: "📺💜", type: "TV", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Legendary" },
  { id: "u38", name: "Scientist TV Man", emojis: "🧪📺", type: "TV", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Mythic" },
  { id: "u39", name: "DJ TV Man", emojis: "🎵📺", type: "TV", titan: false, flying: true, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u40", name: "Santa TV Man", emojis: "🎅📺", type: "TV", titan: false, flying: true, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u41", name: "Titan Yeti TV Man", emojis: "❄️📺", type: "TV", titan: true, flying: false, elemental: true, food: false, youtuber: false, rarity: "Ultimate" },
  { id: "u42", name: "Shadow TV Man", emojis: "🌑📺", type: "TV", titan: false, flying: true, elemental: false, food: false, youtuber: false, rarity: "Mythic" },
  { id: "u43", name: "Clockman", emojis: "⏰🎩", type: "Clock", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Epic" },
  { id: "u44", name: "Large Clockman", emojis: "⏰🛡️", type: "Clock", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Legendary" },
  { id: "u45", name: "Titan Clockman", emojis: "⏰👑", type: "Clock", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u46", name: "Upgraded Titan Clock", emojis: "⏳🌟", type: "Clock", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Ultimate" },
  { id: "u47", name: "Chief Clockman", emojis: "🕰️📜", type: "Clock", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Mythic" },
  { id: "u48", name: "Clock Spider", emojis: "⏰🕷️", type: "Clock", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Legendary" },
  { id: "u49", name: "Golden Future Clock", emojis: "✨⏳", type: "Clock", titan: false, flying: true, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u50", name: "Titan Rewind Clock", emojis: "⏪⏰", type: "Clock", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Ultimate" }
];
// ==========================================
// game.js - Part 2 of 4
// ==========================================

const BASE_UNITS_B = [
  { id: "u51", name: "Sinister Titan Clock", emojis: "😈⏰", type: "Clock", titan: true, flying: true, elemental: true, food: false, youtuber: false, rarity: "Ultimate" },
  { id: "u52", name: "Drillman", emojis: "🔩🟡", type: "Other", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Rare" },
  { id: "u53", name: "Large Drillman", emojis: "🔩💪", type: "Other", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Epic" },
  { id: "u54", name: "Titan Drillman", emojis: "🔩🦖", type: "Other", titan: true, flying: false, elemental: false, food: false, youtuber: false, rarity: "Mythic" },
  { id: "u55", name: "Upgraded Titan Drill", emojis: "🐉🔩", type: "Other", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Ultimate" },
  { id: "u56", name: "Assassin Drillman", emojis: "🥷🔩", type: "Other", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Legendary" },
  { id: "u57", name: "Drillwoman", emojis: "🔩💎", type: "Other", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Mythic" },
  { id: "u58", name: "Pencilman", emojis: "✏️📄", type: "Other", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Rare" },
  { id: "u59", name: "Titan Pencilwoman", emojis: "✏️👑", type: "Other", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u60", name: "Upgraded Titan Pencil", emojis: "🎨✏️", type: "Other", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Ultimate" },
  { id: "u61", name: "Inferno Cameraman", emojis: "🔥📷", type: "Elemental", titan: false, flying: false, elemental: true, food: false, youtuber: false, rarity: "Mythic" },
  { id: "u62", name: "Frost Speakerman", emojis: "❄️🔊", type: "Elemental", titan: false, flying: false, elemental: true, food: false, youtuber: false, rarity: "Legendary" },
  { id: "u63", name: "Lightning TV Man", emojis: "⚡📺", type: "Elemental", titan: false, flying: true, elemental: true, food: false, youtuber: false, rarity: "Mythic" },
  { id: "u64", name: "Magma Titan", emojis: "🌋👹", type: "Elemental", titan: true, flying: false, elemental: true, food: false, youtuber: false, rarity: "Godly" },
  { id: "u65", name: "Solar Flare Clock", emojis: "☀️⏰", type: "Elemental", titan: false, flying: true, elemental: true, food: false, youtuber: false, rarity: "Godly" },
  { id: "u66", name: "Aqua Drillman", emojis: "🌊🔩", type: "Elemental", titan: false, flying: false, elemental: true, food: false, youtuber: false, rarity: "Epic" },
  { id: "u67", name: "Void Titan", emojis: "🌌👁️", type: "Elemental", titan: true, flying: true, elemental: true, food: false, youtuber: false, rarity: "Ultimate" },
  { id: "u68", name: "Storm Dragon", emojis: "🌩️🐉", type: "Elemental", titan: true, flying: true, elemental: true, food: false, youtuber: false, rarity: "Ultimate" },
  { id: "u69", name: "Toxic Cameraman", emojis: "☣️📷", type: "Elemental", titan: false, flying: false, elemental: true, food: false, youtuber: false, rarity: "Epic" },
  { id: "u70", name: "Crystal Speakerman", emojis: "💎🔊", type: "Elemental", titan: false, flying: false, elemental: true, food: false, youtuber: false, rarity: "Godly" },
  { id: "u71", name: "Chef TV Man", emojis: "👨‍🍳📺", type: "TV", titan: false, flying: false, elemental: false, food: true, youtuber: false, rarity: "Godly" },
  { id: "u72", name: "Pizza Cameraman", emojis: "🍕📷", type: "Camera", titan: false, flying: false, elemental: false, food: true, youtuber: false, rarity: "Epic" },
  { id: "u73", name: "Burger Speakerman", emojis: "🍔🔊", type: "Speaker", titan: false, flying: false, elemental: false, food: true, youtuber: false, rarity: "Rare" },
  { id: "u74", name: "Taco Clockman", emojis: "🌮⏰", type: "Clock", titan: false, flying: false, elemental: false, food: true, youtuber: false, rarity: "Legendary" },
  { id: "u75", name: "Donut Drillman", emojis: "🍩🔩", type: "Other", titan: false, flying: false, elemental: false, food: true, youtuber: false, rarity: "Uncommon" },
  { id: "u76", name: "Ice Cream TV Woman", emojis: "🍦📺", type: "TV", titan: false, flying: false, elemental: true, food: true, youtuber: false, rarity: "Mythic" },
  { id: "u77", name: "Turkey Titan", emojis: "🦃👑", type: "Other", titan: true, flying: false, elemental: false, food: true, youtuber: false, rarity: "Godly" },
  { id: "u78", name: "Cupcake Cameraman", emojis: "🧁📷", type: "Camera", titan: false, flying: false, elemental: false, food: true, youtuber: false, rarity: "Legendary" },
  { id: "u79", name: "Astro Toilet", emojis: "🛸🚽", type: "Other", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u80", name: "G-Man Toilet", emojis: "😎🚽", type: "Other", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Mythic" },
  { id: "u81", name: "Scientist Toilet", emojis: "🥼🚽", type: "Other", titan: true, flying: false, elemental: false, food: false, youtuber: false, rarity: "Mythic" },
  { id: "u82", name: "Spider Toilet", emojis: "🕷️🚽", type: "Other", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Uncommon" },
  { id: "u83", name: "Rocket Toilet", emojis: "🚀🚽", type: "Other", titan: false, flying: true, elemental: false, food: false, youtuber: false, rarity: "Rare" },
  { id: "u84", name: "Hydra Toilet", emojis: "🐉🚽", type: "Other", titan: true, flying: false, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u85", name: "DJ Toilet", emojis: "🎧🚽", type: "Other", titan: true, flying: false, elemental: false, food: false, youtuber: false, rarity: "Legendary" },
  { id: "u86", name: "Ghost Cameraman", emojis: "👻📷", type: "Camera", titan: false, flying: true, elemental: false, food: false, youtuber: false, rarity: "Legendary" },
  { id: "u87", name: "Pumpkin Farmer Cam", emojis: "🎃📷", type: "Camera", titan: false, flying: false, elemental: false, food: true, youtuber: false, rarity: "Mythic" },
  { id: "u88", name: "Vampire Cameraman", emojis: "🧛📷", type: "Camera", titan: false, flying: true, elemental: false, food: false, youtuber: false, rarity: "Mythic" },
  { id: "u89", name: "Reaper Speakerman", emojis: "💀🔊", type: "Speaker", titan: false, flying: true, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u90", name: "Healer TV Woman", emojis: "💖📺", type: "TV", titan: false, flying: true, elemental: false, food: false, youtuber: false, rarity: "Godly" },
  { id: "u91", name: "Elf Cameraman", emojis: "🧝📷", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Uncommon" },
  { id: "u92", name: "Gingerbread Cam", emojis: "🍪📷", type: "Camera", titan: false, flying: false, elemental: false, food: true, youtuber: false, rarity: "Rare" },
  { id: "u93", name: "Frost Titan Cam", emojis: "🧊📷", type: "Camera", titan: true, flying: true, elemental: true, food: false, youtuber: false, rarity: "Godly" },
  { id: "u94", name: "Bunny Cameraman", emojis: "🐰📷", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Rare" },
  { id: "u95", name: "Egg Launcher Cam", emojis: "🥚📷", type: "Camera", titan: false, flying: false, elemental: false, food: true, youtuber: false, rarity: "Epic" },
  { id: "u96", name: "Mecha Bunny Titan", emojis: "🤖🐰", type: "Other", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Ultimate" },
  { id: "u97", name: "Quantum Cameraman", emojis: "⚛️📷", type: "Camera", titan: false, flying: true, elemental: true, food: false, youtuber: false, rarity: "Ultimate" },
  { id: "u98", name: "Titan Clover Man", emojis: "🍀👑", type: "Other", titan: true, flying: true, elemental: false, food: false, youtuber: false, rarity: "Ultimate" },
  { id: "u99", name: "Leprechaun Cam", emojis: "🌈📷", type: "Camera", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Legendary" },
  { id: "u100", name: "Secret Agent", emojis: "🕵️🕶️", type: "Other", titan: false, flying: false, elemental: false, food: false, youtuber: false, rarity: "Ultimate" }
];

const YOUTUBE_CREATORS = [
  { id: "yt_telanthric", name: "Telanthric", emojis: "🛠️🚽", type: "YouTuber", titan: true, flying: true, elemental: true, food: false, youtuber: true, rarity: "Celestial", weight: 0.5 },
  { id: "yt_doodle", name: "Doodle and Arkey", emojis: "🎭🤣", type: "YouTuber", titan: true, flying: false, elemental: false, food: false, youtuber: true, rarity: "Ultimate", weight: 0.75 },
  { id: "yt_iamevan", name: "iamEvan", emojis: "💻⚡", type: "YouTuber", titan: true, flying: true, elemental: true, food: false, youtuber: true, rarity: "Ultimate", weight: 0.75 },
  { id: "yt_thinknoodles", name: "Thinknoodles", emojis: "🍜🚪", type: "YouTuber", titan: false, flying: false, elemental: false, food: true, youtuber: true, rarity: "Godly", weight: 2.0 },
  { id: "yt_sunny", name: "Sunny and Melon", emojis: "☀️🍉", type: "YouTuber", titan: false, flying: true, elemental: true, food: true, youtuber: true, rarity: "Godly", weight: 2.0 },
  { id: "yt_digito", name: "Digito", emojis: "🔥👑", type: "YouTuber", titan: true, flying: false, elemental: true, food: false, youtuber: true, rarity: "Godly", weight: 2.0 },
  { id: "yt_flintt", name: "Flintt", emojis: "🔥⚡", type: "YouTuber", titan: false, flying: true, elemental: true, food: false, youtuber: true, rarity: "Godly", weight: 2.0 },
  { id: "yt_bemmy", name: "BemmyBlox", emojis: "🦆💎", type: "YouTuber", titan: false, flying: true, elemental: false, food: false, youtuber: true, rarity: "Mythic", weight: 5.0 },
  { id: "yt_gravy", name: "Gravycatman", emojis: "🐱🍲", type: "YouTuber", titan: true, flying: false, elemental: false, food: true, youtuber: true, rarity: "Mythic", weight: 5.0 },
  { id: "yt_bitcoin", name: "MrBitcoin", emojis: "🪙📢", type: "YouTuber", titan: false, flying: false, elemental: false, food: false, youtuber: true, rarity: "Mythic", weight: 5.0 },
  { id: "yt_lonnie", name: "MoreLonnie", emojis: "😎🎮", type: "YouTuber", titan: false, flying: false, elemental: false, food: false, youtuber: true, rarity: "Mythic", weight: 5.0 },
  { id: "yt_socks", name: "Socksfor1", emojis: "🧦🚀", type: "YouTuber", titan: false, flying: true, elemental: false, food: false, youtuber: true, rarity: "Legendary", weight: 11.7 },
  { id: "yt_taj", name: "manofTaj", emojis: "🏆⚔️", type: "YouTuber", titan: true, flying: false, elemental: false, food: false, youtuber: true, rarity: "Legendary", weight: 11.7 },
  { id: "yt_saito", name: "SaitoBlox", emojis: "⚔️🌀", type: "YouTuber", titan: false, flying: false, elemental: true, food: false, youtuber: true, rarity: "Legendary", weight: 11.6 },
  { id: "yt_dino", name: "DinoBlox", emojis: "🦖🧱", type: "YouTuber", titan: false, flying: false, elemental: false, food: false, youtuber: true, rarity: "Epic", weight: 11.7 },
  { id: "yt_andy", name: "AndyBlocks", emojis: "🧱🍀", type: "YouTuber", titan: false, flying: false, elemental: false, food: false, youtuber: true, rarity: "Epic", weight: 11.7 },
  { id: "yt_banana", name: "BananaBlocks", emojis: "🍌🧱", type: "YouTuber", titan: false, flying: false, elemental: false, food: true, youtuber: true, rarity: "Epic", weight: 11.6 }
];

const ENDING_NAMES = [
  "First Victory", "Speedrunner Win", "Extreme 50 Survivor", "3-Win Streak", "10-Win Legend",
  "Titan Hunter", "5-Boss Rush Champion", "Robber Catcher", "Wipe Master", "No-Wipe Purist",
  "1-Minute Unbeatable Survivor", "5-Minute Troll Survivor", "10-Minute Admin God", "Creator Catcher", "Golden Plunger (100 Clicks)",
  "10 Billion Clicks Emperor (+1,000 Coins)", "Crate Beginner", "10x Crate Whale", "Thinknoodles Fan", "Doodle & Arkey Prankster",
  "iamEvan Co-Creator", "Lucky Wheel Winner", "Firework Showman", "Promo Code Hunter", "Master Safe Cracker",
  "Custom Deck Strategist", "Foodie Detective", "Elemental Master", "Clockwork Genius", "TV Alliance Hero",
  "Speaker Squad Leader", "Camera Commander", "Ground Control", "Sky Patrol", "Secret Agent Found",
  "Chef TV Gourmet", "Pizza Rain Party", "Multiplayer Winner", "2027 Celebrator", "Zero Mistakes",
  "Last Card Standing", "Coin Collector (500)", "Rich Tycoon (2000)", "Booster User", "Background Stylist",
  "Quest Completer", "Socksfor1 Astronaut", "BemmyBlox Trader", "Ultimate Collector", "Celestial Telanthric Jackpot!"
];

function getPlayablePool() {
  const unlocked = YOUTUBE_CREATORS.filter(c => save.unlockedCreators.includes(c.id));
  return [...BASE_UNITS, ...BASE_UNITS_B, ...unlocked];
}
// ==========================================
// game.js - Part 3 of 4
// ==========================================

const CRATE_DEFS = {
  youtube: {
    id: "youtube",
    name: "🎬 YouTube Creator Crate",
    icon: "🎬📦",
    price: 50,
    desc: "17 TTD YouTubers! Sole 0.5% Celestial Telanthric, Ultimates Doodle & Arkey + iamEvan, and Godly Thinknoodles!",
    pool: YOUTUBE_CREATORS
  },
  blackmarket: {
    id: "blackmarket",
    name: "🏴‍☠️ Black Market Crate",
    icon: "🏴‍☠️📦",
    price: 75,
    desc: "High-tier Godly & Ultimate TTD units + bonus Half-Board Wipes!",
    pool: [
      { id: "u13", name: "Corrupted Cameraman", emojis: "🟣📷", rarity: "Godly", weight: 25 },
      { id: "u14", name: "Golden Cameraman", emojis: "🏆📷", rarity: "Godly", weight: 25 },
      { id: "u71", name: "Chef TV Man", emojis: "👨‍🍳📺", rarity: "Godly", weight: 25 },
      { id: "u46", name: "Upgraded Titan Clock", emojis: "⏳🌟", rarity: "Ultimate", weight: 15 },
      { id: "u67", name: "Void Titan", emojis: "🌌👁️", rarity: "Ultimate", weight: 10 }
    ]
  },
  contraband: {
    id: "contraband",
    name: "☢️ Contraband Jackpot Crate",
    icon: "☢️📦",
    price: 120,
    desc: "Massive coin jackpots, bonus wipes & Ultimate Titans!",
    pool: [
      { id: "jackpot_coins", name: "+250 Bonus Coins", emojis: "💰🪙", rarity: "Godly", weight: 40, isCoins: 250 },
      { id: "jackpot_wipes", name: "+3 Half-Board Wipes", emojis: "💣🔥", rarity: "Godly", weight: 30, isWipes: 3 },
      { id: "u51", name: "Sinister Titan Clock", emojis: "😈⏰", rarity: "Ultimate", weight: 15 },
      { id: "u29", name: "Hyper Titan Spk", emojis: "🔴🔊", rarity: "Ultimate", weight: 15 }
    ]
  }
};

function renderCrateCardHTML(crateKey, mode) {
  const c = CRATE_DEFS[crateKey];
  const owned = save.crates[crateKey] || 0;
  const oddsId = "odds_" + mode + "_" + crateKey;
  const hoverId = "hover_" + mode + "_" + crateKey;

  const oddsRows = c.pool.map(item =>
    `<div style="display:flex;justify-content:space-between;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.08);">
      <span>${item.emojis} <strong>${item.name}</strong> (${item.rarity})</span>
      <span style="color:#facc15;">${item.weight}%</span>
    </div>`
  ).join("");

  const buttons = mode === "shop"
    ? `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-top:8px;">
        <button class="btn-green" style="font-size:0.72rem;" onclick="buyCrates('${crateKey}',1)">1x (${c.price}🪙)</button>
        <button class="btn-blue" style="font-size:0.72rem;" onclick="buyCrates('${crateKey}',3)">3x (${c.price * 3}🪙)</button>
        <button class="btn-purple" style="font-size:0.72rem;" onclick="buyCrates('${crateKey}',5)">5x (${c.price * 5}🪙)</button>
        <button class="btn-amber" style="font-size:0.72rem;" onclick="buyCrates('${crateKey}',10)">10x (${c.price * 10}🪙)</button>
      </div>`
    : `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-top:8px;">
        <button class="btn-green" style="font-size:0.72rem;" onclick="openCratesFromInventory('${crateKey}',1)">Open 1x</button>
        <button class="btn-blue" style="font-size:0.72rem;" onclick="openCratesFromInventory('${crateKey}',3)">Open 3x</button>
        <button class="btn-purple" style="font-size:0.72rem;" onclick="openCratesFromInventory('${crateKey}',5)">Open 5x</button>
        <button class="btn-amber" style="font-size:0.72rem;" onclick="openCratesFromInventory('${crateKey}',10)">Open 10x</button>
      </div>`;

  return `<div class="inv-section"
    onmouseenter="document.getElementById('${hoverId}').classList.remove('hidden')"
    onmouseleave="document.getElementById('${hoverId}').classList.add('hidden')"
    onclick="document.getElementById('${hoverId}').classList.remove('hidden')">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <strong>${c.name}</strong>
      <span style="font-size:0.78rem;color:#38bdf8;">Owned: ${owned}</span>
    </div>
    <div style="font-size:0.78rem;color:#cbd5e1;margin-top:3px;">${c.desc}</div>
    <div id="${hoverId}" class="hidden" style="margin-top:6px;padding:6px 8px;background:rgba(56,189,248,0.16);border:1px solid #38bdf8;border-radius:8px;display:flex;justify-content:space-between;align-items:center;font-size:0.76rem;">
      <span>🎲 Would you like to look at the chances?</span>
      <button class="btn-teal" style="font-size:0.72rem;padding:4px 8px;" onclick="event.stopPropagation();document.getElementById('${oddsId}').classList.toggle('hidden')">📊 View Chances</button>
    </div>
    <div id="${oddsId}" class="hidden" style="margin-top:6px;padding:8px;background:rgba(2,6,23,0.85);border-radius:8px;font-size:0.75rem;max-height:140px;overflow-y:auto;">
      <div style="font-weight:800;color:#facc15;margin-bottom:4px;">📊 Exact Drop Chances:</div>
      ${oddsRows}
    </div>
    ${buttons}
  </div>`;
}

function openShopModal() {
  playSFX("click");
  const lvl = save.blasterLevel || 1;
  const upgCost = lvl * 40;
  const vis = getBlasterVisuals();
  const upgBtn = lvl >= 10
    ? `<button class="btn-green" disabled>🌟 MAX LV 10</button>`
    : `<button class="btn-amber" onclick="upgradeBlasterDamage()">⬆️ Upgrade (${upgCost}🪙)</button>`;

  document.getElementById("shopItemsList").innerHTML =
    `<div class="inv-section" style="border:2px solid #facc15;background:rgba(245,158,11,0.12);display:flex;justify-content:space-between;align-items:center;gap:8px;">
      <div>
        <strong style="color:#facc15;">${vis.icon} Blaster Damage Upgrade (Lv ${lvl}/10)</strong>
        <div style="font-size:0.76rem;color:#e2e8f0;margin-top:2px;">Currently deals <strong>${lvl} DMG</strong> per laser shot in Boss Rush! (Evolves at Lv 3, 5 &amp; 8)</div>
      </div>
      ${upgBtn}
    </div>` +
    renderCrateCardHTML("youtube", "shop") +
    renderCrateCardHTML("blackmarket", "shop") +
    renderCrateCardHTML("contraband", "shop") +
    `<div class="inv-section" style="display:flex;justify-content:space-between;align-items:center;">
      <div><strong>💣 Half-Board Wipe Pack (+2)</strong><div style="font-size:0.75rem;color:#cbd5e1;">Removes half the wrong units</div></div>
      <button class="btn-purple" onclick="buyShopItem('wipe',40)">Buy (40🪙)</button>
    </div>
    <div class="inv-section" style="display:flex;justify-content:space-between;align-items:center;">
      <div><strong>⚡ 2x Coin &amp; Luck Booster</strong><div style="font-size:0.75rem;color:#cbd5e1;">2x Celestial/Ultimate luck + 2x win coins</div></div>
      <button class="btn-indigo" onclick="buyShopItem('boost',45)">Buy (45🪙)</button>
    </div>`;
  openModal("shopModal");
}

function buyCrates(crateKey, qty) {
  const c = CRATE_DEFS[crateKey];
  const cost = c.price * qty;
  if (save.coins < cost) { showToast("❌ Not enough coins! Need " + cost + " Coins."); return; }
  save.coins -= cost;
  save.crates[crateKey] = (save.crates[crateKey] || 0) + qty;
  if (qty >= 10) unlockEnding(18, "10x Crate Whale");
  playSFX("win");
  persistSave();
  openShopModal();
  showToast("✅ Bought " + qty + "x " + c.name + "! Check your 🎒 Inventory.");
}

function buyShopItem(type, cost) {
  if (save.coins < cost) { showToast("❌ Not enough coins!"); return; }
  save.coins -= cost;
  if (type === "wipe") save.wipes += 2;
  if (type === "boost") save.boosts += 1;
  playSFX("click");
  persistSave();
  openShopModal();
  showToast("✅ Purchased item!");
}

function buyBoost() {
  if (save.coins < 45) { showToast("❌ Need 45 Coins!"); return; }
  save.coins -= 45;
  save.boosts += 1;
  playSFX("click");
  persistSave();
  showToast("⚡ Bought +1 Booster! Activate it in your 🎒 Inventory.");
}

function openInventoryModal() {
  playSFX("click");
  const lvl = save.blasterLevel || 1;
  const vis = getBlasterVisuals();
  const bgButtons = save.unlockedBgs.map(bg =>
    `<button class="${save.activeBg === bg ? 'btn-green' : 'btn-dark'}" style="font-size:0.72rem;padding:6px;" onclick="equipBackground('${bg}')">${save.activeBg === bg ? '✅ ' : ''}${bg}</button>`
  ).join("");

  document.getElementById("inventoryContent").innerHTML = `
    <div class="inv-section" style="display:flex;justify-content:space-around;text-align:center;">
      <div><div style="font-size:0.74rem;color:#94a3b8;">Coins</div><strong style="color:#facc15;">🪙 ${save.coins}</strong></div>
      <div><div style="font-size:0.74rem;color:#94a3b8;">Blaster</div><strong>${vis.icon} Lv ${lvl} (${lvl} DMG)</strong></div>
      <div><div style="font-size:0.74rem;color:#94a3b8;">Wipes</div><strong>💣 ${save.wipes}</strong></div>
      <div><div style="font-size:0.74rem;color:#94a3b8;">Boosters</div><strong>⚡ ${save.boosts} ${save.activeBoost ? '(ON)' : ''}</strong></div>
    </div>
    <button class="btn-indigo" style="width:100%;margin-bottom:8px;" onclick="activateInventoryBoost()">⚡ Activate Booster (${save.boosts})</button>
    <h4 style="margin:6px 0;color:#facc15;">📦 Your Crates (Tap/Hover to View Chances)</h4>
    ${renderCrateCardHTML("youtube", "inv")}
    ${renderCrateCardHTML("blackmarket", "inv")}
    ${renderCrateCardHTML("contraband", "inv")}
    <h4 style="margin:6px 0;color:#c4b5fd;">🎨 Backgrounds</h4>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">${bgButtons}</div>
  `;
  openModal("inventoryModal");
}

function activateInventoryBoost() {
  if (save.activeBoost) { showToast("⚡ Booster already active!"); return; }
  if (save.boosts <= 0) { showToast("❌ No boosters left!"); return; }
  save.boosts -= 1;
  save.activeBoost = true;
  unlockEnding(44, "Booster User");
  playSFX("win");
  persistSave();
  openInventoryModal();
  showToast("⚡ 2x Coin & Luck Booster activated!");
}

function rollSingleFromPool(pool) {
  const adjusted = pool.map(item => {
    let w = item.weight;
    if (save.activeBoost && (item.rarity === "Celestial" || item.rarity === "Ultimate")) w *= 2;
    return { ...item, adjWeight: w };
  });
  const total = adjusted.reduce((sum, i) => sum + i.adjWeight, 0);
  let r = Math.random() * total;
  for (const item of adjusted) {
    if (r < item.adjWeight) return item;
    r -= item.adjWeight;
  }
  return adjusted[adjusted.length - 1];
}

function openCratesFromInventory(crateKey, qty) {
  const owned = save.crates[crateKey] || 0;
  if (owned < qty) { showToast("❌ You only have " + owned + " of that crate!"); return; }

  closeModal("inventoryModal");
  closeModal("shopModal");

  save.crates[crateKey] -= qty;
  save.quests.cratesOpened += qty;
  unlockEnding(17, "Crate Beginner");

  const crate = CRATE_DEFS[crateKey];
  const pulls = [];
  for (let i = 0; i < qty; i++) {
    const drop = rollSingleFromPool(crate.pool);
    const isNew = !drop.isCoins && !drop.isWipes && !save.unlockedCreators.includes(drop.id);
    if (drop.isCoins) save.coins += drop.isCoins;
    else if (drop.isWipes) save.wipes += drop.isWipes;
    else if (isNew) save.unlockedCreators.push(drop.id);
    if (drop.id === "yt_telanthric") unlockEnding(50, "Celestial Telanthric Jackpot!");
    if (drop.id === "yt_thinknoodles") unlockEnding(19, "Thinknoodles Fan");
    if (drop.id === "yt_doodle") unlockEnding(20, "Doodle & Arkey Prankster");
    if (drop.id === "yt_iamevan") unlockEnding(21, "iamEvan Co-Creator");
    pulls.push({ ...drop, isNew });
  }

  save.activeBoost = false;
  persistSave();
  playCinematicCrateOpening(crate, pulls);
}

function playCinematicCrateOpening(crate, pulls) {
  const overlay = document.getElementById("cinematicCrateOverlay");
  const titleEl = document.getElementById("cinematicCrateTitle");
  const iconEl = document.getElementById("cinematicCrateIcon");
  const reelEl = document.getElementById("cinematicReel");
  const gridEl = document.getElementById("batchResultsGrid");
  const closeBtn = document.getElementById("closeCinematicBtn");

  overlay.classList.remove("hidden");
  gridEl.classList.add("hidden");
  closeBtn.classList.add("hidden");
  iconEl.textContent = crate.icon;
  iconEl.classList.add("crate-shaking");
  titleEl.textContent = "🎬 Opening " + pulls.length + "x " + crate.name + "...";

  const rankOrder = { Celestial: 6, Ultimate: 5, Godly: 4, Mythic: 3, Legendary: 2, Epic: 1 };
  const bestPull = [...pulls].sort((a, b) => (rankOrder[b.rarity] || 0) - (rankOrder[a.rarity] || 0))[0];

  let ticks = 0;
  const spinTimer = setInterval(() => {
    playSFX("spin");
    const sample = crate.pool[Math.floor(Math.random() * crate.pool.length)];
    reelEl.innerHTML = sample.emojis + " " + sample.name + ' <span style="font-size:0.85rem;color:#94a3b8;">(' + sample.rarity + ')</span>';
    ticks++;
    if (ticks >= 16) {
      clearInterval(spinTimer);
      iconEl.classList.remove("crate-shaking");
      iconEl.textContent = bestPull.rarity === "Celestial" ? "🌌✨" : "🎉📦";
      titleEl.textContent = pulls.length === 1 ? "🎊 Crate Unlocked!" : "🎊 " + pulls.length + "x Crate Results!";
      reelEl.innerHTML = '⭐ Best Pull: ' + bestPull.emojis + ' <span style="color:#facc15;">' + bestPull.name + '</span> (' + bestPull.rarity + ')!';

      gridEl.innerHTML = pulls.map(p => {
        const border = p.rarity === "Celestial" ? "#38bdf8" : p.rarity === "Ultimate" ? "#facc15" : "#94a3b8";
        const newTag = p.isNew ? '<span style="color:#4ade80;">NEW!</span>' : '';
        return '<div class="pull-badge" style="border-color:' + border + ';">' + p.emojis + ' ' + p.name + ' <span style="color:#facc15;">[' + p.rarity + ']</span> ' + newTag + '</div>';
      }).join("");

      gridEl.classList.remove("hidden");
      closeBtn.classList.remove("hidden");
      if (bestPull.rarity === "Celestial" || bestPull.rarity === "Ultimate") {
        playSFX("jackpot");
        launchFirework("🎆");
        launchFirework("🌟");
      } else {
        playSFX("win");
      }
    }
  }, 95);
}

function closeCinematicOverlay() {
  document.getElementById("cinematicCrateOverlay").classList.add("hidden");
}
// ==========================================
// game.js - Part 4 of 4 (Toilet Clicker Tycoon + Blaster Upgrades)
// ==========================================

let currentMode = "solo";
let boardUnits = [];
let playerSecret = null;
let botSecret = null;
let guessMode = false;
let matchTimer = null;
let timeLeft = 90;
let bossStage = 1;
let bossHP = 15;
let bossMoveInterval = null;
let robberTimeout = null;
let unbeatableInterval = null;
let unbeatableSeconds = 0;
let peer = null;
let conn = null;

const BOSS_ROSTER = [
  { name: "G-Man Skibidi Toilet", sprite: "😎🚽", hp: 15, bg: "linear-gradient(135deg, #1e1b4b, #7f1d1d)" },
  { name: "Scientist Mech Toilet", sprite: "🥼🚽", hp: 20, bg: "linear-gradient(135deg, #31102f, #991b1b)" },
  { name: "Astro Juggernaut Toilet", sprite: "🛸🚽", hp: 25, bg: "linear-gradient(135deg, #090d16, #6d28d9)" },
  { name: "Sinister Titan Clock", sprite: "😈⏰", hp: 30, bg: "linear-gradient(135deg, #291d05, #b91c1c)" },
  { name: "Celestial Telanthric Boss", sprite: "🛠️🚽", hp: 40, bg: "linear-gradient(135deg, #042f2e, #1d4ed8, #7e22ce)" }
];

let bossPosX = 50;
let bossPosY = 42;
let aimX = 50;
let aimY = 42;
let isFiring = false;
let fireLoopInterval = null;

// ==========================================
// Full-Page Toilet Clicker & Upgrades
// ==========================================

const TC_UPGRADE_DEFS = [
  { key: "plunger", name: "🪠 Golden Plunger", baseCost: 25, clickBonus: 2, secBonus: 0, desc: "+2 Coins & +2 Clicks per tap" },
  { key: "turbo", name: "🌪️ Turbo Flush", baseCost: 100, clickBonus: 10, secBonus: 0, desc: "+10 Coins & +10 Clicks per tap" },
  { key: "drone", name: "🛸 Auto-Flush Drone", baseCost: 150, clickBonus: 0, secBonus: 5, desc: "+5 Coins & +5 Clicks every second" },
  { key: "press", name: "🤖 Titan Toilet Press", baseCost: 500, clickBonus: 75, secBonus: 25, desc: "+75/click & +25/sec" },
  { key: "factory", name: "🌌 Cosmic Toilet Factory", baseCost: 2500, clickBonus: 500, secBonus: 250, desc: "+500/click & +250/sec toward 10B!" }
];

function getToiletStats() {
  const u = save.tcUpgrades || { plunger: 0, turbo: 0, drone: 0, press: 0, factory: 0 };
  const perClick = 1 + (u.plunger * 2) + (u.turbo * 10) + (u.press * 75) + (u.factory * 500);
  const perSec = (u.drone * 5) + (u.press * 25) + (u.factory * 250);
  return { perClick, perSec };
}

function openToiletClickerPage() {
  playSFX("click");
  document.getElementById("menuScreen").classList.add("hidden");
  document.getElementById("toiletClickerScreen").classList.remove("hidden");
  renderToiletClickerPage();
}

function closeToiletClickerPage() {
  playSFX("click");
  document.getElementById("toiletClickerScreen").classList.add("hidden");
  document.getElementById("menuScreen").classList.remove("hidden");
}

function renderToiletClickerPage() {
  const stats = getToiletStats();
  document.getElementById("tcPageClicks").textContent = save.clicks.toLocaleString();
  document.getElementById("tcPerClickDisplay").textContent = stats.perClick.toLocaleString();
  document.getElementById("tcPerSecDisplay").textContent = stats.perSec.toLocaleString();

  document.getElementById("tcUpgradesList").innerHTML = TC_UPGRADE_DEFS.map(item => {
    const lvl = (save.tcUpgrades && save.tcUpgrades[item.key]) || 0;
    const cost = Math.round(item.baseCost * Math.pow(1.45, lvl));
    return `<div class="inv-section" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:0;">
      <div>
        <strong>${item.name} (Lv ${lvl})</strong>
        <div style="font-size:0.75rem;color:#cbd5e1;">${item.desc}</div>
      </div>
      <button class="btn-amber" onclick="buyToiletUpgrade('${item.key}')">Buy (${cost.toLocaleString()}🪙)</button>
    </div>`;
  }).join("");
}

function buyToiletUpgrade(key) {
  const item = TC_UPGRADE_DEFS.find(x => x.key === key);
  if (!item) return;
  const lvl = (save.tcUpgrades && save.tcUpgrades[key]) || 0;
  const cost = Math.round(item.baseCost * Math.pow(1.45, lvl));
  if (save.coins < cost) { showToast("❌ Need " + cost.toLocaleString() + " Coins!"); return; }
  save.coins -= cost;
  save.tcUpgrades[key] = lvl + 1;
  playSFX("win");
  persistSave();
  renderToiletClickerPage();
  showToast("✅ Upgraded " + item.name + " to Lv " + save.tcUpgrades[key] + "!");
}

function checkToiletMilestones() {
  if (save.clicks >= 100) unlockEnding(15, "Golden Plunger (100 Clicks)");
  if (save.clicks >= 10000000000 && !save.unlockedEndings.includes(16)) {
    save.coins += 1000;
    unlockEnding(16, "10 Billion Clicks Emperor (+1,000 Coins)");
    playSFX("jackpot");
    launchFirework("🚽");
    launchFirework("🏆");
    showToast("🏆 10 BILLION CLICKS REACHED! +1,000 Coins Awarded!");
  }
}

function clickToilet(e) {
  const stats = getToiletStats();
  save.clicks += stats.perClick;
  save.quests.clicks += stats.perClick;
  save.coins += stats.perClick;
  playSFX("click");

  if (e && e.clientX) {
    const pop = document.createElement("div");
    pop.className = "dmg-popup";
    pop.textContent = "+" + stats.perClick.toLocaleString() + " 🪙";
    pop.style.left = (e.clientX - 20) + "px";
    pop.style.top = (e.clientY - 20) + "px";
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 650);
  }

  checkToiletMilestones();
  persistSave();
  if (!document.getElementById("toiletClickerScreen").classList.contains("hidden")) {
    renderToiletClickerPage();
  }
}

setInterval(() => {
  const stats = getToiletStats();
  if (stats.perSec > 0) {
    save.clicks += stats.perSec;
    save.coins += stats.perSec;
    checkToiletMilestones();
    persistSave();
    if (!document.getElementById("toiletClickerScreen").classList.contains("hidden")) {
      renderToiletClickerPage();
    }
  }
}, 1000);

// ==========================================
// Blaster Damage Upgrade & Zoom-In Blaster
// ==========================================

function getBlasterVisuals() {
  const lvl = save.blasterLevel || 1;
  if (lvl >= 8) return { icon: "🌌⚡", boltColor: "linear-gradient(180deg, #fff, #c084fc, #7e22ce)" };
  if (lvl >= 5) return { icon: "🔥🚀", boltColor: "linear-gradient(180deg, #fff, #facc15, #ea580c)" };
  if (lvl >= 3) return { icon: "⚡🔫", boltColor: "linear-gradient(180deg, #fff, #22d3ee, #0284c7)" };
  return { icon: "🔫", boltColor: "linear-gradient(180deg, #fff, #38bdf8, #2563eb)" };
}

function upgradeBlasterDamage() {
  const lvl = save.blasterLevel || 1;
  if (lvl >= 10) { showToast("🌟 Blaster is already MAX Level 10!"); return; }
  const cost = lvl * 40;
  if (save.coins < cost) { showToast("❌ Need " + cost + " Coins to upgrade Blaster!"); return; }
  save.coins -= cost;
  save.blasterLevel = lvl + 1;
  playSFX("jackpot");
  persistSave();
  syncZoomOverlayUI();
  if (!document.getElementById("shopModal").classList.contains("hidden")) openShopModal();
  showToast("🔫 Blaster Upgraded to Lv " + save.blasterLevel + " (" + save.blasterLevel + " DMG/hit)!");
}

function renderBossArena() {
  const bossBar = document.getElementById("bossRushBar");
  const b = BOSS_ROSTER[bossStage - 1];
  const pct = Math.max(0, Math.round((bossHP / b.hp) * 100));
  bossBar.style.background = b.bg;
  bossBar.style.border = "2px solid #facc15";
  bossBar.style.padding = "10px";

  bossBar.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.82rem;font-weight:800;color:#fde047;margin-bottom:4px;">
      <span>🔫 BOSS ${bossStage}/5: ${b.name}</span>
      <span id="bossSubHp">HP: ${bossHP} / ${b.hp}</span>
    </div>
    <div class="boss-hp-track">
      <div id="bossHpFill" class="boss-hp-fill" style="width:${pct}%;"></div>
    </div>
    <div style="display:flex;justify-content:center;align-items:center;gap:12px;margin-top:6px;">
      <span style="font-size:2.3rem;">${b.sprite}</span>
      <button class="btn-amber" style="padding:10px 16px;font-size:0.92rem;box-shadow:0 0 14px rgba(245,158,11,0.7);" onclick="openZoomBlaster()">🔍 ZOOM IN & EQUIP BLASTER 🔫</button>
    </div>
  `;
  syncZoomOverlayUI();
}

function syncZoomOverlayUI() {
  const b = BOSS_ROSTER[bossStage - 1];
  if (!b) return;
  const pct = Math.max(0, Math.round((bossHP / b.hp) * 100));
  const lvl = save.blasterLevel || 1;
  const vis = getBlasterVisuals();

  const nameEl = document.getElementById("zoomBossName");
  const hpText = document.getElementById("zoomBossHpText");
  const hpFill = document.getElementById("zoomHpFill");
  const sprite = document.getElementById("zoomBossSprite");
  const gunEl = document.getElementById("zoomFpGun");
  const dmgLbl = document.getElementById("zoomDmgLabel");
  const upgBtn = document.getElementById("zoomUpgradeBtn");

  if (nameEl) nameEl.textContent = "🔫 BOSS " + bossStage + "/5: " + b.name;
  if (hpText) hpText.textContent = "HP: " + bossHP + " / " + b.hp;
  if (hpFill) hpFill.style.width = pct + "%";
  if (sprite) sprite.textContent = b.sprite;
  if (gunEl) gunEl.textContent = vis.icon;
  if (dmgLbl) dmgLbl.textContent = lvl;
  if (upgBtn) upgBtn.textContent = lvl >= 10 ? "🌟 MAX LV 10" : "⬆️ +1 DMG (" + (lvl * 40) + "🪙)";
}

function openZoomBlaster() {
  playSFX("click");
  syncZoomOverlayUI();
  document.getElementById("zoomBlasterOverlay").classList.remove("hidden");
}

function closeZoomBlaster() {
  stopHoldFire();
  document.getElementById("zoomBlasterOverlay").classList.add("hidden");
}

function moveBossTarget() {
  bossPosX = 15 + Math.floor(Math.random() * 70);
  bossPosY = 22 + Math.floor(Math.random() * 48);
  const sprite = document.getElementById("zoomBossSprite");
  if (sprite) {
    sprite.style.left = bossPosX + "%";
    sprite.style.top = bossPosY + "%";
  }
}

function aimZoomGun(e) {
  const arena = document.getElementById("zoomArena");
  if (!arena) return;
  const rect = arena.getBoundingClientRect();
  aimX = Math.max(6, Math.min(94, ((e.clientX - rect.left) / rect.width) * 100));
  aimY = Math.max(10, Math.min(82, ((e.clientY - rect.top) / rect.height) * 100));

  const ch = document.getElementById("zoomCrosshair");
  const gun = document.getElementById("zoomFpGun");
  if (ch) { ch.style.left = aimX + "%"; ch.style.top = aimY + "%"; }
  if (gun) { gun.style.right = (92 - aimX * 0.75) + "%"; }
}

function arenaPointerDown(e) {
  aimZoomGun(e);
  if (e.pointerType === "mouse") {
    startHoldFire(e);
  }
}

function arenaPointerUp(e) {
  if (e.pointerType === "mouse") {
    stopHoldFire();
  }
}

function startHoldFire(e) {
  if (e) e.preventDefault();
  if (isFiring) return;
  isFiring = true;
  fireZoomShot();
  clearInterval(fireLoopInterval);
  fireLoopInterval = setInterval(() => {
    if (isFiring) fireZoomShot();
  }, 130);
}

function stopHoldFire() {
  isFiring = false;
  clearInterval(fireLoopInterval);
}

function fireZoomShot() {
  const arena = document.getElementById("zoomArena");
  if (!arena || bossHP <= 0) return;

  playSFX("click");

  const gun = document.getElementById("zoomFpGun");
  if (gun) {
    gun.style.transform = "translateY(14px) rotate(12deg) scale(1.12)";
    setTimeout(() => { if (gun) gun.style.transform = "translateY(0) rotate(0deg) scale(1)"; }, 65);
  }

  const bolt = document.createElement("div");
  bolt.className = "laser-bolt";
  bolt.style.background = getBlasterVisuals().boltColor;
  bolt.style.left = (aimX + 8) + "%";
  bolt.style.top = "88%";
  arena.appendChild(bolt);
  requestAnimationFrame(() => {
    bolt.style.left = aimX + "%";
    bolt.style.top = aimY + "%";
    bolt.style.opacity = "0.2";
  });
  setTimeout(() => bolt.remove(), 120);

  const dist = Math.hypot(aimX - bossPosX, aimY - bossPosY);
  if (dist <= 16) {
    const rect = arena.getBoundingClientRect();
    hitMovingBoss({
      clientX: rect.left + (bossPosX / 100) * rect.width,
      clientY: rect.top + (bossPosY / 100) * rect.height
    });
  }
}

function spawnDamagePopup(e, dmg) {
  const pop = document.createElement("div");
  pop.className = "dmg-popup";
  pop.textContent = "-" + dmg + " HP 💥";
  const x = (e && e.clientX) ? e.clientX : window.innerWidth / 2;
  const y = (e && e.clientY) ? e.clientY : 220;
  pop.style.left = (x - 24) + "px";
  pop.style.top = (y - 18) + "px";
  document.body.appendChild(pop);
  setTimeout(() => pop.remove(), 650);
}

function openModal(id) { document.getElementById(id).classList.remove("hidden"); }
function closeModal(id) { document.getElementById(id).classList.add("hidden"); }

function updateTopStats() {
  document.getElementById("streakDisplay").textContent = save.streak;
  document.getElementById("coinDisplay").textContent = save.coins.toLocaleString();
  document.getElementById("wipeDisplay").textContent = save.wipes;
  document.getElementById("blasterLvlDisplay").textContent = save.blasterLevel || 1;
  document.getElementById("secretDisplay").textContent = save.unlockedEndings.length;
  document.getElementById("endingBtnDisplay").textContent = save.unlockedEndings.length;
  document.getElementById("boostDisplay").textContent = save.boosts;
  document.getElementById("clickCountDisplay").textContent = save.clicks.toLocaleString();
  document.getElementById("safeTriesDisplay").textContent = save.safeTries;
  const totalCrates = (save.crates.youtube || 0) + (save.crates.blackmarket || 0) + (save.crates.contraband || 0);
  document.getElementById("invCrateBadge").textContent = totalCrates;
  if (save.adminUnlocked) document.getElementById("trollPanelBtn").classList.remove("hidden");
}

function equipBackground(name) {
  if (!BACKGROUNDS[name]) return;
  save.activeBg = name;
  document.documentElement.style.setProperty("--bg-theme", BACKGROUNDS[name]);
  unlockEnding(45, "Background Stylist");
  persistSave();
  renderQuickBgButtons();
  if (!document.getElementById("inventoryModal").classList.contains("hidden")) openInventoryModal();
}

function renderQuickBgButtons() {
  document.getElementById("bgButtonsGrid").innerHTML = Object.keys(BACKGROUNDS).slice(0, 8).map(bg =>
    `<button class="${save.activeBg === bg ? 'btn-green' : 'btn-dark'}" onclick="equipBackground('${bg}')">${bg.split(' ')[0]}</button>`
  ).join("");
}

function unlockEnding(id, title) {
  if (!save.unlockedEndings.includes(id)) {
    save.unlockedEndings.push(id);
    save.coins += 25;
    persistSave();
    showToast("🏆 Secret Ending #" + id + ": " + title + " (+25 Coins)!");
    appendChat("🏆 Secret Ending #" + id + " Unlocked: " + title + " (+25 Coins)!");
  }
}

function clearMatchTimers() {
  clearInterval(matchTimer);
  clearInterval(bossMoveInterval);
  clearInterval(unbeatableInterval);
  clearInterval(fireLoopInterval);
  clearTimeout(robberTimeout);
  isFiring = false;
}

function showMatchResult(title, desc) {
  clearMatchTimers();
  document.getElementById("resultModalTitle").textContent = title;
  document.getElementById("resultModalDesc").textContent = desc;
  openModal("matchResultModal");
}

function startGame(mode) {
  currentMode = mode;
  guessMode = false;
  clearMatchTimers();
  playSFX("click");

  const pool = getPlayablePool();
  const count = mode === "extreme50" ? Math.min(50, pool.length) : 24;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  boardUnits = shuffled.slice(0, count).map(u => ({ ...u, eliminated: false }));

  playerSecret = boardUnits[Math.floor(Math.random() * boardUnits.length)];
  botSecret = boardUnits[Math.floor(Math.random() * boardUnits.length)];

  document.getElementById("menuScreen").classList.add("hidden");
  document.getElementById("toiletClickerScreen").classList.add("hidden");
  document.getElementById("gameScreen").classList.remove("hidden");
  document.getElementById("activeModeTitle").textContent = mode.toUpperCase();
  document.getElementById("secretUnitName").textContent = playerSecret.emojis + " " + playerSecret.name;
  document.getElementById("matchWipeDisplay").textContent = save.wipes;
  document.getElementById("chatLog").innerHTML = "";
  document.getElementById("robberBanner").classList.add("hidden");
  appendChat("🎮 Match started! Ask questions or eliminate wrong units.");

  const timerBadge = document.getElementById("timerBadge");
  if (mode === "fast") {
    timeLeft = 90;
    timerBadge.classList.remove("hidden");
    timerBadge.textContent = "⏱ " + timeLeft + "s";
    matchTimer = setInterval(() => {
      timeLeft--;
      timerBadge.textContent = "⏱ " + timeLeft + "s";
      if (timeLeft <= 0) {
        playSFX("alarm");
        showMatchResult("⏱ Time's Up!", "You ran out of time in Fast Play!");
      }
    }, 1000);
  } else {
    timerBadge.classList.add("hidden");
  }

  const bossBar = document.getElementById("bossRushBar");
  if (mode === "boss") {
    bossStage = 1;
    bossHP = BOSS_ROSTER[0].hp;
    bossBar.classList.remove("hidden");
    renderBossArena();
    moveBossTarget();
    bossMoveInterval = setInterval(moveBossTarget, 900);
  } else {
    bossBar.classList.add("hidden");
  }

  const unbBanner = document.getElementById("unbeatableBanner");
  if (mode === "unbeatable") {
    unbeatableSeconds = 0;
    unbBanner.classList.remove("hidden");
    unbeatableInterval = setInterval(() => {
      unbeatableSeconds++;
      document.getElementById("unbeatableTimerText").textContent = unbeatableSeconds + "s";
      if (unbeatableSeconds === 60) {
        unlockEnding(11, "1-Minute Unbeatable Survivor");
        appendChat("🔥 1 Minute Survived! 5 Bots vs. You chaos unlocked!");
      } else if (unbeatableSeconds === 300) {
        unlockEnding(12, "5-Minute Troll Survivor");
        if (!save.unlockedBgs.includes("TROLL TROLL TROLL")) save.unlockedBgs.push("TROLL TROLL TROLL");
        equipBackground("TROLL TROLL TROLL");
      } else if (unbeatableSeconds === 600) {
        unlockEnding(13, "10-Minute Admin God");
        save.adminUnlocked = true;
        persistSave();
      }
    }, 1000);
  } else {
    unbBanner.classList.add("hidden");
  }

  robberTimeout = setTimeout(() => {
    if (!document.getElementById("gameScreen").classList.contains("hidden")) {
      playSFX("alarm");
      document.getElementById("robberBanner").classList.remove("hidden");
    }
  }, 15000);

  renderBoard();
}

function stopRobber() {
  document.getElementById("robberBanner").classList.add("hidden");
  save.coins += 15;
  unlockEnding(8, "Robber Catcher");
  playSFX("win");
  persistSave();
  showToast("🛡️ Robber Caught! +15 Coins!");
  appendChat("🛡️ You caught the Robber and earned +15 Coins!");
}

function startCustomMatch() {
  const pool = getPlayablePool();
  if (save.customDeck.length < 16) {
    showToast("🛠️ Select at least 16 units in Deck Builder first!");
    openDeckModal();
    return;
  }
  const chosen = pool.filter(u => save.customDeck.includes(u.id)).slice(0, 24);
  boardUnits = chosen.map(u => ({ ...u, eliminated: false }));
  playerSecret = boardUnits[Math.floor(Math.random() * boardUnits.length)];
  botSecret = boardUnits[Math.floor(Math.random() * boardUnits.length)];
  document.getElementById("menuScreen").classList.add("hidden");
  document.getElementById("toiletClickerScreen").classList.add("hidden");
  document.getElementById("gameScreen").classList.remove("hidden");
  document.getElementById("activeModeTitle").textContent = "CUSTOM DECK";
  document.getElementById("secretUnitName").textContent = playerSecret.emojis + " " + playerSecret.name;
  document.getElementById("chatLog").innerHTML = "";
  renderBoard();
}

function renderBoard() {
  document.getElementById("boardGrid").innerHTML = boardUnits.map((u, idx) =>
    `<div class="unit-card rarity-${u.rarity} ${u.eliminated ? 'eliminated' : ''}" onclick="handleCardClick(${idx})">
      <div class="unit-emoji">${u.emojis}</div>
      <div class="unit-title">${u.name}</div>
      <div class="unit-tag">${u.type} • ${u.rarity}</div>
    </div>`
  ).join("");
  document.getElementById("cardsLeftDisplay").textContent = boardUnits.filter(u => !u.eliminated).length;
}

function handleCardClick(idx) {
  const unit = boardUnits[idx];
  playSFX("click");
  if (guessMode) {
    guessMode = false;
    document.getElementById("guessModeBtn").textContent = "🎯 Final Guess";
    if (unit.id === botSecret.id) {
      const reward = save.activeBoost ? 60 : 30;
      save.coins += reward;
      save.streak += 1;
      save.quests.wins += 1;
      save.activeBoost = false;
      unlockEnding(1, "First Victory");
      if (currentMode === "fast") unlockEnding(2, "Speedrunner Win");
      if (currentMode === "extreme50") unlockEnding(3, "Extreme 50 Survivor");
      if (save.streak >= 3) unlockEnding(4, "3-Win Streak");
      if (save.streak >= 10) unlockEnding(5, "10-Win Legend");
      if (unit.titan) unlockEnding(6, "Titan Hunter");
      if (unit.youtuber) unlockEnding(14, "Creator Catcher");
      if (unit.id === "u100") unlockEnding(35, "Secret Agent Found");
      playSFX("win");
      persistSave();
      showMatchResult("🎉 YOU WON!", "You guessed " + botSecret.emojis + " " + botSecret.name + "! (+" + reward + " Coins)");
    } else {
      save.streak = 0;
      playSFX("alarm");
      persistSave();
      showMatchResult("❌ Wrong Guess!", "The secret unit was " + botSecret.emojis + " " + botSecret.name + ".");
    }
    return;
  }
  unit.eliminated = !unit.eliminated;
  renderBoard();
}

function toggleGuessMode() {
  guessMode = !guessMode;
  document.getElementById("guessModeBtn").textContent = guessMode ? "⚠️ TAP UNIT TO GUESS!" : "🎯 Final Guess";
}

function quickFilter(category) {
  playSFX("click");
  boardUnits.forEach(u => {
    if (category === "Ground" && !u.flying) u.eliminated = true;
    else if (category === "YouTuber" && u.youtuber) u.eliminated = true;
    else if (category === "Food" && u.food) u.eliminated = true;
    else if (u.type === category) u.eliminated = true;
  });
  renderBoard();
}

function restoreBoard() {
  boardUnits.forEach(u => u.eliminated = false);
  renderBoard();
}

function useWipe() {
  if (save.wipes <= 0) { showToast("❌ No Wipes left! Buy more in the Coin Shop."); return; }
  const candidates = boardUnits.filter(u => !u.eliminated && u.id !== botSecret.id);
  const half = Math.ceil(candidates.length / 2);
  candidates.sort(() => Math.random() - 0.5).slice(0, half).forEach(u => u.eliminated = true);
  save.wipes -= 1;
  document.getElementById("matchWipeDisplay").textContent = save.wipes;
  unlockEnding(9, "Wipe Master");
  playSFX("win");
  persistSave();
  renderBoard();
  appendChat("💣 Half-Board Wipe eliminated half of the wrong units!");
}

function hitMovingBoss(e) {
  const dmg = save.blasterLevel || 1;
  bossHP = Math.max(0, bossHP - dmg);
  spawnDamagePopup(e, dmg);

  const sprite = document.getElementById("zoomBossSprite");
  if (sprite) {
    sprite.classList.remove("boss-hit-flash");
    void sprite.offsetWidth;
    sprite.classList.add("boss-hit-flash");
  }

  moveBossTarget();

  if (bossHP <= 0) {
    if (sprite) {
      sprite.textContent = "🚽🌀";
      sprite.classList.add("boss-flush-spin");
    }

    if (bossStage < 5) {
      bossStage++;
      const nextBoss = BOSS_ROSTER[bossStage - 1];
      bossHP = nextBoss.hp;
      playSFX("win");
      showToast("🚽 FLUSHED! BOSS " + bossStage + "/5: " + nextBoss.name + "!");
      appendChat("🚽 Boss Flushed! BOSS " + bossStage + "/5 APPEARED: " + nextBoss.name + " (" + bossHP + " HP)!");
      setTimeout(() => {
        if (sprite) sprite.classList.remove("boss-flush-spin");
        renderBossArena();
        moveBossTarget();
      }, 500);
      return;
    } else {
      clearMatchTimers();
      closeZoomBlaster();
      save.coins += 120;
      unlockEnding(7, "5-Boss Rush Champion");
      playSFX("jackpot");
      launchFirework("🚽");
      launchFirework("🏆");
      persistSave();

      const bossBar = document.getElementById("bossRushBar");
      bossBar.innerHTML = `
        <div style="font-size:1.2rem;font-weight:800;color:#facc15;">🚽🏆 ALL 5 SKIBIDI BOSSES FLUSHED! (+120 Coins)</div>
        <div style="font-size:0.84rem;margin:4px 0 8px;">Your Lv ${dmg} Blaster defeated all 5 bosses!</div>
        <button class="btn-green" onclick="exitToMenu()">🎉 Claim Rewards & Exit</button>
      `;
      return;
    }
  }

  renderBossArena();
}

function askBot(trait) {
  const labels = {
    titan: ["Is it a Titan?", botSecret.titan],
    flying: ["Can it fly?", botSecret.flying],
    camera: ["Is it a Camera unit?", botSecret.type === "Camera"],
    speaker: ["Is it a Speaker unit?", botSecret.type === "Speaker"],
    tv: ["Is it a TV unit?", botSecret.type === "TV"],
    clock: ["Is it a Clock unit?", botSecret.type === "Clock"],
    elemental: ["Is it Elemental?", botSecret.elemental],
    food: ["Is it a Food unit?", botSecret.food],
    youtuber: ["Is it a YouTuber?", botSecret.youtuber]
  };
  const [q, ans] = labels[trait];
  appendChat("You: " + q);
  appendChat("Opponent: " + (ans ? "✅ YES!" : "❌ NO!"));
}

function appendChat(msg) {
  const log = document.getElementById("chatLog");
  const line = document.createElement("div");
  line.textContent = msg;
  log.appendChild(line);
  log.scrollTop = log.scrollHeight;
}

function sendChat() {
  const input = document.getElementById("chatTextInput");
  if (!input.value.trim()) return;
  appendChat("You: " + input.value.trim());
  if (conn && conn.open) conn.send({ type: "chat", text: input.value.trim() });
  input.value = "";
}

function sendDirectReply(ans) {
  appendChat("You: " + ans);
  if (conn && conn.open) conn.send({ type: "chat", text: ans });
}

function exitToMenu() {
  clearMatchTimers();
  closeZoomBlaster();
  document.getElementById("gameScreen").classList.add("hidden");
  document.getElementById("toiletClickerScreen").classList.add("hidden");
  document.getElementById("menuScreen").classList.remove("hidden");
}

function hostRoom() {
  const code = Math.floor(1000 + Math.random() * 9000).toString();
  document.getElementById("roomCodeInput").value = code;
  document.getElementById("mpStatusText").textContent = "Hosting Room " + code + "... waiting for player...";
  peer = new Peer("ttd-room-" + code);
  peer.on("connection", c => {
    conn = c;
    document.getElementById("mpStatusText").textContent = "✅ Connected in Room " + code + "!";
    conn.on("data", data => { if (data.type === "chat") appendChat("Friend: " + data.text); });
    startGame("solo");
  });
}

function joinRoom() {
  const code = document.getElementById("roomCodeInput").value.trim();
  if (code.length !== 4) { showToast("❌ Enter a 4-digit room code!"); return; }
  document.getElementById("mpStatusText").textContent = "Connecting to " + code + "...";
  peer = new Peer();
  peer.on("open", () => {
    conn = peer.connect("ttd-room-" + code);
    conn.on("open", () => {
      document.getElementById("mpStatusText").textContent = "✅ Joined Room " + code + "!";
      startGame("solo");
    });
    conn.on("data", data => { if (data.type === "chat") appendChat("Friend: " + data.text); });
  });
}

function launchFirework(emoji) {
  playSFX("win");
  unlockEnding(23, "Firework Showman");
  for (let i = 0; i < 8; i++) {
    const el = document.createElement("div");
    el.className = "firework-particle";
    el.textContent = emoji;
    el.style.left = Math.random() * 90 + "vw";
    el.style.top = 55 + Math.random() * 30 + "vh";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1050);
  }
}

function spinLuckyWheel() {
  if (save.coins < 15) { showToast("❌ Need 15 Coins to spin!"); return; }
  save.coins -= 15;
  const prizes = [
    () => { save.coins += 40; return "🪙 +40 Coins!"; },
    () => { save.crates.youtube += 1; return "🎬 +1 Free YouTube Crate!"; },
    () => { save.wipes += 1; return "💣 +1 Half-Board Wipe!"; },
    () => { save.boosts += 1; return "⚡ +1 Luck Booster!"; }
  ];
  const result = prizes[Math.floor(Math.random() * prizes.length)]();
  unlockEnding(22, "Lucky Wheel Winner");
  playSFX("win");
  persistSave();
  showToast("🎡 Lucky Spin Won: " + result);
}

function redeemCode() {
  const code = document.getElementById("promoCodeInput").value.trim().toUpperCase();
  if (!code || save.redeemedCodes.includes(code)) { showToast("❌ Invalid or already redeemed code!"); return; }
  if (code === "YOUTUBE2027") save.coins += 150;
  else if (code === "TELANTHRIC") { save.crates.youtube += 1; save.coins += 100; }
  else if (code === "THINKNOODLES") { save.crates.youtube += 1; save.wipes += 1; }
  else if (code === "PIZZARAIN") { save.adminUnlocked = true; launchFirework("🍕"); }
  else { showToast("❌ Unknown promo code!"); return; }
  save.redeemedCodes.push(code);
  unlockEnding(24, "Promo Code Hunter");
  playSFX("win");
  persistSave();
  showToast("🎟️ Code " + code + " redeemed!");
}

function openSafeModal() { openModal("safeModal"); }
function tryCrackSafe() {
  if (save.safeCracked) { showToast("🔓 Safe already cracked!"); return; }
  if (save.safeTries <= 0) { showToast("❌ No tries left!"); return; }
  const guess = document.getElementById("safeGuessInput").value.trim();
  save.safeTries -= 1;
  if (guess === "207" || guess === "777") {
    save.safeCracked = true;
    save.coins += 200;
    save.crates.youtube += 2;
    unlockEnding(25, "Master Safe Cracker");
    playSFX("jackpot");
    closeModal("safeModal");
    showToast("🔓 SAFE UNLOCKED! +200 Coins & +2 YouTube Crates!");
  } else {
    playSFX("alarm");
    showToast("❌ Wrong code! Tries left: " + save.safeTries);
  }
  persistSave();
}

function openDeckModal() {
  const pool = getPlayablePool();
  document.getElementById("deckList").innerHTML = pool.map(u =>
    `<label style="font-size:0.78rem;background:rgba(2,6,23,0.6);padding:5px;border-radius:6px;">
      <input type="checkbox" ${save.customDeck.includes(u.id) ? "checked" : ""} onchange="toggleDeckUnit('${u.id}')" />
      ${u.emojis} ${u.name}
    </label>`
  ).join("");
  openModal("deckModal");
}

function toggleDeckUnit(id) {
  if (save.customDeck.includes(id)) save.customDeck = save.customDeck.filter(x => x !== id);
  else if (save.customDeck.length < 24) save.customDeck.push(id);
  persistSave();
}

function openEndingsModal() {
  document.getElementById("endingsGrid").innerHTML = ENDING_NAMES.map((title, i) => {
    const id = i + 1;
    const unlocked = save.unlockedEndings.includes(id);
    return `<div style="padding:5px;border-radius:6px;background:rgba(2,6,23,0.65);">${unlocked ? "✅ #" + id + ": " + title : "🔒 Secret Ending #" + id}</div>`;
  }).join("");
  openModal("endingsModal");
}

function openQuestsModal() {
  document.getElementById("questsList").innerHTML = `
    <div class="inv-section">🏆 Win 1 Match (${Math.min(1, save.quests.wins)}/1) — Reward: +40 Coins</div>
    <div class="inv-section">🎬 Open 3 Crates (${Math.min(3, save.quests.cratesOpened)}/3) — Reward: +1 YouTube Crate</div>
    <div class="inv-section">🚽 Tap Toilet 25 Times (${Math.min(25, save.quests.clicks)}/25) — Reward: +30 Coins</div>
  `;
  openModal("questsModal");
}

window.addEventListener("keydown", (e) => {
  const overlay = document.getElementById("zoomBlasterOverlay");
  if (e.code === "Space" && overlay && !overlay.classList.contains("hidden")) {
    e.preventDefault();
    startHoldFire();
  }
});

window.addEventListener("keyup", (e) => {
  if (e.code === "Space") {
    stopHoldFire();
  }
});

equipBackground(save.activeBg);
updateTopStats();
