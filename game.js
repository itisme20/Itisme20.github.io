// ==========================================
// ULTIMATE TTD GUESS WHO! - game.js (Part 1)
// ==========================================

const UNITS = [
  { id: 1, name: "Cameraman", faction: "Camera", rarity: "Basic", size: "Normal", titan: false, fly: false, icon: "📷" },
  { id: 2, name: "Large Cameraman", faction: "Camera", rarity: "Uncommon", size: "Large", titan: false, fly: false, icon: "📸" },
  { id: 3, name: "Titan Cameraman", faction: "Camera", rarity: "Mythic", size: "Titan", titan: true, fly: true, icon: "🛡️" },
  { id: 4, name: "Upgraded Titan Cameraman", faction: "Camera", rarity: "Godly", size: "Titan", titan: true, fly: true, icon: "🔨" },
  { id: 5, name: "Green Laser Cameraman", faction: "Camera", rarity: "Legendary", size: "Normal", titan: false, fly: false, icon: "🟢" },
  { id: 6, name: "Mafia Boss Cameraman", faction: "Camera", rarity: "Exclusive", size: "Normal", titan: false, fly: false, icon: "🕶️" },
  { id: 7, name: "Cyber Titan Cameraman", faction: "Camera", rarity: "Godly", size: "Titan", titan: true, fly: true, icon: "🤖" },
  { id: 8, name: "Speakerman", faction: "Speaker", rarity: "Basic", size: "Normal", titan: false, fly: false, icon: "🔊" },
  { id: 9, name: "Titan Speakerman", faction: "Speaker", rarity: "Mythic", size: "Titan", titan: true, fly: true, icon: "📢" },
  { id: 10, name: "Axe Upgraded Titan Speakerman", faction: "Speaker", rarity: "Godly", size: "Titan", titan: true, fly: true, icon: "🪓" },
  { id: 11, name: "Physician Speakerman", faction: "Speaker", rarity: "Exclusive", size: "Normal", titan: false, fly: false, icon: "🩺" },
  { id: 12, name: "TV Man", faction: "TV", rarity: "Rare", size: "Normal", titan: false, fly: false, icon: "📺" },
  { id: 13, name: "Large TV Man", faction: "TV", rarity: "Epic", size: "Large", titan: false, fly: false, icon: "🖥️" },
  { id: 14, name: "Titan TV Man", faction: "TV", rarity: "Mythic", size: "Titan", titan: true, fly: false, icon: "🟣" },
  { id: 15, name: "Titan Yeti TV Man", faction: "TV", rarity: "Ultimate", size: "Titan", titan: true, fly: false, icon: "❄️" },
  { id: 16, name: "Santa TV Man", faction: "TV", rarity: "Exclusive", size: "Large", titan: false, fly: false, icon: "🎅" },
  { id: 17, name: "DJ TV Man", faction: "TV", rarity: "Godly", size: "Large", titan: false, fly: true, icon: "🎧" },
  { id: 18, name: "Clockman", faction: "Clock", rarity: "Rare", size: "Normal", titan: false, fly: false, icon: "⏰" },
  { id: 19, name: "Clockwoman", faction: "Clock", rarity: "Exclusive", size: "Normal", titan: false, fly: false, icon: "🕰️" },
  { id: 20, name: "Titan Clockman", faction: "Clock", rarity: "Godly", size: "Titan", titan: true, fly: true, icon: "⏳" },
  { id: 21, name: "Shiny Titan Rewind Clockman", faction: "Clock", rarity: "Ultimate", size: "Titan", titan: true, fly: true, icon: "✨" },
  { id: 22, name: "Drillman", faction: "Drill", rarity: "Rare", size: "Normal", titan: false, fly: false, icon: "🔩" },
  { id: 23, name: "Titan Drillman", faction: "Drill", rarity: "Godly", size: "Titan", titan: true, fly: false, icon: "⚙️" },
  { id: 24, name: "Skibidi Toilet", faction: "Toilet", rarity: "Basic", size: "Normal", titan: false, fly: false, icon: "🚽" },
  { id: 25, name: "G-Man Toilet", faction: "Toilet", rarity: "Godly", size: "Titan", titan: true, fly: true, icon: "👓" },
  { id: 26, name: "Scientist Toilet", faction: "Toilet", rarity: "Mythic", size: "Large", titan: false, fly: false, icon: "🧪" },
  { id: 27, name: "Sinister Titan Clockman", faction: "Clock", rarity: "Ultimate", size: "Titan", titan: true, fly: true, icon: "🌌" },
  { id: 28, name: "Forcefield Cameraman", faction: "Camera", rarity: "Exclusive", size: "Normal", titan: false, fly: false, icon: "🔵" },
  { id: 29, name: "Large Scientist Cameraman", faction: "Camera", rarity: "Legendary", size: "Large", titan: false, fly: false, icon: "🔬" },
  { id: 30, name: "Announcer Cameraman", faction: "Camera", rarity: "Exclusive", size: "Normal", titan: false, fly: false, icon: "🎙️" },
  { id: 31, name: "Sergeant Drillman", faction: "Drill", rarity: "Exclusive", size: "Normal", titan: false, fly: false, icon: "🪖" },
  { id: 32, name: "Upgraded Scientist Clockman", faction: "Clock", rarity: "Godly", size: "Large", titan: false, fly: true, icon: "⌚" },
  { id: 33, name: "Titan Santa TV Man", faction: "TV", rarity: "Godly", size: "Titan", titan: true, fly: true, icon: "🎄" },
  { id: 34, name: "Larry", faction: "TV", rarity: "Exclusive", size: "Normal", titan: false, fly: false, icon: "📺" },
  { id: 35, name: "Jeffrey", faction: "TV", rarity: "Exclusive", size: "Large", titan: false, fly: false, icon: "🖥️" },
  { id: 36, name: "Bartholomew", faction: "TV", rarity: "Godly", size: "Titan", titan: true, fly: true, icon: "⚔️" },
  { id: 37, name: "Terrance", faction: "TV", rarity: "Godly", size: "Large", titan: false, fly: false, icon: "🟣" },
  { id: 38, name: "Plungerman", faction: "Camera", rarity: "Legendary", size: "Normal", titan: false, fly: false, icon: "🪠" },
  { id: 39, name: "Dark Speakerman", faction: "Speaker", rarity: "Legendary", size: "Normal", titan: false, fly: false, icon: "🗡️" },
  { id: 40, name: "Camerawoman", faction: "Camera", rarity: "Epic", size: "Normal", titan: false, fly: false, icon: "🎯" },
  { id: 41, name: "Speakerwoman", faction: "Speaker", rarity: "Epic", size: "Normal", titan: false, fly: false, icon: "🎶" },
  { id: 42, name: "TV Woman", faction: "TV", rarity: "Mythic", size: "Normal", titan: false, fly: true, icon: "🔥" },
  { id: 43, name: "Chief Clockman", faction: "Clock", rarity: "Mythic", size: "Large", titan: false, fly: false, icon: "🎩" },
  { id: 44, name: "Assassin Drillman", faction: "Drill", rarity: "Mythic", size: "Normal", titan: false, fly: false, icon: "🥷" },
  { id: 45, name: "Titan Clover Man", faction: "Clock", rarity: "Ultimate", size: "Titan", titan: true, fly: true, icon: "🍀" },
  { id: 46, name: "Hyper Upgraded Titan Speakerman", faction: "Speaker", rarity: "Ultimate", size: "Titan", titan: true, fly: true, icon: "⚡" },
  { id: 47, name: "Upgraded Titan Drillman", faction: "Drill", rarity: "Ultimate", size: "Titan", titan: true, fly: true, icon: "🌋" },
  { id: 48, name: "Astro Detainer Toilet", faction: "Toilet", rarity: "Godly", size: "Large", titan: false, fly: true, icon: "🛸" },
  { id: 49, name: "Astro Juggernaut Toilet", faction: "Toilet", rarity: "Ultimate", size: "Titan", titan: true, fly: true, icon: "☄️" },
  { id: 50, name: "Golden Future Large Clockman", faction: "Clock", rarity: "Godly", size: "Large", titan: false, fly: true, icon: "👑" },
  { id: 51, name: "Corrupted Cameraman", faction: "Camera", rarity: "Mythic", size: "Normal", titan: false, fly: false, icon: "☣️" },
  { id: 52, name: "Titan Cinema Man", faction: "TV", rarity: "Godly", size: "Titan", titan: true, fly: false, icon: "🎬" },
  { id: 53, name: "Mecha Cameraman", faction: "Camera", rarity: "Exclusive", size: "Large", titan: false, fly: false, icon: "🦾" },
  { id: 54, name: "Laser Cameraman Car", faction: "Camera", rarity: "Rare", size: "Normal", titan: false, fly: false, icon: "🏎️" },
  { id: 55, name: "Spider Speakerman", faction: "Speaker", rarity: "Epic", size: "Large", titan: false, fly: false, icon: "🕷️" },
  { id: 56, name: "Large Speakerman", faction: "Speaker", rarity: "Uncommon", size: "Large", titan: false, fly: false, icon: "🔉" },
  { id: 57, name: "DJ Speakerman", faction: "Speaker", rarity: "Legendary", size: "Normal", titan: false, fly: false, icon: "🎛️" },
  { id: 58, name: "Upgraded Titan TV Man", faction: "TV", rarity: "Godly", size: "Titan", titan: true, fly: true, icon: "🔮" },
  { id: 59, name: "Polycephaly", faction: "TV", rarity: "Legendary", size: "Large", titan: false, fly: false, icon: "📡" },
  { id: 60, name: "Future Large Clockman", faction: "Clock", rarity: "Mythic", size: "Large", titan: false, fly: true, icon: "🧭" },
  { id: 61, name: "Guardian Clockman", faction: "Clock", rarity: "Legendary", size: "Normal", titan: false, fly: false, icon: "🛡️" },
  { id: 62, name: "Dragon Drillman", faction: "Drill", rarity: "Godly", size: "Titan", titan: true, fly: true, icon: "🐉" },
  { id: 63, name: "Large Drillman", faction: "Drill", rarity: "Epic", size: "Large", titan: false, fly: false, icon: "🛠️" },
  { id: 64, name: "Titan Present Man", faction: "Toilet", rarity: "Godly", size: "Titan", titan: true, fly: false, icon: "🎁" },
  { id: 65, name: "Dual Blade Skibidi Toilet", faction: "Toilet", rarity: "Rare", size: "Normal", titan: false, fly: false, icon: "⚔️" },
  { id: 66, name: "Astro Mothership Toilet", faction: "Toilet", rarity: "Ultimate", size: "Titan", titan: true, fly: true, icon: "👾" },
  { id: 67, name: "Chef TV Man", faction: "TV", rarity: "Exclusive", size: "Large", titan: false, fly: false, icon: "🍕" }
];

