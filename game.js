// ==========================================
// ULTIMATE TTD GUESS WHO! - game.js (Part 1)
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
  { id: 50, name: "Golden Future Large Clockman", faction: "Clock", rarity: "Godly", size: "Large", titan: false, weapon: "Time", fly: true, icon: "👑" },

  // 51-66: Bonus 24-Deck Shuffle Expansion
  { id: 51, name: "Corrupted Cameraman", faction: "Camera", rarity: "Mythic", size: "Normal", titan: false, weapon: "Laser", fly: false, icon: "☣️" },
  { id: 52, name: "Titan Cinema Man", faction: "TV", rarity: "Godly", size: "Titan", titan: true, weapon: "Sound", fly: false, icon: "🎬" },
  { id: 53, name: "Mecha Cameraman", faction: "Camera", rarity: "Exclusive", size: "Large", titan: false, weapon: "Missile", fly: false, icon: "🦾" },
  { id: 54, name: "Laser Cameraman Car", faction: "Camera", rarity: "Rare", size: "Normal", titan: false, weapon: "Laser", fly: false, icon: "🏎️" },
  { id: 55, name: "Spider Speakerman", faction: "Speaker", rarity: "Epic", size: "Large", titan: false, weapon: "Sound", fly: false, icon: "🕷️" },
  { id: 56, name: "Large Speakerman", faction: "Speaker", rarity: "Uncommon", size: "Large", titan: false, weapon: "Sound", fly: false, icon: "🔉" },
  { id: 57, name: "DJ Speakerman", faction: "Speaker", rarity: "Legendary", size: "Normal", titan: false, weapon: "Sound", fly: false, icon: "🎛️" },
  { id: 58, name: "Upgraded Titan TV Man", faction: "TV", rarity: "Godly", size: "Titan", titan: true, weapon: "Blade", fly: true, icon: "🔮" },
  { id: 59, name: "Polycephaly", faction: "TV", rarity: "Legendary", size: "Large", titan: false, weapon: "Screen", fly: false, icon: "📡" },
  { id: 60, name: "Future Large Clockman", faction: "Clock", rarity: "Mythic", size: "Large", titan: false, weapon: "Time", fly: true, icon: "🧭" },
  { id: 61, name: "Guardian Clockman", faction: "Clock", rarity: "Legendary", size: "Normal", titan: false, weapon: "Shield", fly: false, icon: "🛡️" },
  { id: 62, name: "Dragon Drillman", faction: "Drill", rarity: "Godly", size: "Titan", titan: true, weapon: "Fire", fly: true, icon: "🐉" },
  { id: 63, name: "Large Drillman", faction: "Drill", rarity: "Epic", size: "Large", titan: false, weapon: "Drill", fly: false, icon: "🛠️" },
  { id: 64, name: "Titan Present Man", faction: "Toilet", rarity: "Godly", size: "Titan", titan: true, weapon: "Gift", fly: false, icon: "🎁" },
  { id: 65, name: "Dual Blade Skibidi Toilet", faction: "Toilet", rarity: "Rare", size: "Normal", titan: false, weapon: "Blade", fly: false, icon: "⚔️" },
  { id: 66, name: "Astro Mothership Toilet", faction: "Toilet", rarity: "Ultimate", size: "Titan", titan: true, weapon: "Laser", fly: true, icon: "👾" }
];

