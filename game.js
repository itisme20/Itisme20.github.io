const UNITS = [
  { name: "Cameraman", emoji: "📷", faction: "Camera", color: "Black", titan: false, flying: false, desc: "Black suit • Ground • Starter" },
  { name: "Large Cameraman", emoji: "📷💪", faction: "Camera", color: "Black", titan: false, flying: false, desc: "Black suit • Heavy Ground" },
  { name: "Titan Cameraman", emoji: "📷🤖", faction: "Camera", color: "Blue", titan: true, flying: true, desc: "Blue core • Titan • Flying" },
  { name: "Upgraded Titan Cameraman", emoji: "📷🛡️", faction: "Camera", color: "Blue", titan: true, flying: true, desc: "Blue hammer • Titan • Flying" },
  { name: "Cyber Titan Cameraman", emoji: "📷🦾", faction: "Camera", color: "Blue", titan: true, flying: true, desc: "Neon Blue • Titan • Flying" },
  { name: "Forcefield Cameraman", emoji: "📷🔵", faction: "Camera", color: "Blue", titan: false, flying: false, desc: "Blue shield • Ground" },
  { name: "Mafia Boss Cameraman", emoji: "📷🕶️", faction: "Camera", color: "Black", titan: false, flying: false, desc: "Black suit • Boosts DMG" },
  { name: "Large Scientist Cameraman", emoji: "📷🔬", faction: "Camera", color: "White", titan: false, flying: false, desc: "White coat • Ground Support" },
  { name: "Green Laser Cameraman", emoji: "📷🟢", faction: "Camera", color: "Green", titan: false, flying: false, desc: "Green laser • Ground DPS" },
  { name: "Medic Cameraman", emoji: "📷🩺", faction: "Camera", color: "White", titan: false, flying: false, desc: "White coat • Unstuns units" },
  { name: "Announcer Cameraman", emoji: "📷🎙️", faction: "Camera", color: "Red", titan: false, flying: false, desc: "Red tie • Cooldown boost" },
  { name: "Camera Helicopter", emoji: "📷🚁", faction: "Camera", color: "Black", titan: false, flying: true, desc: "Black rotors • Flying" },
  { name: "Spider Camera", emoji: "📷🕷️", faction: "Camera", color: "Black", titan: false, flying: false, desc: "Black legs • Ground Walker" },
  { name: "Mech Cameraman", emoji: "📷🦿", faction: "Camera", color: "Blue", titan: false, flying: false, desc: "Blue armor • Ground Mech" },
  { name: "Speakerman", emoji: "🔊", faction: "Speaker", color: "Red", titan: false, flying: false, desc: "Red tie • Ground" },
  { name: "Large Speakerman", emoji: "🔊💪", faction: "Speaker", color: "Red", titan: false, flying: false, desc: "Red shirt • Heavy Ground" },
  { name: "Titan Speakerman", emoji: "🔊🎸", faction: "Speaker", color: "Red", titan: true, flying: true, desc: "Red armor • Titan • Flying" },
  { name: "Upgraded Titan Speakerman", emoji: "🔊🔥", faction: "Speaker", color: "Red", titan: true, flying: true, desc: "Red blasters • Titan • Flying" },
  { name: "Axe Upgraded Titan Speakerman", emoji: "🔊🪓", faction: "Speaker", color: "Red", titan: true, flying: true, desc: "Red axe • Titan • Flying" },
  { name: "Dark Speakerman", emoji: "🔊🗡️", faction: "Speaker", color: "Black", titan: false, flying: false, desc: "Black knives • Ground" },
  { name: "Speakerwoman", emoji: "🔊💃", faction: "Speaker", color: "Red", titan: false, flying: false, desc: "Red skirt • Ground" },
  { name: "Physician Speakerman", emoji: "🔊💉", faction: "Speaker", color: "White", titan: false, flying: false, desc: "White coat • Healer" },
  { name: "Speaker Spider", emoji: "🔊🕸️", faction: "Speaker", color: "Red", titan: false, flying: false, desc: "Red bass • Ground Walker" },
  { name: "Speaker Helicopter", emoji: "🔊🚁", faction: "Speaker", color: "Red", titan: false, flying: true, desc: "Red blades • Flying" },
  { name: "TV Man", emoji: "📺", faction: "TV", color: "Purple", titan: false, flying: false, desc: "Purple screen • Ground" },
  { name: "Large TV Man", emoji: "📺💪", faction: "TV", color: "Purple", titan: false, flying: false, desc: "Purple glow • Heavy Ground" },
  { name: "Titan TV Man", emoji: "📺🟣", faction: "TV", color: "Purple", titan: true, flying: false, desc: "Purple core • Titan • Ground" },
  { name: "Upgraded Titan TV Man", emoji: "📺⚔️", faction: "TV", color: "Purple", titan: true, flying: true, desc: "Purple blade • Titan • Flying" },
  { name: "Titan Cinemaman", emoji: "📺🎬", faction: "TV", color: "Purple", titan: true, flying: false, desc: "Purple speakers • Titan" },
  { name: "Titan Yeti TV Man", emoji: "📺❄️", faction: "TV", color: "Blue", titan: true, flying: false, desc: "Ice Blue • Ultimate Titan" },
  { name: "Santa TV Man", emoji: "📺🎅", faction: "TV", color: "Red", titan: false, flying: false, desc: "Red suit • Money Farm" },
  { name: "Titan Santa TV Man", emoji: "📺🎄", faction: "TV", color: "Red", titan: true, flying: true, desc: "Red sleigh • Titan Farm" },
  { name: "Chef TV Man", emoji: "📺🍕", faction: "TV", color: "White", titan: false, flying: false, desc: "White hat • Pizza & Secret" },
  { name: "DJ TV Man", emoji: "📺🎧", faction: "TV", color: "Purple", titan: false, flying: true, desc: "Purple booth • Flying Boost" },
  { name: "TV Woman", emoji: "📺💜", faction: "TV", color: "Purple", titan: false, flying: false, desc: "Purple screen • Ground" },
  { name: "Scientist TV Man", emoji: "📺🧪", faction: "TV", color: "Purple", titan: false, flying: false, desc: "Purple visor • Ground" },
  { name: "Watcher", emoji: "📺👁️", faction: "TV", color: "Purple", titan: false, flying: true, desc: "Purple eye • Flying" },
  { name: "Clockman", emoji: "⏰", faction: "Clock", color: "Gold", titan: false, flying: false, desc: "Gold gears • Ground" },
  { name: "Large Clockman", emoji: "⏰💪", faction: "Clock", color: "Gold", titan: false, flying: false, desc: "Gold armor • Heavy Ground" },
  { name: "Titan Clockman", emoji: "⏰⏳", faction: "Clock", color: "Gold", titan: true, flying: true, desc: "Gold wings • Titan • Flying" },
  { name: "Upgraded Titan Clockman", emoji: "⏰👑", faction: "Clock", color: "Gold", titan: true, flying: true, desc: "Gold crown • Titan • Flying" },
  { name: "Titan Rewind Clockman", emoji: "⏰⏪", faction: "Clock", color: "Gold", titan: true, flying: true, desc: "Gold time • Titan • Flying" },
  { name: "Clockwoman", emoji: "⏰⌚", faction: "Clock", color: "Gold", titan: false, flying: false, desc: "Gold time • Cooldown boost" },
  { name: "Scientist Clockman", emoji: "⏰🧭", faction: "Clock", color: "Gold", titan: false, flying: false, desc: "Gold monocle • Ground" },
  { name: "Upgraded Scientist Clockman", emoji: "⏰⚙️", faction: "Clock", color: "Gold", titan: false, flying: true, desc: "Gold hover • Flying Boost" },
  { name: "Drillman", emoji: "🔩", faction: "Drill", color: "Orange", titan: false, flying: false, desc: "Orange drill • Ground" },
  { name: "Large Drillman", emoji: "🔩⛏️", faction: "Drill", color: "Orange", titan: false, flying: false, desc: "Orange heavy • Ground" },
  { name: "Titan Drillman", emoji: "🔩🦖", faction: "Drill", color: "Orange", titan: true, flying: false, desc: "Orange beast • Titan" },
  { name: "Upgraded Titan Drillman", emoji: "🔩🌋", faction: "Drill", color: "Orange", titan: true, flying: true, desc: "Orange dragon • Titan • Flying" },
  { name: "Drillwoman", emoji: "🔩🛠️", faction: "Drill", color: "Orange", titan: false, flying: false, desc: "Orange drills • Ground" },
  { name: "Sergeant Drillman", emoji: "🔩🎖️", faction: "Drill", color: "Green", titan: false, flying: false, desc: "Green helmet • Boosts CD" },
  { name: "Pencilman", emoji: "✏️", faction: "Pencil", color: "Yellow", titan: false, flying: false, desc: "Yellow wood • Ground" },
  { name: "Titan Pencilwoman", emoji: "✏️🖌️", faction: "Pencil", color: "Yellow", titan: true, flying: true, desc: "Yellow art • Titan • Flying" },
  { name: "Hammer Pencilman", emoji: "✏️🔨", faction: "Pencil", color: "Yellow", titan: false, flying: false, desc: "Yellow mallet • Ground" },
  { name: "Astro Toilet", emoji: "🛸🚽", faction: "Astro", color: "Red", titan: false, flying: true, desc: "Red warp • Flying" },
  { name: "Titan Astro Toilet", emoji: "🪐🚽", faction: "Astro", color: "Red", titan: true, flying: true, desc: "Red rings • Titan • Flying" },
  { name: "Juggernaut Astro Toilet", emoji: "🪖🚽", faction: "Astro", color: "Red", titan: true, flying: true, desc: "Red cannon • Titan • Flying" },
  { name: "Detainer Astro Toilet", emoji: "🦾🚽", faction: "Astro", color: "Orange", titan: true, flying: true, desc: "Orange claws • Titan • Flying" },
  { name: "Assailant Astro Toilet", emoji: "🚀🚽", faction: "Astro", color: "Red", titan: false, flying: true, desc: "Red blaster • Flying" },
  { name: "G-Man Toilet", emoji: "😎🚽", faction: "Toilet", color: "Yellow", titan: true, flying: true, desc: "Yellow lasers • Titan • Flying" },
  { name: "Upgraded G-Man Toilet", emoji: "⚡🚽", faction: "Toilet", color: "Yellow", titan: true, flying: true, desc: "Yellow armor • Titan • Flying" },
  { name: "Scientist Toilet", emoji: "🔬🚽", faction: "Toilet", color: "White", titan: true, flying: false, desc: "White mech • Titan • Ground" },
  { name: "DJ Toilet", emoji: "🎧🚽", faction: "Toilet", color: "Black", titan: false, flying: true, desc: "Black shades • Flying" },
  { name: "Bartholomew", emoji: "📺🐻", faction: "Exclusive", color: "Brown", titan: false, flying: false, desc: "Brown bear • Ground" },
  { name: "Terrance", emoji: "📺👹", faction: "Exclusive", color: "Red", titan: true, flying: false, desc: "Red demon • Titan • Ground" },
  { name: "Larry", emoji: "📺💀", faction: "Exclusive", color: "White", titan: false, flying: false, desc: "White skeleton • Ground" },
  { name: "Corrupted Titan Cameraman", emoji: "📷☣️", faction: "Exclusive", color: "Purple", titan: true, flying: true, desc: "Purple virus • Titan • Flying" }
];
const BACKGROUNDS = [
  { id: "bg-default", name: "Default Dark", locked: false },
  { id: "bg-camera", name: "Camera Blue", locked: false },
  { id: "bg-speaker", name: "Speaker Red", locked: false },
  { id: "bg-tv", name: "TV Purple", locked: false },
  { id: "bg-clock", name: "Clock Gold", locked: false },
  { id: "bg-drill", name: "Drill Orange", locked: false },
  { id: "bg-astro", name: "Astro Galaxy", locked: false },
  { id: "bg-plaza", name: "Trading Plaza", locked: false },
  { id: "bg-gold", name: "Ultimate Gold", locked: false },
  { id: "bg-yeti", name: "Yeti Blizzard", locked: false },
  { id: "bg-santa", name: "Santa Holiday", locked: false },
  { id: "bg-neon", name: "Neon Cyber", locked: false },
  { id: "bg-redorange", name: "Red & Orange", locked: false },
  { id: "bg-blueyellow", name: "Blue & Yellow", locked: false },
  { id: "bg-void", name: "Sinister Void", locked: false },
  { id: "bg-troll", name: "TROLL TROLL TROLL", locked: true },
  { id: "bg-pizza", name: "Pizza Party", locked: true },
  { id: "bg-ultimate", name: "Godly Aura", locked: true },
  { id: "bg-rainbow", name: "Admin Rainbow", locked: true }
];