const ENDINGS = [
  { id: "win_first", title: "1. Rookie Detective", desc: "Win your very first game.", secret: false },
  { id: "lose_first", title: "2. Wrong Unit!", desc: "Lose a round by guessing the wrong unit or running out of time.", secret: false },
  { id: "win_streak_3", title: "3. Unstoppable Streak", desc: "Win 3 games in a row.", secret: false },
  { id: "win_streak_5", title: "4. 🔥 Grandmaster Streak", desc: "Win 5 games in a row without losing!", secret: false },
  { id: "win_extreme", title: "5. Extreme Survivor", desc: "Win a match in 50-Card Extreme Mode.", secret: false },
  { id: "win_fastplay", title: "6. Lightning Detective", desc: "Beat Fast Play mode before the 1m 30s timer runs out!", secret: false },
  { id: "win_online", title: "7. Plaza Champion", desc: "Win an online multiplayer match against a friend.", secret: false },
  { id: "win_impossible", title: "8. 💀 Patience of Steel", desc: "Wait 1 minute in 'You Literally Can't Beat This' (Unlocks 5 Bots vs. You!).", secret: true },
  { id: "win_troll_5min", title: "9. 🃏 Ultimate Troll", desc: "Wait 5 minutes in 'You Literally Can't Beat This' (Unlocks TROLL TROLL TROLL theme!).", secret: true },
  { id: "win_lifetime_patience", title: "10. 👑 Best Patience of a Lifetime", desc: "Wait 10 minutes in 'You Literally Can't Beat This' (Unlocks Host Admin Troll Panel!).", secret: true },
  { id: "secret_mirror", title: "11. Mirror Match", desc: "Win when your secret unit and enemy's secret unit match!", secret: true },
  { id: "secret_psychic", title: "12. Psychic Speedrun", desc: "Guess the secret unit without eliminating any cards first.", secret: true },
  { id: "secret_sinister", title: "13. Sinister Timeline", desc: "Win while Sinister Titan Clockman is your secret unit.", secret: true },
  { id: "secret_toilet", title: "14. Skibidi Victory", desc: "Win using any Toilet faction unit.", secret: true },
  { id: "secret_pizza", title: "15. 🍕 Chef's Pizza Party", desc: "Spam Chef TV Man's 🍕 emoji 10 times (Unlocks Pizza Rain Admin Command!).", secret: true },
  { id: "secret_master", title: "16. Ultimate Collector", desc: "Unlock all 15 other endings and achievements!", secret: true }
];

