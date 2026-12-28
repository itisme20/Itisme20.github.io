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

const BOOST_CODES = {
  HALFBOARD: { name: "Remove Half Board (50%)", type: "fraction", ratio: 0.50 },
  QUARTER: { name: "Remove Quarter Board (25%)", type: "fraction", ratio: 0.25 },
  SNIPER: { name: "Snipe 3 Cards", type: "count", count: 3 },
  PIZZATIME: { name: "Chef's Pizza Slice (30%)", type: "pizza", ratio: 0.30 },
  FREEZE: { name: "Titan Freeze (+30s / -4 Cards)", type: "freeze", count: 4 },
  ADMIN: { name: "Admin Nuke (75%)", type: "fraction", ratio: 0.75 }
};

const ENDINGS_DATA = [
  { id: "win_classic", title: "1. First Victory", desc: "Win a Solo Standard match (Unlocks Secret Ending Panel!)." },
  { id: "lose_classic", title: "2. Outsmarted", desc: "Guess the wrong unit and lose a match." },
  { id: "win_extreme", title: "3. 50-Card Master", desc: "Win a match in 50-Card Extreme." },
  { id: "win_fast", title: "4. Speedrunner", desc: "Beat Fast Play before 1m 30s runs out." },
  { id: "timeout_fast", title: "5. Out of Time", desc: "Run out of time in Fast Play mode." },
  { id: "streak_5", title: "6. Unstoppable (5 Streak)", desc: "Win 5 games in a row." },
  { id: "pizza_secret", title: "7. Chef TV Man's Kitchen", desc: "Trigger Pizza Rain from the Secret Ending Panel." },
  { id: "boost_user", title: "8. Code Breaker", desc: "Activate and use a redeemed board boost." },
  { id: "overtime_5m", title: "9. Overtime Survivor", desc: "Trigger a 5-minute overtime random board event." },
  { id: "online_win", title: "10. Friend Destroyer", desc: "Win an online multiplayer match." },
  { id: "wait_1m", title: "11. Testing Patience (1m)", desc: "Wait 1 minute in 'You Literally Can't Beat This'." },
  { id: "wait_5m", title: "12. Iron Will (5m)", desc: "Wait 5 minutes in 'You Literally Can't Beat This' (Unlocks TROLL Theme!)." },
  { id: "wait_10m", title: "13. Patience of a Lifetime (10m)", desc: "Wait 10 minutes in 'You Literally Can't Beat This' (Unlocks Admin Instant Win!)." },
  { id: "beat_impossible", title: "14. IMPOSSIBLE VICTORY", desc: "Actually beat 'You Literally Can't Beat This'!" },
  { id: "clear_all_wrong", title: "15. Blindfolded", desc: "Eliminate every single card except 1." },
  { id: "ultimate_pick", title: "16. Ultimate Destiny", desc: "Win when the secret unit is an Ultimate rarity." }
];

const BACKGROUNDS_DATA = [
  { id: "bg-default", name: "Default Dark", free: true },
  { id: "bg-camera", name: "Camera Blue", free: true },
  { id: "bg-speaker", name: "Speaker Red", free: true },
  { id: "bg-tv", name: "TV Purple", free: true },
  { id: "bg-clock", name: "Clock Gold", free: true },
  { id: "bg-drill", name: "Drill Orange", free: true },
  { id: "bg-astro", name: "Astro Galaxy", free: true },
  { id: "bg-plaza", name: "Trading Plaza", free: true },
  { id: "bg-ultimate", name: "Ultimate Gold", free: true },
  { id: "bg-yeti", name: "Yeti Blizzard", free: true },
  { id: "bg-santa", name: "Santa Holiday", free: true },
  { id: "bg-neon", name: "Neon Cyber", free: true },
  { id: "bg-redorange", name: "Red & Orange", free: true },
  { id: "bg-blueyellow", name: "Blue & Yellow", free: true },
  { id: "bg-sinister", name: "Sinister Void", free: true },
  { id: "bg-pizza", name: "Chef's Pizzeria", unlockEnding: "pizza_secret" },
  { id: "bg-troll", name: "TROLL TROLL TROLL", unlockEnding: "wait_5m" }
];

