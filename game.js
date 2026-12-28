// ===== ULTIMATE TTD GUESS WHO - PART 1: ROSTER & DATA =====
const UNITS = [
  { id: 1, name: "Cameraman", color: "Blue", titan: false, flying: false },
  { id: 2, name: "Large Cameraman", color: "Blue", titan: false, flying: false },
  { id: 3, name: "Titan Cameraman", color: "Blue", titan: true, flying: true },
  { id: 4, name: "Upgraded Titan Cameraman", color: "Blue", titan: true, flying: true },
  { id: 5, name: "Cyber Titan Cameraman", color: "Blue", titan: true, flying: true },
  { id: 6, name: "Ninja Cameraman", color: "Blue", titan: false, flying: false },
  { id: 7, name: "Mafia Boss Cameraman", color: "Gold", titan: false, flying: false },
  { id: 8, name: "Green Laser Cameraman", color: "Green", titan: false, flying: false },
  { id: 9, name: "Forcefield Cameraman", color: "Blue", titan: false, flying: false },
  { id: 10, name: "Camera Repair Drone", color: "Blue", titan: false, flying: true },
  { id: 11, name: "Camera Helicopter", color: "Blue", titan: false, flying: true },
  { id: 12, name: "Medic Cameraman", color: "Blue", titan: false, flying: false },
  { id: 13, name: "Pumpkin Farmer Cameraman", color: "Gold", titan: false, flying: false },
  { id: 14, name: "Frost DJ Cameraman", color: "Blue", titan: false, flying: false },
  { id: 15, name: "Speakerman", color: "Red", titan: false, flying: false },
  { id: 16, name: "Large Speakerman", color: "Red", titan: false, flying: false },
  { id: 17, name: "Titan Speakerman", color: "Red", titan: true, flying: true },
  { id: 18, name: "Upgraded Titan Speakerman", color: "Red", titan: true, flying: true },
  { id: 19, name: "Axe Upgraded Titan Speakerman", color: "Red", titan: true, flying: true },
  { id: 20, name: "Dark Speakerman", color: "Red", titan: false, flying: false },
  { id: 21, name: "Speaker Spider", color: "Red", titan: false, flying: false },
  { id: 22, name: "Speaker Helicopter", color: "Red", titan: false, flying: true },
  { id: 23, name: "DJ Speakerman", color: "Red", titan: false, flying: false },
  { id: 24, name: "Announcer Cameraman", color: "Gold", titan: false, flying: false },
  { id: 25, name: "TV Man", color: "Purple", titan: false, flying: false },
  { id: 26, name: "Large TV Man", color: "Purple", titan: false, flying: false },
  { id: 27, name: "Titan TV Man", color: "Purple", titan: true, flying: false },
  { id: 28, name: "Upgraded Titan TV Man", color: "Purple", titan: true, flying: true },
  { id: 29, name: "Titan Cinemaman", color: "Purple", titan: true, flying: false },
  { id: 30, name: "Titan Yeti TV Man", color: "Blue", titan: true, flying: false },
  { id: 31, name: "Santa TV Man", color: "Red", titan: false, flying: false },
  { id: 32, name: "Titan Santa TV Man", color: "Red", titan: true, flying: true },
  { id: 33, name: "Chef TV Man", color: "Purple", titan: false, flying: false },
  { id: 34, name: "Ramen Chef TV Man", color: "Gold", titan: false, flying: false },
  { id: 35, name: "TV Woman", color: "Purple", titan: false, flying: false },
  { id: 36, name: "DJ TV Man", color: "Purple", titan: false, flying: true },
  { id: 37, name: "Shadow TV Man", color: "Purple", titan: false, flying: false },
  { id: 38, name: "Clockman", color: "Gold", titan: false, flying: false },
  { id: 39, name: "Large Clockman", color: "Gold", titan: false, flying: false },
  { id: 40, name: "Titan Clockman", color: "Gold", titan: true, flying: true },
  { id: 41, name: "Upgraded Titan Clockman", color: "Gold", titan: true, flying: true },
  { id: 42, name: "Titan Rewind Clockman", color: "Gold", titan: true, flying: true },
  { id: 43, name: "Clockwoman", color: "Gold", titan: false, flying: false },
  { id: 44, name: "Upgraded Scientist Clockman", color: "Gold", titan: false, flying: false },
  { id: 45, name: "Alarm Clockman", color: "Gold", titan: false, flying: false },
  { id: 46, name: "Drillman", color: "Gold", titan: false, flying: false },
  { id: 47, name: "Titan Drillman", color: "Gold", titan: true, flying: false },
  { id: 48, name: "Upgraded Titan Drillman", color: "Red", titan: true, flying: true },
  { id: 49, name: "Sergeant Drillman", color: "Green", titan: false, flying: false },
  { id: 50, name: "Assassin Drillman", color: "Red", titan: false, flying: false },
  { id: 51, name: "Pencilman", color: "Gold", titan: false, flying: false },
  { id: 52, name: "Titan Pencilwoman", color: "Gold", titan: true, flying: true },
  { id: 53, name: "Crayon Pencilman", color: "Blue", titan: false, flying: false },
  { id: 54, name: "Archery Pencilman", color: "Green", titan: false, flying: false },
  { id: 55, name: "G-Toilet", color: "Gold", titan: true, flying: true },
  { id: 56, name: "Scientist Toilet", color: "Red", titan: true, flying: false },
  { id: 57, name: "Astro Detainer Toilet", color: "Red", titan: true, flying: true },
  { id: 58, name: "Astro Juggernaut Toilet", color: "Red", titan: true, flying: true },
  { id: 59, name: "Astro Mothership", color: "Purple", titan: true, flying: true },
  { id: 60, name: "UFO Astro Toilet", color: "Red", titan: false, flying: true },
  { id: 61, name: "Glitch Toilet", color: "Purple", titan: false, flying: true },
  { id: 62, name: "Hydra Toilet", color: "Green", titan: true, flying: false },
  { id: 63, name: "Sinister Titan Clockman", color: "Purple", titan: true, flying: true },
  { id: 64, name: "Golden Future Large Clockman", color: "Gold", titan: false, flying: true },
  { id: 65, name: "Larry", color: "Green", titan: false, flying: false },
  { id: 66, name: "Bartholomew", color: "Purple", titan: true, flying: false },
  { id: 67, name: "Terrance", color: "Red", titan: false, flying: false }
];