const SECRET_ADMIN_COMMANDS = [
  { id: "cmd_pizza_rain", req: "secret_pizza", label: "🍕 Admin Cmd: It's Raining Pizzas!", lockedLabel: "🔒 Locked Secret Command (Unlock 🍕 Chef's Pizza Party)" }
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
let gameMode = "standard", activeRoster = [], eliminatedIds = new Set(), mySecretUnit = null, enemySecretUnit = null, gameOver = false;
let winStreak = parseInt(localStorage.getItem("ttd_streak") || "0", 10);
let unlockedEndings = new Set(JSON.parse(localStorage.getItem("ttd_endings") || "[]"));
let currentBg = localStorage.getItem("ttd_bg") || "bg-default";
let pizzaTapCount = 0, roundTimerInterval = null, roundTimeLeft = 90, secret1m = null, secret5m = null, secret10m = null;
let fiveBotsInterval = null, fiveBotsQuestionsAsked = 0, overtimeTimeout = null, overtimeInterval = null;
let peer = null, conn = null, currentRoomCode = "", isOnlineHost = false, audioCtx = null;
// ==========================================
// NAVIGATION, ROUNDS & OVERTIME (Part 2)
// ==========================================
function getRandomRoster(count) {
  return [...UNITS].sort(() => Math.random() - 0.5).slice(0, count);
}

function ensurePeerJS(callback, onStatus) {
  if (typeof window.Peer !== "undefined") {
    callback();
    return;
  }
  if (onStatus) onStatus("Connecting to game server...");
  const s = document.createElement("script");
  s.src = "https://jsdelivr.net";
  s.onload = () => {
    if (typeof window.Peer !== "undefined") callback();
    else if (onStatus) onStatus("Server error. Tap again!");
  };
  s.onerror = () => {
    if (onStatus) onStatus("Could not connect to server. Check internet!");
  };
  document.head.appendChild(s);
}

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

function setActiveScreen(id) {
  ["home-screen", "host-screen", "game-screen"].forEach(s => {
    const el = document.getElementById(s);
    if (el) el.style.display = s === id ? "block" : "none";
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
  const st = document.getElementById("streak-display");
  if (st) st.textContent = "🔥 Win Streak: " + winStreak;
  const fb = document.getElementById("btn-start-fivebots");
  if (fb) {
    const ok = unlockedEndings.has("win_impossible");
    fb.disabled = !ok;
    fb.textContent = ok ? "🤖 5 Bots vs. You" : "🔒 ??? Secret Mode";
  }
  renderEndings();
  renderBackgroundSelector();
  renderSecretAdminCommands();
}

function showHostScreen() {
  stopAllTimers();
  isOnlineHost = true;
  setActiveScreen("host-screen");
  const badge = document.getElementById("host-admin-badge");
  if (badge) badge.style.display = unlockedEndings.has("win_lifetime_patience") ? "block" : "none";
  initOnlinePeer();
}

function showGameScreen(title) {
  setActiveScreen("game-screen");
  const lbl = document.getElementById("active-mode-label");
  if (lbl) lbl.textContent = title;
  renderSecretAdminCommands();
}

function renderSecretAdminCommands() {
  const hc = document.getElementById("home-secret-cmds");
  const gc = document.getElementById("game-secret-cmds");
  const gp = document.getElementById("game-secret-cmd-panel");
  const hasAny = SECRET_ADMIN_COMMANDS.some(c => unlockedEndings.has(c.req));
  if (gp) gp.style.display = (hasAny && gameMode !== "impossible") ? "block" : "none";

  [hc, gc].forEach(box => {
    if (!box) return;
    box.innerHTML = "";
    SECRET_ADMIN_COMMANDS.forEach(cmd => {
      const ok = unlockedEndings.has(cmd.req);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "secret-cmd-btn";
      btn.disabled = !ok;
      btn.textContent = ok ? cmd.label : cmd.lockedLabel;
      if (ok) {
        btn.addEventListener("click", () => {
          triggerPizzaParty();
          if (gameMode === "online" && conn && conn.open) {
            conn.send({ type: "ADMIN_TROLL", action: "PIZZA_PARTY" });
          }
        });
      }
      box.appendChild(btn);
    });
  });
}

function launchSoloMode(mode, title) {
  gameMode = mode;
  isOnlineHost = false;
  playTone(540, "sine", 0.08);
  showGameScreen(title);
  startNewRound();
}

function startNewRound() {
  gameOver = false;
  eliminatedIds.clear();
  stopAllTimers();
  document.body.classList.remove("upside-down");
  const sb = document.getElementById("secret-unit-bar");
  const cp = document.getElementById("chat-panel");
  const rb = document.getElementById("btn-restart");
  const ap = document.getElementById("admin-troll-panel");
  const fc = document.getElementById("fast-clear-bar");

  if (ap) ap.style.display = (gameMode === "online" && isOnlineHost && unlockedEndings.has("win_lifetime_patience")) ? "block" : "none";
  if (fc) fc.style.display = gameMode === "impossible" ? "none" : "block";
  renderSecretAdminCommands();

  if (gameMode === "impossible") {
    activeRoster = [];
    mySecretUnit = null;
    enemySecretUnit = null;
    if (sb) sb.style.display = "none";
    if (cp) cp.style.display = "none";
    if (rb) rb.style.display = "none";
    renderBoard();
    startSecretImpossibleWaits();
    return;
  }

  if (sb) sb.style.display = "block";
  if (cp) cp.style.display = "block";
  if (rb) rb.style.display = "inline-block";

  activeRoster = getRandomRoster(gameMode === "extreme" ? 50 : 24);
  mySecretUnit = activeRoster[Math.floor(Math.random() * activeRoster.length)];
  enemySecretUnit = activeRoster[Math.floor(Math.random() * activeRoster.length)];

  const ms = document.getElementById("my-secret");
  if (ms) ms.textContent = mySecretUnit.icon + " " + mySecretUnit.name + " (" + mySecretUnit.faction + " • " + mySecretUnit.rarity + " • " + mySecretUnit.size + ")";

  renderBoard();
  const log = document.getElementById("chat-log");
  if (log) log.innerHTML = "";
  startOvertimeEvents();

  if (gameMode === "fast") {
    startFastTimer();
    addChatMessage("System", "⚡ FAST PLAY STARTED! Use the Quick-Clear buttons below chat to eliminate whole groups in 1 tap!");
  } else if (gameMode === "fivebots") {
    startFiveBotsSwarm();
    addChatMessage("System", "🤖 5 BOTS VS. YOU! All 5 bots are hunting your unit at once!");
  } else if (gameMode === "online") {
    if (conn && conn.open) {
      conn.send({ type: "NEW_ROUND", secret: mySecretUnit });
      addChatMessage("System", "Online round synced with your friend!");
    } else {
      addChatMessage("System", "Waiting for friend to connect...");
    }
  } else {
    addChatMessage("System", (gameMode === "extreme" ? "50-Card Extreme" : "Standard Solo (Shuffled 24 of 67)") + " Started!");
  }
}

function startOvertimeEvents() {
  if (gameMode === "impossible" || gameMode === "fast") return;
  overtimeTimeout = setTimeout(() => {
    if (gameOver || gameMode === "impossible") return;
    runOvertimeEvent();
    overtimeInterval = setInterval(() => { if (!gameOver) runOvertimeEvent(); }, 60000);
  }, 300000);
}

function runOvertimeEvent() {
  if (!activeRoster.length) return;
  const roll = Math.floor(Math.random() * 4);
  if (roll === 0 || roll === 2) {
    activeRoster.sort(() => Math.random() - 0.5);
    renderBoard();
    playTone(520, "triangle", 0.14);
    addChatMessage("🌀 RANDOM EVENT (5+ Min)", "Board Shuffle! Your cards moved into brand-new random slots (none deleted)!");
  } else if (roll === 1) {
    activeRoster.reverse();
    renderBoard();
    playTone(440, "sine", 0.14);
    addChatMessage("⏳ RANDOM EVENT (5+ Min)", "Time Rewind! Your board flipped into reverse order!");
  } else if (enemySecretUnit) {
    const hint = Math.random() < 0.5
      ? ("Your target unit " + (enemySecretUnit.fly ? "CAN fly" : "is a GROUND unit") + "!")
      : ("Your target unit " + (enemySecretUnit.titan ? "IS a Titan" : "is NOT a Titan") + "!");
    playTone(740, "sine", 0.14);
    addChatMessage("🎲 RANDOM EVENT (5+ Min)", "Overtime Bonus Clue: " + hint);
  }
}
// ==========================================
// TIMERS, PIZZA PARTY & BOARD (Part 3)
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
    if ((rule === "titan" && u.titan) || (rule === "nontitan" && !u.titan) ||
        (rule === "fly" && u.fly) || (rule === "ground" && !u.fly) ||
        (rule === "godlyult" && (u.rarity === "Godly" || u.rarity === "Ultimate")) ||
        u.faction === rule) eliminatedIds.add(u.id);
  });
  playTone(340, "triangle", 0.1);
  renderBoard();
}