let saveState = JSON.parse(localStorage.getItem("ttdGuessWhoSave") || "null") || {
  unlockedEndings: [],
  winStreak: 0,
  selectedBg: "bg-redorange",
  activeBoost: null,
  unactiveBoosts: [],
  trollUnlocked: false
};
if (!Array.isArray(saveState.unactiveBoosts)) saveState.unactiveBoosts = [];

function persistSave() {
  localStorage.setItem("ttdGuessWhoSave", JSON.stringify(saveState));
  updateGlobalUI();
}

let currentGame = { active: false, mode: "classic", board: [], eliminatedIds: new Set(), mySecret: null, opponentSecret: null, guessMode: false, secondsElapsed: 0, fastTimeLeft: 90, timerInterval: null, overtimeTriggered: false, wait1Triggered: false, wait5Triggered: false, wait10Triggered: false };
let peer = null, conn = null;
function toggleBoostTab() {
  document.getElementById("boostTabDrawer").classList.toggle("hidden");
  renderBoostTab();
}

function redeemCode() {
  const input = document.getElementById("redeemCodeInput");
  const code = input.value.trim().toUpperCase();
  if (!code) return;
  const boostDef = BOOST_CODES[code];
  if (!boostDef) { alert("Invalid code! Click Valid Codes to see codes."); return; }
  const alreadyHave = (saveState.activeBoost && saveState.activeBoost.code === code) || saveState.unactiveBoosts.some(b => b.code === code);
  if (alreadyHave) { alert("You already have " + code + " in your Boosts Tab! Use it first."); return; }
  saveState.unactiveBoosts.push({ uid: Date.now() + Math.random(), code, ...boostDef });
  input.value = "";
  persistSave();
  renderBoostTab();
}

function setBoostActive(uid) {
  if (saveState.activeBoost !== null) { alert("You already have an ACTIVE boost (" + saveState.activeBoost.name + ")! Use or unactivate it first."); return; }
  const idx = saveState.unactiveBoosts.findIndex(b => b.uid === uid);
  if (idx === -1) return;
  const [chosen] = saveState.unactiveBoosts.splice(idx, 1);
  saveState.activeBoost = chosen;
  persistSave();
  renderBoostTab();
}

function setBoostUnactive() {
  if (!saveState.activeBoost) return;
  saveState.unactiveBoosts.push(saveState.activeBoost);
  saveState.activeBoost = null;
  persistSave();
  renderBoostTab();
}

function triggerActiveBoost() {
  if (!saveState.activeBoost) { alert("Activate a boost in the Boosts tab first!"); return; }
  if (!currentGame.active) { alert("Start a game first to use your Active Boost!"); return; }
  const boost = saveState.activeBoost;
  const candidates = currentGame.board.filter(u => !currentGame.eliminatedIds.has(u.id) && (!currentGame.opponentSecret || u.id !== currentGame.opponentSecret.id));
  if (boost.type === "freeze" && currentGame.mode === "fast") {
    currentGame.fastTimeLeft += 30;
    addChatMessage("ACTIVE BOOST (" + boost.code + "): Added +30s!", "sys");
  } else {
    const removeCount = (boost.type === "fraction" || boost.type === "pizza") ? Math.max(1, Math.floor(candidates.length * boost.ratio)) : Math.min(candidates.length, boost.count || 3);
    const toRemove = [...candidates].sort(() => Math.random() - 0.5).slice(0, removeCount);
    toRemove.forEach(u => currentGame.eliminatedIds.add(u.id));
    if (boost.type === "pizza") { triggerPizzaRain(); }
    addChatMessage("ACTIVE BOOST (" + boost.name + "): Removed " + toRemove.length + " non-secret cards!", "sys");
  }
  saveState.activeBoost = null;
  unlockEnding("boost_user");
  persistSave();
  renderBoostTab();
  renderBoard();
}