const ENDINGS = [
  { id: "win_first", title: "1. Rookie Detective", desc: "Win your very first game.", secret: false },
  { id: "lose_first", title: "2. Wrong Unit!", desc: "Lose a round by guessing the wrong unit or running out of time.", secret: false },
  { id: "win_streak_3", title: "3. Unstoppable Streak", desc: "Win 3 games in a row.", secret: false },
  { id: "win_streak_5", title: "4. 🔥 Grandmaster Streak", desc: "Win 5 games in a row without losing!", secret: false },
  { id: "win_extreme", title: "5. Extreme Survivor", desc: "Win a match in 50-Card Extreme Mode.", secret: false },
  { id: "win_fastplay", title: "6. Lightning Detective", desc: "Beat Fast Play mode before the 1 minute 30 second timer runs out!", secret: false },
  { id: "win_online", title: "7. Plaza Champion", desc: "Win an online multiplayer match against a friend.", secret: false },
  { id: "win_impossible", title: "8. 💀 Patience of Steel", desc: "Wait 1 full minute in 'You Literally Can't Beat This' (Unlocks 5 Bots vs. You!).", secret: true },
  { id: "win_troll_5min", title: "9. 🃏 Ultimate Troll", desc: "Wait 5 full minutes in 'You Literally Can't Beat This' (Unlocks the TROLL TROLL TROLL background!).", secret: true },
  { id: "win_lifetime_patience", title: "10. 👑 You Literally Have the Best Patience of a Lifetime", desc: "Wait 10 full minutes in 'You Literally Can't Beat This' (Unlocks the Secret Admin Troll Panel!).", secret: true },
  { id: "secret_mirror", title: "11. Mirror Match", desc: "Win a game when your secret unit and the enemy's secret unit are identical!", secret: true },
  { id: "secret_psychic", title: "12. Psychic Speedrun", desc: "Guess the exact secret unit correctly without eliminating any cards first.", secret: true },
  { id: "secret_sinister", title: "13. Sinister Timeline", desc: "Win a match while Sinister Titan Clockman is your secret unit.", secret: true },
  { id: "secret_toilet", title: "14. Skibidi Victory", desc: "Win a match using any Toilet faction unit.", secret: true },
  { id: "secret_master", title: "15. Ultimate Collector", desc: "Unlock all 14 other endings and achievements!", secret: true }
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
  { id: "bg-mirror", label: "Mirror Prism", req: "secret_mirror" },
  { id: "bg-troll", label: "🃏 TROLL TROLL TROLL", req: "win_troll_5min" }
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

const FIVE_BOT_NAMES = ["Alpha Bot 🤖", "Omega Bot 🔥", "Glitch Bot ⚡", "Astro Bot 🛸", "Sinister Bot 🌌"];

// Game State
let gameMode = "standard";
let activeRoster = [];
let eliminatedIds = new Set();
let mySecretUnit = null;
let enemySecretUnit = null;
let gameOver = false;
let winStreak = parseInt(localStorage.getItem("ttd_streak") || "0", 10);
let unlockedEndings = new Set(JSON.parse(localStorage.getItem("ttd_endings") || "[]"));
let currentBg = localStorage.getItem("ttd_bg") || "bg-default";

// Timers
let roundTimerInterval = null;
let roundTimeLeft = 90;
let secretImpossible1MinTimeout = null;
let secretImpossible5MinTimeout = null;
let secretImpossible10MinTimeout = null;
let fiveBotsInterval = null;
let fiveBotsQuestionsAsked = 0;
let overtimeEventsTimeout = null;
let overtimeEventsInterval = null;

// PeerJS Multiplayer State
let peer = null;
let conn = null;
let currentRoomCode = "";
let isOnlineHost = false;

function getRandom24Roster() {
  const shuffled = [...UNITS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 24);
}

function getRandom50Roster() {
  const shuffled = [...UNITS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 50);
}

function ensurePeerJS(callback, onStatus) {
  if (typeof window.Peer !== "undefined") {
    callback();
    return;
  }
  if (onStatus) onStatus("Connecting to game server...");
  const s1 = document.createElement("script");
  s1.src = "https:" + "jsdelivr.net" + "/npm/peerjs@1.5.4/dist/peerjs.min.js";
  s1.onload = () => {
    if (typeof window.Peer !== "undefined") callback();
    else if (onStatus) onStatus("Server error. Tap button again!");
  };
  s1.onerror = () => {
    const s2 = document.createElement("script");
    s2.src = "https:" + "//unpkg.com" + "/peerjs@1.5.4/dist/peerjs.min.js";
    s2.onload = () => {
      if (typeof window.Peer !== "undefined") callback();
      else if (onStatus) onStatus("Server error. Tap button again!");
    };
    s2.onerror = () => {
      if (onStatus) onStatus("Could not connect to server. Check your internet!");
    };
    document.head.appendChild(s2);
  };
  document.head.appendChild(s1);
}

// Sound Effects (Web Audio API - iPad Safari Safe)
let audioCtx = null;
function playTone(freq, type = "sine", duration = 0.12) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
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
  } catch (e) {}
}
// ==========================================
// SCREEN NAVIGATION & INITIALIZATION (Part 2)
// ==========================================
function setActiveScreen(screenId) {
  ["home-screen", "host-screen", "game-screen"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = id === screenId ? "block" : "none";
  });
}

function showHomeScreen() {
  stopAllTimers();
  isOnlineHost = false;
  document.body.classList.remove("upside-down");
  if (peer) {
    peer.destroy();
    peer = null;
    conn = null;
  }
  setActiveScreen("home-screen");
  updateStreakUI();
  updateModeUnlocksUI();
  renderEndings();
  renderBackgroundSelector();
}

function showHostScreen() {
  stopAllTimers();
  isOnlineHost = true;
  setActiveScreen("host-screen");
  const adminBadge = document.getElementById("host-admin-badge");
  if (adminBadge) {
    adminBadge.style.display = unlockedEndings.has("win_lifetime_patience") ? "block" : "none";
  }
  initOnlinePeer();
}

function showGameScreen(modeTitle) {
  setActiveScreen("game-screen");
  const label = document.getElementById("active-mode-label");
  if (label) label.textContent = modeTitle;
}

function setLobbyStatus(msg) {
  const el = document.getElementById("lobby-status");
  if (el) el.textContent = msg;
}

function setHostStatus(msg) {
  const el = document.getElementById("host-status");
  if (el) el.textContent = msg;
}

function updateModeUnlocksUI() {
  const fiveBotsBtn = document.getElementById("btn-start-fivebots");
  if (fiveBotsBtn) {
    const isUnlocked = unlockedEndings.has("win_impossible");
    fiveBotsBtn.disabled = !isUnlocked;
    fiveBotsBtn.textContent = isUnlocked ? "🤖 5 Bots vs. You" : "🔒 ??? Secret Mode";
  }
}

