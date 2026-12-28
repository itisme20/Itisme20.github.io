// ==========================================
// ULTIMATE TTD GUESS WHO! - game.js
// ==========================================

const UNITS = [
  // 1-24: Standard Roster
  { id: 1, name: "Cameraman", faction: "Camera", rarity: "Basic", size: "Normal", titan: false, weapon: "None", fly: false, icon: "📷" },
  { id: 2, name: "Large Cameraman", faction: "Camera", rarity: "Uncommon", size: "Large", titan: false, weapon: "None", fly: false, icon: "📸" },
  { id: 3, name: "Titan Cameraman", faction: "Camera", rarity: "Mythic", size: "Titan", titan: true, weapon: "Hammer", fly: true, icon: "🛡️" },
  { id: 4, name: "Upgraded Titan Cameraman", faction: "Camera", rarity: "Godly", size: "Titan", titan: true, weapon: "Hammer", fly: true, icon: "🔨" },
  { id: 5, name: "Green Laser Cameraman", faction: "Camera", rarity: "Legendary", size: "Normal", titan: false, weapon: "Laser", fly: false, icon: "🟢" },
  { id: 6, name: "Mafia Boss Cameraman", faction: "Camera", rarity: "Exclusive", size: "Normal", titan: false, weapon: "Gun", fly: false, icon: "🕶️" },
  { id: 7, name: "Cyber Titan Cameraman", faction: "Camera", rarity: "Godly", size: "Titan", titan: true, weapon: "Laser", fly: true, icon: "🤖" },
  { id: 8, name: "Speakerman", faction: "Speaker", rarity: "Basic", size: "Normal", titan: false, weapon: "Sound", fly: false, icon: "🔊" },
  { id: 9, name: "Titan Speakerman", faction: "Speaker", rarity: "Mythic", size: "Titan", titan: true, weapon: "Blaster", fly: true, icon: "📢" },
  { id: 10, name: "Axe Upgraded Titan Speakerman", faction: "Speaker", rarity: "Godly", size: "Titan", titan: true, weapon: "Axe", fly: true, icon: "🪓" },
  { id: 11, name: "Physician Speakerman", faction: "Speaker", rarity: "Exclusive", size: "Normal", titan: false, weapon: "Heal", fly: false, icon: "🩺" },
  { id: 12, name: "TV Man", faction: "TV", rarity: "Rare", size: "Normal", titan: false, weapon: "Screen", fly: false, icon: "📺" },
  { id: 13, name: "Large TV Man", faction: "TV", rarity: "Epic", size: "Large", titan: false, weapon: "Screen", fly: false, icon: "🖥️" },
  { id: 14, name: "Titan TV Man", faction: "TV", rarity: "Mythic", size: "Titan", titan: true, weapon: "Blade", fly: false, icon: "🟣" },
  { id: 15, name: "Titan Yeti TV Man", faction: "TV", rarity: "Ultimate", size: "Titan", titan: true, weapon: "Ice", fly: false, icon: "❄️" },
  { id: 16, name: "Santa TV Man", faction: "TV", rarity: "Exclusive", size: "Large", titan: false, weapon: "Money", fly: false, icon: "🎅" },
  { id: 17, name: "DJ TV Man", faction: "TV", rarity: "Godly", size: "Large", titan: false, weapon: "Sound", fly: true, icon: "🎧" },
  { id: 18, name: "Clockman", faction: "Clock", rarity: "Rare", size: "Normal", titan: false, weapon: "Time", fly: false, icon: "⏰" },
  { id: 19, name: "Clockwoman", faction: "Clock", rarity: "Exclusive", size: "Normal", titan: false, weapon: "Time", fly: false, icon: "🕰️" },
  { id: 20, name: "Titan Clockman", faction: "Clock", rarity: "Godly", size: "Titan", titan: true, weapon: "Time", fly: true, icon: "⏳" },
  { id: 21, name: "Shiny Titan Rewind Clockman", faction: "Clock", rarity: "Ultimate", size: "Titan", titan: true, weapon: "Time", fly: true, icon: "✨" },
  { id: 22, name: "Drillman", faction: "Drill", rarity: "Rare", size: "Normal", titan: false, weapon: "Drill", fly: false, icon: "🔩" },
  { id: 23, name: "Titan Drillman", faction: "Drill", rarity: "Godly", size: "Titan", titan: true, weapon: "Drill", fly: false, icon: "⚙️" },
  { id: 24, name: "Skibidi Toilet", faction: "Toilet", rarity: "Basic", size: "Normal", titan: false, weapon: "None", fly: false, icon: "🚽" },

  // 25-50: Extreme Mode Expansion
  { id: 25, name: "G-Man Toilet", faction: "Toilet", rarity: "Godly", size: "Titan", titan: true, weapon: "Laser", fly: true, icon: "👓" },
  { id: 26, name: "Scientist Toilet", faction: "Toilet", rarity: "Mythic", size: "Large", titan: false, weapon: "Laser", fly: false, icon: "🧪" },
  { id: 27, name: "Sinister Titan Clockman", faction: "Clock", rarity: "Ultimate", size: "Titan", titan: true, weapon: "Time", fly: true, icon: "🌌" },
  { id: 28, name: "Forcefield Cameraman", faction: "Camera", rarity: "Exclusive", size: "Normal", titan: false, weapon: "Shield", fly: false, icon: "🔵" },
  { id: 29, name: "Large Scientist Cameraman", faction: "Camera", rarity: "Legendary", size: "Large", titan: false, weapon: "Laser", fly: false, icon: "🔬" },
  { id: 30, name: "Announcer Cameraman", faction: "Camera", rarity: "Exclusive", size: "Normal", titan: false, weapon: "Sound", fly: false, icon: "🎙️" },
  { id: 31, name: "Sergeant Drillman", faction: "Drill", rarity: "Exclusive", size: "Normal", titan: false, weapon: "Drill", fly: false, icon: "🪖" },
  { id: 32, name: "Upgraded Scientist Clockman", faction: "Clock", rarity: "Godly", size: "Large", titan: false, weapon: "Time", fly: true, icon: "⌚" },
  { id: 33, name: "Titan Santa TV Man", faction: "TV", rarity: "Godly", size: "Titan", titan: true, weapon: "Money", fly: true, icon: "🎄" },
  { id: 34, name: "Larry", faction: "TV", rarity: "Exclusive", size: "Normal", titan: false, weapon: "Screen", fly: false, icon: "📺" },
  { id: 35, name: "Jeffrey", faction: "TV", rarity: "Exclusive", size: "Large", titan: false, weapon: "Screen", fly: false, icon: "🖥️" },
  { id: 36, name: "Bartholomew", faction: "TV", rarity: "Godly", size: "Titan", titan: true, weapon: "Blade", fly: true, icon: "⚔️" },
  { id: 37, name: "Terrance", faction: "TV", rarity: "Godly", size: "Large", titan: false, weapon: "Laser", fly: false, icon: "🟣" },
  { id: 38, name: "Plungerman", faction: "Camera", rarity: "Legendary", size: "Normal", titan: false, weapon: "Plunger", fly: false, icon: "🪠" },
  { id: 39, name: "Dark Speakerman", faction: "Speaker", rarity: "Legendary", size: "Normal", titan: false, weapon: "Knife", fly: false, icon: "🗡️" },
  { id: 40, name: "Camerawoman", faction: "Camera", rarity: "Epic", size: "Normal", titan: false, weapon: "Gun", fly: false, icon: "🎯" },
  { id: 41, name: "Speakerwoman", faction: "Speaker", rarity: "Epic", size: "Normal", titan: false, weapon: "Sound", fly: false, icon: "🎶" },
  { id: 42, name: "TV Woman", faction: "TV", rarity: "Mythic", size: "Normal", titan: false, weapon: "Fire", fly: true, icon: "🔥" },
  { id: 43, name: "Chief Clockman", faction: "Clock", rarity: "Mythic", size: "Large", titan: false, weapon: "Time", fly: false, icon: "🎩" },
  { id: 44, name: "Assassin Drillman", faction: "Drill", rarity: "Mythic", size: "Normal", titan: false, weapon: "Blade", fly: false, icon: "🥷" },
  { id: 45, name: "Titan Clover Man", faction: "Clock", rarity: "Ultimate", size: "Titan", titan: true, weapon: "Luck", fly: true, icon: "🍀" },
  { id: 46, name: "Hyper Upgraded Titan Speakerman", faction: "Speaker", rarity: "Ultimate", size: "Titan", titan: true, weapon: "Blaster", fly: true, icon: "⚡" },
  { id: 47, name: "Upgraded Titan Drillman", faction: "Drill", rarity: "Ultimate", size: "Titan", titan: true, weapon: "Drill", fly: true, icon: "🌋" },
  { id: 48, name: "Astro Detainer Toilet", faction: "Toilet", rarity: "Godly", size: "Large", titan: false, weapon: "Claw", fly: true, icon: "🛸" },
  { id: 49, name: "Astro Juggernaut Toilet", faction: "Toilet", rarity: "Ultimate", size: "Titan", titan: true, weapon: "Blaster", fly: true, icon: "☄️" },
  { id: 50, name: "Golden Future Large Clockman", faction: "Clock", rarity: "Godly", size: "Large", titan: false, weapon: "Time", fly: true, icon: "👑" }
];