const ENDINGS = [
  { id: "first_win", name: "First Victory", desc: "Win your first Solo Standard game." },
  { id: "extreme_win", name: "Extreme Master", desc: "Win a 50-Card Extreme match." },
  { id: "fast_win", name: "Speed Guesser", desc: "Win Fast Play before time runs out." },
  { id: "fast_lose", name: "Out of Time", desc: "Run out of time in Fast Play." },
  { id: "wrong_guess", name: "Total Bluff", desc: "Make a wrong final guess." },
  { id: "streak_3", name: "On Fire", desc: "Reach a 3-game win streak." },
  { id: "streak_5", name: "Unstoppable", desc: "Reach a 5-game win streak." },
  { id: "chef_win", name: "Order Up!", desc: "Win when the secret unit is Chef TV Man." },
  { id: "pizza_party", name: "It's Raining Pizzas!", desc: "Tap the pizza icon 5 times and sing the Pizza Rain song." },
  { id: "wait_1m", name: "Still Here?", desc: "Wait 1 minute in You Literally Can't Beat This." },
  { id: "wait_2_5m", name: "Halfway to Madness", desc: "Wait 2.5 minutes in You Literally Can't Beat This." },
  { id: "wait_5m", name: "5 Bots vs. You", desc: "Wait 5 minutes to unlock the 5 Bots vs. You game mode." },
  { id: "wait_7_5m", name: "Almost Broken", desc: "Wait 7.5 minutes in You Literally Can't Beat This." },
  { id: "wait_10m", name: "Patience of a Lifetime", desc: "Wait 10 minutes to unlock the Host Admin Troll Panel." },
  { id: "overtime_5m", name: "Overtime Chaos", desc: "Survive a 5-minute random board event." },
  { id: "mp_win", name: "Friend Rival", desc: "Win an online multiplayer game." },
  { id: "all_cleared", name: "Clean Sweep", desc: "Eliminate 23 cards before guessing." },
  { id: "code_hunter", name: "Secret Hunter", desc: "Redeem a secret promo code." }
];

