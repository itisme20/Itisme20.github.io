const UNITS = [
  { name: "Cameraman", emoji: "📷", faction: "Camera", color: "Black", size: "Normal", flying: false, desc: "Black suit • Normal • Ground" },
  { name: "Large Cameraman", emoji: "📷💪", faction: "Camera", color: "Black", size: "Large", flying: false, desc: "Black suit • Large • Ground" },
  { name: "Titan Cameraman", emoji: "📷🤖", faction: "Camera", color: "Blue", size: "Titan", flying: true, desc: "Blue core • Titan • Flying" },
  { name: "Upgraded Titan Cameraman", emoji: "📷🛡️", faction: "Camera", color: "Blue", size: "Titan", flying: true, desc: "Blue hammer • Titan • Flying" },
  { name: "Cyber Titan Cameraman", emoji: "📷🦾", faction: "Camera", color: "Blue", size: "Titan", flying: true, desc: "Neon Blue • Titan • Flying" },
  { name: "Forcefield Cameraman", emoji: "📷🔵", faction: "Camera", color: "Blue", size: "Normal", flying: false, desc: "Blue shield • Normal • Ground" },
  { name: "Mafia Boss Cameraman", emoji: "📷🕶️", faction: "Camera", color: "Black", size: "Normal", flying: false, desc: "Black suit • Normal • Ground" },
  { name: "Large Scientist Cameraman", emoji: "📷🔬", faction: "Camera", color: "White", size: "Large", flying: false, desc: "White coat • Large • Ground" },
  { name: "Green Laser Cameraman", emoji: "📷🟢", faction: "Camera", color: "Green", size: "Normal", flying: false, desc: "Green laser • Normal • Ground" },
  { name: "Medic Cameraman", emoji: "📷🩺", faction: "Camera", color: "White", size: "Normal", flying: false, desc: "White coat • Normal • Ground" },
  { name: "Announcer Cameraman", emoji: "📷🎙️", faction: "Camera", color: "Red", size: "Normal", flying: false, desc: "Red tie • Normal • Ground" },
  { name: "Camera Helicopter", emoji: "📷🚁", faction: "Camera", color: "Black", size: "Normal", flying: true, desc: "Black rotors • Normal • Flying" },
  { name: "Spider Camera", emoji: "📷🕷️", faction: "Camera", color: "Black", size: "Normal", flying: false, desc: "Black legs • Normal • Ground" },
  { name: "Mech Cameraman", emoji: "📷🦿", faction: "Camera", color: "Blue", size: "Normal", flying: false, desc: "Blue armor • Normal • Ground" },
  { name: "Speakerman", emoji: "🔊", faction: "Speaker", color: "Red", size: "Normal", flying: false, desc: "Red tie • Normal • Ground" },
  { name: "Large Speakerman", emoji: "🔊💪", faction: "Speaker", color: "Red", size: "Large", flying: false, desc: "Red shirt • Large • Ground" },
  { name: "Titan Speakerman", emoji: "🔊🎸", faction: "Speaker", color: "Red", size: "Titan", flying: true, desc: "Red armor • Titan • Flying" },
  { name: "Upgraded Titan Speakerman", emoji: "🔊🔥", faction: "Speaker", color: "Red", size: "Titan", flying: true, desc: "Red blasters • Titan • Flying" },
  { name: "Axe Upgraded Titan Speakerman", emoji: "🔊🪓", faction: "Speaker", color: "Red", size: "Titan", flying: true, desc: "Red axe • Titan • Flying" },
  { name: "Dark Speakerman", emoji: "🔊🗡️", faction: "Speaker", color: "Black", size: "Normal", flying: false, desc: "Black knives • Normal • Ground" },
  { name: "Speakerwoman", emoji: "🔊💃", faction: "Speaker", color: "Red", size: "Normal", flying: false, desc: "Red skirt • Normal • Ground" },
  { name: "Physician Speakerman", emoji: "🔊💉", faction: "Speaker", color: "White", size: "Normal", flying: false, desc: "White coat • Normal • Ground" },
  { name: "Speaker Spider", emoji: "🔊🕸️", faction: "Speaker", color: "Red", size: "Normal", flying: false, desc: "Red bass • Normal • Ground" },
  { name: "Speaker Helicopter", emoji: "🔊🚁", faction: "Speaker", color: "Red", size: "Normal", flying: true, desc: "Red blades • Normal • Flying" },
  { name: "TV Man", emoji: "📺", faction: "TV", color: "Purple", size: "Normal", flying: false, desc: "Purple screen • Normal • Ground" },
  { name: "Large TV Man", emoji: "📺💪", faction: "TV", color: "Purple", size: "Large", flying: false, desc: "Purple glow • Large • Ground" },
  { name: "Titan TV Man", emoji: "📺🟣", faction: "TV", color: "Purple", size: "Titan", flying: false, desc: "Purple core • Titan • Ground" },
  { name: "Upgraded Titan TV Man", emoji: "📺⚔️", faction: "TV", color: "Purple", size: "Titan", flying: true, desc: "Purple blade • Titan • Flying" },
  { name: "Titan Cinemaman", emoji: "📺🎬", faction: "TV", color: "Purple", size: "Titan", flying: false, desc: "Purple speakers • Titan • Ground" },
  { name: "Titan Yeti TV Man", emoji: "📺❄️", faction: "TV", color: "Blue", size: "Titan", flying: false, desc: "Ice Blue • Titan • Ground" },
  { name: "Santa TV Man", emoji: "📺🎅", faction: "TV", color: "Red", size: "Normal", flying: false, desc: "Red suit • Normal • Ground" },
  { name: "Titan Santa TV Man", emoji: "📺🎄", faction: "TV", color: "Red", size: "Titan", flying: true, desc: "Red sleigh • Titan • Flying" },
  { name: "Chef TV Man", emoji: "📺🍕", faction: "TV", color: "White", size: "Normal", flying: false, desc: "White hat • Normal • Ground" },
  { name: "DJ TV Man", emoji: "📺🎧", faction: "TV", color: "Purple", size: "Normal", flying: true, desc: "Purple booth • Normal • Flying" },
  { name: "TV Woman", emoji: "📺💜", faction: "TV", color: "Purple", size: "Normal", flying: false, desc: "Purple screen • Normal • Ground" },
  { name: "Scientist TV Man", emoji: "📺🧪", faction: "TV", color: "Purple", size: "Normal", flying: false, desc: "Purple visor • Normal • Ground" },
  { name: "Watcher", emoji: "📺👁️", faction: "TV", color: "Purple", size: "Normal", flying: true, desc: "Purple eye • Normal • Flying" },
  { name: "Clockman", emoji: "⏰", faction: "Clock", color: "Gold", size: "Normal", flying: false, desc: "Gold gears • Normal • Ground" },
  { name: "Large Clockman", emoji: "⏰💪", faction: "Clock", color: "Gold", size: "Large", flying: false, desc: "Gold armor • Large • Ground" },
  { name: "Titan Clockman", emoji: "⏰⏳", faction: "Clock", color: "Gold", size: "Titan", flying: true, desc: "Gold wings • Titan • Flying" },
  { name: "Upgraded Titan Clockman", emoji: "⏰👑", faction: "Clock", color: "Gold", size: "Titan", flying: true, desc: "Gold crown • Titan • Flying" },
  { name: "Titan Rewind Clockman", emoji: "⏰⏪", faction: "Clock", color: "Gold", size: "Titan", flying: true, desc: "Gold time • Titan • Flying" },
  { name: "Clockwoman", emoji: "⏰⌚", faction: "Clock", color: "Gold", size: "Normal", flying: false, desc: "Gold time • Normal • Ground" },
  { name: "Scientist Clockman", emoji: "⏰🧭", faction: "Clock", color: "Gold", size: "Normal", flying: false, desc: "Gold monocle • Normal • Ground" },
  { name: "Upgraded Scientist Clockman", emoji: "⏰⚙️", faction: "Clock", color: "Gold", size: "Normal", flying: true, desc: "Gold hover • Normal • Flying" },
  { name: "Drillman", emoji: "🔩", faction: "Drill", color: "Orange", size: "Normal", flying: false, desc: "Orange drill • Normal • Ground" },
  { name: "Large Drillman", emoji: "🔩⛏️", faction: "Drill", color: "Orange", size: "Large", flying: false, desc: "Orange heavy • Large • Ground" },
  { name: "Titan Drillman", emoji: "🔩🦖", faction: "Drill", color: "Orange", size: "Titan", flying: false, desc: "Orange beast • Titan • Ground" },
  { name: "Upgraded Titan Drillman", emoji: "🔩🌋", faction: "Drill", color: "Orange", size: "Titan", flying: true, desc: "Orange dragon • Titan • Flying" },
  { name: "Drillwoman", emoji: "🔩🛠️", faction: "Drill", color: "Orange", size: "Normal", flying: false, desc: "Orange drills • Normal • Ground" },
  { name: "Sergeant Drillman", emoji: "🔩🎖️", faction: "Drill", color: "Green", size: "Normal", flying: false, desc: "Green helmet • Normal • Ground" },
  { name: "Pencilman", emoji: "✏️", faction: "Pencil", color: "Yellow", size: "Normal", flying: false, desc: "Yellow wood • Normal • Ground" },
  { name: "Titan Pencilwoman", emoji: "✏️🖌️", faction: "Pencil", color: "Yellow", size: "Titan", flying: true, desc: "Yellow art • Titan • Flying" },
  { name: "Hammer Pencilman", emoji: "✏️🔨", faction: "Pencil", color: "Yellow", size: "Normal", flying: false, desc: "Yellow mallet • Normal • Ground" },
  { name: "Astro Toilet", emoji: "🛸🚽", faction: "Astro", color: "Red", size: "Normal", flying: true, desc: "Red warp • Toilet • Flying" },
  { name: "Titan Astro Toilet", emoji: "🪐🚽", faction: "Astro", color: "Red", size: "Normal", flying: true, desc: "Red rings • Toilet • Flying" },
  { name: "Juggernaut Astro Toilet", emoji: "🪖🚽", faction: "Astro", color: "Red", size: "Normal", flying: true, desc: "Red cannon • Toilet • Flying" },
  { name: "Detainer Astro Toilet", emoji: "🦾🚽", faction: "Astro", color: "Orange", size: "Normal", flying: true, desc: "Orange claws • Toilet • Flying" },
  { name: "Assailant Astro Toilet", emoji: "🚀🚽", faction: "Astro", color: "Red", size: "Normal", flying: true, desc: "Red blaster • Toilet • Flying" },
  { name: "G-Man Toilet", emoji: "😎🚽", faction: "Toilet", color: "Yellow", size: "Normal", flying: true, desc: "Yellow lasers • Toilet • Flying" },
  { name: "Upgraded G-Man Toilet", emoji: "⚡🚽", faction: "Toilet", color: "Yellow", size: "Normal", flying: true, desc: "Yellow armor • Toilet • Flying" },
  { name: "Scientist Toilet", emoji: "🔬🚽", faction: "Toilet", color: "White", size: "Normal", flying: false, desc: "White mech • Toilet • Ground" },
  { name: "DJ Toilet", emoji: "🎧🚽", faction: "Toilet", color: "Black", size: "Normal", flying: true, desc: "Black shades • Toilet • Flying" },
  { name: "Bartholomew", emoji: "📺🐻", faction: "Exclusive", color: "Brown", size: "Normal", flying: false, desc: "Brown bear • Normal • Ground" },
  { name: "Terrance", emoji: "📺👹", faction: "Exclusive", color: "Red", size: "Normal", flying: false, desc: "Red demon • Normal • Ground" },
  { name: "Larry", emoji: "📺💀", faction: "Exclusive", color: "White", size: "Normal", flying: false, desc: "White skeleton • Normal • Ground" },
  { name: "Corrupted Titan Cameraman", emoji: "📷☣️", faction: "Exclusive", color: "Purple", size: "Titan", flying: true, desc: "Purple virus • Titan • Flying" }
];