const ENDINGS = [
  { id: "win_first", title: "1. Rookie Detective", desc: "Win your very first game.", secret: false },
  { id: "lose_first", title: "2. Wrong Unit!", desc: "Lose a round by guessing the wrong unit.", secret: false },
  { id: "win_streak", title: "3. Unstoppable Streak", desc: "Win 3 games in a row.", secret: false },
  { id: "win_extreme", title: "4. Extreme Survivor", desc: "Win a match in 50-Card Extreme Mode.", secret: false },
  { id: "win_online", title: "5. Plaza Champion", desc: "Win an online multiplayer match against a friend.", secret: false },
  { id: "secret_mirror", title: "6. Mirror Match", desc: "Win a game when your secret unit and the enemy's secret unit are identical!", secret: true },
  { id: "secret_psychic", title: "7. Psychic Speedrun", desc: "Guess the exact secret unit correctly without eliminating any cards first.", secret: true },
  { id: "secret_sinister", title: "8. Sinister Timeline", desc: "Win a match while Sinister Titan Clockman is your secret unit.", secret: true },
  { id: "secret_toilet", title: "9. Skibidi Victory", desc: "Win a match using any Toilet faction unit.", secret: true },
  { id: "secret_master", title: "10. Ultimate Collector", desc: "Unlock all 9 other endings!", secret: true }
];