let state = JSON.parse(localStorage.getItem("ttd_guess_state")) || {
  streak: 0, boosts: 2, activeBg: "bg-redorange",
  unlockedBgs: [], unlockedEndings: [], trollUnlocked: false, fiveBotsUnlocked: false
};

let boardUnits = [], eliminatedSet = new Set(), historyStack = [], targetUnit = null, mySecretUnit = null;
let currentMode = "solo", guessMode = false, timerInterval = null, secondsElapsed = 0, fastTimeLeft = 90;
let peer = null, conn = null, isHost = false, pizzaClicks = 0, returnAfterModal = false, botLeftCount = 24;

function saveState() {
  localStorage.setItem("ttd_guess_state", JSON.stringify(state));
  updateMenuUI();
}

function showPopup(title, htmlBody, goMenuOnClose = false) {
  returnAfterModal = goMenuOnClose;
  document.getElementById("modal-title").innerHTML = title;
  document.getElementById("modal-body").innerHTML = htmlBody;
  document.getElementById("modal-backdrop").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal-backdrop").classList.add("hidden");
  if (returnAfterModal) {
    returnAfterModal = false;
    returnToMenu();
  }
}

function updateMenuUI() {
  document.getElementById("streak-count").textContent = state.streak;
  document.getElementById("boost-count").textContent = state.boosts;
  const gbc = document.getElementById("game-boost-count");
  if (gbc) gbc.textContent = state.boosts;
  document.getElementById("endings-count").textContent = state.unlockedEndings.length;
  document.body.className = state.activeBg;
  if (state.trollUnlocked) document.getElementById("troll-panel-btn").classList.remove("hidden");
  if (state.fiveBotsUnlocked) document.getElementById("five-bots-btn").classList.remove("hidden");

  const bgGrid = document.getElementById("bg-grid");
  bgGrid.innerHTML = "";
  BACKGROUNDS.forEach(bg => {
    const isUnlocked = !bg.locked || state.unlockedBgs.includes(bg.id);
    const btn = document.createElement("button");
    btn.className = `bg-btn ${state.activeBg === bg.id ? "active" : ""} ${!isUnlocked ? "locked" : ""}`;
    btn.textContent = isUnlocked ? bg.name : "🔒 Locked Theme";
    btn.onclick = () => {
      if (!isUnlocked) return showPopup("🔒 Locked Theme", "Unlock this theme through secret endings or codes!");
      state.activeBg = bg.id;
      saveState();
    };
    bgGrid.appendChild(btn);
  });
}

function showImpossibleCard(title, subtitle) {
  const feed = document.getElementById("impossible-feed");
  if (!feed) return;
  const card = document.createElement("div");
  card.style.cssText = "background: rgba(18, 22, 31, 0.85); border: 1px solid rgba(255,255,255,0.2); border-radius: 16px; padding: 16px 24px; width: 100%; box-shadow: 0 12px 30px rgba(0,0,0,0.5);";
  card.innerHTML = `<div style="font-size: 18px; font-weight: 800; color: #facc15; margin-bottom: 4px;">${title}</div><div style="font-size: 13px; color: #e2e8f0;">${subtitle}</div>`;
  feed.appendChild(card);
}

