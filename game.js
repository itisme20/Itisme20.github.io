// ===== ULTIMATE TTD GUESS WHO - PART 1 =====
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
  { id: 67, name: "Terrance", color: "Red", titan: false, flying: false },
  { id: 68, name: "Hourglass Large Clockman", color: "Gold", titan: false, flying: false },
  { id: 69, name: "Evolved Hourglass Large Clockman", color: "Gold", titan: false, flying: false },
  { id: 70, name: "Stopwatch Clockman", color: "Gold", titan: false, flying: false },
  { id: 71, name: "Time Traveler Clockman", color: "Gold", titan: false, flying: true },
  { id: 72, name: "Jeffrey", color: "Purple", titan: false, flying: false },
  { id: 73, name: "John", color: "Purple", titan: false, flying: false },
  { id: 74, name: "Henry", color: "Purple", titan: false, flying: false }
];

const BACKGROUNDS = [
  { id: "bg-default", label: "Default Dark", locked: false },
  { id: "bg-camera", label: "Camera Blue", locked: false },
  { id: "bg-speaker", label: "Speaker Red", locked: false },
  { id: "bg-tv", label: "TV Purple", locked: false },
  { id: "bg-clock", label: "Clock Gold", locked: false },
  { id: "bg-drill", label: "Drill Orange", locked: false },
  { id: "bg-astro", label: "Astro Galaxy", locked: false },
  { id: "bg-plaza", label: "Trading Plaza", locked: false },
  { id: "bg-gold", label: "Ultimate Gold", locked: false },
  { id: "bg-yeti", label: "Yeti Blizzard", locked: false },
  { id: "bg-santa", label: "Santa Holiday", locked: false },
  { id: "bg-neon", label: "Neon Cyber", locked: false },
  { id: "bg-redorange", label: "Red & Orange", locked: false },
  { id: "bg-blueyellow", label: "Blue & Yellow", locked: false },
  { id: "bg-sinister", label: "Sinister Void", locked: false },
  { id: "bg-blackpurple", label: "Black & Purple", locked: true },
  { id: "bg-troll", label: "TROLL TROLL TROLL", locked: true },
  { id: "bg-giantpurple", label: "Giant Purple", locked: true },
  { id: "bg-secret2", label: "Rainbow Prism", locked: true }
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
  { id: "wait_2m30s", name: "Void Walker (2.5 Mins)", desc: "Waited 2.5 minutes in Impossible Mode (Unlocked Black & Purple BG)." },
  { id: "wait_5m", name: "5-Minute Troll", desc: "Waited 5 minutes in Impossible Mode (Unlocked TROLL BG)." },
  { id: "wait_7m30s", name: "Wow, Why Are You Still Here Though?", desc: "Waited 7.5 minutes in Impossible Mode (Unlocked Giant Purple BG)." },
  { id: "wait_10m", name: "Patience of a Lifetime", desc: "Waited 10 minutes in Impossible Mode (Unlocked Admin Panel)." },
  { id: "win_5bots", name: "1v5 Clutch", desc: "Defeated 5 Bots vs. You." },
  { id: "mp_win", name: "Friend Destroyer", desc: "Beat a friend in Online Multiplayer." },
  { id: "overtime_5m", name: "Chaos Overtime", desc: "Survived a 5-minute overtime random board event." },
  { id: "code_secret", name: "Code Breaker", desc: "Redeemed a secret promo code." },
  { id: "all_cleared", name: "Clean Sweep", desc: "Flipped every single card on the board at once." }
];

let state = {
  unlockedEndings: JSON.parse(localStorage.getItem("ttd_endings") || "[]"),
  streak: parseInt(localStorage.getItem("ttd_streak") || "0", 10),
  boosts: parseInt(localStorage.getItem("ttd_boosts") || "0", 10),
  unlocked5Bots: localStorage.getItem("ttd_5bots") === "true",
  unlockedBlackPurple: localStorage.getItem("ttd_blackpurple") === "true",
  unlockedTrollBg: localStorage.getItem("ttd_trollbg") === "true",
  unlockedGiantPurple: localStorage.getItem("ttd_giantpurple") === "true",
  unlockedSecret2: localStorage.getItem("ttd_secret2") === "true",
  unlockedAdmin: localStorage.getItem("ttd_admin") === "true",
  activeBg: localStorage.getItem("ttd_bg") || "bg-redorange",
  mode: "standard",
  boardUnits: [],
  flippedIds: new Set(),
  mySecret: null,
  opponentSecret: null,
  secondsElapsed: 0,
  timerInterval: null,
  peer: null,
  conn: null
};