const BACKGROUNDS = [
  { id: "bg-default", label: "Default Dark", req: null },
  { id: "bg-camera", label: "Camera Blue", req: null },
  { id: "bg-speaker", label: "Speaker Red", req: null },
  { id: "bg-tv", label: "TV Purple", req: null },
  { id: "bg-clock", label: "Clock Gold", req: null },
  { id: "bg-drill", label: "Drill Orange", req: null },
  { id: "bg-astro", label: "Astro Galaxy", req: null },
  { id: "bg-plaza", label: "Trading Plaza", req: null },
  { id: "bg-ultimate", label: "Ultimate Gold", req: null },
  { id: "bg-yeti", label: "Yeti Blizzard", req: null },
  { id: "bg-santa", label: "Santa Holiday", req: null },
  { id: "bg-cyber", label: "Neon Cyber", req: null },
  { id: "bg-red-orange", label: "Red & Orange", req: null },
  { id: "bg-blue-yellow", label: "Blue & Yellow", req: null },
  { id: "bg-extreme", label: "Extreme Crimson", req: "win_extreme" },
  { id: "bg-toilet", label: "Skibidi Green", req: "secret_toilet" },
  { id: "bg-sinister", label: "Sinister Void", req: "secret_sinister" },
  { id: "bg-psychic", label: "Psychic Neon", req: "secret_psychic" },
  { id: "bg-mirror", label: "Mirror Prism", req: "secret_mirror" }
];