function startFastTimer() {
  const te = document.getElementById("timer-display");
  roundTimeLeft = 90;
  if (te) {
    te.style.display = "block";
    te.style.color = "#facc15";
    te.textContent = "⚡ Time Left: 1:30";
  }
  roundTimerInterval = setInterval(() => {
    if (gameOver) { stopAllTimers(); return; }
    roundTimeLeft--;
    const m = Math.floor(roundTimeLeft / 60), s = roundTimeLeft % 60;
    if (te) {
      te.textContent = "⚡ Time Left: " + m + ":" + (s < 10 ? "0" : "") + s;
      if (roundTimeLeft <= 15) {
        te.style.color = "#ef4444";
        playTone(440, "sine", 0.05);
      }
    }
    if (roundTimeLeft <= 0) {
      stopAllTimers();
      gameOver = true;
      winStreak = 0;
      localStorage.setItem("ttd_streak", "0");
      unlockEnding("lose_first");
      playTone(180, "sawtooth", 0.35);
      addChatMessage("DEFEAT", "⏰ TIME'S UP! The secret unit was " + enemySecretUnit.name + ".");
    }
  }, 1000);
}

function showImpossibleNotice(icon, heading, bodyText, borderColor, bgColor) {
  const board = document.getElementById("board");
  if (!board) return;
  board.innerHTML = "";
  const box = document.createElement("div");
  box.style.gridColumn = "1 / -1";
  box.style.marginTop = "30px";
  box.style.padding = "22px";
  box.style.borderRadius = "14px";
  box.style.background = bgColor;
  box.style.border = "2px solid " + borderColor;
  const ic = document.createElement("div");
  ic.style.fontSize = "2.2rem";
  ic.textContent = icon;
  const h = document.createElement("h3");
  h.style.margin = "8px 0";
  h.textContent = heading;
  const p = document.createElement("p");
  p.style.margin = "0";
  p.textContent = bodyText;
  box.append(ic, h, p);
  board.appendChild(box);
}

