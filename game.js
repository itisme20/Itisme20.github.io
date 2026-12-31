// ==========================================
// Ultimate TTD Guess Who! v3.1 (YouTube Update)
// game.js - Part 1 of 3
// ==========================================

const DEFAULT_SAVE = {
  coins: 150,
  streak: 0,
  wipes: 1,
  boosts: 0,
  activeBoost: false,
  clicks: 0,
  safeTries: 3,
  safeCracked: false,
  redeemedCodes: [],
  unlockedEndings: [],
  unlockedCreators: [],
  customDeck: [],
  crates: {
    youtube: 1,
    blackmarket: 0,
    contraband: 0
  },
  unlockedBgs: [
    "Default Dark-Red", "Camera Blue", "Speaker Red", "TV Purple",
    "Clock Gold", "Drill Orange", "Astro Galaxy", "Trading Plaza",
    "Neon Cyber", "Godly Aura", "YouTube Studio"
  ],
  activeBg: "Default Dark-Red",
  quests: {
    wins: 0,
    cratesOpened: 0,
    clicks: 0,
    claimed: []
  }
};

let save = JSON.parse(localStorage.getItem("ttdGuessWho_v31")) || JSON.parse(JSON.stringify(DEFAULT_SAVE));

function persistSave() {
  localStorage.setItem("ttdGuessWho_v31", JSON.stringify(save));
  updateTopStats();
}

const BACKGROUNDS = {
  "Default Dark-Red": "linear-gradient(135deg, #2b0909 0%, #5c1313 50%, #7f1d1d 100%)",
  "Camera Blue": "linear-gradient(135deg, #091e3a 0%, #1d4ed8 100%)",
  "Speaker Red": "linear-gradient(135deg, #3b0712 0%, #be123c 100%)",
  "TV Purple": "linear-gradient(135deg, #1e1035 0%, #6d28d9 100%)",
  "Clock Gold": "linear-gradient(135deg, #291d05 0%, #b45309 100%)",
  "Drill Orange": "linear-gradient(135deg, #2c1205 0%, #c2410c 100%)",
  "Astro Galaxy": "linear-gradient(135deg, #050816 0%, #312e81 55%, #701a75 100%)",
  "Trading Plaza": "linear-gradient(135deg, #06281e 0%, #047857 100%)",
  "Neon Cyber": "linear-gradient(135deg, #042f2e 0%, #0284c7 100%)",
  "Godly Aura": "linear-gradient(135deg, #3b0764 0%, #db2777 50%, #f59e0b 100%)",
  "YouTube Studio": "linear-gradient(135deg, #18181b 0%, #991b1b 55%, #ef4444 100%)"
};