const BOT_QUESTIONS = [
  { q: "Is your unit a Titan?", check: u => u.titan === true },
  { q: "Is your unit in the Camera faction?", check: u => u.faction === "Camera" },
  { q: "Is your unit in the Speaker faction?", check: u => u.faction === "Speaker" },
  { q: "Is your unit in the TV faction?", check: u => u.faction === "TV" },
  { q: "Is your unit in the Clock faction?", check: u => u.faction === "Clock" },
  { q: "Is your unit in the Drill faction?", check: u => u.faction === "Drill" },
  { q: "Is your unit in the Toilet faction?", check: u => u.faction === "Toilet" },
  { q: "Can your unit fly?", check: u => u.fly === true },
  { q: "Is your unit Godly or Ultimate rarity?", check: u => u.rarity === "Godly" || u.rarity === "Ultimate" },
  { q: "Is your unit Normal sized?", check: u => u.size === "Normal" }
];

// Game State
let mode = "solo";
let isExtreme = false;
let activeRoster = [];
let eliminatedIds = new Set();
let mySecretUnit = null;
let enemySecretUnit = null;
let gameOver = false;
let winStreak = parseInt(localStorage.getItem("ttd_streak") || "0", 10);
let unlockedEndings = new Set(JSON.parse(localStorage.getItem("ttd_endings") || "[]"));
let currentBg = localStorage.getItem("ttd_bg") || "bg-default";

// PeerJS Multiplayer State
let peer = null;
let conn = null;

// Sound Effects (Web Audio API)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playTone(freq, type = "sine", duration = 0.12) {
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

// ==========================================
// INITIALIZATION & RENDERING
// ==========================================
function initGame() {
  applyBackground(currentBg);
  renderEndings();
  renderBackgroundSelector();
  startNewRound();
}

function startNewRound() {
  gameOver = false;
  eliminatedIds.clear();
  activeRoster = isExtreme ? [...UNITS] : UNITS.slice(0, 24);
  mySecretUnit = activeRoster[Math.floor(Math.random() * activeRoster.length)];
  enemySecretUnit = activeRoster[Math.floor(Math.random() * activeRoster.length)];

  updateSecretCardUI();
  renderBoard();
  clearChat();

  if (mode === "solo") {
    addChatMessage("System", `Solo Round Started! (${activeRoster.length} cards). Ask the Bot a question or click cards to eliminate.`);
  } else if (conn && conn.open) {
    conn.send({ type: "NEW_ROUND", secret: mySecretUnit, extreme: isExtreme });
    addChatMessage("System", "Online round synced with your friend!");
  }
}

function renderBoard() {
  const board = document.getElementById("board");
  if (!board) return;
  board.innerHTML = "";

  activeRoster.forEach(unit => {
    const card = document.createElement("div");
    const isElim = eliminatedIds.has(unit.id);
    card.className = `card ${isElim ? "eliminated" : ""}`;
    card.style.opacity = isElim ? "0.35" : "1";
    card.innerHTML = `
      <div style="font-size: 2rem;">${unit.icon}</div>
      <div style="font-weight: 700; font-size: 0.85rem; margin: 4px 0;">${unit.name}</div>
      <div style="font-size: 0.72rem; opacity: 0.85;">${unit.faction} • ${unit.rarity}</div>
      <div style="font-size: 0.7rem; opacity: 0.75;">${unit.size} • ${unit.fly ? "Flies" : "Ground"}</div>
      <button onclick="event.stopPropagation(); makeFinalGuess(${unit.id})" 
        style="margin-top:6px; padding:3px 8px; font-size:0.7rem; border-radius:6px; border:none; background:#eab308; color:#0f172a; font-weight:bold; cursor:pointer;">
        Guess!
      </button>
    `;
    card.onclick = () => toggleCard(unit.id);
    board.appendChild(card);
  });
}