const ENDINGS = [
  { id: "win_std", name: "Standard Victory", desc: "Won a Solo Standard match." },
  { id: "lose_std", name: "Outsmarted", desc: "Lost a match to the bot or friend." },
  { id: "win_ext", name: "50-Card Master", desc: "Conquered 50-Card Extreme mode." },
  { id: "win_fast", name: "Speed Demon", desc: "Won Fast Play before 1:30 expired." },
  { id: "lose_fast", name: "Out of Time", desc: "Ran out of time in Fast Play." },
  { id: "streak_5", name: "Unstoppable (5 Streak)", desc: "Won 5 games in a row!" },
  { id: "chef_win", name: "Let Him Cook!", desc: "Won when Chef TV Man was the secret unit." },
  { id: "pizza_rain", name: "Pizza Party Admin", desc: "Triggered the secret /pizza command." },
  { id: "wait_1m", name: "1-Minute Patience", desc: "Waited 1 minute in Impossible Mode (Unlocked 5 Bots vs You)." },
  { id: "wait_5m", name: "5-Minute Troll", desc: "Waited 5 minutes in Impossible Mode (Unlocked TROLL BG)." },
  { id: "wait_10m", name: "Patience of a Lifetime", desc: "Waited 10 minutes in Impossible Mode (Unlocked Admin Panel)." },
  { id: "win_5bots", name: "1v5 Clutch", desc: "Defeated 5 Bots vs. You." },
  { id: "mp_win", name: "Friend Destroyer", desc: "Beat a friend in Online Multiplayer." },
  { id: "overtime_5m", name: "Chaos Overtime", desc: "Survived a 5-minute overtime random board event." },
  { id: "code_secret", name: "Code Breaker", desc: "Redeemed a secret promo code." },
  { id: "all_cleared", name: "Clean Sweep", desc: "Flipped every single card on the board at once." }
];
// ===== ULTIMATE TTD GUESS WHO - PART 2: STATE & BOARD =====
let state = {
  unlockedEndings: JSON.parse(localStorage.getItem("ttd_endings") || "[]"),
  streak: parseInt(localStorage.getItem("ttd_streak") || "0", 10),
  unlocked5Bots: localStorage.getItem("ttd_5bots") === "true",
  unlockedTrollBg: localStorage.getItem("ttd_trollbg") === "true",
  unlockedAdmin: localStorage.getItem("ttd_admin") === "true",
  mode: "standard",
  boardUnits: [],
  flippedIds: new Set(),
  mySecret: null,
  opponentSecret: null,
  secondsElapsed: 0,
  timerInterval: null,
  peer: null,
  conn: null,
  isHost: false
};