function startSecretImpossibleWaits() {
  secret1m = setTimeout(() => {
    if (gameMode !== "impossible") return;
    playTone(587, "sine", 0.14);
    setTimeout(() => playTone(880, "sine", 0.3), 140);
    unlockEnding("win_impossible");
    showImpossibleNotice("🏆", "Secret Unlocked: 💀 Patience of Steel", "You unlocked 5 Bots vs. You mode! (Keep staying here if you dare...)", "#22c55e", "rgba(34,197,94,0.2)");
  }, 60000);
  secret5m = setTimeout(() => {
    if (gameMode !== "impossible") return;
    playTone(622, "sine", 0.15);
    setTimeout(() => playTone(932, "sine", 0.3), 150);
    unlockEnding("win_troll_5min");
    applyBackground("bg-troll");
    showImpossibleNotice("🃏", "Secret Unlocked: 🃏 Ultimate Troll", "You unlocked the TROLL TROLL TROLL background! (5 more minutes to go...)", "#facc15", "rgba(234,179,8,0.22)");
  }, 300000);
  secret10m = setTimeout(() => {
    if (gameMode !== "impossible") return;
    playTone(659, "sine", 0.15);
    setTimeout(() => playTone(987, "sine", 0.35), 160);
    unlockEnding("win_lifetime_patience");
    showImpossibleNotice("👑", "You Literally Have the Best Patience of a Lifetime!", "You unlocked the Secret Host Admin Troll Panel! Tap Home Menu to use it.", "#c084fc", "rgba(168,85,247,0.25)");
  }, 600000);
}

function startFiveBotsSwarm() {
  fiveBotsQuestionsAsked = 0;
  fiveBotsInterval = setInterval(() => {
    if (gameOver || gameMode !== "fivebots") { stopAllTimers(); return; }
    const bName = FIVE_BOT_NAMES[fiveBotsQuestionsAsked % FIVE_BOT_NAMES.length];
    const bQ = BOT_QUESTIONS[Math.floor(Math.random() * BOT_QUESTIONS.length)];
    fiveBotsQuestionsAsked++;
    addChatMessage(bName, '"' + bQ.q + '" -> (' + (bQ.check(mySecretUnit) ? "YES" : "NO") + ")");
    if (fiveBotsQuestionsAsked >= 10) {
      stopAllTimers();
      gameOver = true;
      winStreak = 0;
      localStorage.setItem("ttd_streak", "0");
      unlockEnding("lose_first");
      playTone(200, "sawtooth", 0.3);
      addChatMessage("DEFEAT", "🤖 THE 5 BOTS OUTSMARTED YOU! Your unit was " + mySecretUnit.name + " and theirs was " + enemySecretUnit.name + ".");
    }
  }, 6000);
}

function stopAllTimers() {
  [roundTimerInterval, fiveBotsInterval, overtimeInterval].forEach(t => { if (t) clearInterval(t); });
  [secret1m, secret5m, secret10m, overtimeTimeout].forEach(t => { if (t) clearTimeout(t); });
  roundTimerInterval = fiveBotsInterval = overtimeInterval = secret1m = secret5m = secret10m = overtimeTimeout = null;
  const te = document.getElementById("timer-display");
  if (te && gameMode !== "fast") te.style.display = "none";
}

function registerPizzaTap() {
  pizzaTapCount++;
  playTone(580 + pizzaTapCount * 35, "sine", 0.08);
  if (pizzaTapCount >= 10) {
    pizzaTapCount = 0;
    triggerPizzaParty();
  }
}

function triggerPizzaParty() {
  unlockEnding("secret_pizza");
  renderSecretAdminCommands();
  addChatMessage("🍕 CHEF TV MAN", "IT'S RAINING PIZZAS! FROM OUT OF THE SKY! PIZZAS! NO NEED TO ASK WHY!");
  try {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const song = new SpeechSynthesisUtterance("It's raining pizzas! From out of the sky! Pizzas! No need to ask why! It's raining pizzas!");
      song.pitch = 1.25;
      song.rate = 1.05;
      window.speechSynthesis.speak(song);
    }
  } catch (e) {}
  [523, 659, 784, 1046, 784, 659, 587, 784, 987, 784, 659, 523].forEach((n, i) => setTimeout(() => playTone(n, "triangle", 0.18), i * 240));
  for (let i = 0; i < 40; i++) {
    setTimeout(() => {
      const s = document.createElement("div");
      s.textContent = "🍕";
      s.style.position = "fixed";
      s.style.top = "-50px";
      s.style.left = (Math.random() * 95) + "vw";
      s.style.fontSize = "2.6rem";
      s.style.zIndex = "9998";
      s.style.pointerEvents = "none";
      s.style.animation = "pizzaFall 2.8s linear forwards";
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 3000);
    }, i * 160);
  }
}

