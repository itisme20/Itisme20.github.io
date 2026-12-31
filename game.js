// ===== ULTIMATE TTD GUESS WHO! v4.3 — PART 1 OF 2 =====

const SAVE_KEY = 'ttd_guess_who_v43_save';

let state = {
  streak: 1,
  coins: 25,
  wipes: 96,
  blasterLv: 10,
  secrets: Array.from({ length: 15 }, (_, i) => i + 1),
  inventory: [],
  crates: { yt: 0, bm: 0, cb: 0 },
  luckBoostRounds: 0,
  clicks: 0,
  clickPower: 1,
  claimed10B: false,
  customDeck: [],
  usedCodes: [],
  blackMarketUnlocked: false
};

var boardTimerInterval = null;
var boardUnits = [];
var secretUnit = null;
var cartTapCount = 0;

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = { ...state, ...parsed };
    }
  } catch (e) {}
}

function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch (e) {}
  updateHUD();
}

function updateHUD() {
  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setTxt('statStreak', state.streak);
  setTxt('statCoins', state.coins);
  setTxt('statWipes', state.wipes);
  setTxt('statBlaster', state.blasterLv);
  setTxt('statSecrets', state.secrets.length);
  setTxt('invCount', state.inventory.length);
  setTxt('boostCount', state.wipes);
  setTxt('secretBtnCount', state.secrets.length);
  setTxt('arenaBlasterLv', state.blasterLv);
  setTxt('ownYt', state.crates.yt);
  setTxt('ownBm', state.crates.bm);
  setTxt('ownCb', state.crates.cb);
  setTxt('clickPowerDisplay', state.clickPower.toLocaleString());

  const bmSec = document.getElementById('secretBlackMarketSection');
  if (bmSec && state.blackMarketUnlocked) {
    bmSec.classList.remove('hidden');
  }
}

// ===== WEB AUDIO SFX =====
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playSFX(type) {
  try {
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;

    if (type === 'laser') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.14);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'siren') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.linearRampToValueAtTime(640, now + 0.35);
      osc.frequency.linearRampToValueAtTime(320, now + 0.7);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.75);
      osc.start(now);
      osc.stop(now + 0.76);
    } else if (type === 'shield') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(1040, now + 0.2);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.23);
    } else if (type === 'boom') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.45);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.46);
      osc.start(now);
      osc.stop(now + 0.48);
    }
  } catch (e) {}
}

// ===== 117 TTD UNIT ROSTER WITH ALL TRAITS =====
const BASE_UNITS = [
  { name: 'Cameraman', type: 'Camera', icon: '📷', rarity: 'basic', isTitan: false, isFlying: false, isYT: false, isUpgraded: false },
  { name: 'Large Cameraman', type: 'Camera', icon: '🎥', rarity: 'basic', isTitan: false, isFlying: false, isYT: false, isUpgraded: false },
  { name: 'Jetpack Cameraman', type: 'Camera', icon: '🚀', rarity: 'basic', isTitan: false, isFlying: true, isYT: false, isUpgraded: false },
  { name: 'Titan Cameraman', type: 'Camera', icon: '🤖', rarity: 'godly', isTitan: true, isFlying: true, isYT: false, isUpgraded: false },
  { name: 'Upgraded Titan Cameraman', type: 'Camera', icon: '🛡️', rarity: 'ultimate', isTitan: true, isFlying: true, isYT: false, isUpgraded: true },
  { name: 'Cyber Titan Cameraman', type: 'Camera', icon: '🦾', rarity: 'ultimate', isTitan: true, isFlying: true, isYT: false, isUpgraded: true },
  { name: 'Mafia Boss Cameraman', type: 'Camera', icon: '🎩', rarity: 'godly', isTitan: false, isFlying: false, isYT: false, isUpgraded: false },
  { name: 'Forcefield Cameraman', type: 'Camera', icon: '🔮', rarity: 'godly', isTitan: false, isFlying: false, isYT: false, isUpgraded: true },
  { name: 'Speakerman', type: 'Speaker', icon: '🔊', rarity: 'basic', isTitan: false, isFlying: false, isYT: false, isUpgraded: false },
  { name: 'Speaker Helicopter', type: 'Speaker', icon: '🚁', rarity: 'basic', isTitan: false, isFlying: true, isYT: false, isUpgraded: false },
  { name: 'Titan Speakerman', type: 'Speaker', icon: '🔴', rarity: 'godly', isTitan: true, isFlying: true, isYT: false, isUpgraded: false },
  { name: 'Upgraded Titan Speakerman', type: 'Speaker', icon: '🎸', rarity: 'ultimate', isTitan: true, isFlying: true, isYT: false, isUpgraded: true },
  { name: 'Hyper Titan Speakerman', type: 'Speaker', icon: '⚡', rarity: 'ultimate', isTitan: true, isFlying: true, isYT: false, isUpgraded: true },
  { name: 'TV Man', type: 'TV', icon: '📺', rarity: 'basic', isTitan: false, isFlying: false, isYT: false, isUpgraded: false },
  { name: 'Titan TV Man', type: 'TV', icon: '🟣', rarity: 'godly', isTitan: true, isFlying: false, isYT: false, isUpgraded: false },
  { name: 'Upgraded Titan TV Man', type: 'TV', icon: '🔮', rarity: 'ultimate', isTitan: true, isFlying: true, isYT: false, isUpgraded: true },
  { name: 'Titan Yeti TV Man', type: 'TV', icon: '❄️', rarity: 'ultimate', isTitan: true, isFlying: false, isYT: false, isUpgraded: true },
  { name: 'Chef TV Man', type: 'TV', icon: '👨‍🍳', rarity: 'godly', isTitan: false, isFlying: false, isYT: false, isUpgraded: false },
  { name: 'Santa TV Man', type: 'TV', icon: '🎅', rarity: 'godly', isTitan: false, isFlying: true, isYT: false, isUpgraded: false },
  { name: 'Titan Santa TV Man', type: 'TV', icon: '🎄', rarity: 'ultimate', isTitan: true, isFlying: true, isYT: false, isUpgraded: true },
  { name: 'Clockman', type: 'Clock', icon: '⏰', rarity: 'basic', isTitan: false, isFlying: false, isYT: false, isUpgraded: false },
  { name: 'Titan Clockman', type: 'Clock', icon: '🕰️', rarity: 'ultimate', isTitan: true, isFlying: true, isYT: false, isUpgraded: false },
  { name: 'Upgraded Titan Clockman', type: 'Clock', icon: '⏳', rarity: 'celestial', isTitan: true, isFlying: true, isYT: false, isUpgraded: true },
  { name: 'Shiny Titan Rewind Clockman', type: 'Clock', icon: '✨', rarity: 'celestial', isTitan: true, isFlying: true, isYT: false, isUpgraded: true },
  { name: 'Drillman', type: 'Elemental', icon: '🔩', rarity: 'basic', isTitan: false, isFlying: false, isYT: false, isUpgraded: false },
  { name: 'Titan Drillman', type: 'Elemental', icon: '🚜', rarity: 'ultimate', isTitan: true, isFlying: false, isYT: false, isUpgraded: false },
  { name: 'Upgraded Titan Drillman', type: 'Elemental', icon: '⚙️', rarity: 'ultimate', isTitan: true, isFlying: true, isYT: false, isUpgraded: true },
  { name: 'Dragon Titan Drillman', type: 'Elemental', icon: '🐉', rarity: 'celestial', isTitan: true, isFlying: true, isYT: false, isUpgraded: true },
  { name: 'Inferno Elemental', type: 'Elemental', icon: '🔥', rarity: 'godly', isTitan: false, isFlying: true, isYT: false, isUpgraded: false },
  { name: 'Frost Elemental', type: 'Elemental', icon: '🧊', rarity: 'godly', isTitan: false, isFlying: false, isYT: false, isUpgraded: false },
  { name: 'Telanthric', type: 'Camera', icon: '👑', rarity: 'celestial', isTitan: false, isFlying: true, isYT: true, isUpgraded: true },
  { name: 'Doodle', type: 'TV', icon: '🎨', rarity: 'ultimate', isTitan: false, isFlying: false, isYT: true, isUpgraded: false },
  { name: 'Arkey', type: 'Speaker', icon: '🕹️', rarity: 'ultimate', isTitan: false, isFlying: false, isYT: true, isUpgraded: false },
  { name: 'iamEvan', type: 'Clock', icon: '🌟', rarity: 'ultimate', isTitan: false, isFlying: true, isYT: true, isUpgraded: true },
  { name: 'Thinknoodles', type: 'Camera', icon: '🍜', rarity: 'godly', isTitan: false, isFlying: false, isYT: true, isUpgraded: false }
];