function saveProgress() {
  localStorage.setItem("ttd_endings", JSON.stringify(state.unlockedEndings));
  localStorage.setItem("ttd_streak", String(state.streak));
  localStorage.setItem("ttd_5bots", String(state.unlocked5Bots));
  localStorage.setItem("ttd_trollbg", String(state.unlockedTrollBg));
  localStorage.setItem("ttd_admin", String(state.unlockedAdmin));
  refreshUnlocksUI();
}

function unlockEnding(id) {
  if (!state.unlockedEndings.includes(id)) {
    state.unlockedEndings.push(id);
    const found = ENDINGS.find(e => e.id === id);
    addChat(`🏆 ENDING UNLOCKED: ${found ? found.name : id}!`, "#facc15");
    saveProgress();
  }
}

function refreshUnlocksUI() {
  document.getElementById("ending-count").textContent = state.unlockedEndings.length;
  document.getElementById("streak-display").textContent = state.streak;
  if (state.unlocked5Bots) {
    document.getElementById("card-5bots").classList.remove("hidden");
  }
  if (state.unlockedTrollBg) {
    const opt = document.getElementById("opt-bg-troll");
    opt.disabled = false;
    opt.textContent = "BG: TROLL TROLL TROLL";
    document.getElementById("five-min-status").textContent = "Unlocked!";
  }
  if (state.unlockedAdmin) {
    document.getElementById("btn-admin-open").classList.remove("hidden");
  }
}

// Safe Page Load (Fixes game not loading on iPad)
window.addEventListener("DOMContentLoaded", () => {
  refreshUnlocksUI();

  const savedBg = localStorage.getItem("ttd_bg") || "bg-default";
  document.body.className = savedBg;
  document.getElementById("bg-selector").value = savedBg;

  document.getElementById("bg-selector").addEventListener("change", (e) => {
    document.body.className = e.target.value;
    localStorage.setItem("ttd_bg", e.target.value);
  });

  document.getElementById("btn-home").addEventListener("click", returnToMenu);
  document.getElementById("btn-endings").addEventListener("click", openEndingsModal);
  document.getElementById("btn-codes").addEventListener("click", openCodesModal);
  document.getElementById("btn-admin-open").addEventListener("click", openAdminModal);
  document.getElementById("btn-ask-bot").addEventListener("click", handleAskQuestion);
  document.getElementById("btn-send-chat").addEventListener("click", handleSendChat);
  document.getElementById("btn-make-guess").addEventListener("click", openGuessModal);
  document.getElementById("btn-host-mp").addEventListener("click", hostMultiplayerRoom);
  document.getElementById("btn-join-mp").addEventListener("click", joinMultiplayerRoom);
  document.getElementById("btn-start-mp-round").addEventListener("click", () => {
    startGame("multiplayer");
    if (state.conn && state.conn.open) {
      state.conn.send({ type: "START_MATCH", boardIds: state.boardUnits.map(u => u.id) });
    }
  });

  setTimeout(() => {
    const loader = document.getElementById("loading-screen");
    loader.style.opacity = "0";
    setTimeout(() => loader.classList.add("hidden"), 400);
  }, 500);
});

function startGame(mode, fixedBoardIds = null) {
  state.mode = mode;
  state.flippedIds.clear();
  state.secondsElapsed = 0;
  clearInterval(state.timerInterval);

  let count = mode === "extreme" ? 50 : 24;
  if (fixedBoardIds) {
    state.boardUnits = fixedBoardIds.map(id => UNITS.find(u => u.id === id)).filter(Boolean);
  } else {
    const shuffled = [...UNITS].sort(() => Math.random() - 0.5);
    state.boardUnits = shuffled.slice(0, count);
  }

  state.mySecret = state.boardUnits[Math.floor(Math.random() * state.boardUnits.length)];
  state.opponentSecret = state.boardUnits[Math.floor(Math.random() * state.boardUnits.length)];

  document.getElementById("menu-view").classList.add("hidden");
  document.getElementById("game-view").classList.remove("hidden");
  document.getElementById("btn-home").classList.remove("hidden");
  document.getElementById("chat-log").innerHTML = "";

  document.getElementById("my-secret-name").textContent = state.mySecret.name;
  document.getElementById("my-secret-traits").textContent =
    `(${state.mySecret.color} • ${state.mySecret.titan ? "Titan" : "Non-Titan"} • ${state.mySecret.flying ? "Flying" : "Ground"})`;
  document.getElementById("mode-badge").textContent = mode.toUpperCase();

  renderBoard();
  startTimer();
  addChat(`🎮 Started ${mode.toUpperCase()} mode! Click cards to eliminate them.`);
}