const CLICKER_BGS = Array.from({ length: 20 }, (_, i) => ({ id: `bg-ck-${i + 1}`, name: `Clicker ${(i + 1) * 5}K`, locked: true }));

const BACKGROUNDS = [
  { id: "bg-default", name: "Default Dark", locked: false }, { id: "bg-camera", name: "Camera Blue", locked: false },
  { id: "bg-speaker", name: "Speaker Red", locked: false }, { id: "bg-tv", name: "TV Purple", locked: false },
  { id: "bg-clock", name: "Clock Gold", locked: false }, { id: "bg-drill", name: "Drill Orange", locked: false },
  { id: "bg-astro", name: "Astro Galaxy", locked: false }, { id: "bg-plaza", name: "Trading Plaza", locked: false },
  { id: "bg-gold", name: "Ultimate Gold", locked: false }, { id: "bg-yeti", name: "Yeti Blizzard", locked: false },
  { id: "bg-santa", name: "Santa Holiday", locked: false }, { id: "bg-neon", name: "Neon Cyber", locked: false },
  { id: "bg-redorange", name: "Red & Orange", locked: false }, { id: "bg-blueyellow", name: "Blue & Yellow", locked: false },
  { id: "bg-void", name: "Sinister Void", locked: false }, { id: "bg-troll", name: "TROLL TROLL TROLL", locked: true },
  { id: "bg-pizza", name: "Pizza Party", locked: true }, { id: "bg-ultimate", name: "Godly Aura", locked: true },
  { id: "bg-rainbow", name: "Admin Rainbow", locked: true }, { id: "bg-cookie", name: "🍪 Cookie Clicker", locked: true },
  ...CLICKER_BGS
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
  { id: "pizza_party", name: "It's Raining Pizzas!", desc: "Tap Chef TV Man's pizza emoji 10 times and sing the Pizza Rain song." },
  { id: "wait_1m", name: "Still Here?", desc: "Wait 1 minute in You Literally Can't Beat This." },
  { id: "wait_2_5m", name: "Halfway to Madness", desc: "Wait 2.5 minutes in You Literally Can't Beat This." },
  { id: "wait_5m", name: "5 Bots vs. You", desc: "Wait 5 minutes to unlock the 5 Bots vs. You game mode." },
  { id: "wait_7_5m", name: "Almost Broken", desc: "Wait 7.5 minutes in You Literally Can't Beat This." },
  { id: "wait_10m", name: "Patience of a Lifetime", desc: "Wait 10 minutes to unlock the Host Admin Troll Panel." },
  { id: "overtime_5m", name: "Overtime Chaos", desc: "Survive a 5-minute random board event." },
  { id: "mp_win", name: "Friend Rival", desc: "Win an online multiplayer game." },
  { id: "all_cleared", name: "Clean Sweep", desc: "Eliminate 23 cards before guessing." },
  { id: "code_hunter", name: "Secret Hunter", desc: "Redeem a secret promo code." },
  { id: "clicker_god", name: "100K Clicker God", desc: "Reach 100,000 clicks in Unit Clicker!" }
];