const FULL_ROSTER = [...BASE_UNITS];
const PREFIXES = ['Golden', 'Shadow', 'Astro', 'Cosmic', 'Neon', 'Void', 'Omega'];
let idx = 0;
while (FULL_ROSTER.length < 117) {
  const base = BASE_UNITS[idx % BASE_UNITS.length];
  const pref = PREFIXES[Math.floor(idx / BASE_UNITS.length) % PREFIXES.length];
  FULL_ROSTER.push({
    name: `${pref} ${base.name}`,
    type: base.type,
    icon: base.icon,
    rarity: idx % 19 === 0 ? 'celestial' : idx % 7 === 0 ? 'ultimate' : 'godly',
    isTitan: base.isTitan,
    isFlying: pref === 'Astro' || pref === 'Cosmic' ? true : base.isFlying,
    isYT: base.isYT,
    isUpgraded: pref === 'Omega' || pref === 'Astro' ? true : base.isUpgraded
  });
  idx++;
}

// ===== 5 ROBLOX CINEMATIC BOSSES =====
const CINEMATIC_BOSSES = [
  {
    name: 'Giant Boss Toilet',
    sprite: '🚽',
    maxHp: 1200,
    reward: 35,
    attackName: 'FLUSH SHOCKWAVE',
    introLine: 'A colossal steel toilet drops from the sky, cracking the arena floor!',
    phase2Line: '⚠️ PHASE 2: OVERDRIVE TURBO FLUSH ACTIVATED!'
  },
  {
    name: 'G-Man Toilet 4.0',
    sprite: '🕶️',
    maxHp: 2200,
    reward: 55,
    attackName: 'QUAD LASER BARRAGE',
    introLine: 'G-Man hovers into the spotlight, charging four crimson eye-lasers!',
    phase2Line: '⚠️ PHASE 2: RAGE CORE UNLOCKED — LASER SPEED DOUBLED!'
  },
  {
    name: 'Scientist Mech Toilet',
    sprite: '🧪',
    maxHp: 3400,
    reward: 80,
    attackName: 'ACID EMP BLAST',
    introLine: 'Heavy hydraulic footsteps shake the camera as Scientist Mech locks on!',
    phase2Line: '⚠️ PHASE 2: TOXIC OVERLOAD — ARENA GRAVITY SHIFTING!'
  },
  {
    name: 'Astro Juggernaut Toilet',
    sprite: '🛸',
    maxHp: 5000,
    reward: 115,
    attackName: 'WARP METEOR SLAM',
    introLine: 'Sonic boom! Astro Juggernaut warps directly in front of your Blaster!',
    phase2Line: '⚠️ PHASE 2: HYPERSPACE FURY — SHIELD TIMING CRITICAL!'
  },
  {
    name: 'Sinister Titan Clock Boss',
    sprite: '🌌',
    maxHp: 7500,
    reward: 200,
    attackName: 'TIME-STOP OBLITERATION',
    introLine: 'The sky fractures into gold gears as the Final Cinematic Boss awakens!',
    phase2Line: '⚠️ FINAL PHASE: REALITY COLLAPSE — UNLEASH EVERYTHING!'
  }
];
// ===== PART 2 OF 2: CINEMATIC BOSS RUSH, 15 QUICK-REMOVE FILTERS, 7-TAP BLACK MARKET & ALL BUTTONS =====