function renderBoard() {
  const grid = document.getElementById("board-grid");
  grid.innerHTML = "";
  const colorMap = { Blue: "#38bdf8", Red: "#f87171", Purple: "#c084fc", Gold: "#facc15", Green: "#4ade80" };

  state.boardUnits.forEach(unit => {
    const card = document.createElement("div");
    card.className = "unit-card" + (state.flippedIds.has(unit.id) ? " flipped" : "");
    card.style.borderLeft = `5px solid ${colorMap[unit.color] || "#fff"}`;

    card.innerHTML = `
      <div class="unit-name">${unit.name}</div>
      <div class="unit-tags">
        <span class="tag" style="color:${colorMap[unit.color]}">${unit.color}</span>
        <span class="tag">${unit.titan ? "🗿 Titan" : "👤 Unit"}</span>
        <span class="tag">${unit.flying ? "🪽 Flying" : "🥾 Ground"}</span>
      </div>
    `;

    // Reliable Card Flipping Handler
    card.addEventListener("click", () => {
      if (state.flippedIds.has(unit.id)) {
        state.flippedIds.delete(unit.id);
        card.classList.remove("flipped");
      } else {
        state.flippedIds.add(unit.id);
        card.classList.add("flipped");
      }
      if (state.flippedIds.size === state.boardUnits.length) {
        unlockEnding("all_cleared");
      }
    });

    grid.appendChild(card);
  });
}

function quickClear(attr, val) {
  state.boardUnits.forEach(u => {
    if (u[attr] === val) state.flippedIds.add(u.id);
  });
  renderBoard();
}

function resetAllFlips() {
  state.flippedIds.clear();
  renderBoard();
}
// ===== ULTIMATE TTD GUESS WHO - PART 3: TIMERS, MP & MODALS =====
function startTimer() {
  const display = document.getElementById("timer-display");
  state.timerInterval = setInterval(() => {
    state.secondsElapsed++;
    const mins = String(Math.floor(state.secondsElapsed / 60)).padStart(2, "0");
    const secs = String(state.secondsElapsed % 60).padStart(2, "0");
    display.textContent = `${mins}:${secs}`;

    // Fast Play 1m 30s limit
    if (state.mode === "fast" && state.secondsElapsed >= 90) {
      clearInterval(state.timerInterval);
      unlockEnding("lose_fast");
      state.streak = 0;
      saveProgress();
      alert("⏰ Time's up! You ran out of time in Fast Play.");
      returnToMenu();
    }

    // Impossible Mode Patience Unlocks (1m, 5m, 10m)
    if (state.mode === "impossible") {
      if (state.secondsElapsed === 60) {
        state.unlocked5Bots = true;
        unlockEnding("wait_1m");
        saveProgress();
      }
      if (state.secondsElapsed === 300) {
        state.unlockedTrollBg = true;
        unlockEnding("wait_5m");
        saveProgress();
      }
      if (state.secondsElapsed === 600) {
        state.unlockedAdmin = true;
        unlockEnding("wait_10m");
        saveProgress();
      }
    }

    // 5-Minute Overtime Random Board Event
    if (state.secondsElapsed === 300 && state.mode !== "impossible") {
      unlockEnding("overtime_5m");
      addChat("⚠️ 5-MINUTE OVERTIME EVENT: Random cards shuffled!", "#facc15");
      state.boardUnits.sort(() => Math.random() - 0.5);
      renderBoard();
    }
  }, 1000);
}