function unlockEnding(id) {
  if (!state.unlockedEndings.includes(id)) {
    state.unlockedEndings.push(id);
    const e = ENDINGS.find(x => x.id === id);
    if (currentMode === "impossible") {
      showImpossibleCard(`🏆 ENDING UNLOCKED: ${e ? e.name : id}!`, e ? e.desc : "");
    } else {
      addChat(`🏆 ENDING UNLOCKED: ${e ? e.name : id}!`);
    }
    saveState();
  }
}

function unlockBg(id) {
  if (!state.unlockedBgs.includes(id)) {
    state.unlockedBgs.push(id);
    saveState();
  }
}

function buildTopGameControls() {
  const topBar = document.getElementById("top-game-bar");
  topBar.innerHTML = `
    <div style="display:flex; gap:6px; flex-wrap:wrap;">
      <button class="btn-dark" onclick="returnToMenu()">⬅️ Menu</button>
      ${currentMode === "mp" && isHost ? `<button class="btn-red" onclick="openTrollPanel()">😈 Troll</button>` : ""}
      ${currentMode === "mp" && isHost ? `<button class="btn-green" onclick="startNewMpMatch()">🔄 New Match</button>` : ""}
    </div>
    <div id="game-status" style="font-weight:800; font-size:15px;">Solo Standard</div>
    <div id="timer-display" style="font-weight:800; color:#facc15;">00:00</div>
  `;
}

function buildQuickClearBar() {
  const bar = document.getElementById("quick-clear-bar");
  bar.innerHTML = `
    <button class="btn-green" onclick="restoreAll()">🔄 Un-remove All</button>
    <button class="btn-dark" onclick="undoClear()">↩️ Undo</button>
    <button class="btn-dark" onclick="quickClear('not_titan')">🚫 No Titans</button>
    <button class="btn-dark" onclick="quickClear('only_titan')">🚫 Only Titans</button>
    <button class="btn-dark" onclick="quickClear('not_flying')">🚫 No Ground</button>
    <button class="btn-dark" onclick="quickClear('only_flying')">🚫 No Flying</button>
    <button class="btn-dark" onclick="quickClear('Camera')">🚫 No 📷</button>
    <button class="btn-dark" onclick="quickClear('Speaker')">🚫 No 🔊</button>
    <button class="btn-dark" onclick="quickClear('TV')">🚫 No 📺</button>
    <button class="btn-dark" onclick="quickClear('Clock')">🚫 No ⏰</button>
    <button class="btn-blue" onclick="useBoost()">⚡ Smart Hint (<span id="game-boost-count">${state.boosts}</span>)</button>
    <button id="guess-mode-btn" class="btn-gold" onclick="toggleGuessMode()">🎯 Make Final Guess</button>
  `;
}

function buildQuickAskBar() {
  let askBar = document.getElementById("quick-ask-bar");
  if (!askBar) {
    askBar = document.createElement("div");
    askBar.id = "quick-ask-bar";
    askBar.className = "btn-row";
    askBar.style.cssText = "margin-top: 8px; margin-bottom: 0; gap: 6px;";
    document.getElementById("game-screen").appendChild(askBar);
  }
  const presets = [
    "Is it a Titan?", "Does it fly?", "Is it purple?", "Is it red?",
    "Is it blue?", "Is it gold?", "Is it orange?", "Is it black?",
    "Is it white?", "Is it green?", "Is it yellow?",
    "Is it Camera?", "Is it Speaker?", "Is it TV?",
    "Is it Clock?", "Is it Drill?", "Is it Astro?", "Is it Toilet?"
  ];
  askBar.innerHTML = presets.map(q => `<button class="btn-dark" style="padding:7px 11px; font-size:12px;" onclick="quickAsk('${q}')">${q}</button>`).join("");

  const chatInput = document.getElementById("chat-input");
  chatInput.onkeydown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendQuestion();
    }
  };
}

function quickAsk(questionText) {
  document.getElementById("chat-input").value = questionText;
  sendQuestion();
}

function startNewMpMatch() {
  if (!conn) return;
  const shared = [...UNITS].sort(() => Math.random() - 0.5).slice(0, 24);
  conn.send({ type: "start", units: shared });
  startGame("mp", shared);
}

function startGame(mode, sharedUnits = null) {
  currentMode = mode;
  guessMode = false;
  eliminatedSet.clear();
  historyStack = [];
  secondsElapsed = 0;
  fastTimeLeft = 90;
  botLeftCount = 24;
  document.body.classList.remove("upside-down");

  if (mode === "impossible") {
    document.getElementById("main-panel").classList.add("hidden");
    document.getElementById("imp-menu-btn").classList.remove("hidden");
    const feed = document.getElementById("impossible-feed");
    feed.classList.remove("hidden");
    feed.innerHTML = "";
    startTimer();
    return;
  }

  document.getElementById("main-panel").classList.remove("hidden");
  document.getElementById("imp-menu-btn").classList.add("hidden");
  document.getElementById("impossible-feed").classList.add("hidden");
  document.getElementById("menu-screen").classList.add("hidden");
  document.getElementById("game-screen").classList.remove("hidden");

  buildTopGameControls();
  const statusEl = document.getElementById("game-status");
  const chatEl = document.getElementById("chat-box");
  chatEl.innerHTML = "";
  buildQuickClearBar();
  buildQuickAskBar();
  document.getElementById("mp-yes-btn").classList.toggle("hidden", mode !== "mp");
  document.getElementById("mp-no-btn").classList.toggle("hidden", mode !== "mp");

  const count = mode === "extreme" ? 50 : 24;
  boardUnits = sharedUnits || [...UNITS].sort(() => Math.random() - 0.5).slice(0, count);
  targetUnit = boardUnits[Math.floor(Math.random() * boardUnits.length)];

  if (mode === "fivebots") {
    mySecretUnit = boardUnits[Math.floor(Math.random() * boardUnits.length)];
    statusEl.textContent = `🤖 5 Bots vs. You | Your Unit: ${mySecretUnit.emoji} ${mySecretUnit.name}`;
    addChat(`🤖🤖🤖🤖🤖 5 Bots vs. You! All 5 bots are scanning for your ${mySecretUnit.emoji} ${mySecretUnit.name}—ask fast and guess theirs first!`);
  } else if (mode === "mp") {
    mySecretUnit = boardUnits[Math.floor(Math.random() * boardUnits.length)];
    statusEl.textContent = `🌐 Multiplayer | Your Unit: ${mySecretUnit.emoji} ${mySecretUnit.name}`;
    addChat(`🌐 Connected! Your secret unit is ${mySecretUnit.emoji} ${mySecretUnit.name}. Stay as long as you want & tap New Match anytime!`);
  } else {
    statusEl.textContent = mode === "extreme" ? "🔥 50-Card Extreme" : mode === "fast" ? "⚡ Fast Play" : "👤 Solo Standard";
    addChat("🤖 Bot: I picked a secret unit! Tap a fast question button below or type your own.");
  }

  renderBoard();
  startTimer();
}