let state = JSON.parse(localStorage.getItem("ttd_guess_state")) || {
  streak: 0, boosts: 2, activeBg: "bg-redorange", unlockedBgs: [], unlockedEndings: [],
  trollUnlocked: false, fiveBotsUnlocked: false, clickerUnlocked: false,
  totalClicks: 0, clickPower: 1, clickerBeat: false
};
if (state.totalClicks === undefined) state.totalClicks = 0;
if (state.clickPower === undefined) state.clickPower = 1;

let boardUnits = [], eliminatedSet = new Set(), historyStack = [], targetUnit = null, mySecretUnit = null;
let currentMode = "solo", guessMode = false, timerInterval = null, secondsElapsed = 0, fastTimeLeft = 90;
let peer = null, conn = null, isHost = false, chefPizzaClicks = 0, returnAfterModal = false, botLeftCount = 24;
let spamStreakSeconds = 0, lastSpamTap = 0;

function saveState() { localStorage.setItem("ttd_guess_state", JSON.stringify(state)); updateMenuUI(); }

function showPopup(title, htmlBody, goMenuOnClose = false) {
  returnAfterModal = goMenuOnClose;
  document.getElementById("modal-title").innerHTML = title;
  document.getElementById("modal-body").innerHTML = htmlBody;
  document.getElementById("modal-backdrop").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal-backdrop").classList.add("hidden");
  if (returnAfterModal) { returnAfterModal = false; returnToMenu(); }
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
  if (state.clickerUnlocked) document.getElementById("unit-clicker-btn").classList.remove("hidden");

  const bgGrid = document.getElementById("bg-grid");
  bgGrid.innerHTML = "";
  BACKGROUNDS.forEach(bg => {
    const isUnlocked = !bg.locked || state.unlockedBgs.includes(bg.id);
    const btn = document.createElement("button");
    btn.className = `bg-btn ${state.activeBg === bg.id ? "active" : ""} ${!isUnlocked ? "locked" : ""}`;
    btn.textContent = isUnlocked ? bg.name : "🔒 Locked Theme";
    btn.onclick = () => {
      if (!isUnlocked) return showPopup("🔒 Locked Theme", "Unlock this theme through secret endings, Unit Clicker, or codes!");
      state.activeBg = bg.id; saveState();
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
    if (currentMode === "impossible") showImpossibleCard(`🏆 ENDING UNLOCKED: ${e ? e.name : id}!`, e ? e.desc : "");
    else if (currentMode === "clicker") showPopup("🏆 Ending Unlocked!", `<strong>${e ? e.name : id}</strong><br/>${e ? e.desc : ""}`);
    else addChat(`🏆 ENDING UNLOCKED: ${e ? e.name : id}!`);
    saveState();
  }
}

function unlockBg(id) { if (!state.unlockedBgs.includes(id)) { state.unlockedBgs.push(id); saveState(); } }

function setupCornerToiletSpam() {
  const cornerBtn = document.getElementById("corner-toilet-btn");
  cornerBtn.classList.remove("hidden");
  spamStreakSeconds = 0;
  lastSpamTap = 0;
  cornerBtn.onpointerdown = (e) => {
    if (e) e.preventDefault();
    lastSpamTap = Date.now();
    cornerBtn.style.transform = "scale(0.88)";
    setTimeout(() => cornerBtn.style.transform = "scale(1)", 70);
  };
}

function updateClickerUI() {
  document.getElementById("clicker-total").textContent = state.totalClicks.toLocaleString();
  const nextMilestone = Math.min(100000, (Math.floor(state.totalClicks / 5000) + 1) * 5000);
  document.getElementById("clicker-power-label").textContent = `+${state.clickPower} Clicks per Tap • Next Background at ${nextMilestone.toLocaleString()}`;
  document.getElementById("clicker-goal-badge").textContent = state.totalClicks >= 100000 ? "✅ 100K Reached! (Click Forever)" : "Goal: 100,000 Clicks";

  const upgrades = [
    { label: "+5 Power", add: 5, cost: 500 },
    { label: "+25 Power", add: 25, cost: 2500 },
    { label: "+100 Power", add: 100, cost: 10000 },
    { label: "+500 Power", add: 500, cost: 35000 }
  ];
  document.getElementById("clicker-upgrades").innerHTML = upgrades.map(u => `
    <button class="btn-blue" onclick="buyClickUpgrade(${u.add}, ${u.cost})">⬆️ ${u.label} (${u.cost.toLocaleString()})</button>
  `).join("");
}

function buyClickUpgrade(addPower, cost) {
  if (state.totalClicks < cost) return showPopup("⚠️ Not Enough Clicks", `You need <strong>${cost.toLocaleString()}</strong> clicks for that upgrade!`);
  state.totalClicks -= cost;
  state.clickPower += addPower;
  saveState();
  updateClickerUI();
}

function clickUnitToilet() {
  const prevTier = Math.floor(state.totalClicks / 5000);
  state.totalClicks += state.clickPower;
  const newTier = Math.floor(state.totalClicks / 5000);

  if (newTier > prevTier) {
    for (let t = prevTier + 1; t <= Math.min(20, newTier); t++) {
      unlockBg(`bg-ck-${t}`);
      state.activeBg = `bg-ck-${t}`;
    }
    showPopup("🎨 New Clicker Background!", `You hit <strong>${(Math.min(20, newTier) * 5000).toLocaleString()}</strong> clicks and unlocked <strong>Clicker ${Math.min(20, newTier) * 5}K</strong>!`);
  }

  if (state.totalClicks >= 100000 && !state.clickerBeat) {
    state.clickerBeat = true;
    unlockEnding("clicker_god");
    showPopup("🏆 100,000 CLICKS REACHED!", "You beat the Unit Clicker goal and unlocked all 20 Clicker Backgrounds! You can keep clicking forever or return to Menu anytime.");
  }
  saveState();
  updateClickerUI();
}
function buildTopGameControls() {
  const topBar = document.getElementById("top-game-bar") || document.getElementById("game-status").parentElement;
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
    <button class="btn-dark" onclick="quickClear('remove_titan')">🚫 Remove Titans</button>
    <button class="btn-dark" onclick="quickClear('remove_non_titan')">🚫 Keep Only Titans</button>
    <button class="btn-dark" onclick="quickClear('remove_large')">🚫 Remove Large</button>
    <button class="btn-dark" onclick="quickClear('remove_normal')">🚫 Remove Normal</button>
    <button class="btn-dark" onclick="quickClear('remove_flying')">🚫 Remove Flying</button>
    <button class="btn-dark" onclick="quickClear('remove_ground')">🚫 Remove Ground</button>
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
    "Is it a Titan?", "Is it a Large unit?", "Is it a Normal unit?", "Is it Upgraded?",
    "Does it fly?", "Is it purple?", "Is it red?", "Is it blue?", "Is it gold?",
    "Is it orange?", "Is it black?", "Is it white?", "Is it green?", "Is it yellow?",
    "Is it Camera?", "Is it Speaker?", "Is it TV?", "Is it Clock?", "Is it Drill?", "Is it Astro?", "Is it Toilet?"
  ];
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const letterButtons = letters.map(l => `<button class="btn-blue" style="padding:6px 9px; font-size:11px;" onclick="quickAsk('Starts with ${l}')">${l}</button>`).join("");

  askBar.innerHTML =
    presets.map(q => `<button class="btn-dark" style="padding:7px 11px; font-size:12px;" onclick="quickAsk('${q}')">${q}</button>`).join("") +
    `<div style="width:100%; margin-top:4px; display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:4px;"><span style="font-size:11px; font-weight:800; color:#cbd5e1; margin-right:4px;">🔤 Starts with:</span>${letterButtons}</div>`;

  const chatInput = document.getElementById("chat-input");
  chatInput.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); sendQuestion(); } };
}