let bossState = {
  active: false,
  index: 0,
  hp: 0,
  maxHp: 0,
  phase2: false,
  playerHp: 100,
  shieldActive: false,
  attackPending: false,
  attackTimer: null,
  telegraphTimer: null,
  introLocked: false
};

function hideAllViews() {
  ['lobbyView', 'boardView', 'bossRushView', 'clickerView'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  });
}

function clearBossTimers() {
  if (bossState.attackTimer) clearTimeout(bossState.attackTimer);
  if (bossState.telegraphTimer) clearTimeout(bossState.telegraphTimer);
  bossState.attackTimer = null;
  bossState.telegraphTimer = null;
  bossState.attackPending = false;
  bossState.shieldActive = false;
  const tele = document.getElementById('telegraphBox');
  if (tele) tele.classList.add('hidden');
}

function returnToLobby() {
  clearBossTimers();
  bossState.active = false;
  if (boardTimerInterval) {
    clearInterval(boardTimerInterval);
    boardTimerInterval = null;
  }
  hideAllViews();
  document.getElementById('lobbyView').classList.remove('hidden');
  updateHUD();
}

function triggerScreenShake() {
  document.body.classList.remove('shake-active');
  void document.body.offsetWidth;
  document.body.classList.add('shake-active');
}

// ===== ROBLOX CINEMATIC BOSS RUSH =====
function startCinematicBossRush() {
  hideAllViews();
  document.getElementById('bossRushView').classList.remove('hidden');
  bossState.active = true;
  bossState.index = 0;
  bossState.playerHp = 100;
  updatePlayerHpUI();
  loadCinematicBoss(0);
}

function loadCinematicBoss(index) {
  clearBossTimers();
  const boss = CINEMATIC_BOSSES[index];
  if (!boss) return;

  bossState.index = index;
  bossState.hp = boss.maxHp;
  bossState.maxHp = boss.maxHp;
  bossState.phase2 = false;
  bossState.introLocked = true;

  document.getElementById('bossStageNum').textContent = index + 1;
  document.getElementById('bossNameDisplay').textContent = boss.name;
  document.getElementById('bossPhaseBadge').textContent = 'PHASE 1';
  document.getElementById('bossPhaseBadge').style.color = '#fb923c';
  document.getElementById('arenaBlasterLv').textContent = state.blasterLv;

  const sprite = document.getElementById('bossSprite');
  sprite.textContent = boss.sprite;
  sprite.classList.remove('zoom-in', 'hit-flash');

  updateBossHpUI();

  const banner = document.getElementById('cinematicBanner');
  banner.textContent = `⚠️ WARNING: ${boss.name.toUpperCase()} APPROACHING ⚠️`;
  banner.classList.add('show');
  document.getElementById('bossDialogue').textContent = boss.introLine;

  playSFX('siren');
  triggerScreenShake();

  setTimeout(() => {
    if (!bossState.active) return;
    sprite.classList.add('zoom-in');
    triggerScreenShake();
  }, 600);

  setTimeout(() => {
    if (!bossState.active) return;
    banner.classList.remove('show');
    bossState.introLocked = false;
    document.getElementById('bossDialogue').textContent = '🔫 TAP THE BOSS TO FIRE YOUR ZOOM BLASTER!';
    scheduleBossAttack();
  }, 1900);
}

function updateBossHpUI() {
  const pct = Math.max(0, (bossState.hp / bossState.maxHp) * 100);
  document.getElementById('bossHpBar').style.width = `${pct}%`;
  document.getElementById('bossHpText').textContent = `${Math.max(0, Math.ceil(bossState.hp))} / ${bossState.maxHp} HP`;
}

function updatePlayerHpUI() {
  const pct = Math.max(0, bossState.playerHp);
  document.getElementById('playerHpBar').style.width = `${pct}%`;
  document.getElementById('playerHpText').textContent = Math.max(0, Math.ceil(bossState.playerHp));
}

function fireBlasterAtBoss(event) {
  if (!bossState.active || bossState.introLocked || bossState.hp <= 0) return;

  playSFX('laser');

  const baseDmg = 25 + state.blasterLv * 24;
  const isCrit = Math.random() < 0.22;
  const dmg = isCrit ? Math.round(baseDmg * 1.6) : baseDmg;

  bossState.hp -= dmg;
  updateBossHpUI();

  const sprite = document.getElementById('bossSprite');
  sprite.classList.add('hit-flash');
  setTimeout(() => sprite.classList.remove('hit-flash'), 110);

  spawnLaserAndPopup(event, dmg, isCrit);

  const boss = CINEMATIC_BOSSES[bossState.index];
  if (!bossState.phase2 && bossState.hp > 0 && bossState.hp <= bossState.maxHp * 0.5) {
    bossState.phase2 = true;
    document.getElementById('bossPhaseBadge').textContent = '🔥 PHASE 2 ENRAGED';
    document.getElementById('bossPhaseBadge').style.color = '#ef4444';
    document.getElementById('bossDialogue').textContent = boss.phase2Line;
    playSFX('siren');
    triggerScreenShake();
  }

  if (bossState.hp <= 0) {
    handleBossDefeated();
  }
}

