// ==========================================
// ULTIMATE TTD GUESS WHO! v2.6 PART 2 (PART 1 OF 2)
// ==========================================

// Auto-load PeerJS reliably without URL stripping
(function ensurePeerJS() {
  if (typeof window.Peer !== "undefined") return;
  const s = document.createElement("script");
    s.src = ["https:/", "unpkg.com", "peerjs@1.5.4", "dist", "peerjs.min.js"].join("/");
  document.head.appendChild(s);
})();

const UNITS = [
  { id: 1, name: "Cameraman", emoji: "📷", faction: "Camera", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 2, name: "Large Cameraman", emoji: "📸", faction: "Camera", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 3, name: "Titan Cameraman", emoji: "🤖", faction: "Camera", category: "Standard", titan: true, flying: true, weapon: true },
  { id: 4, name: "Upgraded Titan Cameraman", emoji: "🛡️", faction: "Camera", category: "Standard", titan: true, flying: true, weapon: true },
  { id: 5, name: "Plungerman", emoji: "🪠", faction: "Camera", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 6, name: "Camerawoman", emoji: "🎥", faction: "Camera", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 7, name: "Scientist Cameraman", emoji: "🔬", faction: "Camera", category: "Standard", titan: false, flying: false, weapon: false },
  { id: 8, name: "Medic Cameraman", emoji: "🩺", faction: "Camera", category: "Standard", titan: false, flying: false, weapon: false },
  { id: 9, name: "Dark Speakerman", emoji: "🕶️", faction: "Speaker", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 10, name: "Speakerman", emoji: "🔊", faction: "Speaker", category: "Standard", titan: false, flying: false, weapon: false },
  { id: 11, name: "Large Speakerman", emoji: "📢", faction: "Speaker", category: "Standard", titan: false, flying: false, weapon: false },
  { id: 12, name: "Titan Speakerman", emoji: "🎸", faction: "Speaker", category: "Standard", titan: true, flying: true, weapon: true },
  { id: 13, name: "Upgraded Titan Speakerman", emoji: "🔥", faction: "Speaker", category: "Standard", titan: true, flying: true, weapon: true },
  { id: 14, name: "Speakerwoman", emoji: "🎶", faction: "Speaker", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 15, name: "DJ Speakerman", emoji: "🎧", faction: "Speaker", category: "Standard", titan: false, flying: false, weapon: false },
  { id: 16, name: "TV Man", emoji: "📺", faction: "TV", category: "Standard", titan: false, flying: false, weapon: false },
  { id: 17, name: "Large TV Man", emoji: "🖥️", faction: "TV", category: "Standard", titan: false, flying: false, weapon: false },
  { id: 18, name: "Titan TV Man", emoji: "👾", faction: "TV", category: "Standard", titan: true, flying: false, weapon: true },
  { id: 19, name: "Upgraded Titan Cinemaman", emoji: "🎬", faction: "TV", category: "Standard", titan: true, flying: true, weapon: true },
  { id: 20, name: "TV Woman", emoji: "💜", faction: "TV", category: "Standard", titan: false, flying: true, weapon: false },
  { id: 21, name: "Shadow TV Man", emoji: "🌑", faction: "TV", category: "Standard", titan: false, flying: true, weapon: true },
  { id: 22, name: "Clockman", emoji: "⏰", faction: "Clock", category: "TimeTravel", titan: false, flying: false, weapon: false },
  { id: 23, name: "Large Clockman", emoji: "🕰️", faction: "Clock", category: "TimeTravel", titan: false, flying: false, weapon: true },
  { id: 24, name: "Titan Clockman", emoji: "⏳", faction: "Clock", category: "TimeTravel", titan: true, flying: true, weapon: true },
  { id: 25, name: "Upgraded Titan Clockman", emoji: "👑", faction: "Clock", category: "TimeTravel", titan: true, flying: true, weapon: true },
  { id: 26, name: "Clockwoman", emoji: "⌚", faction: "Clock", category: "TimeTravel", titan: false, flying: false, weapon: true },
  { id: 27, name: "Alarm Clockman", emoji: "🔔", faction: "Clock", category: "TimeTravel", titan: false, flying: false, weapon: false },
  { id: 28, name: "Future Large Clockman", emoji: "🔮", faction: "Clock", category: "TimeTravel", titan: false, flying: true, weapon: true },
  { id: 29, name: "Caveman Cameraman", emoji: "🦴", faction: "Camera", category: "TimeTravel", titan: false, flying: false, weapon: true },
  { id: 30, name: "Chrono Cameraman", emoji: "⌛", faction: "Camera", category: "TimeTravel", titan: false, flying: true, weapon: true },
  { id: 31, name: "Drillman", emoji: "🔩", faction: "Drill", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 32, name: "Titan Drillman", emoji: "🐉", faction: "Drill", category: "Standard", titan: true, flying: true, weapon: true },
  { id: 33, name: "Assassin Drillman", emoji: "🗡️", faction: "Drill", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 34, name: "Pencilman", emoji: "✏️", faction: "Pencil", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 35, name: "Titan Pencilwoman", emoji: "🎨", faction: "Pencil", category: "Standard", titan: true, flying: true, weapon: true },
  { id: 36, name: "Skibidi Toilet", emoji: "🚽", faction: "Toilet", category: "Standard", titan: false, flying: false, weapon: false },
  { id: 37, name: "G-Man Toilet", emoji: "😎", faction: "Toilet", category: "Standard", titan: true, flying: true, weapon: true },
  { id: 38, name: "Scientist Toilet", emoji: "🧪", faction: "Toilet", category: "Standard", titan: true, flying: false, weapon: true },
  { id: 39, name: "DJ Toilet", emoji: "🎵", faction: "Toilet", category: "Standard", titan: false, flying: true, weapon: false },
  { id: 40, name: "Astro Detainer", emoji: "🛸", faction: "Toilet", category: "Space", titan: true, flying: true, weapon: true },
  { id: 41, name: "Astro Juggernaut", emoji: "☄️", faction: "Toilet", category: "Space", titan: true, flying: true, weapon: true },
  { id: 42, name: "Glitch Toilet", emoji: "⚡", faction: "Toilet", category: "Standard", titan: false, flying: true, weapon: false },
  { id: 43, name: "Pizza Cameraman", emoji: "🍕", faction: "Camera", category: "Food", titan: false, flying: false, weapon: true },
  { id: 44, name: "Burger Speakerman", emoji: "🍔", faction: "Speaker", category: "Food", titan: false, flying: false, weapon: false },
  { id: 45, name: "Taco TV Man", emoji: "🌮", faction: "TV", category: "Food", titan: false, flying: false, weapon: false },
  { id: 46, name: "Donut Toilet", emoji: "🍩", faction: "Toilet", category: "Food", titan: false, flying: true, weapon: false },
  { id: 47, name: "Lava Cameraman", emoji: "🌋", faction: "Camera", category: "Elemental", titan: false, flying: false, weapon: true },
  { id: 48, name: "Frost Speakerman", emoji: "❄️", faction: "Speaker", category: "Elemental", titan: false, flying: false, weapon: true },
  { id: 49, name: "Storm TV Man", emoji: "⛈️", faction: "TV", category: "Elemental", titan: false, flying: true, weapon: true },
  { id: 50, name: "Titan Yeti TV Man", emoji: "🧊", faction: "TV", category: "Elemental", titan: true, flying: false, weapon: true },
  { id: 51, name: "Magma Titan Drillman", emoji: "🔥", faction: "Drill", category: "Elemental", titan: true, flying: true, weapon: true },
  { id: 52, name: "Blizzard Clockman", emoji: "🌨️", faction: "Clock", category: "Elemental", titan: false, flying: true, weapon: true },
  { id: 53, name: "Mafia Boss Cameraman", emoji: "🎩", faction: "Camera", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 54, name: "Hyper Titan Speakerman", emoji: "💥", faction: "Speaker", category: "Standard", titan: true, flying: true, weapon: true },
  { id: 55, name: "Sinister Titan Clockman", emoji: "👁️", faction: "Clock", category: "TimeTravel", titan: true, flying: true, weapon: true },
  { id: 56, name: "Golden Future Large Clockman", emoji: "✨", faction: "Clock", category: "TimeTravel", titan: false, flying: true, weapon: true },
  { id: 57, name: "Santa TV Man", emoji: "🎅", faction: "TV", category: "Holiday", titan: false, flying: true, weapon: false },
  { id: 58, name: "Elf Cameraman", emoji: "🧝", faction: "Camera", category: "Holiday", titan: false, flying: false, weapon: true },
  { id: 59, name: "Chef TV Man", emoji: "👨‍🍳", faction: "TV", category: "Food", titan: false, flying: false, weapon: true },
  { id: 60, name: "Green Laser Cameraman", emoji: "🔫", faction: "Camera", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 61, name: "Chief Clockman", emoji: "🧐", faction: "Clock", category: "TimeTravel", titan: false, flying: false, weapon: false },
  { id: 62, name: "Cyber Titan Cameraman", emoji: "🦾", faction: "Camera", category: "Standard", titan: true, flying: true, weapon: true },
  { id: 63, name: "Forcefield Cameraman", emoji: "🔵", faction: "Camera", category: "Standard", titan: false, flying: false, weapon: false },
  { id: 64, name: "Large Forcefield Cameraman", emoji: "🔷", faction: "Camera", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 65, name: "Announcer Cameraman", emoji: "📣", faction: "Camera", category: "Standard", titan: false, flying: false, weapon: false },
  { id: 66, name: "Sergeant Drillman", emoji: "🎖️", faction: "Drill", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 67, name: "DJ TV Man", emoji: "📻", faction: "TV", category: "Standard", titan: false, flying: true, weapon: false },
  { id: 68, name: "Upgraded Scientist Clockman", emoji: "⚙️", faction: "Clock", category: "TimeTravel", titan: false, flying: true, weapon: true },
  { id: 69, name: "Titan Rewind Clockman", emoji: "⏪", faction: "Clock", category: "TimeTravel", titan: true, flying: true, weapon: true },
  { id: 70, name: "Axe Upgraded Titan Speakerman", emoji: "🪓", faction: "Speaker", category: "Standard", titan: true, flying: true, weapon: true },
  { id: 71, name: "Leprechaun Cameraman", emoji: "🍀", faction: "Camera", category: "Holiday", titan: false, flying: false, weapon: false },
  { id: 72, name: "Firework Cameraman", emoji: "🎆", faction: "Camera", category: "Holiday", titan: false, flying: true, weapon: true },
  { id: 73, name: "Astro Mothership", emoji: "🌌", faction: "Toilet", category: "Space", titan: true, flying: true, weapon: true },
  { id: 74, name: "Spider Camera", emoji: "🕷️", faction: "Camera", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 75, name: "Speaker Strider", emoji: "🦿", faction: "Speaker", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 76, name: "Polycephaly", emoji: "📺", faction: "TV", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 77, name: "Titan Clover Man", emoji: "☘️", faction: "Camera", category: "Holiday", titan: true, flying: true, weapon: true },
  { id: 78, name: "Golden Titan Speakerman", emoji: "🏆", faction: "Speaker", category: "Standard", titan: true, flying: true, weapon: true }
];