function quickAsk(q) { document.getElementById("chat-input").value = q; sendQuestion(); }

function startNewMpMatch() {
  if (!conn) return;
  const shared = [...UNITS].sort(() => Math.random() - 0.5).slice(0, 24);
  conn.send({ type: "start", units: shared });
  startGame("mp", shared);
}

function startGame(mode, sharedUnits = null) {
  currentMode = mode; guessMode = false; eliminatedSet.clear(); historyStack = [];
  secondsElapsed = 0; fastTimeLeft = 90; botLeftCount = 24; chefPizzaClicks = 0;
  document.body.classList.remove("upside-down");

  if (mode === "impossible") {
    document.getElementById("main-panel").classList.add("hidden");
    document.getElementById("imp-menu-btn").classList.remove("hidden");
    const feed = document.getElementById("impossible-feed");
    feed.classList.remove("hidden");
    feed.innerHTML = "";
    setupCornerToiletSpam();
    startTimer(); return;
  }

  document.getElementById("corner-toilet-btn").classList.add("hidden");

  if (mode === "clicker") {
    document.getElementById("menu-screen").classList.add("hidden");
    document.getElementById("game-screen").classList.add("hidden");
    document.getElementById("clicker-screen").classList.remove("hidden");
    updateClickerUI();
    return;
  }

  document.getElementById("main-panel").classList.remove("hidden");
  document.getElementById("imp-menu-btn").classList.add("hidden");
  document.getElementById("impossible-feed").classList.add("hidden");
  document.getElementById("clicker-screen").classList.add("hidden");
  document.getElementById("menu-screen").classList.add("hidden");
  document.getElementById("game-screen").classList.remove("hidden");

  buildTopGameControls();
  const statusEl = document.getElementById("game-status");
  document.getElementById("chat-box").innerHTML = "";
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
    addChat(`🤖🤖🤖🤖🤖 5 Bots vs. You! Race all 5 bots to guess their secret unit before they find your ${mySecretUnit.emoji} ${mySecretUnit.name}!`);
  } else if (mode === "mp") {
    mySecretUnit = boardUnits[Math.floor(Math.random() * boardUnits.length)];
    statusEl.textContent = `🌐 Multiplayer | Your Unit: ${mySecretUnit.emoji} ${mySecretUnit.name}`;
    addChat(`🌐 Connected! Your secret unit is ${mySecretUnit.emoji} ${mySecretUnit.name}.`);
  } else {
    statusEl.textContent = mode === "extreme" ? "🔥 50-Card Extreme" : mode === "fast" ? "⚡ Fast Play" : "👤 Solo Standard";
    addChat("🤖 Bot: I picked a secret unit! Tap any quick question or A-Z letter button below.");
  }
  renderBoard(); startTimer();
}