function renderBoard() {
  const grid = document.getElementById("board-grid");
  grid.innerHTML = "";
  boardUnits.forEach((u, idx) => {
    const card = document.createElement("div");
    card.className = `unit-card ${eliminatedSet.has(idx) ? "eliminated" : ""}`;
    card.innerHTML = `
      <div class="unit-emoji">${u.emoji}</div>
      <div class="unit-name">${u.name}</div>
      <div class="unit-desc">${u.desc}</div>
    `;
    card.onclick = () => handleCardClick(idx, u);
    grid.appendChild(card);
  });
}

function saveHistory() {
  historyStack.push(new Set(eliminatedSet));
  if (historyStack.length > 20) historyStack.shift();
}

function restoreAll() {
  saveHistory();
  eliminatedSet.clear();
  renderBoard();
}

function undoClear() {
  if (historyStack.length === 0) return;
  eliminatedSet = historyStack.pop();
  renderBoard();
}

function quickClear(type) {
  saveHistory();
  boardUnits.forEach((u, idx) => {
    if (type === "not_titan" && !u.titan) eliminatedSet.add(idx);
    if (type === "only_titan" && u.titan) eliminatedSet.add(idx);
    if (type === "not_flying" && !u.flying) eliminatedSet.add(idx);
    if (type === "only_flying" && u.flying) eliminatedSet.add(idx);
    if (["Camera", "Speaker", "TV", "Clock"].includes(type) && u.faction === type) eliminatedSet.add(idx);
  });
  renderBoard();
}

function handleCardClick(idx, unit) {
  if (guessMode) {
    guessMode = false;
    document.getElementById("guess-mode-btn").textContent = "🎯 Make Final Guess";
    if (currentMode === "mp") {
      if (conn) conn.send({ type: "guess", unit: unit.name });
      addChat(`🎯 You guessed: ${unit.emoji} ${unit.name}! Waiting for opponent check...`);
      return;
    }
    clearInterval(timerInterval);
    if (unit.name === targetUnit.name) {
      state.streak++;
      state.boosts++;
      unlockEnding("first_win");
      if (currentMode === "extreme") unlockEnding("extreme_win");
      if (currentMode === "fast") unlockEnding("fast_win");
      if (state.streak >= 3) unlockEnding("streak_3");
      if (state.streak >= 5) unlockEnding("streak_5");
      if (unit.name === "Chef TV Man") unlockEnding("chef_win");
      if (eliminatedSet.size >= boardUnits.length - 1) unlockEnding("all_cleared");
      saveState();
      showPopup("🎉 You Won!", `<div style="font-size:46px; margin:8px 0;">${targetUnit.emoji}</div><p>The unit was <strong>${targetUnit.name}</strong>!</p><p style="color:#38bdf8; margin-top:6px;">+1 Smart Hint Boost & Streak: ${state.streak}</p>`, true);
    } else {
      state.streak = 0;
      unlockEnding("wrong_guess");
      saveState();
      showPopup("❌ You Lost!", `<div style="font-size:46px; margin:8px 0;">${targetUnit.emoji}</div><p>You guessed <strong>${unit.name}</strong>.</p><p style="margin-top:6px;">The unit was <strong>${targetUnit.name}</strong>.</p>`, true);
    }
    return;
  }

  saveHistory();
  if (eliminatedSet.has(idx)) eliminatedSet.delete(idx);
  else eliminatedSet.add(idx);
  renderBoard();
}

function toggleGuessMode() {
  guessMode = !guessMode;
  document.getElementById("guess-mode-btn").textContent = guessMode ? "❌ Cancel Guess (Tap a Card)" : "🎯 Make Final Guess";
}
function useBoost() {
  if (document.getElementById("game-screen").classList.contains("hidden")) {
    return showPopup("⚡ Smart Hint Boosts", `You have <strong>${state.boosts}</strong> Boosts! Start a game and tap Smart Hint to eliminate 4 wrong cards.`);
  }
  if (state.boosts <= 0) return showPopup("⚡ Out of Boosts", "No boosts left! Win games or redeem codes for more.");
  state.boosts--;
  saveState();
  saveHistory();
  let cleared = 0;
  boardUnits.forEach((u, idx) => {
    if (cleared < 4 && !eliminatedSet.has(idx) && u.name !== targetUnit.name) {
      eliminatedSet.add(idx);
      cleared++;
    }
  });
  renderBoard();
  addChat("⚡ Smart Hint eliminated 4 wrong units!");
}