function renderBoard() {
  const board = document.getElementById("board");
  if (!board) return;
  board.innerHTML = "";
  if (gameMode === "impossible") return;
  activeRoster.forEach(u => {
    const card = document.createElement("div");
    card.className = "card" + (eliminatedIds.has(u.id) ? " eliminated" : "");
    const ic = document.createElement("div");
    ic.style.fontSize = "2rem";
    ic.textContent = u.icon;
    if (u.icon === "🍕") ic.addEventListener("click", e => { e.stopPropagation(); registerPizzaTap(); });
    const nm = document.createElement("div");
    nm.style.fontWeight = "700";
    nm.style.fontSize = "0.85rem";
    nm.style.margin = "4px 0";
    nm.textContent = u.name;
    const d1 = document.createElement("div");
    d1.style.fontSize = "0.72rem";
    d1.style.opacity = "0.85";
    d1.textContent = u.faction + " • " + u.rarity;
    const d2 = document.createElement("div");
    d2.style.fontSize = "0.7rem";
    d2.style.opacity = "0.75";
    d2.textContent = u.size + " • " + (u.fly ? "Flies" : "Ground");
    const gb = document.createElement("button");
    gb.type = "button";
    gb.textContent = "Guess!";
    gb.style.marginTop = "6px";
    gb.style.padding = "5px 12px";
    gb.style.fontSize = "0.78rem";
    gb.style.borderRadius = "6px";
    gb.style.border = "none";
    gb.style.background = "#eab308";
    gb.style.color = "#0f172a";
    gb.style.fontWeight = "bold";
    gb.addEventListener("click", e => { e.stopPropagation(); makeFinalGuess(u.id); });
    card.append(ic, nm, d1, d2, gb);
    card.addEventListener("click", () => {
      if (gameOver) return;
      if (eliminatedIds.has(u.id)) {
        eliminatedIds.delete(u.id);
        playTone(520, "sine", 0.08);
      } else {
        eliminatedIds.add(u.id);
        playTone(300, "triangle", 0.08);
      }
      renderBoard();
    });
    board.appendChild(card);
  });
}
// ==========================================
// GUESSING, ENDINGS & TROLLS (Part 4A)
// ==========================================
function makeFinalGuess(unitId) {
  if (gameOver || gameMode === "impossible") return;
  const guessed = activeRoster.find(u => u.id === unitId);
  if (!guessed || !enemySecretUnit) return;
  if (gameMode === "online" && (!conn || !conn.open)) {
    addChatMessage("System", "Connect to a friend first!");
    return;
  }
  gameOver = true;
  stopAllTimers();
  const won = guessed.id === enemySecretUnit.id;
  if (gameMode === "online" && conn && conn.open) {
    conn.send({ type: "OPPONENT_GUESSED", won: won, guessedName: guessed.name });
  }
  if (won) {
    playTone(587, "sine", 0.12);
    setTimeout(() => playTone(880, "sine", 0.25), 120);
    winStreak = winStreak + 1;
    localStorage.setItem("ttd_streak", String(winStreak));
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
    addChatMessage("VICTORY", "🎉 YOU WIN! The secret unit was " + enemySecretUnit.name + "! (Streak: " + winStreak + ")");
  } else {
    playTone(220, "sawtooth", 0.25);
    winStreak = 0;
    localStorage.setItem("ttd_streak", "0");
    unlockEnding("lose_first");
    addChatMessage("DEFEAT", "❌ YOU LOSE! You guessed " + guessed.name + ", but it was " + enemySecretUnit.name + ".");
  }
}

function unlockEnding(id) {
  if (!unlockedEndings.has(id)) {
    unlockedEndings.add(id);
    if (unlockedEndings.size >= 15 && !unlockedEndings.has("secret_master")) {
      unlockedEndings.add("secret_master");
    }
    localStorage.setItem("ttd_endings", JSON.stringify([...unlockedEndings]));
    renderEndings();
    renderBackgroundSelector();
    renderSecretAdminCommands();
    const found = ENDINGS.find(e => e.id === id);
    if (found) addChatMessage("🏆 UNLOCKED", found.title + " — " + found.desc);
  }
}

function renderEndings() {
  const list = document.getElementById("endings-list");
  if (!list) return;
  list.innerHTML = "";
  ENDINGS.forEach(e => {
    const ok = unlockedEndings.has(e.id);
    const row = document.createElement("div");
    row.style.padding = "6px 10px";
    row.style.margin = "4px 0";
    row.style.borderRadius = "8px";
    row.style.background = ok ? "rgba(34,197,94,0.2)" : "rgba(148,163,184,0.1)";
    row.style.border = ok ? "1px solid #22c55e" : "none";
    row.style.opacity = ok ? "1" : "0.65";
    const b = document.createElement("strong");
    b.textContent = ok ? ("✅ " + e.title) : ("🔒 " + (e.secret ? "Secret Ending ???" : e.title));
    const desc = ok ? e.desc : (e.secret ? "Keep playing to discover how to unlock this secret ending!" : e.desc);
    row.appendChild(b);
    row.appendChild(document.createTextNode(": " + desc));
    list.appendChild(row);
  });
}

function sendAdminTroll(action, msg) {
  if (!conn || !conn.open) return;
  conn.send({ type: "ADMIN_TROLL", action: action });
  playTone(760, "sine", 0.08);
  const fb = document.getElementById("admin-feedback");
  if (fb) fb.textContent = msg;
}

