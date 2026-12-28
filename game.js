const UNITS = [
  { id: 1, name: "Cameraman", faction: "camera", rarity: "Basic", titan: false, icon: "📷" },
  { id: 2, name: "Speakerman", faction: "speaker", rarity: "Basic", titan: false, icon: "🔊" },
  { id: 3, name: "TV Man", faction: "tv", rarity: "Uncommon", titan: false, icon: "📺" },
  { id: 4, name: "Large Cameraman", faction: "camera", rarity: "Uncommon", titan: false, icon: "📹" },
  { id: 5, name: "Large Speakerman", faction: "speaker", rarity: "Rare", titan: false, icon: "📢" },
  { id: 6, name: "Medic Cameraman", faction: "camera", rarity: "Rare", titan: false, icon: "🩺" },
  { id: 7, name: "Scientist Cameraman", faction: "camera", rarity: "Rare", titan: false, icon: "🧪" },
  { id: 8, name: "Dark Speakerman", faction: "speaker", rarity: "Epic", titan: false, icon: "🕶️" },
  { id: 9, name: "Plungerman", faction: "camera", rarity: "Epic", titan: false, icon: "🪠" },
  { id: 10, name: "Camerawoman", faction: "camera", rarity: "Epic", titan: false, icon: "📸" },
  { id: 11, name: "Speakerwoman", faction: "speaker", rarity: "Epic", titan: false, icon: "🎶" },
  { id: 12, name: "TV Woman", faction: "tv", rarity: "Legendary", titan: false, icon: "💜" },
  { id: 13, name: "Ninja Cameraman", faction: "camera", rarity: "Legendary", titan: false, icon: "🥷" },
  { id: 14, name: "Jetpack Cameraman", faction: "camera", rarity: "Legendary", titan: false, icon: "🚀" },
  { id: 15, name: "Large TV Man", faction: "tv", rarity: "Legendary", titan: false, icon: "🖥️" },
  { id: 16, name: "Titan Cameraman", faction: "camera", rarity: "Mythic", titan: true, icon: "🤖" },
  { id: 17, name: "Titan Speakerman", faction: "speaker", rarity: "Mythic", titan: true, icon: "🔥" },
  { id: 18, name: "Titan TV Man", faction: "tv", rarity: "Mythic", titan: true, icon: "⚡" },
  { id: 19, name: "Upgraded Titan Cameraman", faction: "camera", rarity: "Godly", titan: true, icon: "🛡️" },
  { id: 20, name: "Upgraded Titan Speakerman", faction: "speaker", rarity: "Godly", titan: true, icon: "💥" },
  { id: 21, name: "Upgraded Titan Cinemaman", faction: "tv", rarity: "Godly", titan: true, icon: "🎬" },
  { id: 22, name: "Chef TV Man", faction: "tv", rarity: "Godly", titan: false, chef: true, icon: "👨‍🍳" },
  { id: 23, name: "Ramen Chef TV Man", faction: "tv", rarity: "Mythic", titan: false, chef: true, icon: "🍜" },
  { id: 24, name: "Santa TV Man", faction: "tv", rarity: "Mythic", titan: false, icon: "🎅" },
  { id: 25, name: "Titan Santa TV Man", faction: "tv", rarity: "Godly", titan: true, icon: "🎄" },
  { id: 26, name: "Titan Yeti TV Man", faction: "tv", rarity: "Ultimate", titan: true, icon: "❄️" },
  { id: 27, name: "Cyber Titan Cameraman", faction: "camera", rarity: "Godly", titan: true, icon: "🦾" },
  { id: 28, name: "Mafia Boss Cameraman", faction: "camera", rarity: "Mythic", titan: false, icon: "🎩" },
  { id: 29, name: "Green Laser Cameraman", faction: "camera", rarity: "Legendary", titan: false, icon: "🔫" },
  { id: 30, name: "Camera Repair Drone", faction: "camera", rarity: "Epic", titan: false, icon: "🚁" },
  { id: 31, name: "Clockman", faction: "clock", rarity: "Rare", titan: false, icon: "⏰" },
  { id: 32, name: "Large Clockman", faction: "clock", rarity: "Epic", titan: false, icon: "🕰️" },
  { id: 33, name: "Clockwoman", faction: "clock", rarity: "Legendary", titan: false, icon: "⌛" },
  { id: 34, name: "Chief Clockman", faction: "clock", rarity: "Mythic", titan: false, icon: "🧐" },
  { id: 35, name: "Titan Clockman", faction: "clock", rarity: "Godly", titan: true, icon: "⏳" },
  { id: 36, name: "Upgraded Titan Clockman", faction: "clock", rarity: "Ultimate", titan: true, icon: "🌟" },
  { id: 37, name: "Titan Rewind Clockman", faction: "clock", rarity: "Godly", titan: true, icon: "⏪" },
  { id: 38, name: "Drillman", faction: "drill", rarity: "Rare", titan: false, icon: "🔩" },
  { id: 39, name: "Large Drillman", faction: "drill", rarity: "Epic", titan: false, icon: "⚙️" },
  { id: 40, name: "Drillwoman", faction: "drill", rarity: "Legendary", titan: false, icon: "💎" },
  { id: 41, name: "Assassin Drillman", faction: "drill", rarity: "Mythic", titan: false, icon: "🗡️" },
  { id: 42, name: "Titan Drillman", faction: "drill", rarity: "Godly", titan: true, icon: "🌋" },
  { id: 43, name: "Upgraded Titan Drillman", faction: "drill", rarity: "Ultimate", titan: true, icon: "🐉" },
  { id: 44, name: "Hyper Upgraded Titan Speakerman", faction: "speaker", rarity: "Ultimate", titan: true, icon: "☄️" },
  { id: 45, name: "DJ TV Man", faction: "tv", rarity: "Exclusive", titan: false, icon: "🎧" },
  { id: 46, name: "Announcer Cameraman", faction: "camera", rarity: "Exclusive", titan: false, icon: "🎙️" },
  { id: 47, name: "Forcefield Cameraman", faction: "camera", rarity: "Exclusive", titan: false, icon: "🔵" },
  { id: 48, name: "Large Forcefield Cameraman", faction: "camera", rarity: "Exclusive", titan: false, icon: "🛡️" },
  { id: 49, name: "Physician Speakerman", faction: "speaker", rarity: "Exclusive", titan: false, icon: "💊" },
  { id: 50, name: "Sergeant Drillman", faction: "drill", rarity: "Exclusive", titan: false, icon: "🪖" },
  { id: 51, name: "Axe Upgraded Titan Speakerman", faction: "speaker", rarity: "Godly", titan: true, icon: "🪓" },
  { id: 52, name: "Engineer Cameraman", faction: "camera", rarity: "Exclusive", titan: false, icon: "🔧" },
  { id: 53, name: "Spider TV", faction: "tv", rarity: "Exclusive", titan: false, icon: "🕷️" },
  { id: 54, name: "Strider Cameraman", faction: "camera", rarity: "Rare", titan: false, icon: "🦿" },
  { id: 55, name: "Speaker Strider", faction: "speaker", rarity: "Epic", titan: false, icon: "📡" },
  { id: 56, name: "Sinister Titan TV Man", faction: "tv", rarity: "Ultimate", titan: true, icon: "👁️" },
  { id: 57, name: "Golden Future Large Clockman", faction: "clock", rarity: "Godly", titan: false, icon: "👑" },
  { id: 58, name: "Saw Upgraded Titan Cameraman", faction: "camera", rarity: "Godly", titan: true, icon: "🪚" },
  { id: 59, name: "Leprechaun Cameraman", faction: "camera", rarity: "Exclusive", titan: false, icon: "🍀" },
  { id: 60, name: "Firework Cameraman", faction: "camera", rarity: "Exclusive", titan: false, icon: "🎆" },
  { id: 61, name: "Turkey Speakerman", faction: "speaker", rarity: "Exclusive", titan: false, icon: "🦃" },
  { id: 62, name: "Pumpkin Farmer Cameraman", faction: "camera", rarity: "Exclusive", titan: false, icon: "🎃" },
  { id: 63, name: "Ghost Cameraman", faction: "camera", rarity: "Legendary", titan: false, icon: "👻" },
  { id: 64, name: "Corrupted Cameraman", faction: "camera", rarity: "Mythic", titan: false, icon: "☣️" },
  { id: 65, name: "Healer TV Woman", faction: "tv", rarity: "Exclusive", titan: false, icon: "💖" },
  { id: 66, name: "Shadow TV Man", faction: "tv", rarity: "Mythic", titan: false, icon: "🌑" },
  { id: 67, name: "Frost DJ Speakerman", faction: "speaker", rarity: "Exclusive", titan: false, icon: "🧊" }
];