// Base TTD Roster (50 Core Units)
const BASE_UNITS = [
  { id: "cam1", name: "Cameraman", emojis: "📷👔", type: "Camera", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Basic" },
  { id: "cam2", name: "Titan Cameraman", emojis: "📷🛡️", type: "Camera", titan: true, flying: true, elemental: false, youtuber: false, rarity: "Mythic" },
  { id: "cam3", name: "Upgraded Titan Cam", emojis: "📷⚡", type: "Camera", titan: true, flying: true, elemental: false, youtuber: false, rarity: "Godly" },
  { id: "cam4", name: "Camera Helicopter", emojis: "📷🚁", type: "Camera", titan: false, flying: true, elemental: false, youtuber: false, rarity: "Rare" },
  { id: "cam5", name: "Camera Spider", emojis: "📷🕷️", type: "Camera", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Uncommon" },
  { id: "cam6", name: "Plungerman", emojis: "🪠📷", type: "Camera", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Legendary" },
  { id: "cam7", name: "Glitch Cameraman", emojis: "👾📷", type: "Camera", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Mythic" },
  { id: "cam8", name: "Santa Cameraman", emojis: "🎅📷", type: "Camera", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Legendary" },
  { id: "spk1", name: "Speakerman", emojis: "🔊🕶️", type: "Speaker", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Basic" },
  { id: "spk2", name: "Titan Speakerman", emojis: "🔊🔥", type: "Speaker", titan: true, flying: true, elemental: false, youtuber: false, rarity: "Mythic" },
  { id: "spk3", name: "Upgraded Titan Spk", emojis: "🔊💥", type: "Speaker", titan: true, flying: true, elemental: false, youtuber: false, rarity: "Godly" },
  { id: "spk4", name: "Dark Speakerman", emojis: "🗡️🔊", type: "Speaker", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Legendary" },
  { id: "spk5", name: "DJ Speakerman", emojis: "🎧🔊", type: "Speaker", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Godly" },
  { id: "spk6", name: "Speaker Helicopter", emojis: "🔊🚁", type: "Speaker", titan: false, flying: true, elemental: false, youtuber: false, rarity: "Rare" },
  { id: "tv1", name: "TV Man", emojis: "📺🟣", type: "TV", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Rare" },
  { id: "tv2", name: "Titan TV Man", emojis: "📺⚔️", type: "TV", titan: true, flying: false, elemental: false, youtuber: false, rarity: "Mythic" },
  { id: "tv3", name: "Upgraded Titan TV", emojis: "📺👑", type: "TV", titan: true, flying: true, elemental: false, youtuber: false, rarity: "Godly" },
  { id: "tv4", name: "TV Woman", emojis: "📺💜", type: "TV", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Legendary" },
  { id: "tv5", name: "Chef TV Man", emojis: "👨‍🍳📺", type: "TV", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Godly" },
  { id: "tv6", name: "Scientist TV Man", emojis: "🧪📺", type: "TV", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Mythic" },
  { id: "clk1", name: "Clockman", emojis: "⏰🎩", type: "Clock", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Epic" },
  { id: "clk2", name: "Titan Clockman", emojis: "⏰👑", type: "Clock", titan: true, flying: true, elemental: false, youtuber: false, rarity: "Godly" },
  { id: "clk3", name: "Upgraded Titan Clock", emojis: "⏳🌟", type: "Clock", titan: true, flying: true, elemental: false, youtuber: false, rarity: "Ultimate" },
  { id: "clk4", name: "Chief Clockman", emojis: "🕰️📜", type: "Clock", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Mythic" },
  { id: "clk5", name: "Clock Spider", emojis: "⏰🕷️", type: "Clock", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Legendary" },
  { id: "clk6", name: "Golden Future Clock", emojis: "✨⏳", type: "Clock", titan: false, flying: true, elemental: false, youtuber: false, rarity: "Godly" },
  { id: "elm1", name: "Inferno Cameraman", emojis: "🔥📷", type: "Elemental", titan: false, flying: false, elemental: true, youtuber: false, rarity: "Mythic" },
  { id: "elm2", name: "Frost Speakerman", emojis: "❄️🔊", type: "Elemental", titan: false, flying: false, elemental: true, youtuber: false, rarity: "Legendary" },
  { id: "elm3", name: "Lightning TV Man", emojis: "⚡📺", type: "Elemental", titan: false, flying: true, elemental: true, youtuber: false, rarity: "Mythic" },
  { id: "elm4", name: "Magma Titan", emojis: "🌋👹", type: "Elemental", titan: true, flying: false, elemental: true, youtuber: false, rarity: "Godly" },
  { id: "elm5", name: "Solar Flare Clock", emojis: "☀️⏰", type: "Elemental", titan: false, flying: true, elemental: true, youtuber: false, rarity: "Godly" },
  { id: "elm6", name: "Aqua Drillman", emojis: "🌊🔩", type: "Elemental", titan: false, flying: false, elemental: true, youtuber: false, rarity: "Epic" },
  { id: "elm7", name: "Void Titan", emojis: "🌌👁️", type: "Elemental", titan: true, flying: true, elemental: true, youtuber: false, rarity: "Ultimate" },
  { id: "elm8", name: "Storm Dragon", emojis: "🌩️🐉", type: "Elemental", titan: true, flying: true, elemental: true, youtuber: false, rarity: "Ultimate" },
  { id: "drl1", name: "Drillman", emojis: "🔩🟡", type: "Other", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Rare" },
  { id: "drl2", name: "Titan Drillman", emojis: "🔩🦖", type: "Other", titan: true, flying: false, elemental: false, youtuber: false, rarity: "Mythic" },
  { id: "drl3", name: "Upgraded Titan Drill", emojis: "🐉🔩", type: "Other", titan: true, flying: true, elemental: false, youtuber: false, rarity: "Ultimate" },
  { id: "oth1", name: "Green Laser Cam", emojis: "💚🔫", type: "Camera", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Epic" },
  { id: "oth2", name: "Medic Cameraman", emojis: "➕📷", type: "Camera", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Uncommon" },
  { id: "oth3", name: "Jetpack Cameraman", emojis: "🚀📷", type: "Camera", titan: false, flying: true, elemental: false, youtuber: false, rarity: "Rare" },
  { id: "oth4", name: "Astro Toilet", emojis: "🛸🚽", type: "Other", titan: true, flying: true, elemental: false, youtuber: false, rarity: "Godly" },
  { id: "oth5", name: "G-Man Toilet", emojis: "😎🚽", type: "Other", titan: true, flying: true, elemental: false, youtuber: false, rarity: "Mythic" },
  { id: "oth6", name: "Scientist Toilet", emojis: "🥼🚽", type: "Other", titan: true, flying: false, elemental: false, youtuber: false, rarity: "Mythic" },
  { id: "oth7", name: "Spider Toilet", emojis: "🕷️🚽", type: "Other", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Uncommon" },
  { id: "oth8", name: "Sinister Titan Clock", emojis: "😈⏰", type: "Clock", titan: true, flying: true, elemental: true, youtuber: false, rarity: "Ultimate" },
  { id: "oth9", name: "Hyper Titan Speakerman", emojis: "🔴🔊", type: "Speaker", titan: true, flying: true, elemental: false, youtuber: false, rarity: "Ultimate" },
  { id: "oth10", name: "Corrupted Cameraman", emojis: "🟣📷", type: "Camera", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Godly" },
  { id: "oth11", name: "Golden Cameraman", emojis: "🏆📷", type: "Camera", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Godly" },
  { id: "oth12", name: "Mace Cameraman", emojis: "🔨📷", type: "Camera", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Epic" },
  { id: "oth13", name: "Saw Upgraded Cam", emojis: "🪚📷", type: "Camera", titan: false, flying: false, elemental: false, youtuber: false, rarity: "Legendary" }
];

// 17 YouTube Crate Creators (Telanthric = Sole 0.5% Celestial!)
const YOUTUBE_CREATORS = [
  { id: "yt_telanthric", name: "Telanthric", emojis: "🛠️🚽", type: "YouTuber", titan: true, flying: true, elemental: true, youtuber: true, rarity: "Celestial", weight: 0.5 },
  { id: "yt_doodle", name: "Doodle and Arkey", emojis: "🎭🤣", type: "YouTuber", titan: true, flying: false, elemental: false, youtuber: true, rarity: "Ultimate", weight: 0.75 },
  { id: "yt_iamevan", name: "iamEvan", emojis: "💻⚡", type: "YouTuber", titan: true, flying: true, elemental: true, youtuber: true, rarity: "Ultimate", weight: 0.75 },
  { id: "yt_thinknoodles", name: "Thinknoodles", emojis: "🍜🚪", type: "YouTuber", titan: false, flying: false, elemental: false, youtuber: true, rarity: "Godly", weight: 2.0 },
  { id: "yt_sunny", name: "Sunny and Melon", emojis: "☀️🍉", type: "YouTuber", titan: false, flying: true, elemental: true, youtuber: true, rarity: "Godly", weight: 2.0 },
  { id: "yt_digito", name: "Digito", emojis: "🔥👑", type: "YouTuber", titan: true, flying: false, elemental: true, youtuber: true, rarity: "Godly", weight: 2.0 },
  { id: "yt_flintt", name: "Flintt", emojis: "🔥⚡", type: "YouTuber", titan: false, flying: true, elemental: true, youtuber: true, rarity: "Godly", weight: 2.0 },
  { id: "yt_bemmy", name: "BemmyBlox", emojis: "🦆💎", type: "YouTuber", titan: false, flying: true, elemental: false, youtuber: true, rarity: "Mythic", weight: 5.0 },
  { id: "yt_gravy", name: "Gravycatman", emojis: "🐱🍲", type: "YouTuber", titan: true, flying: false, elemental: false, youtuber: true, rarity: "Mythic", weight: 5.0 },
  { id: "yt_bitcoin", name: "MrBitcoin", emojis: "🪙📢", type: "YouTuber", titan: false, flying: false, elemental: false, youtuber: true, rarity: "Mythic", weight: 5.0 },
  { id: "yt_lonnie", name: "MoreLonnie", emojis: "😎🎮", type: "YouTuber", titan: false, flying: false, elemental: false, youtuber: true, rarity: "Mythic", weight: 5.0 },
  { id: "yt_socks", name: "Socksfor1", emojis: "🧦🚀", type: "YouTuber", titan: false, flying: true, elemental: false, youtuber: true, rarity: "Legendary", weight: 11.7 },
  { id: "yt_taj", name: "manofTaj", emojis: "🏆⚔️", type: "YouTuber", titan: true, flying: false, elemental: false, youtuber: true, rarity: "Legendary", weight: 11.7 },
  { id: "yt_saito", name: "SaitoBlox", emojis: "⚔️🌀", type: "YouTuber", titan: false, flying: false, elemental: true, youtuber: true, rarity: "Legendary", weight: 11.6 },
  { id: "yt_dino", name: "DinoBlox", emojis: "🦖🧱", type: "YouTuber", titan: false, flying: false, elemental: false, youtuber: true, rarity: "Epic", weight: 11.7 },
  { id: "yt_andy", name: "AndyBlocks", emojis: "🧱🍀", type: "YouTuber", titan: false, flying: false, elemental: false, youtuber: true, rarity: "Epic", weight: 11.7 },
  { id: "yt_banana", name: "BananaBlocks", emojis: "🍌🧱", type: "YouTuber", titan: false, flying: false, elemental: false, youtuber: true, rarity: "Epic", weight: 11.6 }
];

function getPlayablePool() {
  const unlocked = YOUTUBE_CREATORS.filter(c => save.unlockedCreators.includes(c.id));
  return [...BASE_UNITS, ...unlocked];
}
// ==========================================
// game.js - Part 2 of 3
// Shop, Hover Crate Odds, Inventory & Cinematic Opening
// ==========================================

const CRATE_DEFS = {
  youtube: {
    id: "youtube",
    name: "🎬 YouTube Creator Crate",
    icon: "🎬📦",
    price: 50,
    desc: "17 TTD YouTubers! Sole 0.5% Celestial Telanthric, Ultimates Doodle & Arkey + iamEvan, and Godly Thinknoodles!",
    pool: YOUTUBE_CREATORS
  },
  blackmarket: {
    id: "blackmarket",
    name: "🏴‍☠️ Black Market Crate",
    icon: "🏴‍☠️📦",
    price: 75,
    desc: "High-tier Godly & Ultimate TTD units + bonus Half-Board Wipes!",
    pool: [
      { id: "oth10", name: "Corrupted Cameraman", emojis: "🟣📷", rarity: "Godly", weight: 25 },
      { id: "oth11", name: "Golden Cameraman", emojis: "🏆📷", rarity: "Godly", weight: 25 },
      { id: "tv5", name: "Chef TV Man", emojis: "👨‍🍳📺", rarity: "Godly", weight: 25 },
      { id: "clk3", name: "Upgraded Titan Clock", emojis: "⏳🌟", rarity: "Ultimate", weight: 15 },
      { id: "elm7", name: "Void Titan", emojis: "🌌👁️", rarity: "Ultimate", weight: 10 }
    ]
  },
  contraband: {
    id: "contraband",
    name: "☢️ Contraband Jackpot Crate",
    icon: "☢️📦",
    price: 120,
    desc: "Massive coin jackpots, bonus wipes & Ultimate Titans!",
    pool: [
      { id: "jackpot_coins", name: "+250 Bonus Coins", emojis: "💰🪙", rarity: "Godly", weight: 40, isCoins: 250 },
      { id: "jackpot_wipes", name: "+3 Half-Board Wipes", emojis: "💣🔥", rarity: "Godly", weight: 30, isWipes: 3 },
      { id: "oth8", name: "Sinister Titan Clock", emojis: "😈⏰", rarity: "Ultimate", weight: 15 },
      { id: "oth9", name: "Hyper Titan Speakerman", emojis: "🔴🔊", rarity: "Ultimate", weight: 15 }
    ]
  }
};

function renderCrateCardHTML(crateKey, mode) {
  const c = CRATE_DEFS[crateKey];
  const owned = save.crates[crateKey] || 0;
  const oddsId = "odds_" + mode + "_" + crateKey;
  const hoverId = "hover_" + mode + "_" + crateKey;

  const oddsRows = c.pool.map(item =>
    `<div style="display:flex;justify-content:space-between;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.08);">
      <span>${item.emojis} <strong>${item.name}</strong> (${item.rarity})</span>
      <span style="color:#facc15;">${item.weight}%</span>
    </div>`
  ).join("");

  const buttons = mode === "shop"
    ? `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-top:8px;">
        <button class="btn-green" style="font-size:0.72rem;" onclick="buyCrates('${crateKey}',1)">1x (${c.price}🪙)</button>
        <button class="btn-blue" style="font-size:0.72rem;" onclick="buyCrates('${crateKey}',3)">3x (${c.price * 3}🪙)</button>
        <button class="btn-purple" style="font-size:0.72rem;" onclick="buyCrates('${crateKey}',5)">5x (${c.price * 5}🪙)</button>
        <button class="btn-amber" style="font-size:0.72rem;" onclick="buyCrates('${crateKey}',10)">10x (${c.price * 10}🪙)</button>
      </div>`
    : `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-top:8px;">
        <button class="btn-green" style="font-size:0.72rem;" onclick="openCratesFromInventory('${crateKey}',1)">Open 1x</button>
        <button class="btn-blue" style="font-size:0.72rem;" onclick="openCratesFromInventory('${crateKey}',3)">Open 3x</button>
        <button class="btn-purple" style="font-size:0.72rem;" onclick="openCratesFromInventory('${crateKey}',5)">Open 5x</button>
        <button class="btn-amber" style="font-size:0.72rem;" onclick="openCratesFromInventory('${crateKey}',10)">Open 10x</button>
      </div>`;

  return `<div class="inv-section"
    onmouseenter="document.getElementById('${hoverId}').classList.remove('hidden')"
    onmouseleave="document.getElementById('${hoverId}').classList.add('hidden')"
    onclick="document.getElementById('${hoverId}').classList.remove('hidden')">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <strong>${c.name}</strong>
      <span style="font-size:0.78rem;color:#38bdf8;">Owned: ${owned}</span>
    </div>
    <div style="font-size:0.78rem;color:#cbd5e1;margin-top:3px;">${c.desc}</div>
    <div id="${hoverId}" class="hidden" style="margin-top:6px;padding:6px 8px;background:rgba(56,189,248,0.16);border:1px solid #38bdf8;border-radius:8px;display:flex;justify-content:space-between;align-items:center;font-size:0.76rem;">
      <span>🎲 Would you like to look at the chances?</span>
      <button class="btn-teal" style="font-size:0.72rem;padding:4px 8px;" onclick="event.stopPropagation();document.getElementById('${oddsId}').classList.toggle('hidden')">📊 View Chances</button>
    </div>
    <div id="${oddsId}" class="hidden" style="margin-top:6px;padding:8px;background:rgba(2,6,23,0.85);border-radius:8px;font-size:0.75rem;max-height:140px;overflow-y:auto;">
      <div style="font-weight:800;color:#facc15;margin-bottom:4px;">📊 Drop Chances:</div>
      ${oddsRows}
    </div>
    ${buttons}
  </div>`;
}

function openShopModal() {
  document.getElementById("shopItemsList").innerHTML =
    renderCrateCardHTML("youtube", "shop") +
    renderCrateCardHTML("blackmarket", "shop") +
    renderCrateCardHTML("contraband", "shop") +
    `<div class="inv-section" style="display:flex;justify-content:space-between;align-items:center;">
      <div><strong>💣 Half-Board Wipe Pack (+2)</strong><div style="font-size:0.75rem;color:#cbd5e1;">Removes half the wrong units</div></div>
      <button class="btn-purple" onclick="buyShopItem('wipe',40)">Buy (40🪙)</button>
    </div>
    <div class="inv-section" style="display:flex;justify-content:space-between;align-items:center;">
      <div><strong>⚡ 2x Coin & Luck Booster</strong><div style="font-size:0.75rem;color:#cbd5e1;">2x Celestial/Ultimate luck + 2x win coins</div></div>
      <button class="btn-indigo" onclick="buyShopItem('boost',45)">Buy (45🪙)</button>
    </div>`;
  openModal("shopModal");
}

function buyCrates(crateKey, qty) {
  const c = CRATE_DEFS[crateKey];
  const cost = c.price * qty;
  if (save.coins < cost) { alert("Not enough coins! Need " + cost + " Coins."); return; }
  save.coins -= cost;
  save.crates[crateKey] = (save.crates[crateKey] || 0) + qty;
  persistSave();
  openShopModal();
  alert("Bought " + qty + "x " + c.name + "! Open it in your 🎒 Inventory.");
}

function buyShopItem(type, cost) {
  if (save.coins < cost) { alert("Not enough coins!"); return; }
  save.coins -= cost;
  if (type === "wipe") save.wipes += 2;
  if (type === "boost") save.boosts += 1;
  persistSave();
  openShopModal();
}

function buyBoost() {
  if (save.coins < 45) { alert("Need 45 Coins!"); return; }
  save.coins -= 45;
  save.boosts += 1;
  persistSave();
  alert("⚡ Bought +1 Booster! Activate it in your 🎒 Inventory.");
}

function openInventoryModal() {
  const bgButtons = save.unlockedBgs.map(bg =>
    `<button class="${save.activeBg === bg ? 'btn-green' : 'btn-dark'}" style="font-size:0.72rem;padding:6px;" onclick="equipBackground('${bg}')">${save.activeBg === bg ? '✅ ' : ''}${bg}</button>`
  ).join("");

  document.getElementById("inventoryContent").innerHTML = `
    <div class="inv-section" style="display:flex;justify-content:space-around;text-align:center;">
      <div><div style="font-size:0.74rem;color:#94a3b8;">Coins</div><strong style="color:#facc15;">🪙 ${save.coins}</strong></div>
      <div><div style="font-size:0.74rem;color:#94a3b8;">Wipes</div><strong>💣 ${save.wipes}</strong></div>
      <div><div style="font-size:0.74rem;color:#94a3b8;">Boosters</div><strong>⚡ ${save.boosts} ${save.activeBoost ? '(ON)' : ''}</strong></div>
    </div>
    <button class="btn-indigo" style="width:100%;margin-bottom:8px;" onclick="activateInventoryBoost()">⚡ Activate Booster (${save.boosts})</button>
    <h4 style="margin:6px 0;color:#facc15;">📦 Your Crates (Tap/Hover to View Chances)</h4>
    ${renderCrateCardHTML("youtube", "inv")}
    ${renderCrateCardHTML("blackmarket", "inv")}
    ${renderCrateCardHTML("contraband", "inv")}
    <h4 style="margin:6px 0;color:#c4b5fd;">🎨 Backgrounds</h4>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">${bgButtons}</div>
  `;
  openModal("inventoryModal");
}

function activateInventoryBoost() {
  if (save.activeBoost) { alert("Booster already active!"); return; }
  if (save.boosts <= 0) { alert("No boosters left!"); return; }
  save.boosts -= 1;
  save.activeBoost = true;
  persistSave();
  openInventoryModal();
  alert("⚡ 2x Coin & Luck Booster activated!");
}

function rollSingleFromPool(pool) {
  const adjusted = pool.map(item => {
    let w = item.weight;
    if (save.activeBoost && (item.rarity === "Celestial" || item.rarity === "Ultimate")) w *= 2;
    return { ...item, adjWeight: w };
  });
  const total = adjusted.reduce((sum, i) => sum + i.adjWeight, 0);
  let r = Math.random() * total;
  for (const item of adjusted) {
    if (r < item.adjWeight) return item;
    r -= item.adjWeight;
  }
  return adjusted[adjusted.length - 1];
}

function openCratesFromInventory(crateKey, qty) {
  const owned = save.crates[crateKey] || 0;
  if (owned < qty) { alert("You only have " + owned + " of that crate!"); return; }

  closeModal("inventoryModal");
  closeModal("shopModal");

  save.crates[crateKey] -= qty;
  save.quests.cratesOpened += qty;

  const crate = CRATE_DEFS[crateKey];
  const pulls = [];
  for (let i = 0; i < qty; i++) {
    const drop = rollSingleFromPool(crate.pool);
    const isNew = !drop.isCoins && !drop.isWipes && !save.unlockedCreators.includes(drop.id);
    if (drop.isCoins) save.coins += drop.isCoins;
    else if (drop.isWipes) save.wipes += drop.isWipes;
    else if (isNew) save.unlockedCreators.push(drop.id);
    pulls.push({ ...drop, isNew });
  }

  save.activeBoost = false;
  persistSave();
  playCinematicCrateOpening(crate, pulls);
}

function playCinematicCrateOpening(crate, pulls) {
  const overlay = document.getElementById("cinematicCrateOverlay");
  const titleEl = document.getElementById("cinematicCrateTitle");
  const iconEl = document.getElementById("cinematicCrateIcon");
  const reelEl = document.getElementById("cinematicReel");
  const gridEl = document.getElementById("batchResultsGrid");
  const closeBtn = document.getElementById("closeCinematicBtn");

  overlay.classList.remove("hidden");
  gridEl.classList.add("hidden");
  closeBtn.classList.add("hidden");
  iconEl.textContent = crate.icon;
  iconEl.classList.add("crate-shaking");
  titleEl.textContent = "🎬 Opening " + pulls.length + "x " + crate.name + "...";

  const rankOrder = { Celestial: 6, Ultimate: 5, Godly: 4, Mythic: 3, Legendary: 2, Epic: 1 };
  const bestPull = [...pulls].sort((a, b) => (rankOrder[b.rarity] || 0) - (rankOrder[a.rarity] || 0))[0];

  let ticks = 0;
  const spinTimer = setInterval(() => {
    const sample = crate.pool[Math.floor(Math.random() * crate.pool.length)];
    reelEl.innerHTML = sample.emojis + " " + sample.name + ' <span style="font-size:0.85rem;color:#94a3b8;">(' + sample.rarity + ')</span>';
    ticks++;
    if (ticks >= 16) {
      clearInterval(spinTimer);
      iconEl.classList.remove("crate-shaking");
      iconEl.textContent = bestPull.rarity === "Celestial" ? "🌌✨" : "🎉📦";
      titleEl.textContent = pulls.length === 1 ? "🎊 Crate Unlocked!" : "🎊 " + pulls.length + "x Crate Results!";
      reelEl.innerHTML = '⭐ Best Pull: ' + bestPull.emojis + ' <span style="color:#facc15;">' + bestPull.name + '</span> (' + bestPull.rarity + ')!';

      gridEl.innerHTML = pulls.map(p => {
        const border = p.rarity === "Celestial" ? "#38bdf8" : p.rarity === "Ultimate" ? "#facc15" : "#94a3b8";
        const newTag = p.isNew ? '<span style="color:#4ade80;">NEW!</span>' : '';
        return '<div class="pull-badge" style="border-color:' + border + ';">' + p.emojis + ' ' + p.name + ' <span style="color:#facc15;">[' + p.rarity + ']</span> ' + newTag + '</div>';
      }).join("");

      gridEl.classList.remove("hidden");
      closeBtn.classList.remove("hidden");
      if (bestPull.rarity === "Celestial" || bestPull.rarity === "Ultimate") {
        launchFirework("🎆");
        launchFirework("🌟");
      }
    }
  }, 95);
}

function closeCinematicOverlay() {
  document.getElementById("cinematicCrateOverlay").classList.add("hidden");
}
// ==========================================
// game.js - Part 3 of 3
// Gameplay, Quick-Remove, Boss Rush, Multiplayer & Extras
// ==========================================

let currentMode = "solo";
let boardUnits = [];
let playerSecret = null;
let botSecret = null;
let guessMode = false;
let matchTimer = null;
let timeLeft = 90;
let bossHP = 100;
let bossMoveInterval = null;
let peer = null;
let conn = null;

function openModal(id) { document.getElementById(id).classList.remove("hidden"); }
function closeModal(id) { document.getElementById(id).classList.add("hidden"); }

function updateTopStats() {
  document.getElementById("streakDisplay").textContent = save.streak;
  document.getElementById("coinDisplay").textContent = save.coins;
  document.getElementById("wipeDisplay").textContent = save.wipes;
  document.getElementById("secretDisplay").textContent = save.unlockedEndings.length;
  document.getElementById("endingBtnDisplay").textContent = save.unlockedEndings.length;
  document.getElementById("boostDisplay").textContent = save.boosts;
  document.getElementById("clickCountDisplay").textContent = save.clicks;
  document.getElementById("safeTriesDisplay").textContent = save.safeTries;
  const totalCrates = (save.crates.youtube || 0) + (save.crates.blackmarket || 0) + (save.crates.contraband || 0);
  document.getElementById("invCrateBadge").textContent = totalCrates;
}

function equipBackground(name) {
  if (!BACKGROUNDS[name]) return;
  save.activeBg = name;
  document.documentElement.style.setProperty("--bg-theme", BACKGROUNDS[name]);
  persistSave();
  renderQuickBgButtons();
  if (!document.getElementById("inventoryModal").classList.contains("hidden")) openInventoryModal();
}

function renderQuickBgButtons() {
  const grid = document.getElementById("bgButtonsGrid");
  grid.innerHTML = Object.keys(BACKGROUNDS).slice(0, 8).map(bg =>
    `<button class="${save.activeBg === bg ? 'btn-green' : 'btn-dark'}" onclick="equipBackground('${bg}')">${bg.split(' ')[0]}</button>`
  ).join("");
}

function unlockEnding(id, title) {
  if (!save.unlockedEndings.includes(id)) {
    save.unlockedEndings.push(id);
    save.coins += 25;
    persistSave();
    appendChat("🏆 Secret Ending Unlocked: " + title + " (+25 Coins)!");
  }
}

function startGame(mode) {
  currentMode = mode;
  guessMode = false;
  clearInterval(matchTimer);
  clearInterval(bossMoveInterval);

  const pool = getPlayablePool();
  const count = mode === "extreme50" ? Math.min(50, pool.length) : 24;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  boardUnits = shuffled.slice(0, count).map(u => ({ ...u, eliminated: false }));

  playerSecret = boardUnits[Math.floor(Math.random() * boardUnits.length)];
  botSecret = boardUnits[Math.floor(Math.random() * boardUnits.length)];

  document.getElementById("menuScreen").classList.add("hidden");
  document.getElementById("gameScreen").classList.remove("hidden");
  document.getElementById("activeModeTitle").textContent = mode.toUpperCase();
  document.getElementById("secretUnitName").textContent = playerSecret.emojis + " " + playerSecret.name;
  document.getElementById("matchWipeDisplay").textContent = save.wipes;
  document.getElementById("chatLog").innerHTML = "";
  appendChat("🎮 Match started! Ask questions or eliminate wrong units.");

  const timerBadge = document.getElementById("timerBadge");
  if (mode === "fast") {
    timeLeft = 90;
    timerBadge.classList.remove("hidden");
    timerBadge.textContent = "⏱ " + timeLeft + "s";
    matchTimer = setInterval(() => {
      timeLeft--;
      timerBadge.textContent = "⏱ " + timeLeft + "s";
      if (timeLeft <= 0) { clearInterval(matchTimer); alert("⏱ Time's up!"); exitToMenu(); }
    }, 1000);
  } else {
    timerBadge.classList.add("hidden");
  }

  const bossBar = document.getElementById("bossRushBar");
  if (mode === "boss") {
    bossHP = 100;
    bossBar.classList.remove("hidden");
    document.getElementById("bossTitle").textContent = "👹 BOSS: Titan Clockman — HP: " + bossHP + "/100";
    bossMoveInterval = setInterval(() => {
      const btn = document.getElementById("movingBossBtn");
      const offset = Math.floor(Math.random() * 140) - 70;
      btn.style.transform = "translateX(" + offset + "px)";
    }, 700);
  } else {
    bossBar.classList.add("hidden");
  }

  renderBoard();
}

function startCustomMatch() {
  const pool = getPlayablePool();
  if (save.customDeck.length < 16) {
    alert("Select at least 16 units in 🛠️ Deck Builder first!");
    openDeckModal();
    return;
  }
  const chosen = pool.filter(u => save.customDeck.includes(u.id)).slice(0, 24);
  boardUnits = chosen.map(u => ({ ...u, eliminated: false }));
  playerSecret = boardUnits[Math.floor(Math.random() * boardUnits.length)];
  botSecret = boardUnits[Math.floor(Math.random() * boardUnits.length)];
  document.getElementById("menuScreen").classList.add("hidden");
  document.getElementById("gameScreen").classList.remove("hidden");
  document.getElementById("activeModeTitle").textContent = "CUSTOM DECK";
  document.getElementById("secretUnitName").textContent = playerSecret.emojis + " " + playerSecret.name;
  document.getElementById("chatLog").innerHTML = "";
  renderBoard();
}

function renderBoard() {
  document.getElementById("boardGrid").innerHTML = boardUnits.map((u, idx) =>
    `<div class="unit-card rarity-${u.rarity} ${u.eliminated ? 'eliminated' : ''}" onclick="handleCardClick(${idx})">
      <div class="unit-emoji">${u.emojis}</div>
      <div class="unit-title">${u.name}</div>
      <div class="unit-tag">${u.type} • ${u.rarity}</div>
    </div>`
  ).join("");
  document.getElementById("cardsLeftDisplay").textContent = boardUnits.filter(u => !u.eliminated).length;
}

function handleCardClick(idx) {
  const unit = boardUnits[idx];
  if (guessMode) {
    guessMode = false;
    document.getElementById("guessModeBtn").textContent = "🎯 Final Guess";
    if (unit.id === botSecret.id) {
      const reward = save.activeBoost ? 60 : 30;
      save.coins += reward;
      save.streak += 1;
      save.quests.wins += 1;
      save.activeBoost = false;
      unlockEnding(1, "First Victory");
      if (unit.youtuber) unlockEnding(12, "Creator Catcher");
      if (unit.id === "yt_telanthric") unlockEnding(50, "Found the Creator!");
      persistSave();
      alert("🎉 YOU WON! It was " + botSecret.emojis + " " + botSecret.name + "! (+" + reward + " Coins)");
      exitToMenu();
    } else {
      save.streak = 0;
      persistSave();
      alert("❌ Wrong guess! It was " + botSecret.emojis + " " + botSecret.name + ".");
      exitToMenu();
    }
    return;
  }
  unit.eliminated = !unit.eliminated;
  renderBoard();
}

function toggleGuessMode() {
  guessMode = !guessMode;
  document.getElementById("guessModeBtn").textContent = guessMode ? "⚠️ TAP UNIT TO GUESS!" : "🎯 Final Guess";
}

function quickFilter(category) {
  boardUnits.forEach(u => {
    if (category === "Ground" && !u.flying) u.eliminated = true;
    else if (category === "YouTuber" && u.youtuber) u.eliminated = true;
    else if (u.type === category) u.eliminated = true;
  });
  renderBoard();
}

function restoreBoard() {
  boardUnits.forEach(u => u.eliminated = false);
  renderBoard();
}

function useWipe() {
  if (save.wipes <= 0) { alert("No Wipes left! Buy more in the Coin Shop."); return; }
  const candidates = boardUnits.filter(u => !u.eliminated && u.id !== botSecret.id);
  const half = Math.ceil(candidates.length / 2);
  candidates.sort(() => Math.random() - 0.5).slice(0, half).forEach(u => u.eliminated = true);
  save.wipes -= 1;
  document.getElementById("matchWipeDisplay").textContent = save.wipes;
  persistSave();
  renderBoard();
  appendChat("💣 Half-Board Wipe eliminated half of the wrong units!");
}

function hitMovingBoss() {
  bossHP -= 20;
  document.getElementById("bossTitle").textContent = "👹 BOSS: Titan Clockman — HP: " + Math.max(0, bossHP) + "/100";
  if (bossHP <= 0) {
    clearInterval(bossMoveInterval);
    save.coins += 50;
    unlockEnding(7, "Boss Slayer");
    persistSave();
    alert("🏆 BOSS DEFEATED! +50 Coins!");
    exitToMenu();
  }
}

function askBot(trait) {
  const labels = {
    titan: ["Is it a Titan?", botSecret.titan],
    flying: ["Can it fly?", botSecret.flying],
    camera: ["Is it a Camera unit?", botSecret.type === "Camera"],
    speaker: ["Is it a Speaker unit?", botSecret.type === "Speaker"],
    tv: ["Is it a TV unit?", botSecret.type === "TV"],
    clock: ["Is it a Clock unit?", botSecret.type === "Clock"],
    elemental: ["Is it Elemental?", botSecret.elemental],
    youtuber: ["Is it a YouTuber?", botSecret.youtuber]
  };
  const [q, ans] = labels[trait];
  appendChat("You: " + q);
  appendChat("Opponent: " + (ans ? "✅ YES!" : "❌ NO!"));
}

function appendChat(msg) {
  const log = document.getElementById("chatLog");
  const line = document.createElement("div");
  line.textContent = msg;
  log.appendChild(line);
  log.scrollTop = log.scrollHeight;
}

function sendChat() {
  const input = document.getElementById("chatTextInput");
  if (!input.value.trim()) return;
  appendChat("You: " + input.value.trim());
  if (conn && conn.open) conn.send({ type: "chat", text: input.value.trim() });
  input.value = "";
}

function sendDirectReply(ans) {
  appendChat("You: " + ans);
  if (conn && conn.open) conn.send({ type: "chat", text: ans });
}

function exitToMenu() {
  clearInterval(matchTimer);
  clearInterval(bossMoveInterval);
  document.getElementById("gameScreen").classList.add("hidden");
  document.getElementById("menuScreen").classList.remove("hidden");
}

function hostRoom() {
  const code = Math.floor(1000 + Math.random() * 9000).toString();
  document.getElementById("roomCodeInput").value = code;
  document.getElementById("mpStatusText").textContent = "Hosting Room " + code + "... waiting for player...";
  peer = new Peer("ttd-room-" + code);
  peer.on("connection", c => {
    conn = c;
    document.getElementById("mpStatusText").textContent = "✅ Connected in Room " + code + "!";
    conn.on("data", data => { if (data.type === "chat") appendChat("Friend: " + data.text); });
    startGame("solo");
  });
}

function joinRoom() {
  const code = document.getElementById("roomCodeInput").value.trim();
  if (code.length !== 4) { alert("Enter a 4-digit room code!"); return; }
  document.getElementById("mpStatusText").textContent = "Connecting to " + code + "...";
  peer = new Peer();
  peer.on("open", () => {
    conn = peer.connect("ttd-room-" + code);
    conn.on("open", () => {
      document.getElementById("mpStatusText").textContent = "✅ Joined Room " + code + "!";
      startGame("solo");
    });
    conn.on("data", data => { if (data.type === "chat") appendChat("Friend: " + data.text); });
  });
}

function clickToilet() {
  save.clicks += 1;
  save.quests.clicks += 1;
  if (save.clicks % 10 === 0) save.coins += 5;
  if (save.clicks >= 100) unlockEnding(15, "Golden Plunger Clicker");
  persistSave();
}

function launchFirework(emoji) {
  for (let i = 0; i < 6; i++) {
    const el = document.createElement("div");
    el.className = "firework-particle";
    el.textContent = emoji;
    el.style.left = Math.random() * 90 + "vw";
    el.style.top = 55 + Math.random() * 30 + "vh";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }
}

function spinLuckyWheel() {
  if (save.coins < 15) { alert("Need 15 Coins to spin!"); return; }
  save.coins -= 15;
  const prizes = [
    () => { save.coins += 40; return "🪙 +40 Coins!"; },
    () => { save.crates.youtube += 1; return "🎬 +1 Free YouTube Crate!"; },
    () => { save.wipes += 1; return "💣 +1 Half-Board Wipe!"; },
    () => { save.boosts += 1; return "⚡ +1 Luck Booster!"; }
  ];
  const result = prizes[Math.floor(Math.random() * prizes.length)]();
  persistSave();
  alert("🎡 Lucky Spin Won: " + result);
}

function redeemCode() {
  const code = document.getElementById("promoCodeInput").value.trim().toUpperCase();
  if (!code || save.redeemedCodes.includes(code)) { alert("Invalid or already redeemed code!"); return; }
  if (code === "YOUTUBE2027") save.coins += 150;
  else if (code === "TELANTHRIC") { save.crates.youtube += 1; save.coins += 100; }
  else if (code === "THINKNOODLES") { save.crates.youtube += 1; save.wipes += 1; }
  else { alert("Unknown promo code!"); return; }
  save.redeemedCodes.push(code);
  persistSave();
  alert("🎟️ Code " + code + " redeemed!");
}

function openSafeModal() { openModal("safeModal"); }
function tryCrackSafe() {
  if (save.safeCracked) { alert("Safe already cracked!"); return; }
  if (save.safeTries <= 0) { alert("No tries left!"); return; }
  const guess = document.getElementById("safeGuessInput").value.trim();
  save.safeTries -= 1;
  if (guess === "207" || guess === "777") {
    save.safeCracked = true;
    save.coins += 200;
    save.crates.youtube += 2;
    unlockEnding(25, "Master Safe Cracker");
    alert("🔓 SAFE UNLOCKED! +200 Coins & +2 YouTube Crates!");
  } else {
    alert("❌ Wrong code! Tries left: " + save.safeTries);
  }
  persistSave();
}

function openDeckModal() {
  const pool = getPlayablePool();
  document.getElementById("deckList").innerHTML = pool.map(u =>
    `<label style="font-size:0.78rem;background:rgba(2,6,23,0.6);padding:5px;border-radius:6px;">
      <input type="checkbox" ${save.customDeck.includes(u.id) ? "checked" : ""} onchange="toggleDeckUnit('${u.id}')" />
      ${u.emojis} ${u.name}
    </label>`
  ).join("");
  openModal("deckModal");
}

function toggleDeckUnit(id) {
  if (save.customDeck.includes(id)) save.customDeck = save.customDeck.filter(x => x !== id);
  else if (save.customDeck.length < 24) save.customDeck.push(id);
  persistSave();
}

function openEndingsModal() {
  document.getElementById("endingsGrid").innerHTML = Array.from({ length: 50 }, (_, i) => {
    const id = i + 1;
    const unlocked = save.unlockedEndings.includes(id);
    return `<div style="padding:5px;border-radius:6px;background:rgba(2,6,23,0.6);">${unlocked ? "✅ Ending #" + id : "🔒 Secret Ending #" + id}</div>`;
  }).join("");
  openModal("endingsModal");
}

function openQuestsModal() {
  document.getElementById("questsList").innerHTML = `
    <div class="inv-section">🏆 Win 1 Match (${Math.min(1, save.quests.wins)}/1) — Reward: +40 Coins</div>
    <div class="inv-section">🎬 Open 3 Crates (${Math.min(3, save.quests.cratesOpened)}/3) — Reward: +1 YouTube Crate</div>
    <div class="inv-section">🚽 Tap Toilet 25 Times (${Math.min(25, save.quests.clicks)}/25) — Reward: +30 Coins</div>
  `;
  openModal("questsModal");
}

equipBackground(save.activeBg);
updateTopStats();