function bindUIEvents() {
  const bind = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", fn);
  };

  bind("btn-start-standard", () => launchSoloMode("standard", "👤 Solo Standard (24)"));
  bind("btn-start-extreme", () => launchSoloMode("extreme", "🔥 50-Card Extreme"));
  bind("btn-start-fast", () => launchSoloMode("fast", "⚡ Fast Play (1m 30s)"));
  bind("btn-start-impossible", () => launchSoloMode("impossible", "💀 You Literally Can't Beat This"));
  bind("btn-start-fivebots", () => launchSoloMode("fivebots", "🤖 5 Bots vs. You"));

  bind("btn-open-host", showHostScreen);
  bind("btn-host-back", showHomeScreen);
  bind("btn-new-code", initOnlinePeer);
  bind("btn-copy-code", () => {
    if (!currentRoomCode) return;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(currentRoomCode).catch(() => {});
    }
    setHostStatus(`✅ Copied ${currentRoomCode}! Waiting for your friend to join...`);
    playTone(720, "sine", 0.08);
  });

  bind("btn-join-room", () => {
    isOnlineHost = false;
    joinOnlinePeer();
  });
  bind("btn-back-home", showHomeScreen);
  bind("btn-restart", startNewRound);

  bind("btn-send-chat", sendChatText);
  bind("btn-yes", () => sendQuickAnswer("YES ✅"));
  bind("btn-no", () => sendQuickAnswer("NO ❌"));

  // Admin Troll Panel Buttons (9 Powers)
  bind("btn-troll-jumpscare", () => sendAdminTroll("JUMPSCARE", "👻 Sent a Skibidi Jumpscare to your friend!"));
  bind("btn-troll-scramble", () => sendAdminTroll("SCRAMBLE", "🔀 Scrambled your friend's board cards!"));
  bind("btn-troll-flip", () => sendAdminTroll("FLIP_RANDOM", "🔄 Flipped random cards on your friend's board!"));
  bind("btn-troll-peek", () => {
    const fb = document.getElementById("admin-feedback");
    if (fb && enemySecretUnit) {
      fb.textContent = `👀 SECRET PEEK: Your friend's unit is ${enemySecretUnit.icon} ${enemySecretUnit.name}!`;
      playTone(800, "sine", 0.1);
    }
  });
  bind("btn-troll-fakelose", () => sendAdminTroll("FAKE_LOSE", "👾 Sent fake 'You Lose' prank to your friend!"));
  bind("btn-troll-freeze", () => sendAdminTroll("FREEZE", "🧊 Froze your friend's screen for 5 seconds!"));
  bind("btn-troll-upside", () => sendAdminTroll("UPSIDE_DOWN", "🙃 Flipped your friend's screen upside down for 6 seconds!"));
  bind("btn-troll-broadcast", () => sendAdminTroll("BROADCAST", "📢 Sent fake system self-destruct alert to your friend!"));
  bind("btn-troll-disco", () => sendAdminTroll("DISCO", "🌈 Triggered 5-second Disco Theme Flash on your friend!"));

  // Fast Play Quick-Clear Buttons
  document.querySelectorAll(".clear-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const rule = btn.getAttribute("data-clear");
      handleFastClear(rule);
    });
  });

  const chatInput = document.getElementById("chat-input");
  if (chatInput) {
    chatInput.addEventListener("keydown", e => {
      if (e.key === "Enter") sendChatText();
    });
  }

  document.querySelectorAll(".bot-q-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-q"), 10);
      askBotQuestion(idx);
    });
  });
}

function initGame() {
  bindUIEvents();
  applyBackground(currentBg);
  showHomeScreen();
}

function updateStreakUI() {
  const el = document.getElementById("streak-display");
  if (el) el.textContent = `🔥 Win Streak: ${winStreak}`;
}

function launchSoloMode(selectedMode, labelText) {
  gameMode = selectedMode;
  isOnlineHost = false;
  playTone(540, "sine", 0.08);
  showGameScreen(labelText);
  startNewRound();
}

function startNewRound() {
  gameOver = false;
  eliminatedIds.clear();
  stopAllTimers();
  document.body.classList.remove("upside-down");

  const secretBar = document.getElementById("secret-unit-bar");
  const chatPanel = document.getElementById("chat-panel");
  const restartBtn = document.getElementById("btn-restart");
  const adminPanel = document.getElementById("admin-troll-panel");
  const fastClearBar = document.getElementById("fast-clear-bar");

  if (adminPanel) {
    const showAdmin = gameMode === "online" && isOnlineHost && unlockedEndings.has("win_lifetime_patience");
    adminPanel.style.display = showAdmin ? "block" : "none";
  }

  if (fastClearBar) {
    fastClearBar.style.display = gameMode === "fast" ? "block" : "none";
  }

  if (gameMode === "impossible") {
    activeRoster = [];
    mySecretUnit = null;
    enemySecretUnit = null;
    if (secretBar) secretBar.style.display = "none";
    if (chatPanel) chatPanel.style.display = "none";
    if (restartBtn) restartBtn.style.display = "none";
    renderBoard();
    startSecretImpossibleWaits();
    return;
  }

  if (secretBar) secretBar.style.display = "block";
  if (chatPanel) chatPanel.style.display = "block";
  if (restartBtn) restartBtn.style.display = "inline-block";

  const isExtreme = gameMode === "extreme";
  activeRoster = isExtreme ? getRandom50Roster() : getRandom24Roster();
  mySecretUnit = activeRoster[Math.floor(Math.random() * activeRoster.length)];
  enemySecretUnit = activeRoster[Math.floor(Math.random() * activeRoster.length)];

  updateSecretCardUI();
  renderBoard();
  clearChat();

  // Start 5-Minute Overtime Random Events tracker
  startOvertimeEvents();

  if (gameMode === "fast") {
    startFastTimer();
    addChatMessage("System", "⚡ FAST PLAY STARTED! Use the Quick-Clear buttons below chat to eliminate whole groups in 1 tap!");
  } else if (gameMode === "fivebots") {
    startFiveBotsSwarm();
    addChatMessage("System", "🤖 5 BOTS VS. YOU! All 5 bots are hunting your unit at once—ask fast and guess before they figure you out!");
  } else if (gameMode === "online") {
    if (conn && conn.open) {
      conn.send({ type: "NEW_ROUND", secret: mySecretUnit });
      addChatMessage("System", "Online round synced with your friend!");
    } else {
      addChatMessage("System", "Waiting for friend to connect...");
    }
  } else {
    addChatMessage("System", `${isExtreme ? "50-Card Extreme" : "Standard Solo (Shuffled 24 of 66)"} Round Started! Ask the Bot a question or tap cards to eliminate.`);
  }
}