function renderBoard() {
  const grid = document.getElementById("board-grid");
  grid.innerHTML = "";
  boardUnits.forEach((u, idx) => {
    const card = document.createElement("div");
    card.className = `unit-card ${eliminatedSet.has(idx) ? "eliminated" : ""}`;
    if (u.name === "Chef TV Man") {
      card.innerHTML = `<div class="unit-emoji"><span id="chef-pizza-emoji" style="cursor:pointer;">${u.emoji}</span></div><div class="unit-name">${u.name}</div><div class="unit-desc">${u.desc}</div>`;
      const pizzaSpan = card.querySelector("#chef-pizza-emoji");
      pizzaSpan.onclick = (e) => {
        e.stopPropagation();
        chefPizzaClicks++;
        pizzaSpan.style.display = "inline-block";
        pizzaSpan.style.transform = `scale(${1 + chefPizzaClicks * 0.08})`;
        if (chefPizzaClicks >= 10) {
          chefPizzaClicks = 0;
          pizzaSpan.style.transform = "scale(1)";
          openSecretPizzaPanel();
        }
      };
    } else {
      card.innerHTML = `<div class="unit-emoji">${u.emoji}</div><div class="unit-name">${u.name}</div><div class="unit-desc">${u.desc}</div>`;
    }
    card.onclick = () => handleCardClick(idx, u);
    grid.appendChild(card);
  });
}

function saveHistory() { historyStack.push(new Set(eliminatedSet)); if (historyStack.length > 20) historyStack.shift(); }
function restoreAll() { saveHistory(); eliminatedSet.clear(); renderBoard(); }
function undoClear() { if (historyStack.length > 0) { eliminatedSet = historyStack.pop(); renderBoard(); } }

function quickClear(type) {
  saveHistory();
  boardUnits.forEach((u, idx) => {
    if (type === "remove_titan" && u.size === "Titan") eliminatedSet.add(idx);
    if (type === "remove_non_titan" && u.size !== "Titan") eliminatedSet.add(idx);
    if (type === "remove_large" && u.size === "Large") eliminatedSet.add(idx);
    if (type === "remove_normal" && u.size === "Normal") eliminatedSet.add(idx);
    if (type === "remove_flying" && u.flying) eliminatedSet.add(idx);
    if (type === "remove_ground" && !u.flying) eliminatedSet.add(idx);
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
      state.streak++; state.boosts++;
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
      state.streak = 0; unlockEnding("wrong_guess"); saveState();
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
  if (document.getElementById("game-screen").classList.contains("hidden")) return showPopup("⚡ Smart Hint Boosts", `You have <strong>${state.boosts}</strong> Boosts!`);
  if (state.boosts <= 0) return showPopup("⚡ Out of Boosts", "No boosts left! Win games or redeem codes for more.");
  state.boosts--; saveState(); saveHistory();
  let cleared = 0;
  boardUnits.forEach((u, idx) => { if (cleared < 4 && !eliminatedSet.has(idx) && u.name !== targetUnit.name) { eliminatedSet.add(idx); cleared++; } });
  renderBoard(); addChat("⚡ Smart Hint eliminated 4 wrong units!");
}

function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    secondsElapsed++;
    if (currentMode === "fast") {
      fastTimeLeft--;
      document.getElementById("timer-display").textContent = `${String(Math.floor(fastTimeLeft / 60)).padStart(2, "0")}:${String(fastTimeLeft % 60).padStart(2, "0")}`;
      if (fastTimeLeft <= 0) {
        clearInterval(timerInterval); state.streak = 0; unlockEnding("fast_lose"); saveState();
        showPopup("⏰ You Lost!", `<div style="font-size:46px; margin:8px 0;">${targetUnit.emoji}</div><p>Time ran out! The unit was <strong>${targetUnit.name}</strong>.</p>`, true);
      }
      return;
    }
    document.getElementById("timer-display").textContent = `${String(Math.floor(secondsElapsed / 60)).padStart(2, "0")}:${String(secondsElapsed % 60).padStart(2, "0")}`;
    if (secondsElapsed === 300 && currentMode !== "impossible") {
      unlockEnding("overtime_5m"); unlockBg("bg-ultimate");
      addChat("⚠️ 5-MINUTE OVERTIME EVENT: Board shuffled!");
      boardUnits.sort(() => Math.random() - 0.5); renderBoard();
    }
    if (currentMode === "impossible") {
      if (!state.clickerUnlocked) {
        if (Date.now() - lastSpamTap < 900) {
          spamStreakSeconds++;
          if (spamStreakSeconds >= 60) {
            state.clickerUnlocked = true;
            unlockBg("bg-cookie");
            state.activeBg = "bg-cookie";
            saveState();
            showImpossibleCard("🍪 Cookie Clicker & Unit Clicker Unlocked!", "You spammed the corner toilet for 60 seconds! Return to Menu to play 🚽 Unit Clicker!");
          }
        } else {
          spamStreakSeconds = 0;
        }
      }
      if (secondsElapsed === 60) unlockEnding("wait_1m");
      if (secondsElapsed === 150) unlockEnding("wait_2_5m");
      if (secondsElapsed === 300) {
        unlockEnding("wait_5m"); unlockBg("bg-troll"); state.fiveBotsUnlocked = true; saveState();
        showImpossibleCard("🤖 5 Bots vs. You Unlocked!", "New game mode unlocked on the Main Menu + TROLL TROLL TROLL background!");
      }
      if (secondsElapsed === 450) unlockEnding("wait_7_5m");
      if (secondsElapsed === 600) {
        unlockEnding("wait_10m"); state.trollUnlocked = true; saveState();
        showImpossibleCard("😈 Host Admin Troll Panel Unlocked!", "Return to the Menu to open the Host Admin Troll Panel!");
      }
    }
  }, 1000);
}

function runFiveBotsTurn() {
  const botNum = Math.floor(Math.random() * 5) + 1;
  botLeftCount = Math.max(1, botLeftCount - Math.floor(Math.random() * 4 + 2));
  if (botLeftCount <= 2) {
    clearInterval(timerInterval); state.streak = 0; saveState();
    showPopup("🤖 Bot " + botNum + " Won!", `<div style="font-size:46px; margin:8px 0;">${targetUnit.emoji}</div><p>Bot ${botNum} guessed your unit first!</p><p style="margin-top:6px;">Their unit was <strong>${targetUnit.name}</strong>.</p>`, true);
    return;
  }
  addChat(`🤖 Bot ${botNum}: Eliminated cards! (${botLeftCount} left)`);
}