const BACKGROUNDS = [
  { id: "bg-default", name: "Default Dark-Red", cost: 0 },
  { id: "bg-camera", name: "Camera Blue", cost: 0 },
  { id: "bg-speaker", name: "Speaker Red", cost: 0 },
  { id: "bg-tv", name: "TV Purple", cost: 0 },
  { id: "bg-clock", name: "Clock Gold", cost: 15 },
  { id: "bg-drill", name: "Drill Orange", cost: 15 },
  { id: "bg-astro", name: "Astro Galaxy", cost: 25 },
  { id: "bg-plaza", name: "Trading Plaza", cost: 25 },
  { id: "bg-gold", name: "Ultimate Gold", cost: 40 },
  { id: "bg-yeti", name: "Yeti Blizzard", cost: 40 },
  { id: "bg-santa", name: "Santa Holiday", cost: 40 },
  { id: "bg-neon", name: "Neon Cyber", cost: 50 },
  { id: "bg-redorange", name: "Red & Orange", cost: 20 },
  { id: "bg-blueyellow", name: "Blue & Yellow", cost: 20 },
  { id: "bg-void", name: "Sinister Void", cost: 75 },
  { id: "bg-godly", name: "Godly Aura", cost: 100 },
  { id: "bg-cookie", name: "Cookie Clicker (5K)", reqClicks: 5000 },
  { id: "bg-gold", name: "Clicker 10K", reqClicks: 10000 },
  { id: "bg-neon", name: "Clicker 25K", reqClicks: 25000 },
  { id: "bg-void", name: "Clicker 50K", reqClicks: 50000 },
  { id: "bg-godly", name: "Clicker 100K", reqClicks: 100000 },
  { id: "bg-admin", name: "Admin Rainbow", cost: 0, secret: true }
];