function renderBoostTab() {
  const activeEl = document.getElementById("activeBoostSlot");
  const unactiveEl = document.getElementById("unactiveBoostList");
  if (saveState.activeBoost) {
    const b = saveState.activeBoost;
    const dis = currentGame.active ? "" : "disabled";
    activeEl.innerHTML = '<div class="boost-item is-active"><div><span class="tag tag-on">ACTIVE</span> <strong>' + b.name + '</strong><div style="font-size:0.72rem;color:#94a3b8;">Code: ' + b.code + '</div></div><div style="display:flex;gap:5px;"><button class="btn btn-green" onclick="triggerActiveBoost()" ' + dis + '>Use</button><button class="btn" onclick="setBoostUnactive()">Unactivate</button></div></div>';
  } else {
    activeEl.innerHTML = '<div style="color:#64748b;font-size:0.8rem;margin-top:6px;">No active boost. Click Activate on an unactive boost!</div>';
  }
  if (saveState.unactiveBoosts.length === 0) {
    unactiveEl.innerHTML = '<div style="color:#64748b;font-size:0.8rem;margin-top:6px;">No unactive boosts. Enter a code above!</div>';
  } else {
    unactiveEl.innerHTML = saveState.unactiveBoosts.map(b => '<div class="boost-item"><div><span class="tag tag-off">UNACTIVE</span> <strong>' + b.name + '</strong><div style="font-size:0.72rem;color:#94a3b8;">Code: ' + b.code + '</div></div><button class="btn btn-blue" onclick="setBoostActive(' + b.uid + ')">Activate</button></div>').join("");
  }
}

function applyBackgroundTheme(bgId) {
  document.body.className = bgId;
  let trollWall = document.getElementById("trollTextWallpaper");
  if (bgId === "bg-troll") {
    if (!trollWall) {
      trollWall = document.createElement("div");
      trollWall.id = "trollTextWallpaper";
      trollWall.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden;font-size:1.4rem;font-weight:900;color:rgba(255,255,255,0.22);line-height:1.8;word-break:break-all;user-select:none;";
      trollWall.textContent = "TROLL TROLL TROLL ".repeat(180);
      document.body.prepend(trollWall);
    }
  } else if (trollWall) {
    trollWall.remove();
  }
}

function renderBgGrid() {
  const grid = document.getElementById("bgGrid");
  grid.innerHTML = "";
  BACKGROUNDS_DATA.forEach(bg => {
    const ok = bg.free || saveState.unlockedEndings.includes(bg.unlockEnding);
    const btn = document.createElement("button");
    btn.className = "bg-pill" + (saveState.selectedBg === bg.id ? " selected" : "");
    btn.disabled = !ok;
    btn.textContent = ok ? bg.name : "🔒 Locked Theme";
    btn.onclick = () => {
      saveState.selectedBg = bg.id;
      applyBackgroundTheme(bg.id);
      persistSave();
      renderBgGrid();
    };
    grid.appendChild(btn);
  });
}

function startGame(mode, sharedBoardIds = null) {
  clearInterval(currentGame.timerInterval);
  const deckSize = (mode === "extreme" || mode === "impossible") ? 50 : 24;
  const chosenUnits = sharedBoardIds ? sharedBoardIds.map(id => UNITS.find(u => u.id === id)).filter(Boolean) : [...UNITS].sort(() => Math.random() - 0.5).slice(0, deckSize);
  const mySecret = chosenUnits[Math.floor(Math.random() * chosenUnits.length)];
  const opponentSecret = chosenUnits[Math.floor(Math.random() * chosenUnits.length)];
  currentGame = { active: true, mode, board: chosenUnits, eliminatedIds: new Set(), mySecret, opponentSecret, guessMode: false, secondsElapsed: 0, fastTimeLeft: 90, timerInterval: null, overtimeTriggered: false, wait1Triggered: false, wait5Triggered: false, wait10Triggered: false };
  document.getElementById("welcomeScreen").classList.add("hidden");
  document.getElementById("gameView").classList.remove("hidden");
  document.getElementById("modeBadge").textContent = mode.toUpperCase();
  document.getElementById("yourSecretUnit").textContent = mySecret.icon + " " + mySecret.name;
  document.getElementById("guessModeBtn").textContent = "🎯 Make Final Guess";
  document.getElementById("chatLog").innerHTML = "";
  addChatMessage("Match started (" + mode.toUpperCase() + ")! Secret: " + mySecret.name + ".", "sys");
  if (mode === "impossible") {
    addChatMessage("💀 5 Bots vs You! Survive 1m, 5m, and 10m to unlock secret rewards...", "sys");
  }
  renderBoard();
  renderBoostTab();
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
    if (currentGame.fastTimeLeft <= 0) { endMatch(false, "Time ran out in Fast Play!", "timeout_fast"); return; }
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
    if (currentGame.secondsElapsed >= 60 && !currentGame.wait1Triggered) { currentGame.wait1Triggered = true; unlockEnding("wait_1m"); addChatMessage("⏳ 1m Survived! Unlocked Testing Patience ending!", "sys"); }
    if (currentGame.secondsElapsed >= 300 && !currentGame.wait5Triggered) { currentGame.wait5Triggered = true; unlockEnding("wait_5m"); renderBgGrid(); addChatMessage("🔥 5m Survived! Unlocked TROLL TROLL TROLL background!", "sys"); }
    if (currentGame.secondsElapsed >= 600 && !currentGame.wait10Triggered) { currentGame.wait10Triggered = true; saveState.trollUnlocked = true; persistSave(); unlockEnding("wait_10m"); addChatMessage("👑 10m Survived! Unlocked 10m Admin Instant Win!", "sys"); }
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
  if (left === 1 && currentGame.active) unlockEnding("clear_all_wrong");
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
      let endId = currentGame.mode === "extreme" ? "win_extreme" : currentGame.mode === "fast" ? "win_fast" : currentGame.mode === "impossible" ? "beat_impossible" : "win_classic";
      if (unit.rarity === "Ultimate") unlockEnding("ultimate_pick");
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
  btn.classList.toggle("btn-red", currentGame.guessMode);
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
  renderBoostTab();
  renderBgGrid();
  addChatMessage(msg, "sys");
  alert(msg);
}