function spawnLaserAndPopup(event, dmg, isCrit) {
  const arena = document.getElementById('arenaStage');
  if (!arena) return;

  const beam = document.createElement('div');
  beam.className = 'laser-beam';
  arena.appendChild(beam);
  setTimeout(() => beam.remove(), 120);

  const popup = document.createElement('div');
  popup.className = 'dmg-popup';
  popup.textContent = isCrit ? `💥 CRIT -${dmg}!` : `-${dmg}`;
  if (isCrit) popup.style.color = '#f87171';

  const rect = arena.getBoundingClientRect();
  const x = event && event.clientX ? event.clientX - rect.left : rect.width / 2 + (Math.random() * 80 - 40);
  const y = event && event.clientY ? event.clientY - rect.top : rect.height / 2 - 20;
  popup.style.left = `${Math.max(20, Math.min(rect.width - 90, x))}px`;
  popup.style.top = `${Math.max(20, y)}px`;
  arena.appendChild(popup);
  setTimeout(() => popup.remove(), 750);
}

function scheduleBossAttack() {
  clearBossTimers();
  if (!bossState.active || bossState.hp <= 0) return;

  const boss = CINEMATIC_BOSSES[bossState.index];
  const waitMs = bossState.phase2 ? 2600 : 3800;

  bossState.attackTimer = setTimeout(() => {
    if (!bossState.active || bossState.hp <= 0) return;

    bossState.attackPending = true;
    bossState.shieldActive = false;
    const tele = document.getElementById('telegraphBox');
    tele.textContent = `⚠️ ${boss.attackName} INCOMING! TAP ⚡ DODGE / SHIELD!`;
    tele.classList.remove('hidden');
    playSFX('siren');

    const reactionWindow = bossState.phase2 ? 1350 : 1750;
    bossState.telegraphTimer = setTimeout(() => {
      if (!bossState.active || bossState.hp <= 0) return;
      tele.classList.add('hidden');
      bossState.attackPending = false;

      if (bossState.shieldActive) {
        document.getElementById('bossDialogue').textContent = `🛡️ BLOCKED ${boss.attackName}! ZERO DAMAGE TAKEN!`;
        playSFX('shield');
      } else {
        const hitDmg = bossState.phase2 ? 32 : 22;
        bossState.playerHp -= hitDmg;
        updatePlayerHpUI();
        triggerScreenShake();
        playSFX('boom');
        document.getElementById('bossDialogue').textContent = `💥 HIT BY ${boss.attackName}! (-${hitDmg} HP)`;

        if (bossState.playerHp <= 0) {
          clearBossTimers();
          alert(`💀 You were defeated by ${boss.name}! Upgrade your Blaster in the Coin Shop and try again!`);
          returnToLobby();
          return;
        }
      }

      bossState.shieldActive = false;
      scheduleBossAttack();
    }, reactionWindow);
  }, waitMs);
}

function activateShieldDodge() {
  if (!bossState.active || bossState.introLocked) return;
  bossState.shieldActive = true;
  playSFX('shield');
  const stage = document.getElementById('arenaStage');
  stage.style.borderColor = '#38bdf8';
  document.getElementById('bossDialogue').textContent = '🛡️ ENERGY SHIELD ACTIVE! READY TO DEFLECT!';
  setTimeout(() => {
    if (stage) stage.style.borderColor = '#475569';
  }, 1500);
}

function handleBossDefeated() {
  clearBossTimers();
  const boss = CINEMATIC_BOSSES[bossState.index];
  playSFX('boom');
  triggerScreenShake();
  launchFirework('2027');

  const coinGain = state.luckBoostRounds > 0 ? boss.reward * 2 : boss.reward;
  state.coins += coinGain;
  saveGame();

  document.getElementById('bossDialogue').textContent = `🏆 ${boss.name.toUpperCase()} DEFEATED! +${coinGain} COINS!`;

  setTimeout(() => {
    if (!bossState.active) return;
    if (bossState.index + 1 < CINEMATIC_BOSSES.length) {
      bossState.playerHp = Math.min(100, bossState.playerHp + 35);
      updatePlayerHpUI();
      loadCinematicBoss(bossState.index + 1);
    } else {
      state.streak += 1;
      if (state.luckBoostRounds > 0) state.luckBoostRounds -= 1;
      unlockSecret(16);
      saveGame();
      alert(`🎉 CINEMATIC BOSS RUSH COMPLETE! You defeated all 5 bosses and unlocked Secret Ending #16!`);
      returnToLobby();
    }
  }, 1600);
}

function upgradeBlasterInBattle() {
  if (state.blasterLv >= 10) return alert('🔫 Your Blaster is already at MAX Level 10!');
  if (state.coins < 60) return alert('🪙 You need 60 Coins to upgrade your Blaster!');
  state.coins -= 60;
  state.blasterLv += 1;
  saveGame();
  document.getElementById('arenaBlasterLv').textContent = state.blasterLv;
  playSFX('shield');
}