const ENDINGS_LIST = Array.from({ length: 35 }, (_, i) => {
  const presets = [
    ["first_win", "1. First Victory", "Win your very first match."],
    ["streak_3", "2. Hat Trick", "Reach a 3-win streak."],
    ["streak_5", "3. Unstoppable", "Reach a 5-win streak."],
    ["streak_10", "4. Legendary Streak", "Reach a 10-win streak."],
    ["fast_win", "5. Speedrunner", "Win a Fast Play match."],
    ["extreme_win", "6. Extreme Survivor", "Win 50-Card Extreme Mode."],
    ["impossible_win", "7. Reality Breaker", "Beat 'You Literally Can't Beat This'."],
    ["boss_win", "8. Boss Slayer", "Defeat all 5 Bosses in Boss Rush."],
    ["custom_win", "9. Deck Master", "Win using a Custom Deck."],
    ["mp_win", "10. Online Champion", "Win an Online Multiplayer match."],
    ["clicker_100", "11. Toilet Tapper", "Tap Toilet Clicker 100 times."],
    ["clicker_5k", "12. Cookie Clicker", "Reach 5,000 Toilet Clicks."],
    ["rich_200", "13. Gem Hoarder", "Hold 200+ Coins at once."],
    ["rich_1000", "14. Plaza Tycoon", "Hold 1,000+ Coins at once."],
    ["wipe_used", "15. Clean Sweep", "Use a Half-Board Wipe."],
    ["gold_border", "16. Golden Deck", "Unlock Official Gold Card Borders."],
    ["extra_emojis", "17. Emoji Collector", "Unlock Extra Unit Emojis."],
    ["black_market", "18. Contraband Buyer", "Open a Black Market Crate."],
    ["fortune_cookie", "19. Cryptic Seeker", "Crack open a Fortune Cookie."],
    ["vault_unlocked", "20. Classified Agent", "Unlock the Classified Vault."],
    ["vault_win", "21. Vault Operative", "Win a Classified Vault match."],
    ["pizza_admin", "22. Pizza Rain Secret", "Trigger the Admin Pizza Rain."],
    ["admin_bg", "23. Rainbow Admin", "Unlock Admin Rainbow Background."],
    ["troll_panel", "24. Master Troll", "Unlock Host Admin Troll Panel."],
    ["overtime_5m", "25. Overtime Survivor", "Survive past 5 minutes in a match."],
    ["wait_1m", "26. Patient Soul", "Wait 1 minute in Impossible Mode."],
    ["wait_5m", "27. Iron Patience", "Wait 5 minutes in Impossible Mode."],
    ["wait_10m", "28. Immortal Waiter", "Wait 10 minutes in Impossible Mode."],
    ["camera_sweep", "29. Camera Commander", "Eliminate all Camera units in one click."],
    ["clock_master", "30. Time Lord", "Win with a Clock unit as your secret."],
    ["food_lover", "31. Midnight Snack", "Win with a Food unit as your secret."],
    ["elemental_fury", "32. Elemental Chaos", "Win with an Elemental unit as your secret."],
    ["full_wipe_guess", "33. Sniper Guess", "Guess right with 15+ cards still up."],
    ["lucky_jackpot", "34. Contraband Jackpot", "Hit the Black Market Jackpot."],
    ["true_completionist", "35. Ultimate TTD Master", "Unlock 25+ Endings."]
  ];
  const p = presets[i] || [`secret_${i + 1}`, `${i + 1}. Secret Ending`, "Keep playing to discover!"];
  return { id: p[0], name: p[1], desc: p[2] };
});

let state = JSON.parse(localStorage.getItem("ttd_gw_full_v26") || "null") || {
  coins: 60, streak: 0, wipes: 1, boosts: 0, clicks: 0,
  unlockedBgs: ["bg-default", "bg-camera", "bg-speaker", "bg-tv"],
  activeBg: "bg-default",
  endings: [],
  customDeck: UNITS.slice(0, 24).map(u => u.id),
  goldBorders: false,
  extraEmojis: false,
  vaultUnlocked: false
};

let currentBoard = [];
let eliminatedIds = new Set();
let opponentSecret = null;
let mySecret = null;
let currentMode = "standard";
let guessMode = false;
let timerInterval = null;
let elapsedSeconds = 0;
let timeLeft = 0;
let bossStage = 0;

let peer = null;
let conn = null;
let isMultiplayer = false;
let isHostPlayer = false;