function addChat(text, color = "#f8fafc") {
  const log = document.getElementById("chat-log");
  const div = document.createElement("div");
  div.className = "chat-msg";
  div.style.color = color;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function handleAskQuestion() {
  const sel = document.getElementById("bot-question-select");
  const val = sel.value;
  const qText = sel.options[sel.selectedIndex].text;
  addChat(`You: ${qText}`, "#38bdf8");

  if (state.mode === "multiplayer" && state.conn && state.conn.open) {
    state.conn.send({ type: "CHAT", text: `Question: ${qText}` });
    return;
  }

  if (state.mode === "impossible") {
    setTimeout(() => addChat("Impossible Bot: NO. You literally can't beat this.", "#ef4444"), 350);
    return;
  }

  const target = state.opponentSecret;
  let answer = false;
  if (val === "titan") answer = target.titan;
  else if (val === "flying") answer = target.flying;
  else answer = target.color === val;

  setTimeout(() => {
    addChat(`Bot: ${answer ? "YES ✅" : "NO ❌"}`, answer ? "#4ade80" : "#f87171");
  }, 350);
}

function sendQuickReply(reply) {
  addChat(`You: ${reply}`, "#facc15");
  if (state.conn && state.conn.open) {
    state.conn.send({ type: "CHAT", text: reply });
  }
}

function handleSendChat() {
  const input = document.getElementById("chat-input");
  const msg = input.value.trim();
  if (!msg) return;
  input.value = "";

  if (msg.toLowerCase() === "/pizza") {
    triggerPizzaRain();
    unlockEnding("pizza_rain");
    return;
  }

  addChat(`You: ${msg}`);
  if (state.conn && state.conn.open) {
    state.conn.send({ type: "CHAT", text: msg });
  }
}

function triggerPizzaRain() {
  addChat("🍕 ADMIN COMMAND: PIZZA RAIN ACTIVATED!", "#facc15");
  for (let i = 0; i < 35; i++) {
    setTimeout(() => {
      const p = document.createElement("div");
      p.className = "pizza-drop";
      p.textContent = "🍕";
      p.style.left = Math.random() * 95 + "vw";
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 3000);
    }, i * 80);
  }
}

// ===== MULTIPLAYER (PEERJS FIXED) =====
function hostMultiplayerRoom() {
  document.getElementById("mp-lobby-box").classList.remove("hidden");
  state.isHost = true;
  if (state.peer) state.peer.destroy();
  state.peer = new Peer();

  state.peer.on("open", (id) => {
    document.getElementById("my-peer-id").textContent = id;
  });

  state.peer.on("connection", (conn) => {
    state.conn = conn;
    setupConnectionEvents();
    document.getElementById("mp-conn-status").textContent = "✅ Friend Connected!";
    document.getElementById("btn-start-mp-round").classList.remove("hidden");
  });
}

function joinMultiplayerRoom() {
  const code = document.getElementById("join-code-input").value.trim();
  if (!code) return alert("Enter your friend's Room ID first!");
  document.getElementById("mp-lobby-box").classList.remove("hidden");
  document.getElementById("my-peer-id").textContent = code;
  document.getElementById("mp-conn-status").textContent = "Connecting...";
  state.isHost = false;

  if (state.peer) state.peer.destroy();
  state.peer = new Peer();

  state.peer.on("open", () => {
    state.conn = state.peer.connect(code, { reliable: true });
    setupConnectionEvents();
  });
}

function setupConnectionEvents() {
  state.conn.on("open", () => {
    document.getElementById("mp-conn-status").textContent = "✅ Connected to Room!";
    addChat("🌐 Connected to friend!", "#4ade80");
  });

  state.conn.on("data", (data) => {
    if (data.type === "START_MATCH") {
      startGame("multiplayer", data.boardIds);
    } else if (data.type === "CHAT") {
      addChat(`Friend: ${data.text}`, "#c084fc");
    } else if (data.type === "JUMPSCARE") {
      triggerJumpscare();
    } else if (data.type === "TROLL_FLIP") {
      state.boardUnits.forEach(u => {
        if (Math.random() > 0.5) state.flippedIds.add(u.id);
      });
      renderBoard();
      addChat("😈 Host scrambled your board!", "#ef4444");
    } else if (data.type === "FRIEND_LOST") {
      unlockEnding("mp_win");
      alert("🎉 Your friend guessed wrong! YOU WIN!");
      returnToMenu();
    }
  });
}

// ===== GUESSING & MODALS =====
function openGuessModal() {
  const options = state.boardUnits
    .filter(u => !state.flippedIds.has(u.id))
    .map(u => `<option value="${u.id}">${u.name}</option>`)
    .join("");

  showModal("🎯 Make Your Final Guess", `
    <p>Pick the unit you think your opponent is hiding:</p>
    <select id="final-guess-select" style="width:100%; margin-bottom:12px;">${options}</select>
    <button class="primary" style="width:100%;" onclick="submitFinalGuess()">Lock In Guess</button>
  `);
}