// ==========================================
// 5-MINUTE OVERTIME RANDOM EVENTS
// ==========================================
function startOvertimeEvents() {
  if (gameMode === "impossible" || gameMode === "fast") return;

  // Trigger after 5 minutes (300,000 ms), then every 60 seconds
  overtimeEventsTimeout = setTimeout(() => {
    if (gameOver || gameMode === "impossible") return;
    triggerOvertimeRandomEvent();

    overtimeEventsInterval = setInterval(() => {
      if (gameOver || gameMode === "impossible") {
        stopAllTimers();
        return;
      }
      triggerOvertimeRandomEvent();
    }, 60000);
  }, 300000);
}

function triggerOvertimeRandomEvent() {
  if (!activeRoster || activeRoster.length === 0) return;
  const roll = Math.floor(Math.random() * 4);

  if (roll === 0) {
    // Shuffle all cards into new random slots without deleting or resetting eliminated cards
    activeRoster.sort(() => Math.random() - 0.5);
    renderBoard();
    playTone(520, "triangle", 0.14);
    addChatMessage("🌀 RANDOM EVENT (5+ Min)", "Board Shuffle! Your cards moved into brand-new random slots (none deleted)!");
  } else if (roll === 1) {
    // Reverse card order cleanly
    activeRoster.reverse();
    renderBoard();
    playTone(440, "sine", 0.14);
    addChatMessage("⏳ RANDOM EVENT (5+ Min)", "Time Rewind! Your board flipped into reverse order!");
  } else if (roll === 2) {
    // Shuffle + quick color flash
    activeRoster.sort(() => Math.random() - 0.5);
    renderBoard();
    const savedBg = currentBg;
    document.body.className = "bg-clock";
    playTone(660, "sine", 0.15);
    setTimeout(() => {
      document.body.className = savedBg;
    }, 800);
    addChatMessage("⚡ RANDOM EVENT (5+ Min)", "Clockwork Surge! The board shuffled into random positions!");
  } else {
    // Bonus Overtime Clue
    if (enemySecretUnit) {
      const hint = Math.random() < 0.5
        ? `Your target unit ${enemySecretUnit.fly ? "CAN fly" : "is a GROUND unit"}!`
        : `Your target unit ${enemySecretUnit.titan ? "IS a Titan" : "is NOT a Titan"}!`;
      playTone(740, "sine", 0.14);
      addChatMessage("🎲 RANDOM EVENT (5+ Min)", `Overtime Bonus Clue: ${hint}`);
    }
  }
}

// ==========================================
// FAST PLAY QUICK-CLEAR SUBJECTS
// ==========================================
function handleFastClear(rule) {
  if (gameOver) return;
  if (rule === "reset") {
    eliminatedIds.clear();
    playTone(620, "sine", 0.08);
    renderBoard();
    return;
  }

  activeRoster.forEach(u => {
    let shouldElim = false;
    if (rule === "titan" && u.titan) shouldElim = true;
    else if (rule === "nontitan" && !u.titan) shouldElim = true;
    else if (rule === "fly" && u.fly) shouldElim = true;
    else if (rule === "ground" && !u.fly) shouldElim = true;
    else if (rule === "godlyult" && (u.rarity === "Godly" || u.rarity === "Ultimate")) shouldElim = true;
    else if (u.faction === rule) shouldElim = true;

    if (shouldElim) eliminatedIds.add(u.id);
  });

  playTone(340, "triangle", 0.1);
  renderBoard();
}