function saveState() {
  if (state.endings.length >= 25 && !state.endings.includes("true_completionist")) {
    state.endings.push("true_completionist");
  }
  localStorage.setItem("ttd_gw_full_v26", JSON.stringify(state));
  updateHud();
}

function showCustomPopup(msg) {
  const el = document.getElementById("customPopup");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add("hidden"), 3200);
}

function unlockEnding(id) {
  if (!state.endings.includes(id)) {
    state.endings.push(id);
    const found = ENDINGS_LIST.find(e => e.id === id);
    showCustomPopup("🏆 Ending Unlocked: " + (found ? found.name : id) + "!");
    saveState();
  }
}

function updateHud() {
  document.getElementById("hudStreak").textContent = state.streak;
  document.getElementById("hudCoins").textContent = state.coins;
  document.getElementById("hudWipes").textContent = state.wipes;
  document.getElementById("hudBoosts").textContent = state.boosts;
  document.getElementById("hudClicks").textContent = state.clicks;
  document.getElementById("hudSecrets").textContent = state.endings.length + "/35";
  document.getElementById("hudEndings").textContent = state.endings.length + "/35";
  document.getElementById("vaultMenuBtn").classList.toggle("hidden", !state.vaultUnlocked);
  document.body.className = state.activeBg === "bg-default" ? "" : state.activeBg;
  renderBgGrid();
}

function toggleBgSection() {
  document.getElementById("bgSectionWrap").classList.toggle("hidden");
}

function renderBgGrid() {
  const grid = document.getElementById("bgSelectorGrid");
  grid.innerHTML = "";
  BACKGROUNDS.forEach((bg, idx) => {
    if (bg.secret && !state.unlockedBgs.includes(bg.id)) return;
    const unlocked = bg.reqClicks ? state.clicks >= bg.reqClicks : state.unlockedBgs.includes(bg.id);
    const btn = document.createElement("button");
    btn.className = "bg-chip" + (state.activeBg === bg.id && idx < 17 ? " active-bg" : "");
    btn.textContent = unlocked ? bg.name : (bg.reqClicks ? bg.name : `${bg.name} (${bg.cost}🪙)`);
    btn.onclick = () => {
      if (bg.reqClicks && state.clicks < bg.reqClicks) {
        showCustomPopup(`⚠️ Need ${bg.reqClicks.toLocaleString()} Toilet Clicks!`);
        return;
      }
      selectBg(bg.id, bg.cost || 0);
    };
    grid.appendChild(btn);
  });
}

function selectBg(id, cost) {
  if (state.unlockedBgs.includes(id) || cost === 0) {
    if (!state.unlockedBgs.includes(id)) state.unlockedBgs.push(id);
    state.activeBg = id;
    saveState();
  } else if (state.coins >= cost) {
    state.coins -= cost;
    state.unlockedBgs.push(id);
    state.activeBg = id;
    showCustomPopup("🎨 Unlocked background!");
    saveState();
  } else {
    showCustomPopup("⚠️ Need " + cost + " Coins for that background!");
  }
}

function clickToiletClicker() {
  state.coins += 1;
  state.clicks += 1;
  if (state.clicks >= 100) unlockEnding("clicker_100");
  if (state.clicks >= 5000) unlockEnding("clicker_5k");
  if (state.coins >= 200) unlockEnding("rich_200");
  if (state.coins >= 1000) unlockEnding("rich_1000");
  saveState();
}

function startGame(mode, fromRemote = false) {
  currentMode = mode;
  eliminatedIds.clear();
  guessMode = false;
  elapsedSeconds = 0;
  clearInterval(timerInterval);

  if (isMultiplayer && isHostPlayer && !fromRemote && conn && conn.open) {
    conn.send({ type: "start_mode", mode });
  }

  let pool = [...UNITS].sort(() => Math.random() - 0.5);
  if (mode === "custom") {
    pool = UNITS.filter(u => state.customDeck.includes(u.id));
    if (pool.length < 12) pool = UNITS.slice(0, 24);
  } else if (mode === "extreme") {
    pool = pool.slice(0, 50);
  } else if (mode === "impossible") {
    pool = pool.slice(0, 78);
  } else if (mode === "boss") {
    bossStage = 1;
    pool = UNITS.filter(u => u.titan).slice(0, 14);
  } else if (mode === "vault") {
    pool = UNITS.filter(u => u.category === "TimeTravel" || u.category === "Elemental" || u.category === "Space").slice(0, 24);
  } else {
    pool = pool.slice(0, 24);
  }

  currentBoard = pool;
  opponentSecret = currentBoard[Math.floor(Math.random() * currentBoard.length)];
  mySecret = currentBoard[Math.floor(Math.random() * currentBoard.length)];

  document.getElementById("menuScreen").classList.remove("active");
  document.getElementById("gameScreen").classList.add("active");
  document.getElementById("gameModeLabel").textContent = "Mode: " + mode.toUpperCase();
  document.getElementById("yourSecretLabel").textContent = "Your Unit: " + mySecret.emoji + " " + mySecret.name;
  document.getElementById("inGameWipes").textContent = state.wipes;
  document.getElementById("guessModeBtn").textContent = "🎯 Make Final Guess: OFF";
  document.getElementById("chatBox").innerHTML = "";
  document.getElementById("mpReplyBar").classList.toggle("hidden", !isMultiplayer);

  if (mode === "fast") {
    timeLeft = 90;
    document.getElementById("gameTimerLabel").textContent = "⏱️ " + timeLeft + "s";
    timerInterval = setInterval(() => {
      timeLeft--;
      document.getElementById("gameTimerLabel").textContent = "⏱️ " + timeLeft + "s";
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        showCustomPopup("⏰ Time's up! The unit was " + opponentSecret.name + "!");
        state.streak = 0;
        saveState();
        returnToMenu();
      }
    }, 1000);
  } else if (mode === "boss") {
    timeLeft = 180;
    document.getElementById("gameTimerLabel").textContent = "👹 Boss 1/5 (" + timeLeft + "s)";
    timerInterval = setInterval(() => {
      timeLeft--;
      document.getElementById("gameTimerLabel").textContent = "👹 Boss " + bossStage + "/5 (" + timeLeft + "s)";
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        showCustomPopup("💀 Boss Rush Time Expired!");
        returnToMenu();
      }
    }, 1000);
  } else {
    document.getElementById("gameTimerLabel").textContent = "⏱️ 0s";
    timerInterval = setInterval(() => {
      elapsedSeconds++;
      document.getElementById("gameTimerLabel").textContent = "⏱️ " + elapsedSeconds + "s";
      if (elapsedSeconds === 300) {
        unlockEnding("overtime_5m");
        shuffleBoardEvent();
        showCustomPopup("⚡ 5-Minute Overtime Event! Board Scrambled!");
      }
      if (mode === "impossible") {
        if (elapsedSeconds === 60) unlockEnding("wait_1m");
        if (elapsedSeconds === 300) {
          unlockEnding("wait_5m");
          selectBg("bg-troll", 0);
        }
        if (elapsedSeconds === 600) {
          unlockEnding("wait_10m");
          document.getElementById("trollPanelBtn").classList.remove("hidden");
          showCustomPopup("😈 10-Minute Secret! Host Admin Troll Panel Unlocked!");
        }
      }
    }, 1000);
  }

  buildToolbars();
  renderBoard();
  addChatMessage("🤖 SYSTEM", isMultiplayer ? "Multiplayer match started! Ask questions or eliminate units." : "Solo match started! Ask a question or tap cards to eliminate.");
}