function toggleCard(id) {
  if (gameOver) return;
  if (eliminatedIds.has(id)) {
    eliminatedIds.delete(id);
    playTone(520, "sine", 0.08);
  } else {
    eliminatedIds.add(id);
    playTone(300, "triangle", 0.08);
  }
  renderBoard();
}

function updateSecretCardUI() {
  const el = document.getElementById("my-secret");
  if (!el || !mySecretUnit) return;
  el.innerHTML = `${mySecretUnit.icon} <strong>${mySecretUnit.name}</strong> (${mySecretUnit.faction} • ${mySecretUnit.rarity} • ${mySecretUnit.size})`;
}

// ==========================================
// GUESSING & WIN / LOSE / SECRET ENDINGS
// ==========================================
function makeFinalGuess(unitId) {
  if (gameOver) return;
  const guessed = activeRoster.find(u => u.id === unitId);
  if (!guessed) return;

  if (mode === "online" && (!conn || !conn.open)) {
    addChatMessage("System", "Connect to a friend first to guess in Online Mode!");
    return;
  }

  if (!enemySecretUnit) {
    addChatMessage("System", "Waiting for opponent's unit data...");
    return;
  }

  gameOver = true;
  const won = guessed.id === enemySecretUnit.id;

  if (mode === "online" && conn && conn.open) {
    conn.send({ type: "OPPONENT_GUESSED", won, guessedName: guessed.name });
  }

  if (won) {
    playTone(587, "sine", 0.12);
    setTimeout(() => playTone(880, "sine", 0.25), 120);
    winStreak++;
    localStorage.setItem("ttd_streak", winStreak.toString());

    unlockEnding("win_first");
    if (winStreak >= 3) unlockEnding("win_streak");
    if (isExtreme) unlockEnding("win_extreme");
    if (mode === "online") unlockEnding("win_online");
    if (mySecretUnit.id === enemySecretUnit.id) unlockEnding("secret_mirror");
    if (eliminatedIds.size === 0) unlockEnding("secret_psychic");
    if (mySecretUnit.name === "Sinister Titan Clockman") unlockEnding("secret_sinister");
    if (mySecretUnit.faction === "Toilet") unlockEnding("secret_toilet");

    showResultBanner(`🎉 YOU WIN! The secret unit was ${enemySecretUnit.name}!`, true);
  } else {
    playTone(220, "sawtooth", 0.25);
    winStreak = 0;
    localStorage.setItem("ttd_streak", "0");
    unlockEnding("lose_first");
    showResultBanner(`❌ YOU LOSE! You guessed ${guessed.name}, but it was ${enemySecretUnit.name}.`, false);
  }

  setTimeout(() => {
    if (confirm("Play another round?")) startNewRound();
  }, 1800);
}

function unlockEnding(id) {
  if (!unlockedEndings.has(id)) {
    unlockedEndings.add(id);
    if (unlockedEndings.size >= 9 && !unlockedEndings.has("secret_master")) {
      unlockedEndings.add("secret_master");
    }
    localStorage.setItem("ttd_endings", JSON.stringify([...unlockedEndings]));
    renderEndings();
    renderBackgroundSelector();
    const found = ENDINGS.find(e => e.id === id);
    if (found) addChatMessage("🏆 ENDING UNLOCKED", `${found.title} — ${found.desc}`);
  }
}

function renderEndings() {
  const list = document.getElementById("endings-list");
  if (!list) return;
  list.innerHTML = ENDINGS.map(e => {
    const isUnlocked = unlockedEndings.has(e.id);
    if (isUnlocked) {
      return `<div style="padding:6px 10px; margin:4px 0; border-radius:8px; background:rgba(34,197,94,0.2); border:1px solid #22c55e;">
        <strong>✅ ${e.title}</strong>: ${e.desc}
      </div>`;
    }
    return `<div style="padding:6px 10px; margin:4px 0; border-radius:8px; background:rgba(148,163,184,0.1); opacity:0.65;">
      <strong>🔒 ${e.secret ? "Secret Ending ???" : e.title}</strong>: ${e.secret ? "Keep playing to discover how to unlock this ending!" : e.desc}
    </div>`;
  }).join("");
}