function sendQuestion() {
  const input = document.getElementById("chat-input");
  const q = input.value.trim();
  if (!q) return;
  input.value = ""; addChat(`🧑 You: ${q}`);
  if (currentMode === "mp") { if (conn) conn.send({ type: "chat", text: q }); return; }
  const low = q.toLowerCase();
  const fullText = `${targetUnit.name} ${targetUnit.desc} ${targetUnit.emoji}`.toLowerCase();
  let ans = "Tap any quick question or A-Z letter button below!";

  if (low.startsWith("starts with ")) {
    const letter = low.replace("starts with ", "").trim().charAt(0).toUpperCase();
    ans = targetUnit.name.toUpperCase().startsWith(letter) ? `✅ YES, its name starts with "${letter}"!` : `❌ NO, it does not start with "${letter}".`;
  } else if (low.includes("titan")) ans = targetUnit.size === "Titan" ? "✅ YES, it is a Titan!" : "❌ NO, it is NOT a Titan.";
  else if (low.includes("large")) ans = targetUnit.size === "Large" ? "✅ YES, it is a Large unit!" : "❌ NO, it is NOT a Large unit.";
  else if (low.includes("normal") || low.includes("small")) ans = targetUnit.size === "Normal" ? "✅ YES, it is a Normal unit!" : "❌ NO, it is NOT a Normal unit.";
  else if (low.includes("fly")) ans = targetUnit.flying ? "✅ YES, it can fly!" : "❌ NO, it stays on the ground.";
  else if (low.includes("upgraded")) ans = targetUnit.name.toLowerCase().includes("upgraded") ? "✅ YES, it is Upgraded!" : "❌ NO, it is not Upgraded.";
  else if (low.includes("woman") || low.includes("female")) ans = targetUnit.name.toLowerCase().includes("woman") ? "✅ YES, it is a Woman unit!" : "❌ NO, it is not.";
  else if (low.includes("time") || low.includes("rewind") || low.includes("⏪")) ans = (targetUnit.name.includes("Rewind") || targetUnit.emoji.includes("⏪")) ? "✅ YES, it has the rewind/time emoji!" : "❌ NO, it does not have the rewind/time emoji.";
  else if (low.includes("crown") || low.includes("👑")) ans = targetUnit.emoji.includes("👑") ? "✅ YES, it has the crown emoji!" : "❌ NO, it does not have a crown.";
  else if (low.includes("wing") || low.includes("⏳")) ans = (targetUnit.desc.toLowerCase().includes("wing") || targetUnit.emoji.includes("⏳")) ? "✅ YES, it has wings/hourglass!" : "❌ NO, it does not.";
  else if (["red","blue","purple","gold","orange","black","white","green","yellow","brown"].some(c => low.includes(c))) {
    const c = ["red","blue","purple","gold","orange","black","white","green","yellow","brown"].find(x => low.includes(x));
    ans = targetUnit.color.toLowerCase() === c ? `✅ YES, its main color is ${c}!` : `❌ NO, it is not ${c}.`;
  } else if (["camera","speaker","tv","clock","drill","pencil","astro","toilet","exclusive"].some(f => low.includes(f))) {
    const f = ["camera","speaker","tv","clock","drill","pencil","astro","toilet","exclusive"].find(x => low.includes(x));
    ans = targetUnit.faction.toLowerCase() === f ? `✅ YES, it is in the ${targetUnit.faction} faction!` : `❌ NO, it is not ${f}.`;
  } else {
    const words = low.replace(/[^a-z0-9\s]/g, "").split(/\s+/).filter(w => w.length > 2 && !["does","have","the","with","unit","emoji","its"].includes(w));
    if (words.length > 0) {
      const hit = words.some(w => fullText.includes(w));
      ans = hit ? `✅ YES, "${words.find(w => fullText.includes(w))}" matches this unit!` : `❌ NO, that doesn't match this unit.`;
    }
  }
  setTimeout(() => { addChat(`🤖 Bot: ${ans}`); if (currentMode === "fivebots") runFiveBotsTurn(); }, 250);
}

function sendMpAnswer(ans) { addChat(`🧑 You answered: ${ans}`); if (conn) conn.send({ type: "chat", text: `[Answer: ${ans}]` }); }
function addChat(msg) { const box = document.getElementById("chat-box"); box.innerHTML += `<div style="margin-bottom:4px;">${msg}</div>`; box.scrollTop = box.scrollHeight; }

function returnToMenu() {
  clearInterval(timerInterval); document.body.classList.remove("upside-down");
  if (conn) { conn.close(); conn = null; }
  if (peer) { peer.destroy(); peer = null; }
  document.getElementById("game-screen").classList.add("hidden");
  document.getElementById("clicker-screen").classList.add("hidden");
  document.getElementById("imp-menu-btn").classList.add("hidden");
  document.getElementById("corner-toilet-btn").classList.add("hidden");
  document.getElementById("impossible-feed").classList.add("hidden");
  document.getElementById("main-panel").classList.remove("hidden");
  document.getElementById("menu-screen").classList.remove("hidden");
  updateMenuUI();
}

function toggleBgSection() { document.getElementById("bg-section").classList.toggle("hidden"); }

function redeemCode() {
  const code = document.getElementById("promo-input").value.trim().toUpperCase();
  document.getElementById("promo-input").value = "";
  if (code === "TTD2026" || code === "BOOST") { state.boosts += 3; unlockEnding("code_hunter"); saveState(); showPopup("🎉 Code Redeemed!", "+3 Smart Hint Boosts added!"); }
  else if (code === "RAINBOW") { unlockBg("bg-rainbow"); unlockEnding("code_hunter"); showPopup("🌈 Secret Unlocked!", "Admin Rainbow background unlocked!"); }
  else showPopup("❌ Invalid Code", "Try <strong>TTD2026</strong> or tap the <strong>Codes</strong> button!");
}