function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    secondsElapsed++;
    if (currentMode === "fast") {
      fastTimeLeft--;
      const m = String(Math.floor(fastTimeLeft / 60)).padStart(2, "0");
      const s = String(fastTimeLeft % 60).padStart(2, "0");
      document.getElementById("timer-display").textContent = `${m}:${s}`;
      if (fastTimeLeft <= 0) {
        clearInterval(timerInterval);
        state.streak = 0;
        unlockEnding("fast_lose");
        saveState();
        showPopup("⏰ You Lost!", `<div style="font-size:46px; margin:8px 0;">${targetUnit.emoji}</div><p>Time ran out! The unit was <strong>${targetUnit.name}</strong>.</p>`, true);
      }
      return;
    }

    const m = String(Math.floor(secondsElapsed / 60)).padStart(2, "0");
    const s = String(secondsElapsed % 60).padStart(2, "0");
    document.getElementById("timer-display").textContent = `${m}:${s}`;

    if (secondsElapsed === 300 && currentMode !== "impossible") {
      unlockEnding("overtime_5m");
      unlockBg("bg-ultimate");
      addChat("⚠️ 5-MINUTE OVERTIME EVENT: Board shuffled!");
      boardUnits.sort(() => Math.random() - 0.5);
      renderBoard();
    }

    if (currentMode === "impossible") {
      if (secondsElapsed === 60) unlockEnding("wait_1m");
      if (secondsElapsed === 150) unlockEnding("wait_2_5m");
      if (secondsElapsed === 300) {
        unlockEnding("wait_5m");
        unlockBg("bg-troll");
        state.fiveBotsUnlocked = true;
        saveState();
        showImpossibleCard("🤖 5 Bots vs. You Unlocked!", "New game mode unlocked on the Main Menu + TROLL TROLL TROLL background!");
      }
      if (secondsElapsed === 450) unlockEnding("wait_7_5m");
      if (secondsElapsed === 600) {
        unlockEnding("wait_10m");
        state.trollUnlocked = true;
        saveState();
        showImpossibleCard("😈 Host Admin Troll Panel Unlocked!", "Return to the Menu to open the Host Admin Troll Panel!");
      }
    }
  }, 1000);
}

function runFiveBotsTurn() {
  const botNum = Math.floor(Math.random() * 5) + 1;
  botLeftCount = Math.max(1, botLeftCount - Math.floor(Math.random() * 4 + 2));
  if (botLeftCount <= 2) {
    clearInterval(timerInterval);
    state.streak = 0;
    saveState();
    showPopup("🤖 Bot " + botNum + " Won!", `<div style="font-size:46px; margin:8px 0;">${targetUnit.emoji}</div><p>Bot ${botNum} guessed your unit first!</p><p style="margin-top:6px;">Their unit was <strong>${targetUnit.name}</strong>.</p>`, true);
    return;
  }
  const botLines = [
    `🤖 Bot ${botNum}: Eliminated 3 cards! (${botLeftCount} left)`,
    `🤖 Bot ${botNum}: Checked ${mySecretUnit.faction} faction! (${botLeftCount} left)`,
    `🤖 Bot ${botNum}: Getting closer to ${mySecretUnit.name}... (${botLeftCount} left)`
  ];
  addChat(botLines[Math.floor(Math.random() * botLines.length)]);
}

function sendQuestion() {
  const input = document.getElementById("chat-input");
  const q = input.value.trim();
  if (!q) return;
  input.value = "";
  addChat(`🧑 You: ${q}`);

  if (currentMode === "mp") {
    if (conn) conn.send({ type: "chat", text: q });
    return;
  }

  const low = q.toLowerCase();
  let ans = "Ask about Titan, flying, color (red, blue, purple, gold, orange, black, white, green, yellow), or faction (Camera, Speaker, TV, Clock, Drill, Astro, Toilet)!";
  if (low.includes("titan")) ans = targetUnit.titan ? "✅ YES, it is a Titan!" : "❌ NO, it is NOT a Titan.";
  else if (low.includes("fly")) ans = targetUnit.flying ? "✅ YES, it can fly!" : "❌ NO, it stays on the ground.";
  else if (["red","blue","purple","gold","orange","black","white","green","yellow","brown"].some(c => low.includes(c))) {
    const c = ["red","blue","purple","gold","orange","black","white","green","yellow","brown"].find(x => low.includes(x));
    ans = targetUnit.color.toLowerCase() === c ? `✅ YES, its main color is ${c}!` : `❌ NO, it is not ${c}.`;
  } else if (["camera","speaker","tv","clock","drill","pencil","astro","toilet","exclusive"].some(f => low.includes(f))) {
    const f = ["camera","speaker","tv","clock","drill","pencil","astro","toilet","exclusive"].find(x => low.includes(x));
    ans = targetUnit.faction.toLowerCase() === f ? `✅ YES, it is in the ${targetUnit.faction} faction!` : `❌ NO, it is not ${f}.`;
  }
  setTimeout(() => {
    addChat(`🤖 Bot: ${ans}`);
    if (currentMode === "fivebots") runFiveBotsTurn();
  }, 250);
}

function sendMpAnswer(ans) {
  addChat(`🧑 You answered: ${ans}`);
  if (conn) conn.send({ type: "chat", text: `[Answer: ${ans}]` });
}

function addChat(msg) {
  const box = document.getElementById("chat-box");
  box.innerHTML += `<div style="margin-bottom:4px;">${msg}</div>`;
  box.scrollTop = box.scrollHeight;
}

function returnToMenu() {
  clearInterval(timerInterval);
  document.body.classList.remove("upside-down");
  if (conn) { conn.close(); conn = null; }
  if (peer) { peer.destroy(); peer = null; }
  document.getElementById("game-screen").classList.add("hidden");
  document.getElementById("imp-menu-btn").classList.add("hidden");
  document.getElementById("impossible-feed").classList.add("hidden");
  document.getElementById("main-panel").classList.remove("hidden");
  document.getElementById("menu-screen").classList.remove("hidden");
  updateMenuUI();
}

function toggleBgSection() {
  document.getElementById("bg-section").classList.toggle("hidden");
}

function redeemCode() {
  const code = document.getElementById("promo-input").value.trim().toUpperCase();
  document.getElementById("promo-input").value = "";
  if (code === "TTD2026" || code === "BOOST") {
    state.boosts += 3;
    unlockEnding("code_hunter");
    saveState();
    showPopup("🎉 Code Redeemed!", "+3 Smart Hint Boosts added!");
  } else if (code === "RAINBOW") {
    unlockBg("bg-rainbow");
    unlockEnding("code_hunter");
    showPopup("🌈 Secret Unlocked!", "Admin Rainbow background unlocked!");
  } else {
    showPopup("❌ Invalid Code", "Try <strong>TTD2026</strong> or tap the <strong>Codes</strong> button!");
  }
}