function saveProgress() {
  localStorage.setItem("ttd_endings", JSON.stringify(state.unlockedEndings));
  localStorage.setItem("ttd_streak", String(state.streak));
  localStorage.setItem("ttd_boosts", String(state.boosts));
  localStorage.setItem("ttd_5bots", String(state.unlocked5Bots));
  localStorage.setItem("ttd_blackpurple", String(state.unlockedBlackPurple));
  localStorage.setItem("ttd_trollbg", String(state.unlockedTrollBg));
  localStorage.setItem("ttd_giantpurple", String(state.unlockedGiantPurple));
  localStorage.setItem("ttd_secret2", String(state.unlockedSecret2));
  localStorage.setItem("ttd_admin", String(state.unlockedAdmin));
  localStorage.setItem("ttd_bg", state.activeBg);
  renderMenuUI();
}

function renderMenuUI() {
  document.body.className = state.activeBg;
  document.getElementById("streak-display").textContent = state.streak;
  document.getElementById("boost-count").textContent = state.boosts;
  document.getElementById("ending-count").textContent = state.unlockedEndings.length;

  if (state.unlocked5Bots) document.getElementById("btn-5bots").classList.remove("hidden");
  if (state.unlockedAdmin) document.getElementById("btn-admin-panel").classList.remove("hidden");

  const grid = document.getElementById("bg-grid");
  grid.innerHTML = "";
  BACKGROUNDS.forEach(bg => {
    const isUnlocked = !bg.locked ||
      (bg.id === "bg-blackpurple" && state.unlockedBlackPurple) ||
      (bg.id === "bg-troll" && state.unlockedTrollBg) ||
      (bg.id === "bg-giantpurple" && state.unlockedGiantPurple) ||
      (bg.id === "bg-secret2" && state.unlockedSecret2);

    const btn = document.createElement("button");
    btn.className = "bg-chip" + (state.activeBg === bg.id ? " active" : "");
    btn.disabled = !isUnlocked;
    btn.textContent = isUnlocked ? bg.label : "🔒 Locked Theme";
    btn.onclick = () => {
      state.activeBg = bg.id;
      saveProgress();
    };
    grid.appendChild(btn);
  });
}

window.addEventListener("DOMContentLoaded", () => {
  renderMenuUI();

  document.getElementById("btn-toggle-bgs").onclick = () => {
    document.getElementById("bg-drawer").classList.toggle("hidden");
  };
  document.getElementById("btn-endings").onclick = openEndingsModal;
  document.getElementById("btn-codes-list").onclick = openCodesModal;
  document.getElementById("btn-admin-panel").onclick = openAdminModal;
  document.getElementById("btn-redeem-boost").onclick = redeemBoostCode;
  document.getElementById("btn-use-boost").onclick = useBoostInGame;
  document.getElementById("btn-host-mp").onclick = hostRoom;
  document.getElementById("btn-join-mp").onclick = joinRoom;
  document.getElementById("btn-ask").onclick = handleAsk;
  document.getElementById("btn-send-chat").onclick = handleChat;
  document.getElementById("btn-start-mp").onclick = () => {
    startGame("multiplayer");
    if (state.conn && state.conn.open) {
      state.conn.send({ type: "START", boardIds: state.boardUnits.map(u => u.id) });
    }
  };
});
// ===== ULTIMATE TTD GUESS WHO - PART 2 =====
function unlockEnding(id) {
  if (!state.unlockedEndings.includes(id)) {
    state.unlockedEndings.push(id);
    const e = ENDINGS.find(x => x.id === id);
    addChat(`🏆 ENDING UNLOCKED: ${e ? e.name : id}!`, "#facc15");
    saveProgress();
  }
}