function openEndings() {
  const html = ENDINGS.map(e => {
    const done = state.unlockedEndings.includes(e.id);
    return `<div style="padding:8px; margin-bottom:6px; border-radius:8px; background:rgba(255,255,255,0.06); text-align:left;"><strong>${done ? "✅" : "🔒"} ${e.name}</strong><br/><span style="font-size:12px; color:#cbd5e1;">${done ? e.desc : "??? (Keep playing to unlock)"}</span></div>`;
  }).join("");
  showPopup(`🏆 Endings (${state.unlockedEndings.length}/19)`, html);
}

function openCodesModal() {
  showPopup("🎟️ Active Codes", `
    <p style="margin-bottom:10px;">Enter these codes in the red Redeem box:</p>
    <div style="background:rgba(255,255,255,0.08); padding:10px; border-radius:8px; margin-bottom:8px;"><strong>TTD2026</strong> — +3 Free Smart Hints</div>
    <div style="background:rgba(255,255,255,0.08); padding:10px; border-radius:8px;"><strong>RAINBOW</strong> — Unlocks Admin Rainbow Theme</div>
  `);
}

function openSecretPizzaPanel() {
  showPopup("🍕 Secret Achievement Admin Command Panel", `
    <p style="margin-bottom:12px;">You unlocked the Secret Panel! Run secret admin commands:</p>
    <button class="btn-gold" style="width:100%;" onclick="triggerPizzaRain()">🍕 It's Raining Pizzas! (Sing + Pizza Rain)</button>
  `);
}

