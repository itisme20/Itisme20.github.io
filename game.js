    /* Active Game View */
    #gameView { max-width: 1220px; margin: 0 auto; padding: 14px; text-align: center; }
    .hud-bar { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 8px; background: rgba(15,23,42,0.92); padding: 10px; border-radius: 12px; border: 1px solid #334155; margin-bottom: 10px; }
    .pill { background: #1e293b; border: 1px solid #475569; padding: 5px 11px; border-radius: 999px; font-size: 0.83rem; font-weight: 700; }

    .qc-bar { display: flex; flex-wrap: wrap; justify-content: center; gap: 5px; align-items: center; background: rgba(15,23,42,0.9); border: 1px solid #475569; border-radius: 10px; padding: 8px; margin-bottom: 12px; }
    .qc-btn { background: #1e293b; color: #e2e8f0; border: 1px solid #475569; border-radius: 6px; padding: 4px 8px; font-size: 0.76rem; cursor: pointer; }
    .qc-btn:hover { border-color: #38bdf8; }

    .board-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); gap: 9px; margin-bottom: 14px; }
    .unit-card { background: #1e293b; border: 2px solid #475569; border-radius: 11px; padding: 9px 6px; cursor: pointer; position: relative; user-select: none; }
    .unit-card:hover { border-color: #38bdf8; }
    .unit-card.eliminated { opacity: 0.28; filter: grayscale(100%); }
    .unit-card.eliminated::after { content: "✖"; position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 2.3rem; color: #ef4444; font-weight: 900; }
    .unit-card.secret-pick { border-color: #22c55e; box-shadow: 0 0 12px rgba(34,197,94,0.5); }
    .unit-icon { font-size: 1.9rem; }
    .unit-name { font-size: 0.78rem; font-weight: 700; margin: 4px 0; }
    .unit-rarity { font-size: 0.64rem; padding: 2px 6px; border-radius: 99px; font-weight: 700; background: #334155; }
    .r-Ultimate { background: linear-gradient(90deg, #db2777, #7c3aed, #2563eb); }
    .r-Godly { background: #854d0e; color: #fef08a; }
    .r-Mythic { background: #991b1b; }
    .r-Exclusive { background: #065f46; }

    .chat-panel { text-align: left; background: rgba(15,23,42,0.95); border: 2px solid #334155; border-radius: 12px; padding: 12px; }
    .chat-log { height: 170px; overflow-y: auto; display: flex; flex-direction: column; gap: 5px; margin-bottom: 8px; font-size: 0.85rem; }
    .chat-msg { background: #1e293b; padding: 6px 10px; border-radius: 7px; }
    .chat-msg.bot { border-left: 3px solid #38bdf8; }
    .chat-msg.sys { border-left: 3px solid #f59e0b; color: #fde68a; }
    .chat-msg.friend { border-left: 3px solid #22c55e; }
    .chat-row { display: flex; gap: 6px; flex-wrap: wrap; }
    .chat-row input { flex: 1; background: #1e293b; border: 1px solid #475569; color: #fff; padding: 7px 10px; border-radius: 8px; }
    .quick-qs { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 8px; }

    .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.82); display: none; align-items: center; justify-content: center; z-index: 100; padding: 14px; text-align: left; }
    .modal-backdrop.open { display: flex; }
    .modal { background: #1e293b; border: 2px solid #475569; border-radius: 14px; max-width: 600px; width: 100%; max-height: 82vh; overflow-y: auto; padding: 16px; }
    .ending-item { background: #0f172a; border: 1px solid #334155; border-radius: 8px; padding: 8px 10px; margin-bottom: 7px; }
    .ending-item.unlocked { border-color: #22c55e; }

    .pizza-drop { position: fixed; top: -40px; font-size: 2rem; z-index: 200; pointer-events: none; animation: fallPizza 2.5s linear forwards; }
    @keyframes fallPizza { to { transform: translateY(110vh) rotate(360deg); } }
    #jumpscareOverlay { position: fixed; inset: 0; background: #000; color: #ef4444; display: none; flex-direction: column; align-items: center; justify-content: center; z-index: 999; font-size: 3rem; font-weight: 900; text-align: center; }
    .hidden { display: none !important; }
  </style>
</head>
<body class="bg-default">

  <!-- CLASSIC WELCOME SCREEN -->
  <div id="titleScreen">
    <div class="lobby-card">
      <div class="lobby-title">🚽 Welcome to Ultimate TTD Guess Who!</div>
      <div class="lobby-sub">67-Unit Roster • Win Streak: <strong id="winStreakDisplay">0</strong> • Last Secret: <strong id="menuSecretName">None</strong></div>

      <div class="lobby-stack">
        <button class="lobby-btn host" onclick="toggleLobbyPanel('hostPanel')">🌐 Host a Game</button>
        <div id="hostPanel" class="sub-box hidden">
          <div>Share this Room Code with your friend:</div>
          <div style="font-size:1.3rem; font-weight:900; color:#38bdf8; margin:6px 0;" id="myPeerId">Not Created Yet</div>
          <button class="btn btn-blue" onclick="hostOnlineRoom()">Generate Room Code</button>
        </div>

        <button class="lobby-btn join" onclick="toggleLobbyPanel('joinPanel')">🔗 Join a Game</button>
        <div id="joinPanel" class="sub-box hidden">
          <input type="text" id="joinPeerInput" placeholder="Enter Friend's Room Code..." style="background:#0f172a; border:1px solid #475569; color:#fff; padding:8px 12px; border-radius:8px; width:210px;" />
          <button class="btn btn-green" onclick="joinOnlineRoom()">Connect</button>
        </div>

        <button class="lobby-btn modes" onclick="toggleLobbyPanel('modesPanel')">🎮 Game Modes</button>
        <div id="modesPanel" class="sub-box hidden" style="grid-template-columns:1fr 1fr; gap:8px;">
          <button class="btn btn-blue" onclick="startGame('classic')">🤖 Classic (24 Cards)</button>
          <button class="btn btn-gold" onclick="startGame('extreme')">🔥 Extreme (50 Cards)</button>
          <button class="btn btn-purple" onclick="startGame('fast')">⚡ Fast Play (1:30)</button>
          <button class="btn btn-red" onclick="startGame('impossible')">💀 You Literally Can't Beat This</button>
        </div>

        <button class="lobby-btn boosts" onclick="toggleBoostTab()">⚡ Boosts (<span id="headerBoostBadge">0</span>)</button>
        <button class="lobby-btn endings" onclick="openModal('endingsModal')">🏆 Endings (<span id="endingCount">0</span>/16)</button>
        <button class="lobby-btn bgs" onclick="openModal('bgModal')">🎨 Backgrounds</button>
        <button id="trollPanelBtn" class="lobby-btn troll hidden" onclick="openModal('trollModal')">😈 Host Admin Troll Panel</button>
      </div>
    </div>
  </div>

  <!-- TINY BOOSTS TAB DRAWER -->
  <div id="boostTabDrawer" class="boost-drawer hidden">
    <div class="boost-top">
      <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
        <strong style="color:#2dd4bf;">⚡ Boosts Tab:</strong>
        <input type="text" id="redeemCodeInput" placeholder="Enter Code..." onkeydown="if(event.key==='Enter') redeemCode()" />
        <button class="btn btn-gold" onclick="redeemCode()">🎟️ Redeem</button>
        <button class="btn" onclick="openModal('codesModal')">📜 Codes</button>
      </div>
      <button class="btn" onclick="toggleBoostTab()">▲ Hide</button>
    </div>
    <div class="boost-cols">
      <div class="boost-col">
        <strong style="color:#4ade80; font-size:0.82rem;">🟢 ACTIVE BOOST (Max 1)</strong>
        <div id="activeBoostSlot"></div>
      </div>
      <div class="boost-col">
        <strong style="color:#94a3b8; font-size:0.82rem;">⚪ UNACTIVE BOOSTS (Redeemed)</strong>
        <div id="unactiveBoostList"></div>
      </div>
    </div>
  </div>

  <!-- ACTIVE GAME SCREEN -->
  <div id="gameView" class="hidden">
    <div class="hud-bar">
      <button class="btn" onclick="returnToMenu()">🏠 Welcome Screen</button>
      <button class="btn btn-blue" onclick="toggleBoostTab()">⚡ Boosts (<span id="gameBoostBadge">0</span>)</button>
      <span class="pill" id="modeBadge">CLASSIC</span>
      <span class="pill" id="timerBadge">⏱️ 00:00</span>
      <span class="pill" id="remainingBadge">Cards Left: 24</span>
      <span class="pill" style="border-color:#22c55e;">🤫 Secret: <span id="yourSecretUnit">?</span></span>
      <button id="quickTriggerActiveBtn" class="btn btn-green hidden" onclick="triggerActiveBoost()">⚡ Use Active Boost</button>
      <button class="btn btn-blue" onclick="toggleGuessMode()" id="guessModeBtn">🎯 Make Final Guess</button>
      <button class="btn" onclick="resetBoardEliminations()">🔄 Unflip All</button>
    </div>

    <div class="qc-bar">
      <span style="font-size:0.78rem; color:#94a3b8; font-weight:700;">⚡ Quick-Clear:</span>
      <button class="qc-btn" onclick="quickClear('titan')">Titans</button>
      <button class="qc-btn" onclick="quickClear('camera')">Camera</button>
      <button class="qc-btn" onclick="quickClear('speaker')">Speaker</button>
      <button class="qc-btn" onclick="quickClear('tv')">TV</button>
      <button class="qc-btn" onclick="quickClear('clock')">Clock</button>
      <button class="qc-btn" onclick="quickClear('drill')">Drill</button>
      <button class="qc-btn" onclick="quickClear('ultimate')">Ultimates</button>
      <button class="qc-btn" onclick="quickClear('godly')">Godlies</button>
      <button class="qc-btn" onclick="quickClear('chef')">Chefs</button>
    </div>

    <div id="boardGrid" class="board-grid"></div>

    <div class="chat-panel">
      <div class="chat-log" id="chatLog"></div>
      <div class="chat-row">
        <input type="text" id="chatInput" placeholder="Ask a question (e.g. Is it a Titan?) or type /pizza..." onkeydown="if(event.key==='Enter') sendChat()" />
        <button class="btn btn-blue" onclick="sendChat()">Send</button>
        <button class="btn btn-green" onclick="sendQuickReply('YES ✅')">YES</button>
        <button class="btn btn-red" onclick="sendQuickReply('NO ❌')">NO</button>
      </div>
      <div class="quick-qs">
        <button class="qc-btn" onclick="askPreset('Is your unit a Titan?')">Is it a Titan?</button>
        <button class="qc-btn" onclick="askPreset('Is it a Camera unit?')">Camera?</button>
        <button class="qc-btn" onclick="askPreset('Is it a TV unit?')">TV?</button>
        <button class="qc-btn" onclick="askPreset('Is it a Speaker unit?')">Speaker?</button>
        <button class="qc-btn" onclick="askPreset('Is it Clock or Drill?')">Clock/Drill?</button>
        <button class="qc-btn" onclick="askPreset('Is it Godly or Ultimate?')">Godly/Ultimate?</button>
      </div>
    </div>
  </div>

  <!-- MODALS -->
  <div id="endingsModal" class="modal-backdrop" onclick="if(event.target===this) closeModal('endingsModal')">
    <div class="modal"><div style="display:flex;justify-content:space-between;"><h2 style="margin:0;">🏆 Endings</h2><button class="btn" onclick="closeModal('endingsModal')">✖</button></div><div id="endingsList" style="margin-top:10px;"></div></div>
  </div>
  <div id="bgModal" class="modal-backdrop" onclick="if(event.target===this) closeModal('bgModal')">
    <div class="modal"><div style="display:flex;justify-content:space-between;"><h2 style="margin:0;">🎨 Backgrounds</h2><button class="btn" onclick="closeModal('bgModal')">✖</button></div><div id="bgList" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;"></div></div>
  </div>
  <div id="codesModal" class="modal-backdrop" onclick="if(event.target===this) closeModal('codesModal')">
    <div class="modal">
      <div style="display:flex;justify-content:space-between;"><h2 style="margin:0;">🎟️ Boost Codes</h2><button class="btn" onclick="closeModal('codesModal')">✖</button></div>
      <p style="font-size:0.84rem; color:#cbd5e1;">Redeem codes into your <strong>UNACTIVE</strong> tab. Activate 1 at a time—once used, redeem another code!</p>
      <div class="ending-item"><strong>HALFBOARD</strong> — Remove Half Board (50% of remaining non-secret cards)</div>
      <div class="ending-item"><strong>QUARTER</strong> — Remove Quarter Board (25% of remaining non-secret cards)</div>
      <div class="ending-item"><strong>SNIPER</strong> — Snipe 3 random non-secret cards</div>
      <div class="ending-item"><strong>PIZZATIME</strong> — Remove 30% of cards + Pizza Rain</div>
      <div class="ending-item"><strong>FREEZE</strong> — +30s in Fast Play or remove 4 cards</div>
      <div class="ending-item"><strong>ADMIN</strong> — Admin Nuke (75% of remaining non-secret cards)</div>
    </div>
  </div>
  <div id="trollModal" class="modal-backdrop" onclick="if(event.target===this) closeModal('trollModal')">
    <div class="modal">
      <div style="display:flex;justify-content:space-between;"><h2 style="margin:0;color:#f87171;">😈 Troll Admin Panel</h2><button class="btn" onclick="closeModal('trollModal')">✖</button></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">
        <button class="btn btn-red" onclick="triggerJumpscare(true)">👻 Jumpscare</button>
        <button class="btn btn-gold" onclick="triggerPizzaRain()">🍕 Pizza Rain</button>
        <button class="btn btn-purple" onclick="shuffleBoardPositions()">🔀 Scramble Board</button>
        <button class="btn btn-blue" onclick="autoWinMatch()">👑 Instant Win</button>
      </div>
    </div>
  </div>
  <div id="jumpscareOverlay"><div>🚽 SKIBIDI JUMPSCARE! 👁️</div></div>
  <script src="game.js"></script>
</body>
</html>
function toggleLobbyPanel(id) {
  ["hostPanel", "joinPanel", "modesPanel"].forEach(p => {
    const el = document.getElementById(p);
    if (p === id) {
      el.classList.toggle("hidden");
      if (p === "modesPanel") el.style.display = el.classList.contains("hidden") ? "none" : "grid";
    } else {
      el.classList.add("hidden");
      if (p === "modesPanel") el.style.display = "none";
    }
  });
}

function toggleBoostTab() {
  document.getElementById("boostTabDrawer").classList.toggle("hidden");
  renderBoostTab();
}

function redeemCode() {
  const input = document.getElementById("redeemCodeInput");
  const code = input.value.trim().toUpperCase();
  if (!code) return;
  const boostDef = BOOST_CODES[code];
  if (!boostDef) { alert("Invalid code! Click Codes to see valid codes."); return; }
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
    if (boost.type === "pizza") { triggerPizzaRain(); unlockEnding("pizza_secret"); }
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

function startGame(mode, sharedBoardIds = null) {
  clearInterval(currentGame.timerInterval);
  const deckSize = (mode === "extreme" || mode === "impossible") ? 50 : 24;
  const chosenUnits = sharedBoardIds ? sharedBoardIds.map(id => UNITS.find(u => u.id === id)).filter(Boolean) : [...UNITS].sort(() => Math.random() - 0.5).slice(0, deckSize);
  const mySecret = chosenUnits[Math.floor(Math.random() * chosenUnits.length)];
  const opponentSecret = chosenUnits[Math.floor(Math.random() * chosenUnits.length)];
  currentGame = { active: true, mode, board: chosenUnits, eliminatedIds: new Set(), mySecret, opponentSecret, guessMode: false, secondsElapsed: 0, fastTimeLeft: 90, timerInterval: null, overtimeTriggered: false, wait1Triggered: false, wait5Triggered: false, wait10Triggered: false };
  document.getElementById("titleScreen").classList.add("hidden");
  document.getElementById("gameView").classList.remove("hidden");
  document.getElementById("modeBadge").textContent = mode.toUpperCase();
  document.getElementById("yourSecretUnit").textContent = mySecret.icon + " " + mySecret.name;
  document.getElementById("menuSecretName").textContent = mySecret.name;
  document.getElementById("guessModeBtn").textContent = "🎯 Make Final Guess";
  document.getElementById("chatLog").innerHTML = "";
  addChatMessage("Match started (" + mode.toUpperCase() + ")! Secret: " + mySecret.name + ".", "sys");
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
    if (currentGame.secondsElapsed >= 60 && !currentGame.wait1Triggered) { currentGame.wait1Triggered = true; unlockEnding("wait_1m"); addChatMessage("⏳ 1m Survived! Unlocked Ending 11!", "sys"); }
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
  addChatMessage(msg, "sys");
  alert(msg);
}

function returnToMenu() {
  currentGame.active = false;
  clearInterval(currentGame.timerInterval);
  document.getElementById("gameView").classList.add("hidden");
  document.getElementById("titleScreen").classList.remove("hidden");
  renderBoostTab();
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

function renderBgModal() {
  const list = document.getElementById("bgList");
  list.innerHTML = "";
  BACKGROUNDS_DATA.forEach(bg => {
    const ok = bg.free || saveState.unlockedEndings.includes(bg.unlockEnding);
    const btn = document.createElement("button");
    btn.className = "btn" + (saveState.selectedBg === bg.id ? " btn-blue" : "");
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
  const count = saveState.unactiveBoosts.length + (saveState.activeBoost ? 1 : 0);
  document.getElementById("headerBoostBadge").textContent = count;
  document.getElementById("gameBoostBadge").textContent = count;
  const qBtn = document.getElementById("quickTriggerActiveBtn");
  if (currentGame.active && saveState.activeBoost) { qBtn.classList.remove("hidden"); qBtn.textContent = "⚡ Use: " + saveState.activeBoost.name; }
  else { qBtn.classList.add("hidden"); }
  if (saveState.trollUnlocked || saveState.unlockedEndings.includes("wait_10m")) document.getElementById("trollPanelBtn").classList.remove("hidden");
}

renderBoostTab();
updateGlobalUI();