const ENDINGS_DATA = [
  { id: "win_classic", title: "1. First Victory", desc: "Win a Classic match against the Bot." },
  { id: "lose_classic", title: "2. Outsmarted", desc: "Guess the wrong unit and lose a match." },
  { id: "win_extreme", title: "3. 50-Card Master", desc: "Win a match in 50-Card Extreme Mode." },
  { id: "win_fast", title: "4. Speedrunner", desc: "Beat Fast Play before the 1:30 timer runs out." },
  { id: "streak_5", title: "5. Unstoppable (5 Streak)", desc: "Win 5 games in a row." },
  { id: "pizza_secret", title: "6. Chef TV Man's Kitchen", desc: "Trigger the secret Pizza Rain command." },
  { id: "overtime_5m", title: "7. Overtime Survivor", desc: "Survive 5 minutes for a random overtime event." },
  { id: "wait_1m", title: "8. Testing Patience (1m)", desc: "Wait 1 minute in 'You Literally Can't Beat This'." },
  { id: "wait_5m", title: "9. Iron Will (5m)", desc: "Wait 5 minutes in 'You Literally Can't Beat This' (Unlocks TROLL BG)." },
  { id: "wait_10m", title: "10. Patience of a Lifetime (10m)", desc: "Wait 10 minutes in 'You Literally Can't Beat This' (Unlocks Troll Admin Panel!)." }
];