// ==========================================
// TIMERS & SECRET UNLOCKS (1M, 5M, 10M)
// ==========================================
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function startFastTimer() {
  const timerEl = document.getElementById("timer-display");
  roundTimeLeft = 90;
  if (timerEl) {
    timerEl.style.display = "block";
    timerEl.style.color = "#facc15";
    timerEl.textContent = `⚡ Time Left: ${formatTime(roundTimeLeft)}`;
  }

  roundTimerInterval = setInterval(() => {
    if (gameOver) {
      stopAllTimers();
      return;
    }
    roundTimeLeft--;
    if (timerEl) {
      timerEl.textContent = `⚡ Time Left: ${formatTime(roundTimeLeft)}`;
      if (roundTimeLeft <= 15) {
        timerEl.style.color = "#ef4444";
        playTone(440, "sine", 0.05);
      }
    }

    if (roundTimeLeft <= 0) {
      stopAllTimers();
      gameOver = true;
      winStreak = 0;
      localStorage.setItem("ttd_streak", "0");
      updateStreakUI();
      unlockEnding("lose_first");
      playTone(180, "sawtooth", 0.35);
      showResultBanner(`⏰ TIME'S UP! You ran out of time in Fast Play. The secret unit was ${enemySecretUnit.name}.`, false);
    }
  }, 1000);
}

function startSecretImpossibleWaits() {
  secretImpossible1MinTimeout = setTimeout(() => {
    if (gameMode !== "impossible") return;
    playTone(587, "sine", 0.14);
    setTimeout(() => playTone(880, "sine", 0.3), 140);
    unlockEnding("win_impossible");
    updateModeUnlocksUI();

    const board = document.getElementById("board");
    if (board) {
      board.innerHTML = `<div style="grid-column: 1 / -1; margin-top: 30px; padding: 22px; border-radius: 14px; background: rgba(34, 197, 94, 0.2); border: 2px solid #22c55e; color: #86efac;">
        <div style="font-size: 2rem;">🏆</div>
        <h3 style="margin: 8px 0;">Secret Unlocked: 💀 Patience of Steel</h3>
        <p style="margin: 0;">You unlocked <strong>🤖 5 Bots vs. You</strong> mode! (Keep staying here if you dare...)</p>
      </div>`;
    }
  }, 60000);

  secretImpossible5MinTimeout = setTimeout(() => {
    if (gameMode !== "impossible") return;
    playTone(622, "sine", 0.15);
    setTimeout(() => playTone(932, "sine", 0.3), 150);
    unlockEnding("win_troll_5min");
    applyBackground("bg-troll");

    const board = document.getElementById("board");
    if (board) {
      board.innerHTML = `<div style="grid-column: 1 / -1; margin-top: 30px; padding: 22px; border-radius: 14px; background: rgba(234, 179, 8, 0.22); border: 2px solid #facc15; color: #fef08a;">
        <div style="font-size: 2.2rem;">🃏</div>
        <h3 style="margin: 8px 0;">Secret Unlocked: 🃏 Ultimate Troll</h3>
        <p style="margin: 0;">You survived 5 minutes and unlocked the <strong>🃏 TROLL TROLL TROLL</strong> background! (5 more minutes to go...)</p>
      </div>`;
    }
  }, 300000);

  secretImpossible10MinTimeout = setTimeout(() => {
    if (gameMode !== "impossible") return;
    playTone(659, "sine", 0.15);
    setTimeout(() => playTone(987, "sine", 0.35), 160);
    unlockEnding("win_lifetime_patience");
    updateModeUnlocksUI();

    const board = document.getElementById("board");
    if (board) {
      board.innerHTML = `<div style="grid-column: 1 / -1; margin-top: 30px; padding: 24px; border-radius: 14px; background: rgba(168, 85, 247, 0.25); border: 2px solid #c084fc; color: #f3e8ff;">
        <div style="font-size: 2.5rem;">👑</div>
        <h2 style="margin: 8px 0;">You Literally Have the Best Patience of a Lifetime!</h2>
        <p style="margin: 0;">You survived 10 full minutes and unlocked the <strong>👑 Secret Admin Troll Panel</strong> when hosting a game! Tap <strong>🏠 Home Menu</strong> to use it.</p>
      </div>`;
    }
  }, 600000);
}

function startFiveBotsSwarm() {
  fiveBotsQuestionsAsked = 0;
  fiveBotsInterval = setInterval(() => {
    if (gameOver || gameMode !== "fivebots") {
      stopAllTimers();
      return;
    }
    const botName = FIVE_BOT_NAMES[fiveBotsQuestionsAsked % FIVE_BOT_NAMES.length];
    const botQ = BOT_QUESTIONS[Math.floor(Math.random() * BOT_QUESTIONS.length)];
    const ans = botQ.check(mySecretUnit) ? "YES" : "NO";
    fiveBotsQuestionsAsked++;

    addChatMessage(botName, `"${botQ.q}" -> (${ans})`);

    if (fiveBotsQuestionsAsked >= 10) {
      stopAllTimers();
      gameOver = true;
      winStreak = 0;
      localStorage.setItem("ttd_streak", "0");
      updateStreakUI();
      unlockEnding("lose_first");
      playTone(200, "sawtooth", 0.3);
      showResultBanner(`🤖 THE 5 BOTS OUTSMARTED YOU! Together they deduced your unit (${mySecretUnit.name}) before you guessed theirs (${enemySecretUnit.name})!`, false);
    }
  }, 6000);
}