function openEndings() {
  const html = ENDINGS.map(e => {
    const done = state.unlockedEndings.includes(e.id);
    return `<div style="padding:8px; margin-bottom:6px; border-radius:8px; background:rgba(255,255,255,0.06); text-align:left;">
      <strong>${done ? "✅" : "🔒"} ${e.name}</strong><br/>
      <span style="font-size:12px; color:#cbd5e1;">${done ? e.desc : "??? (Keep playing to unlock)"}</span>
    </div>`;
  }).join("");
  showPopup(`🏆 Endings (${state.unlockedEndings.length}/18)`, html);
}

function openCodesModal() {
  pizzaClicks = 0;
  const titleEl = document.getElementById("modal-title");
  titleEl.innerHTML = "";
  titleEl.appendChild(document.createTextNode("🎟️ Active Codes "));

  const pizzaBtn = document.createElement("button");
  pizzaBtn.textContent = "🍕";
  pizzaBtn.style.cssText = "touch-action:manipulation; background:rgba(255,255,255,0.14); padding:6px 12px; font-size:22px; border-radius:10px; margin-left:6px; cursor:pointer;";
  let lastTap = 0;
  const handlePizzaTap = (e) => {
    if (e) e.preventDefault();
    const now = Date.now();
    if (now - lastTap < 80) return;
    lastTap = now;
    pizzaClicks++;
    pizzaBtn.style.transform = `scale(${1 + pizzaClicks * 0.12})`;
    pizzaBtn.textContent = `🍕 ${pizzaClicks}/5`;
    if (pizzaClicks >= 5) {
      pizzaClicks = 0;
      openSecretPizzaPanel();
    }
  };
  pizzaBtn.addEventListener("pointerdown", handlePizzaTap);
  titleEl.appendChild(pizzaBtn);

  document.getElementById("modal-body").innerHTML = `
    <p style="margin-bottom:10px;">Enter these codes in the red Redeem box:</p>
    <div style="background:rgba(255,255,255,0.08); padding:10px; border-radius:8px; margin-bottom:8px;"><strong>TTD2026</strong> — +3 Free Smart Hints</div>
    <div style="background:rgba(255,255,255,0.08); padding:10px; border-radius:8px;"><strong>RAINBOW</strong> — Unlocks Admin Rainbow Theme</div>
  `;
  document.getElementById("modal-backdrop").classList.remove("hidden");
}

function openSecretPizzaPanel() {
  showPopup("🍕 Secret Achievement Admin Command Panel", `
    <p style="margin-bottom:12px;">You unlocked the Secret Panel! Run secret admin commands:</p>
    <button class="btn-gold" style="width:100%; margin-bottom:8px;" onclick="triggerPizzaRain()">🍕 It's Raining Pizzas! (Sing + Pizza Rain)</button>
    <button class="btn-purple" style="width:100%; margin-bottom:8px;" onclick="state.boosts+=10; saveState(); showPopup('⚡ Boosts Added!','+10 Smart Hint Boosts granted!');">⚡ Grant +10 Boosts</button>
    <button class="btn-green" style="width:100%;" onclick="BACKGROUNDS.forEach(b=>unlockBg(b.id)); showPopup('🎨 Unlocked!','All 19 Custom Backgrounds unlocked!');">🎨 Unlock All Backgrounds</button>
  `);
}

function triggerPizzaRain() {
  unlockEnding("pizza_party");
  unlockBg("bg-pizza");
  const lyric = "It's raining pizzas, from out of the sky! No need to ask why, eat them up or you will die!";

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(lyric);
    utter.pitch = 1.35;
    utter.rate = 1.05;
    window.speechSynthesis.speak(utter);
  }

  const banner = document.createElement("div");
  banner.style.cssText = "position:fixed; top:18px; left:50%; transform:translateX(-50%); background:linear-gradient(90deg,#dc2626,#ea580c); color:#fff; padding:14px 20px; border-radius:14px; font-weight:800; font-size:15px; z-index:1000; box-shadow:0 10px 30px rgba(0,0,0,0.6); text-align:center; max-width:90vw;";
  banner.textContent = `🎶 "${lyric}" 🍕`;
  document.body.appendChild(banner);
  setTimeout(() => banner.remove(), 5500);

  for (let i = 0; i < 45; i++) {
    setTimeout(() => {
      const p = document.createElement("div");
      p.className = "pizza-drop";
      p.textContent = "🍕";
      p.style.left = Math.random() * 95 + "vw";
      p.style.animationDuration = (2 + Math.random() * 2) + "s";
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 4000);
    }, i * 80);
  }
}

function openTrollPanel() {
  showPopup("😈 Host Admin Troll Panel", `
    <p style="margin-bottom:12px;">Send live trolls to your friend's screen:</p>
    <button class="btn-red" style="width:100%; margin-bottom:8px;" onclick="sendTroll('shuffle')">🔀 Shuffle Friend's Cards</button>
    <button class="btn-blue" style="width:100%; margin-bottom:8px;" onclick="sendTroll('flip_screen')">🙃 Flip Friend's Screen Upside Down (8s)</button>
    <button class="btn-dark" style="width:100%; margin-bottom:8px;" onclick="sendTroll('scramble')">🎲 Scramble Friend's Eliminated Cards</button>
    <button class="btn-gold" style="width:100%; margin-bottom:8px;" onclick="sendTroll('jumpscare')">👻 Trigger Giant Toilet Jumpscare</button>
    <button class="btn-purple" style="width:100%; margin-bottom:8px;" onclick="sendTroll('pizza')">🍕 Flood Friend's Screen with Singing Pizza</button>
    <button class="btn-green" style="width:100%;" onclick="sendTroll('peek')">👁️ Peek at Friend's Secret Unit</button>
  `);
}