function buildToolbars() {
  const askBar = document.getElementById("askToolbar");
  const questions = [
    { label: "Is Titan?", q: "Is your unit a Titan?", fn: u => u.titan },
    { label: "Can Fly?", q: "Can your unit fly?", fn: u => u.flying },
    { label: "Has Weapon?", q: "Does your unit have a weapon?", fn: u => u.weapon },
    { label: "Camera?", q: "Is your unit Camera faction?", fn: u => u.faction === "Camera" },
    { label: "Speaker?", q: "Is your unit Speaker faction?", fn: u => u.faction === "Speaker" },
    { label: "TV?", q: "Is your unit TV faction?", fn: u => u.faction === "TV" },
    { label: "Clock?", q: "Is your unit Clock faction?", fn: u => u.faction === "Clock" },
    { label: "Drill?", q: "Is your unit Drill faction?", fn: u => u.faction === "Drill" },
    { label: "Toilet?", q: "Is your unit a Toilet?", fn: u => u.faction === "Toilet" },
    { label: "Food?", q: "Is your unit Food category?", fn: u => u.category === "Food" },
    { label: "Future?", q: "Is your unit Future / TimeTravel?", fn: u => u.category === "TimeTravel" },
    { label: "Elemental?", q: "Is your unit Elemental?", fn: u => u.category === "Elemental" }
  ];
  askBar.innerHTML = "";
  questions.forEach(item => {
    const btn = document.createElement("button");
    btn.className = "c-dark mini-btn";
    btn.textContent = item.label;
    btn.onclick = () => {
      addChatMessage("😎 YOU", item.q);
      if (isMultiplayer && conn && conn.open) {
        conn.send({ type: "chat", text: item.q });
      } else {
        const ans = item.fn(opponentSecret) ? "✅ YES!" : "❌ NO!";
        addChatMessage("🤖 BOT", ans);
      }
    };
    askBar.appendChild(btn);
  });

  // DIRECT POSITIVE QUICK-REMOVE BUTTONS
  const removeBar = document.getElementById("quickRemoveBar");
  const removeFilters = [
    { label: "❌ Titans", fn: u => u.titan },
    { label: "❌ Flying", fn: u => u.flying },
    { label: "❌ Camera", fn: u => u.faction === "Camera" },
    { label: "❌ Speaker", fn: u => u.faction === "Speaker" },
    { label: "❌ TV", fn: u => u.faction === "TV" },
    { label: "❌ Clock", fn: u => u.faction === "Clock" },
    { label: "❌ Drill", fn: u => u.faction === "Drill" },
    { label: "❌ Toilet", fn: u => u.faction === "Toilet" },
    { label: "❌ Food", fn: u => u.category === "Food" },
    { label: "❌ Future", fn: u => u.category === "TimeTravel" },
    { label: "❌ Elemental", fn: u => u.category === "Elemental" }
  ];
  removeBar.innerHTML = "";
  removeFilters.forEach(f => {
    const btn = document.createElement("button");
    btn.className = "c-red mini-btn";
    btn.textContent = f.label;
    btn.onclick = () => {
      let count = 0;
      currentBoard.forEach(u => {
        if (f.fn(u) && !eliminatedIds.has(u.id)) {
          eliminatedIds.add(u.id);
          count++;
        }
      });
      if (f.label === "❌ Camera" && count > 0) unlockEnding("camera_sweep");
      renderBoard();
      showCustomPopup(`Removed ${count} matching unit(s)!`);
    };
    removeBar.appendChild(btn);
  });
}
// ==========================================
// ULTIMATE TTD GUESS WHO! v2.6 PART 2 (PART 2 OF 2)
// ==========================================
function renderBoard() {
  const grid = document.getElementById("boardGrid");
  grid.innerHTML = "";
  let left = 0;

  currentBoard.forEach(u => {
    const isOut = eliminatedIds.has(u.id);
    if (!isOut) left++;
    const card = document.createElement("div");
    card.className = "unit-card"
      + (isOut ? " eliminated" : "")
      + (mySecret && mySecret.id === u.id ? " secret-pick" : "")
      + (state.goldBorders ? " gold-border" : "");
    const extraBadge = state.extraEmojis ? " ✨" : "";
    card.innerHTML = `
      <span class="unit-emoji">${u.emoji}${extraBadge}</span>
      <div class="unit-name">${u.name}</div>
      <div class="unit-tags">${u.faction} • ${u.titan ? "Titan" : "Unit"}${u.flying ? " • Fly" : ""}</div>
    `;
    card.onclick = () => handleCardClick(u);
    grid.appendChild(card);
  });

  document.getElementById("gameLeftLabel").textContent = "Cards Left: " + left;
}