function stopAllTimers() {
  if (roundTimerInterval) {
    clearInterval(roundTimerInterval);
    roundTimerInterval = null;
  }
  if (secretImpossible1MinTimeout) {
    clearTimeout(secretImpossible1MinTimeout);
    secretImpossible1MinTimeout = null;
  }
  if (secretImpossible5MinTimeout) {
    clearTimeout(secretImpossible5MinTimeout);
    secretImpossible5MinTimeout = null;
  }
  if (secretImpossible10MinTimeout) {
    clearTimeout(secretImpossible10MinTimeout);
    secretImpossible10MinTimeout = null;
  }
  if (fiveBotsInterval) {
    clearInterval(fiveBotsInterval);
    fiveBotsInterval = null;
  }
  if (overtimeEventsTimeout) {
    clearTimeout(overtimeEventsTimeout);
    overtimeEventsTimeout = null;
  }
  if (overtimeEventsInterval) {
    clearInterval(overtimeEventsInterval);
    overtimeEventsInterval = null;
  }
  const timerEl = document.getElementById("timer-display");
  if (timerEl && gameMode !== "fast") {
    timerEl.style.display = "none";
  }
}
// ==========================================
// BOARD, GUESSING & ENDINGS (Part 3A)
// ==========================================
function renderBoard() {
  const board = document.getElementById("board");
  if (!board) return;
  board.innerHTML = "";
  if (gameMode === "impossible") return;

  activeRoster.forEach(unit => {
    const card = document.createElement("div");
    const isElim = eliminatedIds.has(unit.id);
    card.className = `card ${isElim ? "eliminated" : ""}`;
    card.innerHTML = `
      <div style="font-size: 2rem;">${unit.icon}</div>
      <div style="font-weight: 700; font-size: 0.85rem; margin: 4px 0;">${unit.name}</div>
      <div style="font-size: 0.72rem; opacity: 0.85;">${unit.faction} • ${unit.rarity}</div>
      <div style="font-size: 0.7rem; opacity: 0.75;">${unit.size} • ${unit.fly ? "Flies" : "Ground"}</div>
    `;

    const guessBtn = document.createElement("button");
    guessBtn.type = "button";
    guessBtn.textContent = "Guess!";
    guessBtn.style.cssText = "margin-top:6px; padding:5px 12px; font-size:0.78rem; border-radius:6px; border:none; background:#eab308; color:#0f172a; font-weight:bold; cursor:pointer;";
    guessBtn.addEventListener("click", e => {
      e.stopPropagation();
      makeFinalGuess(unit.id);
    });

    card.appendChild(guessBtn);
    card.addEventListener("click", () => toggleCard(unit.id));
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

function makeFinalGuess(unitId) {
  if (gameOver || gameMode === "impossible") return;
  const guessed = activeRoster.find(u => u.id === unitId);
  if (!guessed) return;

  if (gameMode === "online" && (!conn || !conn.open)) {
    addChatMessage("System", "Connect to a friend first to guess in Online Mode!");
    return;
  }
  if (!enemySecretUnit) {
    addChatMessage("System", "Waiting for opponent's unit data...");
    return;
  }

  gameOver = true;
  stopAllTimers();
  const won = guessed.id === enemySecretUnit.id;

  if (gameMode === "online" && conn && conn.open) {
    conn.send({ type: "OPPONENT_GUESSED", won, guessedName: guessed.name });
  }

  if (won) {
    playTone(587, "sine", 0.12);
    setTimeout(() => playTone(880, "sine", 0.25), 120);
    winStreak++;
    localStorage.setItem("ttd_streak", winStreak.toString());
    updateStreakUI();

    unlockEnding("win_first");
    if (winStreak >= 3) unlockEnding("win_streak_3");
    if (winStreak >= 5) unlockEnding("win_streak_5");
    if (gameMode === "extreme") unlockEnding("win_extreme");
    if (gameMode === "fast") unlockEnding("win_fastplay");
    if (gameMode === "online") unlockEnding("win_online");
    if (mySecretUnit.id === enemySecretUnit.id) unlockEnding("secret_mirror");
    if (eliminatedIds.size === 0) unlockEnding("secret_psychic");
    if (mySecretUnit.name === "Sinister Titan Clockman") unlockEnding("secret_sinister");
    if (mySecretUnit.faction === "Toilet") unlockEnding("secret_toilet");

    showResultBanner(`🎉 YOU WIN! The secret unit was ${enemySecretUnit.name}! (Streak: ${winStreak})`, true);
  } else {
    playTone(220, "sawtooth", 0.25);
    winStreak = 0;
    localStorage.setItem("ttd_streak", "0");
    updateStreakUI();
    unlockEnding("lose_first");
    showResultBanner(`❌ YOU LOSE! You guessed ${guessed.name}, but it was ${enemySecretUnit.name}. Streak reset to 0.`, false);
  }
}

function unlockEnding(id) {
  if (!unlockedEndings.has(id)) {
    unlockedEndings.add(id);
    if (unlockedEndings.size >= 14 && !unlockedEndings.has("secret_master")) {
      unlockedEndings.add("secret_master");
    }
    localStorage.setItem("ttd_endings", JSON.stringify([...unlockedEndings]));
    renderEndings();
    renderBackgroundSelector();
    updateModeUnlocksUI();
    const found = ENDINGS.find(e => e.id === id);
    if (found) addChatMessage("🏆 UNLOCKED", `${found.title} — ${found.desc}`);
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
      <strong>🔒 ${e.secret ? "Secret Ending ???" : e.title}</strong>: ${e.secret ? "Keep playing to discover how to unlock this secret ending!" : e.desc}
    </div>`;
  }).join("");
}

function showResultBanner(text, won) {
  addChatMessage(won ? "VICTORY" : "DEFEAT", text);
}
// ==========================================
// ADMIN TROLLS, CHAT & MULTIPLAYER (Part 3B)
// ==========================================
function sendAdminTroll(action, confirmMsg) {
  if (!conn || !conn.open) return;
  conn.send({ type: "ADMIN_TROLL", action });
  playTone(760, "sine", 0.08);
  const fb = document.getElementById("admin-feedback");
  if (fb) fb.textContent = confirmMsg;
}

function executeIncomingTroll(action) {
  if (action === "JUMPSCARE") {
    const overlay = document.getElementById("jumpscare-overlay");
    playTone(130, "sawtooth", 0.6);
    setTimeout(() => playTone(95, "square", 0.6), 150);
    if (overlay) {
      overlay.style.display = "flex";
      setTimeout(() => { overlay.style.display = "none"; }, 1600);
    }
  } else if (action === "SCRAMBLE") {
    activeRoster.sort(() => Math.random() - 0.5);
    renderBoard();
    playTone(300, "triangle", 0.15);
  } else if (action === "FLIP_RANDOM") {
    activeRoster.forEach(u => {
      if (Math.random() < 0.35) {
        if (eliminatedIds.has(u.id)) eliminatedIds.delete(u.id);
        else eliminatedIds.add(u.id);
      }
    });
    renderBoard();
    playTone(400, "sine", 0.12);
  } else if (action === "FAKE_LOSE") {
    addChatMessage("System", "❌ YOU LOSE! Your opponent guessed your unit!");
    playTone(190, "sawtooth", 0.3);
    setTimeout(() => {
      addChatMessage("System", "😂 JUST KIDDING! Keep playing!");
    }, 2800);
  } else if (action === "FREEZE") {
    const freeze = document.getElementById("freeze-overlay");
    playTone(150, "sawtooth", 0.35);
    if (freeze) {
      freeze.style.display = "flex";
      setTimeout(() => { freeze.style.display = "none"; }, 5000);
    }
  } else if (action === "UPSIDE_DOWN") {
    document.body.classList.add("upside-down");
    playTone(250, "triangle", 0.25);
    setTimeout(() => {
      document.body.classList.remove("upside-down");
    }, 6000);
  } else if (action === "BROADCAST") {
    playTone(880, "square", 0.2);
    addChatMessage("🚨 [SYSTEM ADMIN]", "WARNING: Your secret unit has been hacked and is about to self-destruct!");
  } else if (action === "DISCO") {
    const savedBg = currentBg;
    let count = 0;
    const disco = setInterval(() => {
      const rand = BACKGROUNDS[Math.floor(Math.random() * 14)];
      document.body.className = rand.id;
      playTone(400 + count * 40, "sine", 0.06);
      count++;
      if (count >= 14) {
        clearInterval(disco);
        document.body.className = savedBg;
      }
    }, 350);
  }
}

function askBotQuestion(index) {
  if (gameOver || gameMode === "online" || gameMode === "impossible") return;
  const item = BOT_QUESTIONS[index];
  if (!item) return;

  addChatMessage("You", item.q);
  const answer = item.check(enemySecretUnit) ? "YES ✅" : "NO ❌";
  const responder = gameMode === "fivebots" ? FIVE_BOT_NAMES[Math.floor(Math.random() * FIVE_BOT_NAMES.length)] : "TTD Bot";

  setTimeout(() => {
    playTone(answer.includes("YES") ? 660 : 340, "sine", 0.1);
    addChatMessage(responder, answer);

    if (gameMode !== "fast" && gameMode !== "fivebots") {
      const botQ = BOT_QUESTIONS[Math.floor(Math.random() * BOT_QUESTIONS.length)];
      const yourAns = botQ.check(mySecretUnit) ? "YES" : "NO";
      addChatMessage("TTD Bot", `My turn: "${botQ.q}" -> (Auto-answered: ${yourAns})`);
    }
  }, 200);
}

function sendChatText() {
  const input = document.getElementById("chat-input");
  if (!input || !input.value.trim()) return;
  const text = input.value.trim();
  input.value = "";

  addChatMessage("You", text);
  if (gameMode === "online" && conn && conn.open) {
    conn.send({ type: "CHAT", text });
  } else if (gameMode !== "online") {
    handleSoloFreeText(text);
  }
}

function sendQuickAnswer(ans) {
  addChatMessage("You", ans);
  if (gameMode === "online" && conn && conn.open) {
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

  const responder = gameMode === "fivebots" ? FIVE_BOT_NAMES[Math.floor(Math.random() * FIVE_BOT_NAMES.length)] : "TTD Bot";
  setTimeout(() => addChatMessage(responder, reply), 200);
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

function applyBackground(bgClass) {
  document.body.className = bgClass;
  currentBg = bgClass;
  localStorage.setItem("ttd_bg", bgClass);
}

function renderBackgroundSelector() {
  const container = document.getElementById("bg-selector");
  if (!container) return;
  container.innerHTML = "";

  BACKGROUNDS.forEach(bg => {
    const unlocked = !bg.req || unlockedEndings.has(bg.req);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.disabled = !unlocked;
    btn.textContent = unlocked ? bg.label : "🔒 Locked Theme";
    btn.style.cssText = `margin:3px; padding:6px 10px; border-radius:6px; border:1px solid #475569; cursor:${unlocked ? "pointer" : "not-allowed"}; opacity:${unlocked ? "1" : "0.4"};`;
    if (unlocked) {
      btn.addEventListener("click", () => {
        playTone(620, "sine", 0.06);
        applyBackground(bg.id);
      });
    }
    container.appendChild(btn);
  });
}

function initOnlinePeer() {
  gameMode = "online";
  playTone(540, "sine", 0.08);
  const codeDisplay = document.getElementById("my-room-code");
  if (codeDisplay) codeDisplay.textContent = "----";
  setHostStatus("Generating 4-digit room code...");

  ensurePeerJS(() => {
    enemySecretUnit = null;
    const roomCode = String(Math.floor(1000 + Math.random() * 9000));
    if (peer) peer.destroy();
    peer = new window.Peer(roomCode);

    peer.on("open", id => {
      currentRoomCode = id;
      if (codeDisplay) codeDisplay.textContent = id;
      setHostStatus("Waiting for your friend to enter this code and join...");
    });

    peer.on("connection", connection => {
      conn = connection;
      setupConnectionHandlers();
    });

    peer.on("error", err => {
      if (err.type === "unavailable-id") {
        initOnlinePeer();
      } else {
        setHostStatus(`Connection notice: ${err.type}. Tap Generate New Code!`);
      }
    });
  }, setHostStatus);
}

function joinOnlinePeer() {
  const input = document.getElementById("join-code-input");
  const targetCode = input ? input.value.replace(/\D/g, "").trim() : "";
  if (!targetCode || targetCode.length !== 4) {
    setLobbyStatus("Enter your friend's 4-digit number code first!");
    return;
  }
  gameMode = "online";
  playTone(540, "sine", 0.08);
  setLobbyStatus("Connecting to friend...");

  ensurePeerJS(() => {
    enemySecretUnit = null;
    if (peer) peer.destroy();
    peer = new window.Peer();
    peer.on("open", () => {
      setLobbyStatus(`Joining room ${targetCode}...`);
      conn = peer.connect(targetCode);
      setupConnectionHandlers();
    });
  }, setLobbyStatus);
}

function setupConnectionHandlers() {
  conn.on("open", () => {
    showGameScreen("🌐 Online Friend Match");
    const secretBar = document.getElementById("secret-unit-bar");
    const chatPanel = document.getElementById("chat-panel");
    const restartBtn = document.getElementById("btn-restart");
    const adminPanel = document.getElementById("admin-troll-panel");
    const fastClearBar = document.getElementById("fast-clear-bar");

    if (secretBar) secretBar.style.display = "block";
    if (chatPanel) chatPanel.style.display = "block";
    if (restartBtn) restartBtn.style.display = "inline-block";
    if (fastClearBar) fastClearBar.style.display = "none";
    if (adminPanel) {
      const showAdmin = isOnlineHost && unlockedEndings.has("win_lifetime_patience");
      adminPanel.style.display = showAdmin ? "block" : "none";
    }

    activeRoster = getRandom24Roster();
    eliminatedIds.clear();
    mySecretUnit = activeRoster[Math.floor(Math.random() * activeRoster.length)];
    updateSecretCardUI();
    renderBoard();
    clearChat();
    addChatMessage("System", "Connected to friend! Syncing secret units...");
    conn.send({ type: "SYNC_SECRET", secret: mySecretUnit });
    startOvertimeEvents();
  });

  conn.on("data", data => {
    if (data.type === "SYNC_SECRET" || data.type === "NEW_ROUND") {
      enemySecretUnit = data.secret;
      gameOver = false;
      addChatMessage("System", "Opponent is ready! Ask YES/NO questions in chat and tap 'Guess!' on a card when ready.");
    } else if (data.type === "CHAT") {
      playTone(600, "sine", 0.08);
      addChatMessage("Friend", data.text);
    } else if (data.type === "ADMIN_TROLL") {
      executeIncomingTroll(data.action);
    } else if (data.type === "OPPONENT_GUESSED") {
      gameOver = true;
      if (data.won) {
        winStreak = 0;
        localStorage.setItem("ttd_streak", "0");
        updateStreakUI();
        unlockEnding("lose_first");
        showResultBanner(`😢 Your friend guessed your unit (${data.guessedName}) first!`, false);
      } else {
        winStreak++;
        localStorage.setItem("ttd_streak", winStreak.toString());
        updateStreakUI();
        if (winStreak >= 3) unlockEnding("win_streak_3");
        if (winStreak >= 5) unlockEnding("win_streak_5");
        showResultBanner(`🎉 Your friend guessed ${data.guessedName} and missed! You win!`, true);
      }
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initGame);
} else {
  initGame();
}