// ===== GUESS WHO BOARD & 15 QUICK-REMOVE FILTERS =====
function startBoardMode(mode, count) {
  hideAllViews();
  document.getElementById('boardView').classList.remove('hidden');
  if (boardTimerInterval) {
    clearInterval(boardTimerInterval);
    boardTimerInterval = null;
  }

  let pool = [...FULL_ROSTER];
  if (mode === 'custom' && state.customDeck.length >= 6) {
    pool = FULL_ROSTER.filter((u) => state.customDeck.includes(u.name));
  }

  pool.sort(() => Math.random() - 0.5);
  boardUnits = pool.slice(0, Math.min(count, pool.length)).map((u) => ({ ...u, eliminated: false }));
  secretUnit = boardUnits[Math.floor(Math.random() * boardUnits.length)];

  document.getElementById('secretTargetBanner').textContent =
    `🕵️ Mode: ${mode.toUpperCase()} — Tap cards to eliminate, or double-tap to make your FINAL GUESS!`;

  const timerEl = document.getElementById('boardTimer');
  if (mode === 'fast') {
    let timeLeft = 90;
    timerEl.textContent = '⏱️ 1:30';
    boardTimerInterval = setInterval(() => {
      timeLeft--;
      const m = Math.floor(timeLeft / 60);
      const s = String(timeLeft % 60).padStart(2, '0');
      timerEl.textContent = `⏱️ ${m}:${s}`;
      if (timeLeft <= 0) {
        clearInterval(boardTimerInterval);
        alert(`⏰ Time's up! The secret unit was ${secretUnit.name}!`);
        returnToLobby();
      }
    }, 1000);
  } else {
    timerEl.textContent = '';
  }

  renderBoard();
}

function startUnbeatableMode() {
  startBoardMode('unbeatable', 50);
  document.getElementById('secretTargetBanner').textContent =
    '💀 YOU LITERALLY CAN\'T BEAT THIS — Survive 1/5/10 mins for secret endings!';
  setTimeout(() => {
    if (!document.getElementById('boardView').classList.contains('hidden')) {
      unlockSecret(17);
      alert('🏆 SECRET UNLOCKED: Survived 1 Minute in Unbeatable Mode! TROLL background unlocked!');
      setBg('troll');
    }
  }, 60000);
}

function renderBoard() {
  const grid = document.getElementById('unitBoardGrid');
  grid.innerHTML = '';
  boardUnits.forEach((u) => {
    const card = document.createElement('div');
    card.className = `unit-card rarity-${u.rarity} ${u.eliminated ? 'eliminated' : ''}`;
    card.innerHTML = `
      <span class="unit-icon">${u.icon}</span>
      <div class="unit-name">${u.name}</div>
      <div class="unit-tags">${u.type} • ${u.isTitan ? 'Titan' : 'Small'} • ${u.isFlying ? 'Fly' : 'Ground'}</div>
    `;

    let lastTap = 0;
    card.addEventListener('click', () => {
      const now = Date.now();
      if (now - lastTap < 350) {
        makeFinalGuess(u);
      } else {
        u.eliminated = !u.eliminated;
        renderBoard();
      }
      lastTap = now;
    });
    grid.appendChild(card);
  });
}

function quickRemoveByPredicate(predicate, label) {
  let removed = 0;
  boardUnits.forEach((u) => {
    if (!u.eliminated && predicate(u) && u.name !== secretUnit.name) {
      u.eliminated = true;
      removed++;
    }
  });
  renderBoard();
  if (removed === 0) {
    alert(`No extra ${label} units left to remove (or the secret unit matches ${label})!`);
  }
}

function useWipe() {
  if (state.wipes <= 0) return alert('🧹 Out of Half-Board Wipes! Buy more in the Coin Shop.');
  const candidates = boardUnits.filter((u) => !u.eliminated && u.name !== secretUnit.name);
  if (candidates.length === 0) return alert('Start a board mode first to use a Half-Board Wipe!');
  state.wipes -= 1;
  const half = Math.max(1, Math.floor(candidates.length / 2));
  candidates.sort(() => Math.random() - 0.5).slice(0, half).forEach((u) => (u.eliminated = true));
  saveGame();
  renderBoard();
}

function makeFinalGuess(unit) {
  if (boardTimerInterval) clearInterval(boardTimerInterval);
  if (unit.name === secretUnit.name) {
    const reward = state.luckBoostRounds > 0 ? 50 : 25;
    if (state.luckBoostRounds > 0) state.luckBoostRounds--;
    state.coins += reward;
    state.streak += 1;
    saveGame();
    launchFirework('2027');
    alert(`🎉 CORRECT! It was ${secretUnit.name}! You earned +${reward} Coins!`);
  } else {
    state.streak = 0;
    saveGame();
    alert(`❌ WRONG! You guessed ${unit.name}, but the secret unit was ${secretUnit.name}!`);
  }
  returnToLobby();
}