const BACKGROUNDS_DATA = [
  { id: "bg-default", name: "Default Dark", free: true },
  { id: "bg-cameraman", name: "Camera Blue", free: true },
  { id: "bg-speakerman", name: "Speaker Crimson", free: true },
  { id: "bg-tvman", name: "TV Void Purple", free: true },
  { id: "bg-clock", name: "Golden Clockwork", unlockEnding: "win_fast", hint: "Unlock: Beat Fast Play" },
  { id: "bg-pizza", name: "Chef's Pizzeria", unlockEnding: "pizza_secret", hint: "Unlock: Secret Pizza Ending" },
  { id: "bg-troll", name: "TROLL TROLL TROLL", unlockEnding: "wait_5m", hint: "Unlock: Wait 5m in Impossible Mode" }
];

let saveState = JSON.parse(localStorage.getItem("ttdGuessWhoSave") || "null") || {
  unlockedEndings: [],
  winStreak: 0,
  selectedBg: "bg-default",
  trollUnlocked: false
};

function persistSave() {
  localStorage.setItem("ttdGuessWhoSave", JSON.stringify(saveState));
  updateGlobalUI();
}

let currentGame = { active: false, mode: "classic", board: [], eliminatedIds: new Set(), mySecret: null, opponentSecret: null, guessMode: false, secondsElapsed: 0, fastTimeLeft: 90, timerInterval: null, overtimeTriggered: false, wait1Triggered: false, wait5Triggered: false, wait10Triggered: false };
let peer = null, conn = null;
function startGame(mode, sharedBoardIds = null) {
  clearInterval(currentGame.timerInterval);
  const deckSize = (mode === "extreme" || mode === "impossible") ? 50 : 24;
  const chosenUnits = sharedBoardIds ? sharedBoardIds.map(id => UNITS.find(u => u.id === id)).filter(Boolean) : [...UNITS].sort(() => Math.random() - 0.5).slice(0, deckSize);
  const mySecret = chosenUnits[Math.floor(Math.random() * chosenUnits.length)];
  const opponentSecret = chosenUnits[Math.floor(Math.random() * chosenUnits.length)];
  currentGame = { active: true, mode, board: chosenUnits, eliminatedIds: new Set(), mySecret, opponentSecret, guessMode: false, secondsElapsed: 0, fastTimeLeft: 90, timerInterval: null, overtimeTriggered: false, wait1Triggered: false, wait5Triggered: false, wait10Triggered: false };
  document.getElementById("menuView").classList.add("hidden");
  document.getElementById("gameView").classList.remove("hidden");
  document.getElementById("modeBadge").textContent = mode.toUpperCase();
  document.getElementById("yourSecretUnit").textContent = mySecret.icon + " " + mySecret.name;
  document.getElementById("menuSecretName").textContent = mySecret.name;
  document.getElementById("guessModeBtn").textContent = "🎯 Make Final Guess";
  document.getElementById("chatLog").innerHTML = "";
  addChatMessage("Match started (" + mode.toUpperCase() + ")! Secret: " + mySecret.name + ".", "sys");
  renderBoard();
  updateGlobalUI();
  currentGame.timerInterval = setInterval(gameTick, 1000);
}