function returnToMenu() {
  currentGame.active = false;
  clearInterval(currentGame.timerInterval);
  document.getElementById("gameView").classList.add("hidden");
  document.getElementById("welcomeScreen").classList.remove("hidden");
  renderBoostTab();
  renderBgGrid();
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
  const fourDigit = String(Math.floor(1000 + Math.random() * 9000));
  document.getElementById("hostCodeBox").classList.remove("hidden");
  document.getElementById("myPeerId").textContent = fourDigit;
  peer = new Peer("TTD-" + fourDigit);
  peer.on("connection", c => {
    conn = c;
    setupPeerListeners();
    const deck = [...UNITS].sort(() => Math.random() - 0.5).slice(0, 24).map(u => u.id);
    startGame("online", deck);
    conn.on("open", () => { conn.send({ type: "start", deck }); addChatMessage("🟢 Friend connected!", "sys"); });
  });
}

function joinOnlineRoom() {
  let raw = document.getElementById("joinPeerInput").value.trim().toUpperCase();
  if (!raw) return;
  const targetId = raw.startsWith("TTD-") ? raw : "TTD-" + raw;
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
      data.correct ? endMatch(true, "🎉 YOU WIN! Guessed " + data.secretName + "!", "online_win") : endMatch(false, "❌ Wrong! Secret was " + data.secretName + ".", "lose_classic");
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

function triggerPizzaRain() {
  unlockEnding("pizza_secret");
  renderBgGrid();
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
function autoWinMatch() { if (currentGame.active && currentGame.opponentSecret) { closeModal("secretModal"); endMatch(true, "👑 ADMIN WIN! Secret was " + currentGame.opponentSecret.name + "!", "win_classic"); } }
function openModal(id) { if (id === "endingsModal") renderEndingsModal(); document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }

function updateGlobalUI() {
  applyBackgroundTheme(saveState.selectedBg || "bg-redorange");
  document.getElementById("endingCount").textContent = saveState.unlockedEndings.length;
  document.getElementById("winStreakDisplay").textContent = saveState.winStreak;
  const count = saveState.unactiveBoosts.length + (saveState.activeBoost ? 1 : 0);
  document.getElementById("headerBoostBadge").textContent = count;
  document.getElementById("gameBoostBadge").textContent = count;
  const qBtn = document.getElementById("quickTriggerActiveBtn");
  if (currentGame.active && saveState.activeBoost) { qBtn.classList.remove("hidden"); qBtn.textContent = "⚡ Use: " + saveState.activeBoost.name; }
  else { qBtn.classList.add("hidden"); }

  if (saveState.unlockedEndings.length > 0) {
    document.getElementById("secretPanelBtn").classList.remove("hidden");
    document.getElementById("gameSecretPanelBtn").classList.remove("hidden");
  }
  if (saveState.trollUnlocked || saveState.unlockedEndings.includes("wait_10m")) {
    document.getElementById("trollInstantWinBtn").classList.remove("hidden");
  }
}

renderBgGrid();
renderBoostTab();
updateGlobalUI();