function handleCardClick(unit) {
  if (guessMode) {
    guessMode = false;
    document.getElementById("guessModeBtn").textContent = "🎯 Make Final Guess: OFF";
    if (unit.id === opponentSecret.id) {
      const remaining = currentBoard.filter(u => !eliminatedIds.has(u.id)).length;
      if (remaining >= 15) unlockEnding("full_wipe_guess");
      handleWin();
    } else {
      showCustomPopup("❌ Wrong guess! It was NOT " + unit.name + "!");
      eliminatedIds.add(unit.id);
      renderBoard();
    }
    return;
  }

  if (eliminatedIds.has(unit.id)) {
    eliminatedIds.delete(unit.id);
  } else {
    eliminatedIds.add(unit.id);
  }
  renderBoard();
}

function toggleGuessMode() {
  guessMode = !guessMode;
  document.getElementById("guessModeBtn").textContent = guessMode
    ? "🎯 TAP A CARD TO GUESS!"
    : "🎯 Make Final Guess: OFF";
  if (guessMode) showCustomPopup("🎯 Tap the card you think is the secret unit!");
}

function useHalfBoardWipe() {
  if (state.wipes <= 0) {
    showCustomPopup("⚠️ No Half-Wipes left! Buy more in the Coin Shop.");
    return;
  }
  const candidates = currentBoard.filter(u => !eliminatedIds.has(u.id) && u.id !== opponentSecret.id);
  if (candidates.length === 0) return;
  state.wipes -= 1;
  document.getElementById("inGameWipes").textContent = state.wipes;
  const toRemove = candidates.sort(() => Math.random() - 0.5).slice(0, Math.ceil(candidates.length / 2));
  toRemove.forEach(u => eliminatedIds.add(u.id));
  unlockEnding("wipe_used");
  saveState();
  renderBoard();
  showCustomPopup(`🧹 Half-Board Wipe removed ${toRemove.length} wrong units!`);
}

function handleWin() {
  if (currentMode === "boss" && bossStage < 5) {
    bossStage++;
    eliminatedIds.clear();
    opponentSecret = currentBoard[Math.floor(Math.random() * currentBoard.length)];
    renderBoard();
    showCustomPopup(`🔥 Boss Defeated! Next up: Boss ${bossStage}/5!`);
    return;
  }

  clearInterval(timerInterval);
  const reward = currentMode === "extreme" ? 45
    : currentMode === "impossible" ? 100
    : currentMode === "boss" ? 25
    : currentMode === "vault" ? 50
    : 20;

  state.coins += reward;
  state.streak += 1;

  unlockEnding("first_win");
  if (state.streak >= 3) unlockEnding("streak_3");
  if (state.streak >= 5) unlockEnding("streak_5");
  if (state.streak >= 10) unlockEnding("streak_10");
  if (currentMode === "fast") unlockEnding("fast_win");
  if (currentMode === "extreme") unlockEnding("extreme_win");
  if (currentMode === "impossible") unlockEnding("impossible_win");
  if (currentMode === "boss") unlockEnding("boss_win");
  if (currentMode === "custom") unlockEnding("custom_win");
  if (currentMode === "vault") unlockEnding("vault_win");
  if (opponentSecret && opponentSecret.faction === "Clock") unlockEnding("clock_master");
  if (opponentSecret && opponentSecret.category === "Food") unlockEnding("food_lover");
  if (opponentSecret && opponentSecret.category === "Elemental") unlockEnding("elemental_fury");
  if (state.coins >= 200) unlockEnding("rich_200");
  if (state.coins >= 1000) unlockEnding("rich_1000");

  if (isMultiplayer) {
    unlockEnding("mp_win");
    if (conn && conn.open) conn.send({ type: "win", unitName: opponentSecret.name });
  }

  saveState();
  showCustomPopup(`🎉 YOU WON! It was ${opponentSecret.name}! (+${reward} 🪙)`);
  returnToMenu();
}

function returnToMenu() {
  clearInterval(timerInterval);
  document.getElementById("gameScreen").classList.remove("active");
  document.getElementById("menuScreen").classList.add("active");
  updateHud();
}

function addChatMessage(sender, text) {
  const box = document.getElementById("chatBox");
  const line = document.createElement("div");
  line.className = "chat-line";
  line.innerHTML = `<b>${sender}:</b> ${text}`;
  box.appendChild(line);
  box.scrollTop = box.scrollHeight;
}