function gameTick() {
  if (!currentGame.active) return;
  currentGame.secondsElapsed++;
  if (currentGame.mode === "fast") {
    currentGame.fastTimeLeft--;
    const m = Math.floor(currentGame.fastTimeLeft / 60);
    const s = String(currentGame.fastTimeLeft % 60).padStart(2, "0");
    document.getElementById("timerBadge").textContent = "⚡ " + m + ":" + s;
    if (currentGame.fastTimeLeft <= 0) { endMatch(false, "Time ran out in Fast Play!", "lose_classic"); return; }
  } else {
    const m = String(Math.floor(currentGame.secondsElapsed / 60)).padStart(2, "0");
    const s = String(currentGame.secondsElapsed % 60).padStart(2, "0");
    document.getElementById("timerBadge").textContent = "⏱️ " + m + ":" + s;
  }
  if (currentGame.secondsElapsed >= 300 && !currentGame.overtimeTriggered) {
    currentGame.overtimeTriggered = true;
    unlockEnding("overtime_5m");
    addChatMessage("⏰ 5-MINUTE OVERTIME! Random board scramble!", "sys");
    shuffleBoardPositions();
  }
  if (currentGame.mode === "impossible") {
    if (currentGame.secondsElapsed >= 60 && !currentGame.wait1Triggered) { currentGame.wait1Triggered = true; unlockEnding("wait_1m"); addChatMessage("⏳ 1m Survived! Unlocked Ending 8!", "sys"); }
    if (currentGame.secondsElapsed >= 300 && !currentGame.wait5Triggered) { currentGame.wait5Triggered = true; unlockEnding("wait_5m"); addChatMessage("🔥 5m Survived! Unlocked TROLL BG!", "sys"); }
    if (currentGame.secondsElapsed >= 600 && !currentGame.wait10Triggered) { currentGame.wait10Triggered = true; saveState.trollUnlocked = true; persistSave(); unlockEnding("wait_10m"); addChatMessage("👑 10m Survived! Unlocked Troll Panel!", "sys"); }
  }
}

function renderBoard() {
  const grid = document.getElementById("boardGrid");
  grid.innerHTML = "";
  currentGame.board.forEach(unit => {
    const card = document.createElement("div");
    card.className = "unit-card" + (currentGame.eliminatedIds.has(unit.id) ? " eliminated" : "") + (currentGame.mySecret && unit.id === currentGame.mySecret.id ? " secret-pick" : "");
    card.innerHTML = '<div class="unit-icon">' + unit.icon + '</div><div class="unit-name">' + unit.name + '</div><span class="unit-rarity r-' + unit.rarity + '">' + unit.rarity + '</span>';
    card.onclick = () => handleCardClick(unit);
    grid.appendChild(card);
  });
  const left = currentGame.board.length - currentGame.eliminatedIds.size;
  document.getElementById("remainingBadge").textContent = "Cards Left: " + left;
}

function handleCardClick(unit) {
  if (!currentGame.active) return;
  if (currentGame.guessMode) {
    if (!confirm("🎯 Lock in final guess: " + unit.name + "?")) return;
    if (currentGame.mode === "online" && conn && conn.open) {
      conn.send({ type: "guess", unitId: unit.id, unitName: unit.name });
      addChatMessage("🎯 You guessed " + unit.name + "!", "sys");
      currentGame.guessMode = false;
      document.getElementById("guessModeBtn").textContent = "🎯 Make Final Guess";
      return;
    }
    if (currentGame.opponentSecret && unit.id === currentGame.opponentSecret.id) {
      let endId = currentGame.mode === "extreme" ? "win_extreme" : currentGame.mode === "fast" ? "win_fast" : "win_classic";
      endMatch(true, "🎉 CORRECT! It was " + unit.name + "!", endId);
    } else {
      const actual = currentGame.opponentSecret ? currentGame.opponentSecret.name : "Unknown";
      endMatch(false, "❌ WRONG! Secret was " + actual + ".", "lose_classic");
    }
    return;
  }
  currentGame.eliminatedIds.has(unit.id) ? currentGame.eliminatedIds.delete(unit.id) : currentGame.eliminatedIds.add(unit.id);
  renderBoard();
}