function showResultBanner(text, won) {
  addChatMessage(won ? "VICTORY" : "DEFEAT", text);
}

// ==========================================
// CHAT & BOT QUESTION SYSTEM
// ==========================================
function askBotQuestion(index) {
  if (gameOver || mode !== "solo") return;
  const item = BOT_QUESTIONS[index];
  if (!item) return;

  addChatMessage("You", item.q);
  const answer = item.check(enemySecretUnit) ? "YES ✅" : "NO ❌";
  setTimeout(() => {
    playTone(answer.includes("YES") ? 660 : 340, "sine", 0.1);
    addChatMessage("TTD Bot", answer);

    const botQ = BOT_QUESTIONS[Math.floor(Math.random() * BOT_QUESTIONS.length)];
    const yourAns = botQ.check(mySecretUnit) ? "YES" : "NO";
    addChatMessage("TTD Bot", `My turn: "${botQ.q}" -> (Auto-answered: ${yourAns})`);
  }, 350);
}

function sendChatText() {
  const input = document.getElementById("chat-input");
  if (!input || !input.value.trim()) return;
  const text = input.value.trim();
  input.value = "";

  addChatMessage("You", text);
  if (mode === "online" && conn && conn.open) {
    conn.send({ type: "CHAT", text });
  } else if (mode === "solo") {
    handleSoloFreeText(text);
  }
}

function sendQuickAnswer(ans) {
  addChatMessage("You", ans);
  if (mode === "online" && conn && conn.open) {
    conn.send({ type: "CHAT", text: ans });
  }
}

function handleSoloFreeText(text) {
  const lower = text.toLowerCase();
  let reply = "Ask about Faction (Camera, Speaker, TV, Clock, Drill, Toilet), Titan, Size, or Flying!";
  if (lower.includes("titan")) reply = enemySecretUnit.titan ? "YES ✅" : "NO ❌";
  else if (lower.includes("fly")) reply = enemySecretUnit.fly ? "YES ✅" : "NO ❌";
  else if (lower.includes("camera")) reply = enemySecretUnit.faction === "Camera" ? "YES ✅" : "NO ❌";
  else if (lower.includes("speaker")) reply = enemySecretUnit.faction === "Speaker" ? "YES ✅" : "NO ❌";
  else if (lower.includes("tv")) reply = enemySecretUnit.faction === "TV" ? "YES ✅" : "NO ❌";
  else if (lower.includes("clock")) reply = enemySecretUnit.faction === "Clock" ? "YES ✅" : "NO ❌";
  else if (lower.includes("drill")) reply = enemySecretUnit.faction === "Drill" ? "YES ✅" : "NO ❌";
  else if (lower.includes("toilet")) reply = enemySecretUnit.faction === "Toilet" ? "YES ✅" : "NO ❌";
  else if (lower.includes("godly")) reply = enemySecretUnit.rarity === "Godly" ? "YES ✅" : "NO ❌";
  else if (lower.includes("ultimate")) reply = enemySecretUnit.rarity === "Ultimate" ? "YES ✅" : "NO ❌";
  else if (lower.includes("mythic")) reply = enemySecretUnit.rarity === "Mythic" ? "YES ✅" : "NO ❌";
  else if (lower.includes("exclusive")) reply = enemySecretUnit.rarity === "Exclusive" ? "YES ✅" : "NO ❌";
  else if (lower.includes("large")) reply = enemySecretUnit.size === "Large" ? "YES ✅" : "NO ❌";
  else if (lower.includes("normal")) reply = enemySecretUnit.size === "Normal" ? "YES ✅" : "NO ❌";

  setTimeout(() => addChatMessage("TTD Bot", reply), 300);
}