// ==========================================
// COIN & STREAK SHOP + TTD BLACK MARKET
// ==========================================
function openShopModal() {
  const list = document.getElementById("shopItemsList");
  const items = [
    { name: "🧹 Half-Board Wipe", desc: "Eliminates half the wrong cards in a match.", cost: 25, action: () => { state.wipes++; } },
    { name: "⚡ Double Coin Boost", desc: "Use in menu for +30 instant Coins.", cost: 20, action: () => { state.boosts++; } },
    { name: "✨ Extra Unit Emojis", desc: "Adds sparkle badges to every unit card.", cost: 45, owned: state.extraEmojis, action: () => { state.extraEmojis = true; unlockEnding("extra_emojis"); } },
    { name: "👑 Official Gold Card Borders", desc: "Upgrades all unit cards with gold borders.", cost: 60, owned: state.goldBorders, action: () => { state.goldBorders = true; unlockEnding("gold_border"); } },
    { name: "📦 Black Market Crate", desc: "Animated crate with coins, wipes, or jackpot!", cost: 40, action: () => openBlackMarketCrate() },
    { name: "🥠 Cryptic Fortune Cookie", desc: "Reveals a secret code hint & +15 bonus coins.", cost: 30, action: () => openFortuneCookie() },
    { name: "🔐 Classified Vault Key", desc: "Unlocks Classified Vault Mode on the main menu.", cost: 85, owned: state.vaultUnlocked, action: () => { state.vaultUnlocked = true; unlockEnding("vault_unlocked"); showCustomPopup("🔐 Classified Vault Unlocked!"); } }
  ];
  list.innerHTML = "";
  items.forEach(item => {
    const box = document.createElement("div");
    box.className = "item-box";
    box.innerHTML = `
      <div style="font-weight:800;margin-bottom:4px;">${item.name}</div>
      <div style="font-size:0.82rem;color:#cbd5e1;margin-bottom:8px;">${item.desc}</div>
      <button class="${item.owned ? "c-green" : "c-gold"} mini-btn" style="width:100%;">
        ${item.owned ? "✅ Owned" : `Buy (${item.cost} 🪙)`}
      </button>
    `;
    box.querySelector("button").onclick = () => {
      if (item.owned) {
        showCustomPopup("✅ You already own this upgrade!");
        return;
      }
      if (state.coins < item.cost) {
        showCustomPopup("⚠️ Not enough Coins!");
        return;
      }
      state.coins -= item.cost;
      item.action();
      saveState();
      if (!item.name.includes("Crate")) openShopModal();
    };
    list.appendChild(box);
  });
  openModal("shopModal");
}

function openBlackMarketCrate() {
  closeModal("shopModal");
  unlockEnding("black_market");
  const overlay = document.getElementById("crateOverlay");
  const icon = document.getElementById("crateAnimIcon");
  const title = document.getElementById("crateAnimTitle");
  const desc = document.getElementById("crateAnimDesc");
  const btn = document.getElementById("crateCloseBtn");

  icon.textContent = "📦";
  title.textContent = "Opening Black Market Crate...";
  desc.textContent = "Decrypting contraband...";
  btn.classList.add("hidden");
  overlay.classList.add("open");

  setTimeout(() => {
    const roll = Math.random();
    if (roll < 0.15) {
      icon.textContent = "💎";
      title.textContent = "CONTRABAND JACKPOT!";
      desc.textContent = "+150 Coins & +2 Half-Wipes!";
      state.coins += 150;
      state.wipes += 2;
      unlockEnding("lucky_jackpot");
    } else if (roll < 0.55) {
      icon.textContent = "🪙";
      title.textContent = "Coin Stash!";
      desc.textContent = "+65 Coins added to your wallet!";
      state.coins += 65;
    } else {
      icon.textContent = "🧹";
      title.textContent = "Tactical Wipe Pack!";
      desc.textContent = "+2 Half-Board Wipes & +25 Coins!";
      state.wipes += 2;
      state.coins += 25;
    }
    saveState();
    btn.classList.remove("hidden");
  }, 1500);
}

function closeCrateOverlay() {
  document.getElementById("crateOverlay").classList.remove("open");
}

function openFortuneCookie() {
  unlockEnding("fortune_cookie");
  const fortunes = [
    "🥠 'Try redeeming code PIZZA for a tasty surprise...'",
    "🥠 'Try redeeming code ADMIN for rainbow power...'",
    "🥠 'Try redeeming code TROLL to unlock the Host Troll Panel...'",
    "🥠 'Wait 10 minutes in Impossible Mode to unlock a hidden panel!'"
  ];
  state.coins += 15;
  saveState();
  showCustomPopup(fortunes[Math.floor(Math.random() * fortunes.length)] + " (+15 🪙)");
}

function useBoostInMenu() {
  if (state.boosts <= 0) {
    showCustomPopup("⚠️ No Boosts! Buy one in the Coin Shop.");
    return;
  }
  state.boosts -= 1;
  state.coins += 30;
  saveState();
  showCustomPopup("⚡ Boost Activated! +30 Coins!");
}

// ==========================================
// ENDINGS, DECK BUILDER & SECRET CODES
// ==========================================
function openEndingsModal() {
  const list = document.getElementById("endingsList");
  list.innerHTML = "";
  ENDINGS_LIST.forEach(e => {
    const unlocked = state.endings.includes(e.id);
    const box = document.createElement("div");
    box.className = "item-box";
    box.style.opacity = unlocked ? "1" : "0.52";
    box.innerHTML = `
      <div style="font-weight:800;">${unlocked ? "✅" : "🔒"} ${e.name}</div>
      <div style="font-size:0.8rem;color:#cbd5e1;margin-top:4px;">${e.desc}</div>
    `;
    list.appendChild(box);
  });
  openModal("endingsModal");
}

function openDeckModal() {
  const list = document.getElementById("deckBuilderList");
  list.innerHTML = "";
  UNITS.forEach(u => {
    const selected = state.customDeck.includes(u.id);
    const box = document.createElement("div");
    box.className = "item-box";
    box.style.cursor = "pointer";
    box.style.borderColor = selected ? "#34d399" : "rgba(255,255,255,0.2)";
    box.innerHTML = `<b>${u.emoji} ${u.name}</b><div style="font-size:0.78rem;color:#fde68a;">${selected ? "✅ In Deck" : "Tap to Add"}</div>`;
    box.onclick = () => {
      if (state.customDeck.includes(u.id)) {
        state.customDeck = state.customDeck.filter(id => id !== u.id);
      } else {
        if (state.customDeck.length >= 24) {
          showCustomPopup("⚠️ Max 24 units in Custom Deck!");
          return;
        }
        state.customDeck.push(u.id);
      }
      saveState();
      openDeckModal();
    };
    list.appendChild(box);
  });
  openModal("deckModal");
}