function toggleGuessMode() {
  currentGame.guessMode = !currentGame.guessMode;
  const btn = document.getElementById("guessModeBtn");
  btn.textContent = currentGame.guessMode ? "❌ Cancel Guess" : "🎯 Make Final Guess";
  btn.classList.toggle("btn-danger", currentGame.guessMode);
}

function resetBoardEliminations() { currentGame.eliminatedIds.clear(); renderBoard(); }

function quickClear(s) {
  if (!currentGame.active) return;
  let c = 0;
  currentGame.board.forEach(u => {
    const match = (s === "titan" && u.titan) || (s === "camera" && u.faction === "camera") || (s === "speaker" && u.faction === "speaker") || (s === "tv" && u.faction === "tv") || (s === "clock" && u.faction === "clock") || (s === "drill" && u.faction === "drill") || (s === "ultimate" && u.rarity === "Ultimate") || (s === "godly" && u.rarity === "Godly") || (s === "chef" && u.chef);
    if (match && !currentGame.eliminatedIds.has(u.id)) { currentGame.eliminatedIds.add(u.id); c++; }
  });
  addChatMessage("⚡ Quick-Cleared " + c + " " + s.toUpperCase() + " cards!", "sys");
  renderBoard();
}

function endMatch(won, msg, endId) {
  currentGame.active = false;
  clearInterval(currentGame.timerInterval);
  saveState.winStreak = won ? saveState.winStreak + 1 : 0;
  if (saveState.winStreak >= 5) unlockEnding("streak_5");
  if (endId) unlockEnding(endId);
  persistSave();
  addChatMessage(msg, "sys");
  alert(msg);
}

function returnToMenu() {
  currentGame.active = false;
  clearInterval(currentGame.timerInterval);
  document.getElementById("gameView").classList.add("hidden");
  document.getElementById("menuView").classList.remove("hidden");
  updateGlobalUI();
}