function startGame(mode, fixedIds = null) {
  state.mode = mode;
  state.flippedIds.clear();
  state.secondsElapsed = 0;
  clearInterval(state.timerInterval);

  const count = mode === "extreme" ? 50 : 24;
  if (fixedIds) {
    state.boardUnits = fixedIds.map(id => UNITS.find(u => u.id === id)).filter(Boolean);
  } else {
    state.boardUnits = [...UNITS].sort(() => Math.random() - 0.5).slice(0, count);
  }

  state.mySecret = state.boardUnits[Math.floor(Math.random() * state.boardUnits.length)];
  state.opponentSecret = state.boardUnits[Math.floor(Math.random() * state.boardUnits.length)];

  document.getElementById("main-card").classList.add("in-game");
  document.getElementById("menu-view").classList.add("hidden");
  document.getElementById("game-view").classList.remove("hidden");
  document.getElementById("chat-log").innerHTML = "";

  document.getElementById("my-secret-name").textContent = state.mySecret.name;
  document.getElementById("my-secret-traits").textContent =
    `(${state.mySecret.color} • ${state.mySecret.titan ? "Titan" : "Non-Titan"} • ${state.mySecret.flying ? "Flying" : "Ground"})`;
  document.getElementById("mode-badge").textContent = mode.toUpperCase();

  renderBoard();
  startTimer();
  addChat(`🎮 Started ${mode.toUpperCase()}! Tap any card to flip/eliminate it.`);
}

function renderBoard() {
  const grid = document.getElementById("board-grid");
  grid.innerHTML = "";
  const colors = { Blue: "#38bdf8", Red: "#f87171", Purple: "#c084fc", Gold: "#facc15", Green: "#4ade80" };

  state.boardUnits.forEach(u => {
    const card = document.createElement("div");
    card.className = "unit-card" + (state.flippedIds.has(u.id) ? " flipped" : "");
    card.style.borderLeft = `5px solid ${colors[u.color] || "#fff"}`;
    card.innerHTML = `
      <div class="unit-name">${u.name}</div>
      <div class="unit-tags">
        <span class="tag" style="color:${colors[u.color]}">${u.color}</span>
        <span class="tag">${u.titan ? "🗿 Titan" : "👤 Unit"}</span>
        <span class="tag">${u.flying ? "🪽 Flying" : "🥾 Ground"}</span>
      </div>
    `;
    card.onclick = () => {
      if (state.flippedIds.has(u.id)) {
        state.flippedIds.delete(u.id);
        card.classList.remove("flipped");
      } else {
        state.flippedIds.add(u.id);
        card.classList.add("flipped");
      }
      if (state.flippedIds.size === state.boardUnits.length) unlockEnding("all_cleared");
    };
    grid.appendChild(card);
  });
}

function quickClear(attr, val) {
  state.boardUnits.forEach(u => { if (u[attr] === val) state.flippedIds.add(u.id); });
  renderBoard();
}

function resetAllFlips() {
  state.flippedIds.clear();
  renderBoard();
}

function startTimer() {
  const el = document.getElementById("timer-display");
  state.timerInterval = setInterval(() => {
    state.secondsElapsed++;
    const m = String(Math.floor(state.secondsElapsed / 60)).padStart(2, "0");
    const s = String(state.secondsElapsed % 60).padStart(2, "0");
    el.textContent = `${m}:${s}`;

    if (state.mode === "fast" && state.secondsElapsed >= 90) {
      clearInterval(state.timerInterval);
      unlockEnding("lose_fast");
      state.streak = 0; saveProgress();
      alert("⏰ Out of time in Fast Play!");
      returnToMenu();
    }

    if (state.mode === "impossible") {
      if (state.secondsElapsed === 60) {
        state.unlocked5Bots = true;
        unlockEnding("wait_1m");
        saveProgress();
      }
      if (state.secondsElapsed === 150) {
        state.unlockedBlackPurple = true;
        state.activeBg = "bg-blackpurple";
        unlockEnding("wait_2m30s");
        saveProgress();
      }
      if (state.secondsElapsed === 300) {
        state.unlockedTrollBg = true;
        unlockEnding("wait_5m");
        saveProgress();
      }
      if (state.secondsElapsed === 450) {
        state.unlockedGiantPurple = true;
        state.activeBg = "bg-giantpurple";
        unlockEnding("wait_7m30s");
        saveProgress();
      }
      if (state.secondsElapsed === 600) {
        state.unlockedAdmin = true;
        unlockEnding("wait_10m");
        saveProgress();
      }
    }

    if (state.secondsElapsed === 300 && state.mode !== "impossible") {
      unlockEnding("overtime_5m");
      addChat("⚠️ 5-MINUTE OVERTIME: Board shuffled!", "#facc15");
      state.boardUnits.sort(() => Math.random() - 0.5);
      renderBoard();
    }
  }, 1000);
}