function executeIncomingTroll(action) {
  if (action === "PIZZA_PARTY") {
    triggerPizzaParty();
  } else if (action === "JUMPSCARE") {
    const ov = document.getElementById("jumpscare-overlay");
    playTone(130, "sawtooth", 0.6);
    setTimeout(() => playTone(95, "square", 0.6), 150);
    if (ov) {
      ov.style.display = "flex";
      setTimeout(() => { ov.style.display = "none"; }, 1600);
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
    setTimeout(() => addChatMessage("System", "😂 JUST KIDDING! Keep playing!"), 2800);
  } else if (action === "FREEZE") {
    const fz = document.getElementById("freeze-overlay");
    playTone(150, "sawtooth", 0.35);
    if (fz) {
      fz.style.display = "flex";
      setTimeout(() => { fz.style.display = "none"; }, 5000);
    }
  } else if (action === "UPSIDE_DOWN") {
    document.body.classList.add("upside-down");
    playTone(250, "triangle", 0.25);
    setTimeout(() => document.body.classList.remove("upside-down"), 6000);
  } else if (action === "BROADCAST") {
    playTone(880, "square", 0.2);
    addChatMessage("🚨 [SYSTEM ADMIN]", "WARNING: Your secret unit has been hacked and is about to self-destruct!");
  } else if (action === "DISCO") {
    const saved = currentBg;
    let c = 0;
    const d = setInterval(() => {
      document.body.className = BACKGROUNDS[Math.floor(Math.random() * 14)].id;
      playTone(400 + c * 40, "sine", 0.06);
      c = c + 1;
      if (c >= 14) {
        clearInterval(d);
        document.body.className = saved;
      }
    }, 350);
  }
}
// ==========================================
// CHAT, MULTIPLAYER & INIT (Part 4B)
// ==========================================
function askBotQuestion(idx) {
  if (gameOver || gameMode === "online" || gameMode === "impossible") return;
  const item = BOT_QUESTIONS[idx];
  if (!item) return;
  addChatMessage("You", item.q);
  const ans = item.check(enemySecretUnit) ? "YES ✅" : "NO ❌";
  const resp = gameMode === "fivebots"
    ? FIVE_BOT_NAMES[Math.floor(Math.random() * FIVE_BOT_NAMES.length)]
    : "TTD Bot";
  setTimeout(() => {
    playTone(ans.includes("YES") ? 660 : 340, "sine", 0.1);
    addChatMessage(resp, ans);
    if (gameMode !== "fast" && gameMode !== "fivebots") {
      const bq = BOT_QUESTIONS[Math.floor(Math.random() * BOT_QUESTIONS.length)];
      addChatMessage("TTD Bot", 'My turn: "' + bq.q + '" -> (' + (bq.check(mySecretUnit) ? "YES" : "NO") + ")");
    }
  }, 200);
}

function sendChatText() {
  const inp = document.getElementById("chat-input");
  if (!inp || !inp.value.trim()) return;
  const txt = inp.value.trim();
  inp.value = "";
  addChatMessage("You", txt);
  if (txt.includes("🍕")) registerPizzaTap();
  if (gameMode === "online" && conn && conn.open) {
    conn.send({ type: "CHAT", text: txt });
  } else if (gameMode !== "online") {
    const l = txt.toLowerCase();
    let r = "Ask about Faction (Camera, Speaker, TV, Clock, Drill, Toilet), Titan, Size, or Flying!";
    if (l.includes("titan")) r = enemySecretUnit.titan ? "YES ✅" : "NO ❌";
    else if (l.includes("fly")) r = enemySecretUnit.fly ? "YES ✅" : "NO ❌";
    else if (l.includes("camera")) r = enemySecretUnit.faction === "Camera" ? "YES ✅" : "NO ❌";
    else if (l.includes("speaker")) r = enemySecretUnit.faction === "Speaker" ? "YES ✅" : "NO ❌";
    else if (l.includes("tv")) r = enemySecretUnit.faction === "TV" ? "YES ✅" : "NO ❌";
    else if (l.includes("clock")) r = enemySecretUnit.faction === "Clock" ? "YES ✅" : "NO ❌";
    else if (l.includes("drill")) r = enemySecretUnit.faction === "Drill" ? "YES ✅" : "NO ❌";
    else if (l.includes("toilet")) r = enemySecretUnit.faction === "Toilet" ? "YES ✅" : "NO ❌";
    else if (l.includes("godly")) r = enemySecretUnit.rarity === "Godly" ? "YES ✅" : "NO ❌";
    else if (l.includes("ultimate")) r = enemySecretUnit.rarity === "Ultimate" ? "YES ✅" : "NO ❌";
    else if (l.includes("large")) r = enemySecretUnit.size === "Large" ? "YES ✅" : "NO ❌";
    else if (l.includes("normal")) r = enemySecretUnit.size === "Normal" ? "YES ✅" : "NO ❌";
    const resp = gameMode === "fivebots"
      ? FIVE_BOT_NAMES[Math.floor(Math.random() * FIVE_BOT_NAMES.length)]
      : "TTD Bot";
    setTimeout(() => addChatMessage(resp, r), 200);
  }
}

function addChatMessage(sender, text) {
  const log = document.getElementById("chat-log");
  if (!log) return;
  const d = document.createElement("div");
  d.style.margin = "4px 0";
  const b = document.createElement("strong");
  b.textContent = sender + ": ";
  d.appendChild(b);
  d.appendChild(document.createTextNode(text));
  log.appendChild(d);
  log.scrollTop = log.scrollHeight;
}

function applyBackground(bg) {
  document.body.className = bg;
  currentBg = bg;
  localStorage.setItem("ttd_bg", bg);
}

function renderBackgroundSelector() {
  const box = document.getElementById("bg-selector");
  if (!box) return;
  box.innerHTML = "";
  BACKGROUNDS.forEach(bg => {
    const ok = !bg.req || unlockedEndings.has(bg.req);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.disabled = !ok;
    btn.textContent = ok ? bg.label : "🔒 Locked Theme";
    btn.style.margin = "3px";
    btn.style.padding = "6px 10px";
    btn.style.borderRadius = "6px";
    btn.style.opacity = ok ? "1" : "0.4";
    if (ok) {
      btn.addEventListener("click", () => {
        playTone(620, "sine", 0.06);
        applyBackground(bg.id);
      });
    }
    box.appendChild(btn);
  });
}

function initOnlinePeer() {
  gameMode = "online";
  playTone(540, "sine", 0.08);
  const cd = document.getElementById("my-room-code");
  const hs = document.getElementById("host-status");
  if (cd) cd.textContent = "----";
  if (hs) hs.textContent = "Generating 4-digit room code...";
  ensurePeerJS(() => {
    enemySecretUnit = null;
    const code = String(Math.floor(1000 + Math.random() * 9000));
    if (peer) peer.destroy();
    peer = new window.Peer(code);
    peer.on("open", id => {
      currentRoomCode = id;
      if (cd) cd.textContent = id;
      if (hs) hs.textContent = "Waiting for your friend to enter this code and join...";
    });
    peer.on("connection", c => {
      conn = c;
      setupConnectionHandlers();
    });
    peer.on("error", err => {
      if (err.type === "unavailable-id") initOnlinePeer();
      else if (hs) hs.textContent = "Notice: " + err.type + ". Tap Generate New Code!";
    });
  }, m => { if (hs) hs.textContent = m; });
}

function joinOnlinePeer() {
  const inp = document.getElementById("join-code-input");
  const ls = document.getElementById("lobby-status");
  const code = inp ? inp.value.replace(/\D/g, "").trim() : "";
  if (code.length !== 4) {
    if (ls) ls.textContent = "Enter your friend's 4-digit number code first!";
    return;
  }
  gameMode = "online";
  playTone(540, "sine", 0.08);
  if (ls) ls.textContent = "Connecting to friend...";
  ensurePeerJS(() => {
    enemySecretUnit = null;
    if (peer) peer.destroy();
    peer = new window.Peer();
    peer.on("open", () => {
      if (ls) ls.textContent = "Joining room " + code + "...";
      conn = peer.connect(code);
      setupConnectionHandlers();
    });
  }, m => { if (ls) ls.textContent = m; });
}

function setupConnectionHandlers() {
  conn.on("open", () => {
    showGameScreen("🌐 Online Friend Match");
    const sb = document.getElementById("secret-unit-bar");
    const cp = document.getElementById("chat-panel");
    const rb = document.getElementById("btn-restart");
    const ap = document.getElementById("admin-troll-panel");
    const fc = document.getElementById("fast-clear-bar");
    if (sb) sb.style.display = "block";
    if (cp) cp.style.display = "block";
    if (rb) rb.style.display = "inline-block";
    if (fc) fc.style.display = "block";
    if (ap) ap.style.display = (isOnlineHost && unlockedEndings.has("win_lifetime_patience")) ? "block" : "none";
    renderSecretAdminCommands();
    activeRoster = getRandomRoster(24);
    eliminatedIds.clear();
    mySecretUnit = activeRoster[Math.floor(Math.random() * activeRoster.length)];
    const ms = document.getElementById("my-secret");
    if (ms) ms.textContent = mySecretUnit.icon + " " + mySecretUnit.name + " (" + mySecretUnit.faction + " • " + mySecretUnit.rarity + " • " + mySecretUnit.size + ")";
    renderBoard();
    const log = document.getElementById("chat-log");
    if (log) log.innerHTML = "";
    addChatMessage("System", "Connected to friend! Syncing secret units...");
    conn.send({ type: "SYNC_SECRET", secret: mySecretUnit });
    startOvertimeEvents();
  });
  conn.on("data", data => {
    if (data.type === "SYNC_SECRET" || data.type === "NEW_ROUND") {
      enemySecretUnit = data.secret;
      gameOver = false;
      addChatMessage("System", "Opponent is ready! Ask YES/NO questions in chat.");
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
        unlockEnding("lose_first");
        addChatMessage("DEFEAT", "😢 Your friend guessed your unit (" + data.guessedName + ") first!");
      } else {
        winStreak = winStreak + 1;
        localStorage.setItem("ttd_streak", String(winStreak));
        if (winStreak >= 3) unlockEnding("win_streak_3");
        if (winStreak >= 5) unlockEnding("win_streak_5");
        addChatMessage("VICTORY", "🎉 Your friend guessed " + data.guessedName + " and missed! You win!");
      }
    }
  });
}