function sendTroll(action) {
  if (!conn) return showPopup("🌐 Not Connected", "Host a multiplayer game first to troll your friend!");
  conn.send({ type: "troll", action });
  if (action !== "peek") showPopup("😈 Troll Sent!", `Sent <strong>${action}</strong> troll to your friend!`);
}

function loadPeerLibrary(callback) {
  if (typeof Peer !== "undefined") return callback();
  const s = document.createElement("script");
  s.src = "https://" + "unpkg.com" + "/peerjs@1.5.2/dist/peerjs.min.js";
  s.onload = callback;
  s.onerror = () => {
    const s2 = document.createElement("script");
    s2.src = "https://" + "cloudflare.com" + "/ajax/libs/peerjs/1.5.2/peerjs.min.js";
    s2.onload = callback;
    s2.onerror = () => showPopup("⚠️ Wi-Fi Blocked Online Rooms", "Your current Wi-Fi blocks PeerJS servers. Try switching to a phone hotspot or home Wi-Fi!");
    document.head.appendChild(s2);
  };
  document.head.appendChild(s);
}

function hostMultiplayer() {
  showPopup("⏳ Creating Room...", "Connecting to multiplayer server...");
  loadPeerLibrary(() => {
    const fourDigit = String(Math.floor(1000 + Math.random() * 9000));
    peer = new Peer("ttd-room-" + fourDigit);
    isHost = true;
    peer.on("open", () => {
      showPopup("🌐 Room Created!", `Tell your friend to enter code:<div style="font-size:34px; font-weight:800; color:#38bdf8; letter-spacing:4px; margin-top:8px;">${fourDigit}</div>`);
    });
    peer.on("error", err => {
      showPopup("⚠️ Connection Error", `Could not create room (${err.type}). Try tapping Host a Game again!`);
    });
    peer.on("connection", connection => {
      conn = connection;
      setupConn();
      const shared = [...UNITS].sort(() => Math.random() - 0.5).slice(0, 24);
      conn.on("open", () => {
        closeModal();
        conn.send({ type: "start", units: shared });
        startGame("mp", shared);
      });
    });
  });
}

function joinMultiplayer() {
  const code = document.getElementById("join-code-input").value.trim().replace(/\D/g, "");
  if (code.length !== 4) return showPopup("⚠️ Invalid Code", "Enter the <strong>4-digit number</strong> room code!");
  showPopup("⏳ Joining Room...", `Connecting to room <strong>${code}</strong>...`);
  loadPeerLibrary(() => {
    peer = new Peer();
    isHost = false;
    peer.on("open", () => {
      conn = peer.connect("ttd-room-" + code);
      setupConn();
      conn.on("open", () => closeModal());
    });
    peer.on("error", err => {
      showPopup("❌ Could Not Join", `Room <strong>${code}</strong> not found (${err.type}). Check the 4 numbers and try again!`);
    });
  });
}

function setupConn() {
  conn.on("data", data => {
    if (data.type === "start") {
      closeModal();
      startGame("mp", data.units);
    }
    if (data.type === "chat") addChat(`👤 Friend: ${data.text}`);
    if (data.type === "guess") {
      const correct = data.unit === mySecretUnit.name;
      conn.send({ type: "guess_result", correct, actual: `${mySecretUnit.emoji} ${mySecretUnit.name}` });
      if (correct) {
        addChat(`😢 Your friend guessed your unit (${mySecretUnit.name}) and won! Tap New Match to play again.`);
        showPopup("❌ You Lost This Round!", `Your friend guessed your unit (<strong>${mySecretUnit.name}</strong>) and won!<p style="margin-top:8px; color:#cbd5e1;">You are still in the room—tap <strong>New Match</strong> at the top or <strong>Menu</strong> to leave.</p>`, false);
      } else {
        addChat(`😅 Friend guessed ${data.unit} — WRONG!`);
      }
    }
    if (data.type === "guess_result") {
      if (data.correct) {
        state.streak++;
        unlockEnding("mp_win");
        saveState();
        addChat(`🎉 YOU WON THIS ROUND! The unit was ${data.actual}!`);
        showPopup("🎉 You Won This Round!", `The unit was <strong>${data.actual}</strong>!<p style="margin-top:8px; color:#cbd5e1;">Stay in the room for a <strong>New Match</strong> or tap <strong>Menu</strong> to leave.</p>`, false);
      } else {
        showPopup("❌ Wrong Guess!", "That wasn't your friend's unit—keep asking questions!");
      }
    }
    if (data.type === "troll") {
      if (data.action === "shuffle") { boardUnits.sort(() => Math.random() - 0.5); renderBoard(); addChat("😈 HOST TROLLED YOU: Cards shuffled!"); }
      if (data.action === "flip_screen") {
        document.body.classList.add("upside-down");
        addChat("🙃 HOST TROLLED YOU: Screen flipped upside down!");
        setTimeout(() => document.body.classList.remove("upside-down"), 8000);
      }
      if (data.action === "scramble") {
        eliminatedSet.clear();
        boardUnits.forEach((_, idx) => { if (Math.random() < 0.45) eliminatedSet.add(idx); });
        renderBoard();
        addChat("🎲 HOST TROLLED YOU: Random cards flipped!");
      }
      if (data.action === "jumpscare") showPopup("🚽💀 BOO!", "<div style='font-size:72px;'>🚽👹</div><p style='font-size:20px; font-weight:800; color:#ef4444;'>SKIBIDI JUMPSCARE!</p>");
      if (data.action === "pizza") triggerPizzaRain();
      if (data.action === "peek") conn.send({ type: "peek_reply", unit: `${mySecretUnit.emoji} ${mySecretUnit.name}` });
    }
    if (data.type === "peek_reply") {
      showPopup("👁️ Secret Unit Revealed!", `<p>Your friend's secret unit is:</p><div style="font-size:28px; font-weight:800; color:#38bdf8; margin-top:8px;">${data.unit}</div>`);
    }
  });
}

updateMenuUI();