function addChatMessage(text, type = "bot") {
  const log = document.getElementById("chatLog");
  const div = document.createElement("div");
  div.className = "chat-msg " + type;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function sendChat() {
  const input = document.getElementById("chatInput");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  if (text.toLowerCase() === "/pizza" || text.toLowerCase() === "pizza rain") { triggerPizzaRain(); unlockEnding("pizza_secret"); addChatMessage("🍕 Chef TV Man triggered Pizza Rain!", "sys"); return; }
  addChatMessage("You: " + text, "friend");
  if (currentGame.mode === "online" && conn && conn.open) { conn.send({ type: "chat", text }); return; }
  setTimeout(() => respondAsBot(text), 400);
}

function askPreset(q) { document.getElementById("chatInput").value = q; sendChat(); }
function sendQuickReply(r) { addChatMessage("You: " + r, "friend"); if (currentGame.mode === "online" && conn && conn.open) conn.send({ type: "chat", text: r }); }

function respondAsBot(question) {
  const s = currentGame.opponentSecret;
  if (!s) return;
  const q = question.toLowerCase();
  let ans = q.includes("titan") ? s.titan : q.includes("camera") ? s.faction === "camera" : q.includes("speaker") ? s.faction === "speaker" : q.includes("tv") ? s.faction === "tv" : q.includes("clock") ? s.faction === "clock" : q.includes("drill") ? s.faction === "drill" : (q.includes("chef") || q.includes("pizza")) ? Boolean(s.chef) : q.includes("ultimate") ? s.rarity === "Ultimate" : q.includes("godly") ? s.rarity === "Godly" : null;
  addChatMessage(ans !== null ? "🤖 Bot: " + (ans ? "YES ✅" : "NO ❌") : "🤖 Bot: Ask about Titan, Camera, Speaker, TV, Clock, Drill, Godly, or Ultimate!", "bot");
}

function hostOnlineRoom() {
  peer = new Peer("TTD-" + Math.floor(1000 + Math.random() * 9000));
  peer.on("open", id => { document.getElementById("myPeerId").textContent = id; });
  peer.on("connection", c => {
    conn = c;
    setupPeerListeners();
    const deck = [...UNITS].sort(() => Math.random() - 0.5).slice(0, 24).map(u => u.id);
    startGame("online", deck);
    conn.on("open", () => { conn.send({ type: "start", deck }); addChatMessage("🟢 Friend connected!", "sys"); });
  });
}

function joinOnlineRoom() {
  const targetId = document.getElementById("joinPeerInput").value.trim().toUpperCase();
  if (!targetId) return;
  peer = new Peer();
  peer.on("open", () => { conn = peer.connect(targetId); setupPeerListeners(); });
}

function setupPeerListeners() {
  conn.on("data", data => {
    if (data.type === "start") { startGame("online", data.deck); addChatMessage("🟢 Joined room!", "sys"); }
    else if (data.type === "chat") addChatMessage("Friend: " + data.text, "friend");
    else if (data.type === "jumpscare") triggerJumpscare(false);
    else if (data.type === "guess") {
      const ok = currentGame.mySecret && data.unitId === currentGame.mySecret.id;
      conn.send({ type: "guessResult", correct: ok, secretName: currentGame.mySecret.name });
      ok ? endMatch(false, "Friend guessed " + currentGame.mySecret.name + " and won!", "lose_classic") : addChatMessage("Friend guessed " + data.unitName + " — WRONG!", "sys");
    } else if (data.type === "guessResult") {
      data.correct ? endMatch(true, "🎉 YOU WIN! Guessed " + data.secretName + "!", "win_classic") : endMatch(false, "❌ Wrong! Secret was " + data.secretName + ".", "lose_classic");
    }
  });
}

function unlockEnding(id) {
  if (!saveState.unlockedEndings.includes(id)) {
    saveState.unlockedEndings.push(id);
    const f = ENDINGS_DATA.find(e => e.id === id);
    if (f) addChatMessage("🏆 ENDING UNLOCKED: " + f.title + "!", "sys");
    persistSave();
  }
}

function renderEndingsModal() {
  document.getElementById("endingsList").innerHTML = ENDINGS_DATA.map(e => saveState.unlockedEndings.includes(e.id) ? '<div class="ending-item unlocked"><strong>✅ ' + e.title + '</strong><div style="font-size:0.82rem;color:#cbd5e1;">' + e.desc + '</div></div>' : '<div class="ending-item"><strong>🔒 ??? Locked Ending</strong><div style="font-size:0.8rem;color:#64748b;">Hint hidden until unlocked...</div></div>').join("");
}

function renderBgModal() {
  const list = document.getElementById("bgList");
  list.innerHTML = "";
  BACKGROUNDS_DATA.forEach(bg => {
    const ok = bg.free || saveState.unlockedEndings.includes(bg.unlockEnding);
    const btn = document.createElement("button");
    btn.className = "btn" + (saveState.selectedBg === bg.id ? " btn-primary" : "");
    btn.disabled = !ok;
    btn.textContent = ok ? "🎨 " + bg.name : "🔒 " + bg.name + " (" + bg.hint + ")";
    btn.onclick = () => { saveState.selectedBg = bg.id; document.body.className = bg.id; persistSave(); renderBgModal(); };
    list.appendChild(btn);
  });
}

function triggerPizzaRain() {
  for (let i = 0; i < 24; i++) {
    const p = document.createElement("div");
    p.className = "pizza-drop";
    p.textContent = "🍕";
    p.style.left = Math.random() * 95 + "vw";
    p.style.animationDelay = (Math.random() * 1.1) + "s";
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 3800);
  }
}

function triggerJumpscare(send = false) {
  if (send && conn && conn.open) conn.send({ type: "jumpscare" });
  const el = document.getElementById("jumpscareOverlay");
  el.style.display = "flex";
  setTimeout(() => { el.style.display = "none"; }, 1500);
}

function shuffleBoardPositions() { if (currentGame.active) { currentGame.board.sort(() => Math.random() - 0.5); renderBoard(); } }
function autoWinMatch() { if (currentGame.active && currentGame.opponentSecret) { closeModal("trollModal"); endMatch(true, "👑 TROLL WIN! Secret was " + currentGame.opponentSecret.name + "!", "win_classic"); } }
function openModal(id) { if (id === "endingsModal") renderEndingsModal(); if (id === "bgModal") renderBgModal(); document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }

function updateGlobalUI() {
  document.body.className = saveState.selectedBg || "bg-default";
  document.getElementById("endingCount").textContent = saveState.unlockedEndings.length;
  document.getElementById("winStreakDisplay").textContent = saveState.winStreak;
  if (saveState.trollUnlocked || saveState.unlockedEndings.includes("wait_10m")) document.getElementById("trollPanelBtn").classList.remove("hidden");
}

updateGlobalUI();