function addChatMessage(sender, text) {
  const log = document.getElementById("chat-log");
  if (!log) return;
  const msg = document.createElement("div");
  msg.style.margin = "4px 0";
  msg.innerHTML = `<strong>${sender}:</strong> ${text}`;
  log.appendChild(msg);
  log.scrollTop = log.scrollHeight;
}

function clearChat() {
  const log = document.getElementById("chat-log");
  if (log) log.innerHTML = "";
}

// ==========================================
// CUSTOM BACKGROUNDS (FREE + SECRET UNLOCKS)
// ==========================================
function applyBackground(bgClass) {
  document.body.className = bgClass;
  currentBg = bgClass;
  localStorage.setItem("ttd_bg", bgClass);
}

function renderBackgroundSelector() {
  const container = document.getElementById("bg-selector");
  if (!container) return;
  container.innerHTML = BACKGROUNDS.map(bg => {
    const unlocked = !bg.req || unlockedEndings.has(bg.req);
    return `<button ${unlocked ? "" : "disabled"} onclick="applyBackground('${bg.id}')"
      style="margin:3px; padding:5px 10px; border-radius:6px; border:1px solid #475569; cursor:${unlocked ? "pointer" : "not-allowed"}; opacity:${unlocked ? "1" : "0.4"};">
      ${unlocked ? bg.label : "🔒 Locked Theme"}
    </button>`;
  }).join("");
}

// ==========================================
// ONLINE MULTIPLAYER (PEERJS)
// ==========================================
function initOnlinePeer() {
  if (typeof Peer === "undefined") {
    addChatMessage("System", "PeerJS library not loaded in index.html.");
    return;
  }
  mode = "online";
  enemySecretUnit = null;
  const roomCode = "TTD-" + Math.floor(1000 + Math.random() * 9000);
  peer = new Peer(roomCode);

  peer.on("open", id => {
    const codeDisplay = document.getElementById("my-room-code");
    if (codeDisplay) codeDisplay.textContent = id;
    addChatMessage("System", `Room created! Share code: ${id}`);
  });

  peer.on("connection", connection => {
    conn = connection;
    setupConnectionHandlers();
  });
}

function joinOnlinePeer() {
  const input = document.getElementById("join-code-input");
  if (!input || !input.value.trim()) return;
  mode = "online";
  enemySecretUnit = null;
  if (!peer) peer = new Peer();
  peer.on("open", () => {
    conn = peer.connect(input.value.trim().toUpperCase());
    setupConnectionHandlers();
  });
}

function setupConnectionHandlers() {
  conn.on("open", () => {
    addChatMessage("System", "Connected to friend! Syncing secret units...");
    conn.send({ type: "SYNC_SECRET", secret: mySecretUnit, extreme: isExtreme });
  });

  conn.on("data", data => {
    if (data.type === "SYNC_SECRET" || data.type === "NEW_ROUND") {
      if (data.extreme !== isExtreme) {
        isExtreme = data.extreme;
        activeRoster = isExtreme ? [...UNITS] : UNITS.slice(0, 24);
        eliminatedIds.clear();
        mySecretUnit = activeRoster[Math.floor(Math.random() * activeRoster.length)];
        updateSecretCardUI();
        renderBoard();
        conn.send({ type: "SYNC_SECRET", secret: mySecretUnit, extreme: isExtreme });
      }
      enemySecretUnit = data.secret;
      gameOver = false;
      addChatMessage("System", "Opponent is ready! Start asking YES/NO questions.");
    } else if (data.type === "CHAT") {
      playTone(600, "sine", 0.08);
      addChatMessage("Friend", data.text);
    } else if (data.type === "OPPONENT_GUESSED") {
      gameOver = true;
      if (data.won) {
        unlockEnding("lose_first");
        showResultBanner(`😢 Your friend guessed your unit (${data.guessedName}) first!`, false);
      } else {
        showResultBanner(`🎉 Your friend guessed ${data.guessedName} and missed! You win!`, true);
      }
    }
  });
}

function toggleExtremeMode() {
  isExtreme = !isExtreme;
  startNewRound();
}

window.addEventListener("DOMContentLoaded", initGame);