function initGame() {
  const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener("click", fn); };
  bind("btn-start-standard", () => launchSoloMode("standard", "👤 Solo Standard (24)"));
  bind("btn-start-extreme", () => launchSoloMode("extreme", "🔥 50-Card Extreme"));
  bind("btn-start-fast", () => launchSoloMode("fast", "⚡ Fast Play (1m 30s)"));
  bind("btn-start-impossible", () => launchSoloMode("impossible", "💀 You Literally Can't Beat This"));
  bind("btn-start-fivebots", () => launchSoloMode("fivebots", "🤖 5 Bots vs. You"));
  bind("btn-open-host", showHostScreen);
  bind("btn-host-back", showHomeScreen);
  bind("btn-new-code", initOnlinePeer);
  bind("btn-copy-code", () => {
    if (currentRoomCode && navigator.clipboard) navigator.clipboard.writeText(currentRoomCode).catch(() => {});
    playTone(720, "sine", 0.08);
  });
  bind("btn-join-room", () => { isOnlineHost = false; joinOnlinePeer(); });
  bind("btn-back-home", showHomeScreen);
  bind("btn-restart", startNewRound);
  bind("btn-send-chat", sendChatText);
  bind("btn-yes", () => {
    addChatMessage("You", "YES ✅");
    if (gameMode === "online" && conn && conn.open) conn.send({ type: "CHAT", text: "YES ✅" });
  });
  bind("btn-no", () => {
    addChatMessage("You", "NO ❌");
    if (gameMode === "online" && conn && conn.open) conn.send({ type: "CHAT", text: "NO ❌" });
  });
  bind("btn-troll-jumpscare", () => sendAdminTroll("JUMPSCARE", "👻 Sent Jumpscare!"));
  bind("btn-troll-scramble", () => sendAdminTroll("SCRAMBLE", "🔀 Scrambled board!"));
  bind("btn-troll-flip", () => sendAdminTroll("FLIP_RANDOM", "🔄 Flipped cards!"));
  bind("btn-troll-peek", () => {
    const fb = document.getElementById("admin-feedback");
    if (fb && enemySecretUnit) fb.textContent = "👀 PEEK: " + enemySecretUnit.icon + " " + enemySecretUnit.name;
  });
  bind("btn-troll-fakelose", () => sendAdminTroll("FAKE_LOSE", "👾 Sent Fake Lose!"));
  bind("btn-troll-freeze", () => sendAdminTroll("FREEZE", "🧊 Froze friend for 5s!"));
  bind("btn-troll-upside", () => sendAdminTroll("UPSIDE_DOWN", "🙃 Flipped screen upside down!"));
  bind("btn-troll-broadcast", () => sendAdminTroll("BROADCAST", "📢 Sent Fake Alert!"));
  bind("btn-troll-disco", () => sendAdminTroll("DISCO", "🌈 Triggered Disco Flash!"));
  document.querySelectorAll(".clear-btn").forEach(b => b.addEventListener("click", () => handleFastClear(b.getAttribute("data-clear"))));
  document.querySelectorAll(".bot-q-btn").forEach(b => b.addEventListener("click", () => askBotQuestion(parseInt(b.getAttribute("data-q"), 10))));
  const ci = document.getElementById("chat-input");
  if (ci) ci.addEventListener("keydown", e => { if (e.key === "Enter") sendChatText(); });
  applyBackground(currentBg);
  showHomeScreen();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initGame);
else initGame();