// ===== SHOP, 7-TAP BLACK MARKET, CRATES, CLICKER & MODALS =====
function openModal(id) {
  if (id === 'invModal') renderInventoryModal();
  if (id === 'secretsModal') renderSecretsModal();
  if (id === 'questsModal') renderQuestsModal();
  if (id === 'codesModal') renderCodesModal();
  if (id === 'deckModal') renderDeckBuilderModal();
  if (id === 'updateLogModal') renderUpdateLogModal();
  const target = id === 'shopModal' ? 'shopModal' : 'infoModal';
  document.getElementById(target).classList.remove('hidden');
  updateHUD();
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function handleSecretCartTap() {
  if (state.blackMarketUnlocked) return;
  cartTapCount += 1;
  if (cartTapCount >= 7) {
    state.blackMarketUnlocked = true;
    unlockSecret(21);
    saveGame();
    document.getElementById('secretBlackMarketSection').classList.remove('hidden');
    playSFX('shield');
    launchFirework('2027');
    alert('🕵️ SECRET BLACK MARKET UNLOCKED! Black Market & Contraband Crates are now available + Secret #21!');
  }
}

function buyCrate(type, qty, cost) {
  if (state.coins < cost) return alert(`🪙 Not enough coins! You need ${cost} Coins.`);
  state.coins -= cost;
  state.crates[type] += qty;

  const luckMult = state.luckBoostRounds > 0 ? 2 : 1;
  let results = [];
  let bonusCoins = 0;
  let bonusWipes = 0;

  for (let i = 0; i < qty; i++) {
    const roll = Math.random() * 100;
    if (type === 'yt') {
      if (roll < 0.5 * luckMult) results.push('👑 [CELESTIAL] Telanthric');
      else if (roll < 8 * luckMult) results.push('🌟 [ULTIMATE] Doodle / Arkey / iamEvan');
      else if (roll < 35) results.push('🍜 [GODLY] Thinknoodles');
      else results.push('🎬 TTD Creator Unit');
    } else if (type === 'bm') {
      if (roll < 4 * luckMult) results.push('🦾 [ULTIMATE] Cyber Titan Cameraman');
      else results.push('🟣 [GODLY] Black Market Titan');
      bonusWipes += 1;
    } else {
      if (roll < 6 * luckMult) results.push('✨ [CELESTIAL] Shiny Titan Rewind Clockman');
      else results.push('🐉 [ULTIMATE] Dragon Titan Drillman');
      bonusCoins += 40;
      bonusWipes += 2;
    }
  }

  state.inventory.push(...results);
  state.coins += bonusCoins;
  state.wipes += bonusWipes;
  saveGame();
  alert(
    `🎁 Opened ${qty}x Crate(s)!\n\nPulled:\n• ${results.slice(0, 5).join('\n• ')}${
      results.length > 5 ? `\n...and ${results.length - 5} more!` : ''
    }${bonusCoins ? `\n\n🪙 Bonus Coins: +${bonusCoins}` : ''}${bonusWipes ? `\n🧹 Bonus Wipes: +${bonusWipes}` : ''}`
  );
}

function upgradeBlasterShop() {
  if (state.blasterLv >= 10) return alert('🔫 Blaster is already MAX Level 10!');
  if (state.coins < 60) return alert('🪙 Need 60 Coins to upgrade Blaster!');
  state.coins -= 60;
  state.blasterLv += 1;
  saveGame();
  alert(`🔫 Blaster upgraded to Level ${state.blasterLv}!`);
}

function buyWipePack() {
  if (state.coins < 40) return alert('🪙 Need 40 Coins!');
  state.coins -= 40;
  state.wipes += 2;
  saveGame();
  alert('🧹 Added +2 Half-Board Wipes!');
}

function buyLuckBooster() {
  if (state.coins < 45) return alert('🪙 Need 45 Coins!');
  state.coins -= 45;
  state.luckBoostRounds += 3;
  saveGame();
  alert('⚡ 2x Coin & Luck Booster activated for your next 3 wins/crates!');
}

function luckySpin() {
  if (state.coins < 15) return alert('🪙 Need 15 Coins for Lucky Spin!');
  state.coins -= 15;
  const prizes = [
    { label: '+50 Coins!', fn: () => (state.coins += 50) },
    { label: '+3 Half-Board Wipes!', fn: () => (state.wipes += 3) },
    { label: 'Free YouTube Creator Pull!', fn: () => state.inventory.push('🎬 Free Creator Pull') },
    { label: '+25 Coins!', fn: () => (state.coins += 25) }
  ];
  const won = prizes[Math.floor(Math.random() * prizes.length)];
  won.fn();
  saveGame();
  launchFirework('sparkler');
  alert(`🎡 Lucky Spin Winner: ${won.label}`);
}

function openClickerView() {
  hideAllViews();
  document.getElementById('clickerView').classList.remove('hidden');
  document.getElementById('clickCountDisplay').textContent = state.clicks.toLocaleString();
  document.getElementById('clickPowerDisplay').textContent = state.clickPower.toLocaleString();
}

function clickToilet() {
  state.clicks += state.clickPower;
  document.getElementById('clickCountDisplay').textContent = state.clicks.toLocaleString();
  if (state.clicks % 25 === 0) saveGame();
}

function buyClickUpgrade(powerGain, cost) {
  if (state.coins < cost) return alert(`🪙 Need ${cost.toLocaleString()} Coins!`);
  state.coins -= cost;
  state.clickPower += powerGain;
  saveGame();
  document.getElementById('clickPowerDisplay').textContent = state.clickPower.toLocaleString();
  alert(`🚽 Click Power upgraded to +${state.clickPower.toLocaleString()} per tap!`);
}

function claim10BillionReward() {
  if (state.claimed10B) return alert('✅ You already claimed the 10 Billion Clicks reward!');
  if (state.clicks < 10000000000) {
    return alert(`🚽 Keep clicking! You have ${state.clicks.toLocaleString()} / 10,000,000,000 clicks.`);
  }
  state.claimed10B = true;
  state.coins += 1000;
  unlockSecret(18);
  saveGame();
  alert('🏆 10 BILLION CLICKS REACHED! +1,000 Coins & Secret #18 Unlocked!');
}

function redeemCode() {
  const input = document.getElementById('promoInput');
  const code = input.value.trim().toUpperCase();
  if (!code) return;
  if (state.usedCodes.includes(code)) return alert('⚠️ Code already redeemed!');

  const valid = {
    BOSS2027: { coins: 100, wipes: 5, msg: '+100 Coins & +5 Wipes!' },
    TELANTHRIC: { coins: 75, wipes: 3, msg: '+75 Coins & +3 Wipes!' },
    PIZZARAIN: { coins: 50, wipes: 2, msg: '🍕 Pizza Rain Secret + 50 Coins!' }
  };

  if (valid[code]) {
    state.usedCodes.push(code);
    state.coins += valid[code].coins;
    state.wipes += valid[code].wipes;
    if (code === 'PIZZARAIN') unlockSecret(19);
    saveGame();
    launchFirework('2027');
    alert(`✅ Code ${code} Redeemed: ${valid[code].msg}`);
    input.value = '';
  } else {
    alert('❌ Invalid boost code! Try BOSS2027, TELANTHRIC, or PIZZARAIN.');
  }
}

function openSafe() {
  const pin = prompt('🔐 Enter 3-Digit Vault PIN (Hint: 777):');
  if (pin === '777') {
    state.coins += 60;
    unlockSecret(20);
    saveGame();
    alert('🔓 SAFE UNLOCKED! +60 Coins & Secret Ending #20!');
  } else if (pin !== null) {
    alert('❌ Wrong PIN!');
  }
}

function unlockSecret(num) {
  if (!state.secrets.includes(num) && num <= 50) {
    state.secrets.push(num);
    saveGame();
  }
}

function renderUpdateLogModal() {
  document.getElementById('infoModalTitle').textContent = '📜 Update Log (Spoiler-Free)';
  document.getElementById('infoModalBody').innerHTML = `
    <div class="shop-card"><strong>🎬 v4.3 — Roblox Cinematic Boss Rush</strong><div style="font-size:0.85rem; color:#cbd5e1; margin-top:4px;">Added dramatic boss warning cutscenes, camera zoom & screen shake, Phase 2 boss transformations, telegraphed attack dodging, and 15 Quick-Remove board filters!</div></div>
    <div class="shop-card"><strong>🚽 v3.9 — Full-Page Clicker & Blaster Upgrades</strong><div style="font-size:0.85rem; color:#cbd5e1; margin-top:4px;">117 TTD Units, Blaster Damage Upgrade (Lv 1–10), Full-Page Clicker with 10B Clicks = +1,000 Coins reward, and YouTube Creator Crates!</div></div>
    <div class="shop-card"><strong>🕵️ v3.5 — Secret Shop & 50 Endings</strong><div style="font-size:0.85rem; color:#cbd5e1; margin-top:4px;">Hidden Black Market crates, New Year's Firework toys, and 50 discoverable endings.</div></div>
  `;
}

function renderInventoryModal() {
  document.getElementById('infoModalTitle').textContent = `🎒 Inventory (${state.inventory.length} Items)`;
  document.getElementById('infoModalBody').innerHTML = state.inventory.length
    ? state.inventory.map((item) => `<div class="shop-card">${item}</div>`).join('')
    : '<p>No units pulled yet! Open crates in the Coin Shop.</p>';
}

function renderSecretsModal() {
  document.getElementById('infoModalTitle').textContent = `🏅 Endings & Secrets (${state.secrets.length}/50)`;
  let html = '<div class="btn-grid-4">';
  for (let i = 1; i <= 50; i++) {
    const unlocked = state.secrets.includes(i);
    html += `<div class="shop-card" style="text-align:center; opacity:${unlocked ? 1 : 0.4};">
      ${unlocked ? `🏆 #${i}` : `🔒 #${i}`}
    </div>`;
  }
  html += '</div>';
  document.getElementById('infoModalBody').innerHTML = html;
}

function renderQuestsModal() {
  document.getElementById('infoModalTitle').textContent = '📋 Daily Quests';
  document.getElementById('infoModalBody').innerHTML = `
    <div class="shop-card">🎬 Defeat all 5 Cinematic Bosses in Boss Rush — <strong>Reward: +200 Coins</strong></div>
    <div class="shop-card">🎲 Win a Solo Standard or Fast Play match — <strong>Reward: +25 Coins</strong></div>
    <div class="shop-card">🚽 Reach 10 Billion Toilet Clicks — <strong>Reward: +1,000 Coins</strong></div>
  `;
}

function renderCodesModal() {
  document.getElementById('infoModalTitle').textContent = '🎟️ Active Boost Codes';
  document.getElementById('infoModalBody').innerHTML = `
    <div class="shop-card"><strong>BOSS2027</strong> — +100 Coins & +5 Half-Board Wipes</div>
    <div class="shop-card"><strong>TELANTHRIC</strong> — +75 Coins & +3 Half-Board Wipes</div>
    <div class="shop-card"><strong>PIZZARAIN</strong> — Secret Pizza Rain Ending + 50 Coins</div>
  `;
}

function renderDeckBuilderModal() {
  document.getElementById('infoModalTitle').textContent = `🛠️ Custom Deck Builder (${state.customDeck.length} Selected)`;
  const body = document.getElementById('infoModalBody');
  body.innerHTML = '';
  FULL_ROSTER.slice(0, 40).forEach((u) => {
    const label = document.createElement('label');
    label.style.display = 'block';
    label.style.padding = '4px 0';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = state.customDeck.includes(u.name);
    cb.addEventListener('change', () => {
      if (cb.checked) {
        if (!state.customDeck.includes(u.name)) state.customDeck.push(u.name);
      } else {
        state.customDeck = state.customDeck.filter((n) => n !== u.name);
      }
      saveGame();
      document.getElementById('infoModalTitle').textContent = `🛠️ Custom Deck Builder (${state.customDeck.length} Selected)`;
    });
    label.appendChild(cb);
    label.append(` ${u.icon} ${u.name} (${u.type} • ${u.isTitan ? 'Titan' : 'Small'})`);
    body.appendChild(label);
  });
}

function setBg(theme) {
  document.body.className = theme === 'default' ? '' : `bg-${theme}`;
}

function launchFirework(style) {
  const canvas = document.getElementById('fireworkCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors =
    style === 'skyrocket' ? ['#ef4444', '#f97316', '#fde047'] :
    style === 'sparkler' ? ['#38bdf8', '#facc15', '#ffffff'] :
    ['#a855f7', '#ec4899', '#22c55e', '#facc15'];

  let particles = [];
  const cx = canvas.width * (0.25 + Math.random() * 0.5);
  const cy = canvas.height * (0.2 + Math.random() * 0.35);

  for (let i = 0; i < 55; i++) {
    const angle = (Math.PI * 2 * i) / 55;
    const speed = 2 + Math.random() * 5;
    particles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color: colors[i % colors.length]
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
      p.alpha -= 0.022;
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fill();
    });
    particles = particles.filter((p) => p.alpha > 0);
    if (particles.length > 0) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  animate();
}

function hostRoom() {
  const code = document.getElementById('roomCodeInput').value.trim();
  if (code.length !== 4) return alert('Enter a 4-digit room code first!');
  document.getElementById('mpStatus').textContent = `🌐 Hosting Room TTD-${code} — Share code ${code} with Player 2!`;
}

function joinRoom() {
  const code = document.getElementById('roomCodeInput').value.trim();
  if (code.length !== 4) return alert('Enter a 4-digit room code first!');
  document.getElementById('mpStatus').textContent = `✅ Connected to Room TTD-${code}!`;
}

// ===== WIRE UP EVERY SINGLE BUTTON =====
function initAllButtons() {
  const bind = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', fn);
  };

  // Top-Right Update Log
  bind('btnUpdateLog', () => openModal('updateLogModal'));

  // Lobby Game Modes
  bind('btnSolo', () => startBoardMode('solo', 24));
  bind('btnFast', () => startBoardMode('fast', 24));
  bind('btnExtreme', () => startBoardMode('extreme', 50));
  bind('btnBossRush', startCinematicBossRush);
  bind('btnCustom', () => startBoardMode('custom', 24));
  bind('btnClicker', openClickerView);
  bind('btnUnbeatable', startUnbeatableMode);

  // Multiplayer
  bind('btnHost', hostRoom);
  bind('btnJoin', joinRoom);

  // Shop, Inventory & Extras
  bind('btnShop', () => openModal('shopModal'));
  bind('btnInv', () => openModal('invModal'));
  bind('btnDeck', () => openModal('deckModal'));
  bind('btnBoosts', useWipe);
  bind('btnSecrets', () => openModal('secretsModal'));
  bind('btnQuests', () => openModal('questsModal'));
  bind('btnSpin', luckySpin);

  // Fireworks & Codes
  bind('btnFwSky', () => launchFirework('skyrocket'));
  bind('btnFwSpark', () => launchFirework('sparkler'));
  bind('btnFw2027', () => launchFirework('2027'));
  bind('btnRedeem', redeemCode);
  bind('btnCodes', () => openModal('codesModal'));
  bind('btnSafe', openSafe);

  // Quick Backgrounds
  document.querySelectorAll('[data-bg]').forEach((btn) => {
    btn.addEventListener('click', () => setBg(btn.getAttribute('data-bg')));
  });

  // Board Toolbar & All 15 Quick-Remove Filters
  bind('btnBoardLobby', returnToLobby);
  document.querySelectorAll('[data-qr-type]').forEach((btn) => {
    const t = btn.getAttribute('data-qr-type');
    btn.addEventListener('click', () => quickRemoveByPredicate((u) => u.type === t, t));
  });
  document.querySelectorAll('[data-qr-rarity]').forEach((btn) => {
    const r = btn.getAttribute('data-qr-rarity');
    btn.addEventListener('click', () => quickRemoveByPredicate((u) => u.rarity === r, r.toUpperCase()));
  });
  bind('btnQrTitan', () => quickRemoveByPredicate((u) => u.isTitan === true, 'Titan'));
  bind('btnQrNonTitan', () => quickRemoveByPredicate((u) => u.isTitan === false, 'Non-Titan'));
  bind('btnQrFlying', () => quickRemoveByPredicate((u) => u.isFlying === true, 'Flying'));
  bind('btnQrGrounded', () => quickRemoveByPredicate((u) => u.isFlying === false, 'Grounded'));
  bind('btnQrYoutuber', () => quickRemoveByPredicate((u) => u.isYT === true, 'YouTuber'));
  bind('btnQrUpgraded', () => quickRemoveByPredicate((u) => u.isUpgraded === true, 'Upgraded'));
  bind('btnBoardWipe', useWipe);

  // Cinematic Boss Rush Arena
  bind('btnExitBoss', returnToLobby);
  bind('btnUpgradeInBattle', upgradeBlasterInBattle);
  bind('arenaStage', fireBlasterAtBoss);
  bind('btnDodgeShield', activateShieldDodge);
  bind('btnBlastBoss', () => fireBlasterAtBoss());

  // Full-Page Clicker
  bind('btnClickerLobby', returnToLobby);
  bind('btnBigToilet', clickToilet);
  bind('btnClickUpg1', () => buyClickUpgrade(10, 50));
  bind('btnClickUpg2', () => buyClickUpgrade(100, 250));
  bind('btnClickUpg3', () => buyClickUpgrade(5000, 1000));
  bind('btnClickUpg4', () => buyClickUpgrade(250000, 5000));
  bind('btnClaim10B', claim10BillionReward);

  // Shop, Secret Cart Trigger (7 Taps) & Info Modals
  bind('secretCartTrigger', handleSecretCartTap);
  bind('btnCloseShop', () => closeModal('shopModal'));
  bind('btnCloseInfo', () => closeModal('infoModal'));
  document.querySelectorAll('[data-crate]').forEach((btn) => {
    btn.addEventListener('click', () => {
      buyCrate(
        btn.getAttribute('data-crate'),
        Number(btn.getAttribute('data-qty')),
        Number(btn.getAttribute('data-cost'))
      );
    });
  });
  bind('btnShopBlaster', upgradeBlasterShop);
  bind('btnShopWipe', buyWipePack);
  bind('btnShopLuck', buyLuckBooster);
}

loadSave();
updateHUD();
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAllButtons);
} else {
  initAllButtons();
}