function addChat(text, color = "#ffffff") {
  const log = document.getElementById("chat-log");
  const div = document.createElement("div");
  div.className = "chat-msg";
  div.style.color = color;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function handleAsk() {
  const sel = document.getElementById("question-select");
  const val = sel.value;
  const qText = sel.options[sel.selectedIndex].text;
  addChat(`You: ${qText}`, "#38bdf8");

  if (state.mode === "multiplayer" && state.conn && state.conn.open) {
    state.conn.send({ type: "CHAT", text: `Question: ${qText}` });
    return;
  }
  if (state.mode === "impossible") {
    setTimeout(() => addChat("Impossible Bot: NO. You literally can't beat this.", "#ef4444"), 300);
    return;
  }
  const target = state.opponentSecret;
  const ans = val === "titan" ? target.titan : val === "flying" ? target.flying : target.color === val;
  setTimeout(() => addChat(`Bot: ${ans ? "YES ✅" : "NO ❌"}`, ans ? "#4ade80" : "#f87171"), 300);
}

function sendQuickReply(reply) {
  addChat(`You: ${reply}`, "#facc15");
  if (state.conn && state.conn.open) state.conn.send({ type: "CHAT", text: reply });
}

function handleChat() {
  const input = document.getElementById("chat-input");
  const msg = input.value.trim();
  if (!msg) return;
  input.value = "";
  if (msg.toLowerCase() === "/pizza") { triggerPizzaRain(); unlockEnding("pizza_rain"); return; }
  addChat(`You: ${msg}`);
  if (state.conn && state.conn.open) state.conn.send({ type: "CHAT", text: msg });
}

function triggerPizzaRain() {
  addChat("🍕 PIZZA RAIN ACTIVATED!", "#facc15");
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

function hostRoom() {
  const code = "TTD-" + Math.floor(100 + Math.random() * 900);
  document.getElementById("mp-status-banner").classList.remove("hidden");
  document.getElementById("my-room-code").textContent = code;
  if (state.peer) state.peer.destroy();
  state.peer = new Peer(code);
  state.peer.on("connection", conn => {
    state.conn = conn;
    setupConn();
    document.getElementById("mp-conn-text").textContent = "✅ Friend Joined!";
    document.getElementById("btn-start-mp").classList.remove("hidden");
  });
}

function joinRoom() {
  const code = document.getElementById("join-code-input").value.trim().toUpperCase();
  if (!code) return alert("Enter a code like TTD-123!");
  document.getElementById("mp-status-banner").classList.remove("hidden");
  document.getElementById("my-room-code").textContent = code;
  document.getElementById("mp-conn-text").textContent = "Connecting...";
  if (state.peer) state.peer.destroy();
  state.peer = new Peer();
  state.peer.on("open", () => {
    state.conn = state.peer.connect(code, { reliable: true });
    setupConn();
  });
}

function setupConn() {
  state.conn.on("open", () => {
    document.getElementById("mp-conn-text").textContent = "✅ Connected!";
    addChat("🌐 Connected to friend!", "#4ade80");
  });
  state.conn.on("data", data => {
    if (data.type === "START") startGame("multiplayer", data.boardIds);
    if (data.type === "CHAT") addChat(`Friend: ${data.text}`, "#c084fc");
    if (data.type === "JUMPSCARE") triggerJumpscare();
    if (data.type === "TROLL_FLIP") {
      state.boardUnits.forEach(u => { if (Math.random() > 0.5) state.flippedIds.add(u.id); });
      renderBoard();
    }
    if (data.type === "LOST") { unlockEnding("mp_win"); alert("🎉 Your friend guessed wrong! YOU WIN!"); returnToMenu(); }
  });
}

function openGuessModal() {
  const opts = state.boardUnits.filter(u => !state.flippedIds.has(u.id))
    .map(u => `<option value="${u.id}">${u.name}</option>`).join("");
  showModal("🎯 Make Your Final Guess", `
    <select id="final-guess-sel" style="width:100%; background:#1e293b; margin-bottom:12px;">${opts}</select>
    <button class="btn-blue" style="width:100%;" onclick="submitGuess()">Lock In Guess</button>
  `);
}

function submitGuess() {
  const id = parseInt(document.getElementById("final-guess-sel").value, 10);
  closeModal();
  if (state.mode === "impossible") {
    state.streak = 0; saveProgress();
    alert("💀 Wrong! You literally can't beat this.");
    returnToMenu(); return;
  }
  if (id === state.opponentSecret.id) {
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
    if (state.conn && state.conn.open) state.conn.send({ type: "LOST" });
    alert(`❌ WRONG! It was ${state.opponentSecret.name}.`);
  }
  returnToMenu();
}

function redeemBoostCode() {
  const c = document.getElementById("boost-code-input").value.trim().toUpperCase();
  document.getElementById("boost-code-input").value = "";
  if (c === "PIZZA") { triggerPizzaRain(); unlockEnding("pizza_rain"); }
  else if (c === "BOOST3") { state.boosts += 3; unlockEnding("code_secret"); saveProgress(); alert("⚡ +3 Boosts added!"); }
  else if (c === "RAINBOW") { state.unlockedSecret2 = true; unlockEnding("code_secret"); saveProgress(); alert("🌈 Unlocked Rainbow Prism theme!"); }
  else if (c === "PATIENCE10") {
    state.unlocked5Bots = true; state.unlockedBlackPurple = true; state.unlockedTrollBg = true;
    state.unlockedGiantPurple = true; state.unlockedSecret2 = true; state.unlockedAdmin = true;
    unlockEnding("code_secret"); saveProgress(); alert("👑 All Secret Themes & Admin Panel unlocked!");
  } else {
    alert("❌ Invalid code!");
  }
}

function useBoostInGame() {
  if (document.getElementById("game-view").classList.contains("hidden")) {
    return alert("Start a match first to use a Boost! (Use code BOOST3 for free boosts)");
  }
  if (state.boosts <= 0) return alert("No boosts left! Redeem code BOOST3.");
  state.boosts--;
  saveProgress();
  const wrongOnes = state.boardUnits.filter(u => u.id !== state.opponentSecret.id && !state.flippedIds.has(u.id));
  wrongOnes.slice(0, 5).forEach(u => state.flippedIds.add(u.id));
  renderBoard();
  addChat("⚡ BOOST USED: Eliminated 5 wrong units!", "#38bdf8");
}

function openEndingsModal() {
  const html = ENDINGS.map(e => {
    const ok = state.unlockedEndings.includes(e.id);
    return `<div class="ending-row ${ok ? "unlocked" : ""}">
      <strong>${ok ? "✅ " + e.name : "🔒 Locked Ending"}</strong>
      <div style="font-size:0.84rem; opacity:0.85;">${ok ? e.desc : "Keep playing and discovering secrets to unlock!"}</div>
    </div>`;
  }).join("");
  showModal(`🏆 Endings (${state.unlockedEndings.length}/18)`, html);
}

function openCodesModal() {
  showModal("🎟️ Secret & Boost Codes", `
    <p>Type any of these into the <strong>ENTER BOOST CODE</strong> box and click <strong>Redeem</strong>:</p>
    <ul>
      <li><strong>BOOST3</strong> — Gives +3 Elimination Boosts</li>
      <li><strong>PIZZA</strong> — Triggers Pizza Rain & Secret Ending</li>
      <li><strong>RAINBOW</strong> — Unlocks a Locked Theme</li>
      <li><strong>PATIENCE10</strong> — Unlocks All Secret Themes & Admin Panel</li>
    </ul>
  `);
}

function openAdminModal() {
  showModal("👑 Host Admin & Troll Panel", `
    <div style="display:flex; flex-direction:column; gap:10px;">
      <button class="btn-yellow" onclick="closeModal(); triggerPizzaRain();">🍕 Trigger Pizza Rain</button>
      <button class="btn-red" onclick="trollSend('JUMPSCARE')">👻 Jumpscare Friend's Screen</button>
      <button class="btn-red" onclick="trollSend('TROLL_FLIP')">🔀 Scramble Friend's Cards</button>
      <button class="btn-blue" onclick="alert('Opponent Unit: ' + (state.opponentSecret ? state.opponentSecret.name : 'None'))">👁️ Reveal Opponent Unit</button>
    </div>
  `);
}

function trollSend(type) {
  if (state.conn && state.conn.open) { state.conn.send({ type }); alert("😈 Sent!"); }
  else if (type === "JUMPSCARE") triggerJumpscare();
}

function triggerJumpscare() {
  const el = document.getElementById("jumpscare-overlay");
  el.classList.remove("hidden");
  setTimeout(() => el.classList.add("hidden"), 2200);
}

function showModal(title, html) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML = html;
  document.getElementById("modal-bg").classList.remove("hidden");
}

function closeModal() { document.getElementById("modal-bg").classList.add("hidden"); }

function returnToMenu() {
  clearInterval(state.timerInterval);
  document.getElementById("main-card").classList.remove("in-game");
  document.getElementById("game-view").classList.add("hidden");
  document.getElementById("menu-view").classList.remove("hidden");
  renderMenuUI();
}