let usedCodes = JSON.parse(localStorage.getItem("ttd_gw_used_codes") || "[]");

function redeemSecretCode() {
  const input = document.getElementById("codeInput");
  const code = input.value.trim().toUpperCase();
  input.value = "";
  if (!code) return;

  if (code === "PIZZA") {
    triggerPizzaRain();
    unlockEnding("pizza_admin");
  } else if (code === "ADMIN") {
    if (!state.unlockedBgs.includes("bg-admin")) state.unlockedBgs.push("bg-admin");
    state.activeBg = "bg-admin";
    unlockEnding("admin_bg");
    saveState();
    showCustomPopup("🌈 Admin Rainbow Background Unlocked!");
  } else if (code === "TROLL") {
    document.getElementById("trollPanelBtn").classList.remove("hidden");
    unlockEnding("troll_panel");
    showCustomPopup("😈 Host Admin Troll Panel Unlocked in-game!");
  } else if (code === "TTD2026" || code === "GEMS") {
    if (usedCodes.includes(code)) {
      showCustomPopup("⚠️ You already redeemed " + code + "!");
      return;
    }
    usedCodes.push(code);
    localStorage.setItem("ttd_gw_used_codes", JSON.stringify(usedCodes));
    const bonus = code === "TTD2026" ? 75 : 50;
    state.coins += bonus;
    saveState();
    showCustomPopup(`💎 Code Redeemed! +${bonus} Coins!`);
  } else {
    showCustomPopup("❌ Invalid Secret Code!");
  }
}

function triggerPizzaRain() {
  for (let i = 0; i < 24; i++) {
    const p = document.createElement("div");
    p.className = "pizza-drop";
    p.textContent = "🍕";
    p.style.left = Math.random() * 95 + "vw";
    p.style.animationDelay = (Math.random() * 0.8) + "s";
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 3500);
  }
}

function shuffleBoardEvent() {
  currentBoard.sort(() => Math.random() - 0.5);
  renderBoard();
  showCustomPopup("🌀 Board Scrambled!");
}

function openModal(id) { document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }

// ==========================================
// ALL-MODES ONLINE MULTIPLAYER (TTD-123 & 4-DIGIT)
// ==========================================
function hostShortRoom() {
  if (typeof Peer === "undefined") {
    showCustomPopup("⚠️ Multiplayer library still loading—check connection and try again!");
    return;
  }
  const shortCode = "TTD-" + Math.floor(100 + Math.random() * 900);
  const banner = document.getElementById("mpRoomBanner");
  if (banner) {
    banner.classList.remove("hidden");
    banner.textContent = "Creating Room " + shortCode + "...";
  }
  if (peer) {
    try { peer.destroy(); } catch (e) {}
  }
  isHostPlayer = true;
  peer = new Peer("ttd-gw-" + shortCode.toLowerCase());
  peer.on("open", () => {
    if (banner) {
      banner.textContent = "✅ Room " + shortCode + " Ready! Friend joins with " + shortCode + " — then pick ANY mode to start!";
    }
  });
  peer.on("connection", connection => {
    conn = connection;
    setupConnection();
  });
  peer.on("error", err => {
    if (banner) {
      banner.textContent = "⚠️ Room error (" + (err.type || "busy") + ") — tap Host a Game again!";
    }
  });
}

function joinShortRoom() {
  if (typeof Peer === "undefined") {
    showCustomPopup("⚠️ Multiplayer library still loading—check connection and try again!");
    return;
  }
  const inputEl = document.getElementById("joinCodeInput");
  let rawCode = inputEl ? inputEl.value.trim().toUpperCase() : "";
  if (!rawCode) {
    showCustomPopup("⚠️ Enter a room code (like TTD-123 or 1234)!");
    return;
  }
  const normalized = (/^\d{3}$/.test(rawCode) ? "TTD-" + rawCode : rawCode).toLowerCase();
  const displayCode = normalized.toUpperCase();
  const banner = document.getElementById("mpRoomBanner");
  if (banner) {
    banner.classList.remove("hidden");
    banner.textContent = "Joining Room " + displayCode + "...";
  }
  if (peer) {
    try { peer.destroy(); } catch (e) {}
  }
  isHostPlayer = false;
  peer = new Peer();
  peer.on("open", () => {
    conn = peer.connect("ttd-gw-" + normalized, { reliable: true });
    setupConnection();
  });
  peer.on("error", err => {
    if (banner) {
      banner.textContent = "⚠️ Could not join " + displayCode + " — check the code and try again!";
    }
  });
}

function setupConnection() {
  if (!conn) return;
  isMultiplayer = true;
  conn.on("open", () => {
    const banner = document.getElementById("mpRoomBanner");
    if (banner) {
      banner.classList.remove("hidden");
      banner.textContent = isHostPlayer
        ? "🌐 Friend Connected! Pick ANY game mode below (Standard, Fast Play, 50-Card Extreme, Boss Rush, Custom Deck)!"
        : "🌐 Connected to Host! Waiting for Host to pick a game mode (or tap any mode to start)...";
    }
    showCustomPopup("🌐 Online Multiplayer Connected! All game modes enabled!");
  });
  conn.on("data", data => {
    if (data.type === "start_mode") startGame(data.mode, true);
    if (data.type === "chat") addChatMessage("🤠 FRIEND", data.text);
    if (data.type === "reply") addChatMessage("🤠 FRIEND", data.text);
    if (data.type === "win") {
      showCustomPopup("🌐 Your friend guessed " + data.unitName + " and won!");
      returnToMenu();
    }
  });
  conn.on("close", () => {
    isMultiplayer = false;
    showCustomPopup("⚠️ Friend disconnected from the room.");
  });
}

function sendMpReply(ans) {
  addChatMessage("😎 YOU", ans);
  if (conn && conn.open) conn.send({ type: "reply", text: ans });
}

updateHud();