function submitFinalGuess() {
  const guessId = parseInt(document.getElementById("final-guess-select").value, 10);
  closeModal();

  if (state.mode === "impossible") {
    state.streak = 0;
    saveProgress();
    alert("💀 Wrong! You literally can't beat this mode.");
    returnToMenu();
    return;
  }

  const won = guessId === state.opponentSecret.id;
  if (won) {
    state.streak++;
    unlockEnding("win_std");
    if (state.mode === "extreme") unlockEnding("win_ext");
    if (state.mode === "fast") unlockEnding("win_fast");
    if (state.mode === "fivebots") unlockEnding("win_5bots");
    if (state.mode === "multiplayer") unlockEnding("mp_win");
    if (state.streak >= 5) unlockEnding("streak_5");
    if (state.opponentSecret.name === "Chef TV Man") unlockEnding("chef_win");
    saveProgress();
    alert(`🎉 CORRECT! It was ${state.opponentSecret.name}!`);
  } else {
    state.streak = 0;
    unlockEnding("lose_std");
    saveProgress();
    if (state.conn && state.conn.open) state.conn.send({ type: "FRIEND_LOST" });
    alert(`❌ WRONG! Their secret unit was ${state.opponentSecret.name}.`);
  }
  returnToMenu();
}

function openEndingsModal() {
  const html = ENDINGS.map(e => {
    const isUnlocked = state.unlockedEndings.includes(e.id);
    return `
      <div class="ending-item ${isUnlocked ? "unlocked" : ""}">
        <strong>${isUnlocked ? "✅ " + e.name : "🔒 Locked Ending"}</strong>
        <div style="font-size:0.85rem; opacity:0.85;">
          ${isUnlocked ? e.desc : "Keep playing and exploring secrets to unlock!"}
        </div>
      </div>
    `;
  }).join("");
  showModal(`🏆 Endings Tracker (${state.unlockedEndings.length}/16)`, html);
}

function openCodesModal() {
  showModal("🎟️ Redeem Secret Codes", `
    <p>Enter a secret code below:</p>
    <div class="btn-row">
      <input type="text" id="promo-code-input" placeholder="e.g. CHEFTV, TROLL..." style="flex:1;" />
      <button class="primary" onclick="redeemPromoCode()">Redeem</button>
    </div>
  `);
}

function redeemPromoCode() {
  const code = document.getElementById("promo-code-input").value.trim().toUpperCase();
  if (code === "PIZZA") {
    closeModal(); triggerPizzaRain(); unlockEnding("pizza_rain");
  } else if (code === "PATIENCE10") {
    state.unlocked5Bots = true; state.unlockedTrollBg = true; state.unlockedAdmin = true;
    unlockEnding("code_secret"); saveProgress();
    alert("👑 Secret Admin & Troll unlocks activated!");
    closeModal();
  } else if (code === "CHEFTV") {
    unlockEnding("code_secret");
    alert("👨‍🍳 Chef TV Man blessing activated!");
    closeModal();
  } else {
    alert("❌ Invalid code!");
  }
}

function openAdminModal() {
  showModal("👑 Host Admin & Troll Panel", `
    <div style="display:flex; flex-direction:column; gap:10px;">
      <button class="gold" onclick="closeModal(); triggerPizzaRain();">🍕 Trigger Pizza Rain</button>
      <button class="danger" onclick="sendTrollAction('JUMPSCARE')">👻 Jumpscare Friend's Screen</button>
      <button class="danger" onclick="sendTrollAction('TROLL_FLIP')">🔀 Scramble Friend's Board</button>
      <button class="primary" onclick="revealOpponentSecret()">👁️ Reveal Opponent Secret Unit</button>
    </div>
  `);
}

function sendTrollAction(type) {
  if (state.conn && state.conn.open) {
    state.conn.send({ type });
    alert(`😈 Sent ${type} to your friend!`);
  } else {
    if (type === "JUMPSCARE") triggerJumpscare();
    else alert("Connect with a friend in multiplayer to troll their screen!");
  }
}

function triggerJumpscare() {
  const el = document.getElementById("jumpscare-overlay");
  el.classList.remove("hidden");
  setTimeout(() => el.classList.add("hidden"), 2200);
}

function revealOpponentSecret() {
  if (state.opponentSecret) {
    alert(`👁️ Opponent's Secret Unit is: ${state.opponentSecret.name}`);
  } else {
    alert("Start a match first!");
  }
}

function showModal(title, bodyHtml) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML = bodyHtml;
  document.getElementById("modal-backdrop").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal-backdrop").classList.add("hidden");
}

function returnToMenu() {
  clearInterval(state.timerInterval);
  document.getElementById("game-view").classList.add("hidden");
  document.getElementById("btn-home").classList.add("hidden");
  document.getElementById("menu-view").classList.remove("hidden");
}
