// ==========================================
// ULTIMATE TTD GUESS WHO! v2.6 PART 2 (HALF 1 OF 2)
// ==========================================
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
  { id: 52, name: "Mafia Boss Cameraman", emoji: "🎩", faction: "Camera", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 53, name: "Hyper Titan Speakerman", emoji: "💥", faction: "Speaker", category: "Standard", titan: true, flying: true, weapon: true },
  { id: 54, name: "Sinister Titan Clockman", emoji: "👁️", faction: "Clock", category: "TimeTravel", titan: true, flying: true, weapon: true },
  { id: 55, name: "Golden Future Large Clockman", emoji: "✨", faction: "Clock", category: "TimeTravel", titan: false, flying: true, weapon: true },
  { id: 56, name: "Santa TV Man", emoji: "🎅", faction: "TV", category: "Holiday", titan: false, flying: true, weapon: false },
  { id: 57, name: "Elf Cameraman", emoji: "🧝", faction: "Camera", category: "Holiday", titan: false, flying: false, weapon: true },
  { id: 58, name: "Chef TV Man", emoji: "👨‍🍳", faction: "TV", category: "Food", titan: false, flying: false, weapon: true },
  { id: 59, name: "Green Laser Cameraman", emoji: "🔫", faction: "Camera", category: "Standard", titan: false, flying: false, weapon: true },
  { id: 60, name: "Chief Clockman", emoji: "🧐", faction: "Clock", category: "TimeTravel", titan: false, flying: false, weapon: false }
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
  { id: "bg-admin", name: "Admin Rainbow", cost: 0, secret: true }
];

const ENDINGS_LIST = [
  { id: "first_win", name: "1. First Victory", desc: "Win your very first game." },
  { id: "streak_3", name: "2. Hat Trick", desc: "Reach a 3-win streak." },
  { id: "streak_5", name: "3. Unstoppable", desc: "Reach a 5-win streak." },
  { id: "fast_win", name: "4. Speedrunner", desc: "Win a Fast Play match." },
  { id: "extreme_win", name: "5. Extreme Survivor", desc: "Beat 50-Card Extreme Mode." },
  { id: "impossible_win", name: "6. Reality Breaker", desc: "Beat 'You Literally Can't Beat This'." },
  { id: "boss_win", name: "7. Boss Slayer", desc: "Defeat all 5 Bosses in Boss Rush." },
  { id: "custom_win", name: "8. Deck Master", desc: "Win using a Custom Deck." },
  { id: "mp_win", name: "9. Online Champion", desc: "Win an Online Multiplayer game." },
  { id: "clicker_100", name: "10. Toilet Tapper", desc: "Click the Toilet Clicker 100 times." },
  { id: "rich_200", name: "11. Gem Hoarder", desc: "Hold 200+ Coins at once." },
  { id: "wipe_used", name: "12. Clean Sweep", desc: "Use a Half-Board Wipe." },
  { id: "black_market", name: "13. Contraband Buyer", desc: "Open a Black Market Crate." },
  { id: "fortune_cookie", name: "14. Cryptic Seeker", desc: "Crack open a Fortune Cookie." },
  { id: "vault_unlocked", name: "15. Classified Agent", desc: "Unlock the Classified Vault." },
  { id: "pizza_admin", name: "16. Pizza Rain Secret", desc: "Trigger the Admin Pizza Rain." }
];

let state = JSON.parse(localStorage.getItem("ttd_gw_v26_p2") || "null") || {
  coins: 60, streak: 0, wipes: 1, boosts: 0, clicks: 0,
  unlockedBgs: ["bg-default", "bg-camera", "bg-speaker", "bg-tv"],
  activeBg: "bg-default",
  endings: [],
  customDeck: UNITS.slice(0, 24).map(u => u.id),
  vaultUnlocked: false
};

let currentBoard = [];
let eliminatedIds = new Set();
let opponentSecret = null;
let mySecret = null;
let currentMode = "standard";
let guessMode = false;
let timerInterval = null;
let timeLeft = 0;
let bossStage = 0;

let peer = null;
let conn = null;
let isMultiplayer = false;
let isHostPlayer = false;

function saveState() {
  localStorage.setItem("ttd_gw_v26_p2", JSON.stringify(state));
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
  document.getElementById("hudSecrets").textContent = state.endings.length + "/35";
  document.getElementById("hudEndings").textContent = state.endings.length + "/35";
  document.body.className = state.activeBg === "bg-default" ? "" : state.activeBg;
  renderBgGrid();
}

function renderBgGrid() {
  const grid = document.getElementById("bgSelectorGrid");
  grid.innerHTML = "";
  BACKGROUNDS.forEach(bg => {
    if (bg.secret && !state.unlockedBgs.includes(bg.id)) return;
    const unlocked = state.unlockedBgs.includes(bg.id);
    const btn = document.createElement("button");
    btn.className = "bg-chip" + (state.activeBg === bg.id ? " active-bg" : "");
    btn.textContent = unlocked ? bg.name : `${bg.name} (${bg.cost}🪙)`;
    btn.onclick = () => selectBg(bg.id, bg.cost);
    grid.appendChild(btn);
  });
}

function selectBg(id, cost) {
  if (state.unlockedBgs.includes(id)) {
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
  if (state.coins >= 200) unlockEnding("rich_200");
  saveState();
}

function startGame(mode, fromRemote = false) {
  currentMode = mode;
  eliminatedIds.clear();
  guessMode = false;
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
    pool = pool.slice(0, 60);
  } else if (mode === "boss") {
    bossStage = 1;
    pool = UNITS.filter(u => u.titan).slice(0, 12);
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

  if (mode === "fast" || mode === "impossible") {
    timeLeft = mode === "fast" ? 90 : 45;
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
    document.getElementById("gameTimerLabel").textContent = "⏱️ No Timer";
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
      renderBoard();
      showCustomPopup(`Removed ${count} matching unit(s)!`);
    };
    removeBar.appendChild(btn);
  });
}
  <script src="https://unpkg.com"></script>