function triggerPizzaRain() {
  unlockEnding("pizza_party"); unlockBg("bg-pizza");
  const lyric = "It's raining pizzas, from out of the sky! No need to ask why, eat them up or you will die!";
  if ("speechSynthesis" in window) { window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(lyric); u.pitch = 1.35; u.rate = 1.05; window.speechSynthesis.speak(u); }
  const banner = document.createElement("div");
  banner.style.cssText = "position:fixed; top:18px; left:50%; transform:translateX(-50%); background:linear-gradient(90deg,#dc2626,#ea580c); color:#fff; padding:14px 20px; border-radius:14px; font-weight:800; font-size:15px; z-index:1000; box-shadow:0 10px 30px rgba(0,0,0,0.6); text-align:center; max-width:90vw;";
  banner.textContent = `🎶 "${lyric}" 🍕`; document.body.appendChild(banner); setTimeout(() => banner.remove(), 5500);
  for (let i = 0; i < 45; i++) {
    setTimeout(() => {
      const p = document.createElement("div"); p.className = "pizza-drop"; p.textContent = "🍕";
      p.style.left = Math.random() * 95 + "vw"; p.style.animationDuration = (2 + Math.random() * 2) + "s";
      document.body.appendChild(p); setTimeout(() => p.remove(), 4000);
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
    s2.onerror = () => showPopup("⚠️ Wi-Fi Blocked Online Rooms", "Your current Wi-Fi blocks PeerJS servers.");
    document.head.appendChild(s2);
  };
  document.head.appendChild(s);
}

function hostMultiplayer() {
  showPopup("⏳ Creating Room...", "Connecting to multiplayer server...");
  loadPeerLibrary(() => {
    const fourDigit = String(Math.floor(1000 + Math.random() * 9000));
    peer = new Peer("ttd-room-" + fourDigit); isHost = true;
    peer.on("open", () => showPopup("🌐 Room Created!", `Tell your friend to enter code:<div style="font-size:34px; font-weight:800; color:#38bdf8; letter-spacing:4px; margin-top:8px;">${fourDigit}</div>`));
    peer.on("error", err => showPopup("⚠️ Connection Error", `Could not create room (${err.type}).`));
    peer.on("connection", connection => {
      conn = connection; setupConn();
      const shared = [...UNITS].sort(() => Math.random() - 0.5).slice(0, 24);
      conn.on("open", () => { closeModal(); conn.send({ type: "start", units: shared }); startGame("mp", shared); });
    });
  });
}

function joinMultiplayer() {
  const code = document.getElementById("join-code-input").value.trim().replace(/\D/g, "");
  if (code.length !== 4) return showPopup("⚠️ Invalid Code", "Enter the <strong>4-digit number</strong> room code!");
  showPopup("⏳ Joining Room...", `Connecting to room <strong>${code}</strong>...`);
  loadPeerLibrary(() => {
    peer = new Peer(); isHost = false;
    peer.on("open", () => { conn = peer.connect("ttd-room-" + code); setupConn(); conn.on("open", () => closeModal()); });
    peer.on("error", err => showPopup("❌ Could Not Join", `Room <strong>${code}</strong> not found (${err.type}).`));
  });
}

function setupConn() {
  conn.on("data", data => {
    if (data.type === "start") { closeModal(); startGame("mp", data.units); }
    if (data.type === "chat") addChat(`👤 Friend: ${data.text}`);
    if (data.type === "guess") {
      const correct = data.unit === mySecretUnit.name;
      conn.send({ type: "guess_result", correct, actual: `${mySecretUnit.emoji} ${mySecretUnit.name}` });
      if (correct) {
        addChat(`😢 Your friend guessed your unit (${mySecretUnit.name}) and won! Tap New Match to play again.`);
        showPopup("❌ You Lost This Round!", `Your friend guessed your unit (<strong>${mySecretUnit.name}</strong>) and won!`, false);
      } else addChat(`😅 Friend guessed ${data.unit} — WRONG!`);
    }
    if (data.type === "guess_result") {
      if (data.correct) {
        state.streak++; unlockEnding("mp_win"); saveState();
        addChat(`🎉 YOU WON THIS ROUND! The unit was ${data.actual}!`);
        showPopup("🎉 You Won This Round!", `The unit was <strong>${data.actual}</strong>!`, false);
      } else showPopup("❌ Wrong Guess!", "That wasn't your friend's unit—keep asking questions!");
    }
    if (data.type === "troll") {
      if (data.action === "shuffle") { boardUnits.sort(() => Math.random() - 0.5); renderBoard(); addChat("😈 HOST TROLLED YOU: Cards shuffled!"); }
      if (data.action === "flip_screen") { document.body.classList.add("upside-down"); addChat("🙃 HOST TROLLED YOU: Screen flipped!"); setTimeout(() => document.body.classList.remove("upside-down"), 8000); }
      if (data.action === "scramble") { eliminatedSet.clear(); boardUnits.forEach((_, i) => { if (Math.random() < 0.45) eliminatedSet.add(i); }); renderBoard(); addChat("🎲 HOST TROLLED YOU: Cards scrambled!"); }
      if (data.action === "jumpscare") showPopup("🚽💀 BOO!", "<div style='font-size:72px;'>🚽👹</div><p style='font-size:20px; font-weight:800; color:#ef4444;'>SKIBIDI JUMPSCARE!</p>");
      if (data.action === "pizza") triggerPizzaRain();
      if (data.action === "peek") conn.send({ type: "peek_reply", unit: `${mySecretUnit.emoji} ${mySecretUnit.name}` });
    }
    if (data.type === "peek_reply") showPopup("👁️ Secret Unit Revealed!", `<p>Your friend's secret unit is:</p><div style="font-size:28px; font-weight:800; color:#38bdf8; margin-top:8px;">${data.unit}</div>`);
  });
}

updateMenuUI();
function triggerPizzaRain() {
  unlockEnding("pizza_party"); unlockBg("bg-pizza");
  const lyric = "It's raining pizzas, from out of the sky! No need to ask why, eat them up or you will die!";
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(lyric);
    u.pitch = 1.35; u.rate = 1.05;
    window.speechSynthesis.speak(u);
  }
  const banner = document.createElement("div");
  banner.style.cssText = "position:fixed; top:18px; left:50%; transform:translateX(-50%); background:linear-gradient(90deg,#dc2626,#ea580c); color:#fff; padding:14px 20px; border-radius:14px; font-weight:800; font-size:15px; z-index:1000; box-shadow:0 10px 30px rgba(0,0,0,0.6); text-align:center; max-width:90vw;";
  banner.textContent = `🎶 "${lyric}" 🍕`;
  document.body.appendChild(banner);
  setTimeout(() => banner.remove(), 5500);
  for (let i = 0; i < 45; i++) {
    setTimeout(() => {
      const p = document.createElement("div");
      p.className = "pizza-drop"; p.textContent = "🍕";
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
    s2.onerror = () => showPopup("⚠️ Wi-Fi Blocked Online Rooms", "Your current Wi-Fi blocks PeerJS servers.");
    document.head.appendChild(s2);
  };
  document.head.appendChild(s);
}

function hostMultiplayer() {
  showPopup("⏳ Creating Room...", "Connecting to multiplayer server...");
  loadPeerLibrary(() => {
    const fourDigit = String(Math.floor(1000 + Math.random() * 9000));
    peer = new Peer("ttd-room-" + fourDigit); isHost = true;
    peer.on("open", () => showPopup("🌐 Room Created!", `Tell your friend to enter code:<div style="font-size:34px; font-weight:800; color:#38bdf8; letter-spacing:4px; margin-top:8px;">${fourDigit}</div>`));
    peer.on("error", err => showPopup("⚠️ Connection Error", `Could not create room (${err.type}).`));
    peer.on("connection", connection => {
      conn = connection; setupConn();
      const shared = [...UNITS].sort(() => Math.random() - 0.5).slice(0, 24);
      conn.on("open", () => { closeModal(); conn.send({ type: "start", units: shared }); startGame("mp", shared); });
    });
  });
}

function joinMultiplayer() {
  const code = document.getElementById("join-code-input").value.trim().replace(/\D/g, "");
  if (code.length !== 4) return showPopup("⚠️ Invalid Code", "Enter the <strong>4-digit number</strong> room code!");
  showPopup("⏳ Joining Room...", `Connecting to room <strong>${code}</strong>...`);
  loadPeerLibrary(() => {
    peer = new Peer(); isHost = false;
    peer.on("open", () => { conn = peer.connect("ttd-room-" + code); setupConn(); conn.on("open", () => closeModal()); });
    peer.on("error", err => showPopup("❌ Could Not Join", `Room <strong>${code}</strong> not found (${err.type}).`));
  });
}

function setupConn() {
  conn.on("data", data => {
    if (data.type === "start") { closeModal(); startGame("mp", data.units); }
    if (data.type === "chat") addChat(`👤 Friend: ${data.text}`);
    if (data.type === "guess") {
      const correct = data.unit === mySecretUnit.name;
      conn.send({ type: "guess_result", correct, actual: `${mySecretUnit.emoji} ${mySecretUnit.name}` });
      if (correct) {
        addChat(`😢 Your friend guessed your unit (${mySecretUnit.name}) and won! Tap New Match to play again.`);
        showPopup("❌ You Lost This Round!", `Your friend guessed your unit (<strong>${mySecretUnit.name}</strong>) and won!`, false);
      } else addChat(`😅 Friend guessed ${data.unit} — WRONG!`);
    }
    if (data.type === "guess_result") {
      if (data.correct) {
        state.streak++; unlockEnding("mp_win"); saveState();
        addChat(`🎉 YOU WON THIS ROUND! The unit was ${data.actual}!`);
        showPopup("🎉 You Won This Round!", `The unit was <strong>${data.actual}</strong>!`, false);
      } else showPopup("❌ Wrong Guess!", "That wasn't your friend's unit—keep asking questions!");
    }
    if (data.type === "troll") {
      if (data.action === "shuffle") { boardUnits.sort(() => Math.random() - 0.5); renderBoard(); addChat("😈 HOST TROLLED YOU: Cards shuffled!"); }
      if (data.action === "flip_screen") { document.body.classList.add("upside-down"); addChat("🙃 HOST TROLLED YOU: Screen flipped!"); setTimeout(() => document.body.classList.remove("upside-down"), 8000); }
      if (data.action === "scramble") { eliminatedSet.clear(); boardUnits.forEach((_, i) => { if (Math.random() < 0.45) eliminatedSet.add(i); }); renderBoard(); addChat("🎲 HOST TROLLED YOU: Cards scrambled!"); }
      if (data.action === "jumpscare") showPopup("🚽💀 BOO!", "<div style='font-size:72px;'>🚽👹</div><p style='font-size:20px; font-weight:800; color:#ef4444;'>SKIBIDI JUMPSCARE!</p>");
      if (data.action === "pizza") triggerPizzaRain();
      if (data.action === "peek") conn.send({ type: "peek_reply", unit: `${mySecretUnit.emoji} ${mySecretUnit.name}` });
    }
    if (data.type === "peek_reply") showPopup("👁️ Secret Unit Revealed!", `<p>Your friend's secret unit is:</p><div style="font-size:28px; font-weight:800; color:#38bdf8; margin-top:8px;">${data.unit}</div>`);
  });
}

updateMenuUI();
