const DEFAULT_SAVE = {
  coins: 0, streak: 0, boosts: 3, wipes: 0, annihilators: 0, instantWins: 0,
  clickerClicks: 0, spendableClicks: 0, clickPower: 1, upgradeCounts: {},
  clickerUnlocked: false, nextBillionTarget: 1000000000,
  supremeShopUnlocked: false, blackMarketUnlocked: false, supremeCrownOwned: false,
  goldenFlushUnlocked: false, cosmicVoidUnlocked: false,
  fiveBotsUnlocked: false, trollBgUnlocked: false, trollPanelUnlocked: false,
  ownedShop: [], equippedBorder: "", customDeck: [],
  unlockedSecretUnits: [], foundSecrets: [], unlockedEndings: [], redeemedCodes: []
};

let saveData = JSON.parse(localStorage.getItem("ttd_gw_v26_spacious") || "null") || { ...DEFAULT_SAVE };
if (typeof saveData.annihilators !== "number") saveData.annihilators = 0;
if (typeof saveData.instantWins !== "number") saveData.instantWins = 0;
if (typeof saveData.clickPower !== "number" || saveData.clickPower < 1) saveData.clickPower = 1;
if (typeof saveData.spendableClicks !== "number") saveData.spendableClicks = saveData.clickerClicks;
if (!saveData.upgradeCounts || typeof saveData.upgradeCounts !== "object") saveData.upgradeCounts = {};
if (!Array.isArray(saveData.unlockedSecretUnits)) saveData.unlockedSecretUnits = [];
if (!Array.isArray(saveData.foundSecrets)) saveData.foundSecrets = [];
if (typeof saveData.nextBillionTarget !== "number" || saveData.nextBillionTarget < 1000000000) saveData.nextBillionTarget = 1000000000;
if (saveData.clickerClicks > 0) saveData.clickerUnlocked = true;
if (saveData.clickerClicks >= 100000000000) saveData.supremeShopUnlocked = true;

let isSupremeShopOpen = false;
let isBlackMarketOpen = false;
let shopHeaderTaps = 0;
let zeroCoinTaps = 0;
let mainLogoTaps = 0;
let streakPillTaps = 0;
let updateBtnTaps = 0;

function persistSave() {
  localStorage.setItem("ttd_gw_v26_spacious", JSON.stringify(saveData));
  updateHud();
}

let toastTimer = null;
function showCustomPopup(msg) {
  const el = document.getElementById("customToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3600);
}

function registerSecret(secretId, popupText) {
  if (!saveData.foundSecrets.includes(secretId)) {
    saveData.foundSecrets.push(secretId);
    persistSave();
    if (popupText) showCustomPopup(popupText);
  }
}

function unlockSecretUnit(unitId, unitName) {
  if (!saveData.unlockedSecretUnits.includes(unitId)) {
    saveData.unlockedSecretUnits.push(unitId);
    persistSave();
    showCustomPopup("🕵️ SECRET UNIT UNLOCKED: " + unitName + "!");
  }
}

const SHOP_ITEMS = [
  { id: "half_wipe", name: "💣 Half-Board Wipe", cost: 1000, repeatable: true, desc: "Eliminates half of the remaining wrong units in any Solo, Boss Rush, or Multiplayer round." },
  { id: "extra_emojis", name: "✨ Extra Unit Emojis", cost: 300, repeatable: false, desc: "Adds bonus sparkle emojis to every card and unlocks extra Quick-Ask trait buttons." },
  { id: "unit_portraits", name: "🖼️ Official Unit Portraits", cost: 600, repeatable: false, desc: "Upgrades cards with faction-colored portrait frames and Titan crowns across Normal & Multiplayer." },
  { id: "border_gold", name: "👑 Golden Card Border", cost: 400, repeatable: false, borderClass: "border-gold", desc: "Equips a glowing golden border on every card on your board." },
  { id: "border_elemental", name: "⚡ Elemental Neon Border", cost: 400, repeatable: false, borderClass: "border-elemental", desc: "Equips a pulsing cosmic purple border on every card on your board." },
  { id: "bonus_boosts", name: "⚡ 5x Smart Hint Pack", cost: 200, repeatable: true, desc: "Adds +5 Smart Hint boosts to eliminate 4 wrong units per use." }
];

const BLACK_MARKET_ITEMS = [
  { id: "bm_annihilator", name: "☢️ 75% Board Annihilator", cost: 2500, repeatable: true, desc: "Eliminates 75% of all remaining wrong units on your board in a single tap!" },
  { id: "bm_crate_contraband", name: "📦 Contraband Crate", cost: 500, repeatable: true, desc: "Spin for +800 Coins, +8 Smart Hints, Half-Board Wipe, Contraband Cameraman, or 5% Jackpot: 1 Free Instant Win!" },
  { id: "bm_crate_syndicate", name: "🎰 Syndicate Crate", cost: 1500, repeatable: true, desc: "Spin for +2,500 Coins, 75% Board Annihilator, 3x Half-Board Wipes, or Secret Syndicate Shadow TV!" },
  { id: "bm_crate_void", name: "🌌 Void Overlord Crate", cost: 5000, repeatable: true, desc: "Spin for +10,000 Coins, 3x 75% Annihilators, Cosmic Void BG, or Secret Void Titan Overlord!" },
  { id: "bm_fortune", name: "🥠 Cryptic Fortune Cookie", cost: 250, repeatable: true, desc: "Cracks open a cryptic riddle clue toward an undiscovered secret + 50–300 Coins!" },
  { id: "bm_glitch_border", name: "🌀 Glitch Matrix Border", cost: 1200, repeatable: false, borderClass: "border-glitch", desc: "Equips an animated neon-green & magenta glitch border on every card." }
];

const ENDINGS_CATALOG = [
  { id: "first_win", name: "🏆 Rookie Detective", desc: "Win your first Solo Standard match." },
  { id: "boss_trophy", name: "👹 Boss Rush Champion", desc: "Defeat all 5 Bosses in Boss Rush Mode." },
  { id: "fast_win", name: "⚡ Speed Demon", desc: "Win a Fast Play (1m 30s) match." },
  { id: "five_bots_win", name: "🤖 Bot Destroyer", desc: "Beat 5 Bots vs. You." },
  { id: "streak_5", name: "🔥 Unstoppable Streak", desc: "Reach a 5-win streak." },
  { id: "streak_10", name: "🎖️ Master Detective", desc: "Reach a 10-win streak." },
  { id: "streak_25", name: "👑 TTD Grandmaster", desc: "Reach a 25-win streak." },
  { id: "shopaholic", name: "🛒 TTD Collector", desc: "Unlock an upgrade from the Coin Shop." },
  { id: "wipe_master", name: "💣 Tactical Nuke", desc: "Use a Half-Board Wipe booster in battle." },
  { id: "annihilator_master", name: "☢️ Total Annihilation", desc: "Use a 75% Board Annihilator in battle." },
  { id: "time_paradox", name: "⏳ Time Paradox", desc: "Correctly guess a Future / Time Travel unit." },
  { id: "elemental_master", name: "🌋 Elemental Mastery", desc: "Correctly guess an Elemental unit." },
  { id: "food_critic", name: "🌮 Master Chef", desc: "Correctly guess a Food Update unit." },
  { id: "custom_architect", name: "🃏 Deck Architect", desc: "Win a match using a 24-card Custom Deck." },
  { id: "extreme_survivor", name: "💀 Extreme Survivor", desc: "Win a 50-card Extreme match." },
  { id: "vault_keeper", name: "🔐 Vault Keeper", desc: "Win a match in the Classified Vault." },
  { id: "wait_1m", name: "⏱️ 1-Minute Survivor", desc: "Wait 1 minute in 'You Literally Can't Beat This'." },
  { id: "wait_2_5m", name: "⏳ 2.5-Minute Patience", desc: "Wait 2.5 minutes in 'You Literally Can't Beat This'." },
  { id: "wait_5m", name: "🌈 5-Minute Survivor", desc: "Wait 5 minutes in 'You Literally Can't Beat This'." },
  { id: "wait_7_5m", name: "🔥 7.5-Minute Legend", desc: "Wait 7.5 minutes in 'You Literally Can't Beat This'." },
  { id: "wait_10m", name: "😈 10-Minute Overlord", desc: "Wait 10 minutes in 'You Literally Can't Beat This'." },
  { id: "pizza_party", name: "🍕 Pizza Rain", desc: "Trigger Raining Pizzas on the screen." },
  { id: "cookie_bg", name: "🍪 Cookie Baker", desc: "Reach 5,000 Toilet Clicker clicks." },
  { id: "clicker_5k", name: "👆 5K Click Master", desc: "Reach 5,000 Toilet Clicker clicks." },
  { id: "turbo_flush", name: "⚡ Turbo Flush Fever", desc: "Trigger Turbo Flush Fever in Toilet Clicker." },
  { id: "toilet_whisperer", name: "🚽 Toilet Whisperer", desc: "Discover the main menu throne secret." },
  { id: "broke_detective", name: "🥺 Broke Detective", desc: "Discover the empty-wallet shop charity secret." },
  { id: "black_market_agent", name: "🕵️ Black Market Agent", desc: "Unlock the TTD Black Market." },
  { id: "curious_mind", name: "🧠 Curious Mind", desc: "Ask a secret question in match chat." },
  { id: "mp_victor", name: "🌐 Online Rival", desc: "Win an Online Multiplayer match." },
  { id: "wrong_guess", name: "🤡 Blunder", desc: "Make an incorrect final guess." },
  { id: "promo_hunter", name: "🎟️ Code Breaker", desc: "Redeem a promo code." },
  { id: "rich_player", name: "💰 Coin Tycoon", desc: "Hold 1,000+ Coins at once." },
  { id: "pirate_badge", name: "🏴‍☠️ Pirate Badge", desc: "Amass 10,000 Coins in your treasury." },
  { id: "treasure_hunter", name: "🧭 Treasure Hunter Badge", desc: "Amass 50,000 Coins in your treasury." }
];

const UNITS = [
  { id: 1, name: "Cameraman", faction: "Camera", titan: false, flying: false, color: "Black", emoji: "📷", extra: "🎥", desc: "Camera • Ground • Black", category: "Classic" },
  { id: 2, name: "Large Cameraman", faction: "Camera", titan: false, flying: false, color: "Black", emoji: "📹", extra: "💪", desc: "Camera • Heavy • Black", category: "Classic" },
  { id: 3, name: "Titan Cameraman", faction: "Camera", titan: true, flying: true, color: "Blue", emoji: "🤖", extra: "🔵", desc: "Camera • Titan • Flying", category: "Titan" },
  { id: 4, name: "Upgraded Titan Cameraman", faction: "Camera", titan: true, flying: true, color: "Blue", emoji: "🦾", extra: "🔨", desc: "Camera • Titan • Hammer", category: "Titan" },
  { id: 5, name: "Cyber Titan Cameraman", faction: "Camera", titan: true, flying: true, color: "Cyan", emoji: "💠", extra: "⚡", desc: "Camera • Titan • Cyan", category: "Titan" },
  { id: 6, name: "Mafia Boss Cameraman", faction: "Camera", titan: false, flying: false, color: "Black", emoji: "🎩", extra: "💼", desc: "Camera • Suit • Black", category: "Classic" },
  { id: 7, name: "Green Laser Cameraman", faction: "Camera", titan: false, flying: false, color: "Green", emoji: "🔫", extra: "💚", desc: "Camera • Laser • Green", category: "Classic" },
  { id: 8, name: "Forcefield Cameraman", faction: "Camera", titan: false, flying: false, color: "Blue", emoji: "🛡️", extra: "🔵", desc: "Camera • Shield • Blue", category: "Classic" },
  { id: 9, name: "Camera Repair Drone", faction: "Camera", titan: false, flying: true, color: "White", emoji: "🚁", extra: "🔧", desc: "Camera • Flying • Medic", category: "Classic" },
  { id: 10, name: "Camerawoman", faction: "Camera", titan: false, flying: false, color: "Black", emoji: "📸", extra: "🎯", desc: "Camera • Woman • Sniper", category: "Classic" },
  { id: 11, name: "Plungerman", faction: "Camera", titan: false, flying: false, color: "Black", emoji: "🪠", extra: "🔥", desc: "Camera • Melee • Black", category: "Classic" },
  { id: 12, name: "Scientist Cameraman", faction: "Camera", titan: false, flying: false, color: "White", emoji: "🥼", extra: "🧪", desc: "Camera • Lab Coat • White", category: "Classic" },
  { id: 13, name: "Ninja Cameraman", faction: "Camera", titan: false, flying: false, color: "Black", emoji: "🥷", extra: "⚔️", desc: "Camera • Stealth • Black", category: "Classic" },
  { id: 14, name: "Spider Camera", faction: "Camera", titan: false, flying: false, color: "Gray", emoji: "🕷️", extra: "📡", desc: "Camera • Walker • Gray", category: "Classic" },
  { id: 15, name: "Speakerman", faction: "Speaker", titan: false, flying: false, color: "Red", emoji: "🔊", extra: "🎵", desc: "Speaker • Ground • Red", category: "Classic" },
  { id: 16, name: "Large Speakerman", faction: "Speaker", titan: false, flying: false, color: "Red", emoji: "📢", extra: "💥", desc: "Speaker • Heavy • Red", category: "Classic" },
  { id: 17, name: "Titan Speakerman", faction: "Speaker", titan: true, flying: true, color: "Red", emoji: "🎸", extra: "🔴", desc: "Speaker • Titan • Flying", category: "Titan" },
  { id: 18, name: "Upgraded Titan Speakerman", faction: "Speaker", titan: true, flying: true, color: "Red", emoji: "🔥", extra: "🚀", desc: "Speaker • Titan • Blasters", category: "Titan" },
  { id: 19, name: "Axe Upgraded Titan Speaker", faction: "Speaker", titan: true, flying: true, color: "Red", emoji: "🪓", extra: "🔴", desc: "Speaker • Titan • Axe", category: "Titan" },
  { id: 20, name: "Speakerwoman", faction: "Speaker", titan: false, flying: false, color: "Pink", emoji: "🎧", extra: "💃", desc: "Speaker • Woman • Pink", category: "Classic" },
  { id: 21, name: "Dark Speakerman", faction: "Speaker", titan: false, flying: false, color: "Black", emoji: "🗡️", extra: "🌑", desc: "Speaker • Knives • Black", category: "Classic" },
  { id: 22, name: "Physician Speakerman", faction: "Speaker", titan: false, flying: false, color: "White", emoji: "🩺", extra: "💊", desc: "Speaker • Medic • White", category: "Classic" },
  { id: 23, name: "Speaker Helicopter", faction: "Speaker", titan: false, flying: true, color: "Red", emoji: "🛩️", extra: "🔊", desc: "Speaker • Flying • Red", category: "Classic" },
  { id: 24, name: "Announcer Cameraman", faction: "Camera", titan: false, flying: false, color: "Gold", emoji: "🎙️", extra: "📣", desc: "Camera • Boost • Gold", category: "Classic" },
  { id: 25, name: "TV Man", faction: "TV", titan: false, flying: false, color: "Purple", emoji: "📺", extra: "💜", desc: "TV • Ground • Purple", category: "Classic" },
  { id: 26, name: "Large TV Man", faction: "TV", titan: false, flying: false, color: "Purple", emoji: "🖥️", extra: "🔆", desc: "TV • Heavy • Purple", category: "Classic" },
  { id: 27, name: "Titan TV Man", faction: "TV", titan: true, flying: false, color: "Purple", emoji: "👾", extra: "🟣", desc: "TV • Titan • Ground", category: "Titan" },
  { id: 28, name: "Upgraded Titan TV Man", faction: "TV", titan: true, flying: true, color: "Purple", emoji: "⚔️", extra: "🟣", desc: "TV • Titan • Flying", category: "Titan" },
  { id: 29, name: "Titan Yeti TV Man", faction: "TV", titan: true, flying: false, color: "Cyan", emoji: "🦍", extra: "❄️", desc: "TV • Titan • Ice Cyan", category: "Titan" },
  { id: 30, name: "Santa TV Man", faction: "TV", titan: false, flying: true, color: "Red", emoji: "🎅", extra: "🎁", desc: "TV • Holiday • Flying", category: "Classic" },
  { id: 31, name: "Titan Santa TV Man", faction: "TV", titan: true, flying: true, color: "Red", emoji: "🎄", extra: "💰", desc: "TV • Titan • Holiday", category: "Titan" },
  { id: 32, name: "TV Woman", faction: "TV", titan: false, flying: false, color: "Purple", emoji: "👩‍🎤", extra: "🔥", desc: "TV • Woman • Purple", category: "Classic" },
  { id: 33, name: "DJ TV Man", faction: "TV", titan: false, flying: true, color: "Purple", emoji: "🎛️", extra: "🎶", desc: "TV • Music • Flying", category: "Classic" },
  { id: 34, name: "Scientist TV Man", faction: "TV", titan: false, flying: false, color: "Purple", emoji: "🔬", extra: "🧠", desc: "TV • Scientist • Purple", category: "Classic" },
  { id: 35, name: "Shadow TV Man", faction: "TV", titan: false, flying: false, color: "Black", emoji: "👤", extra: "🌑", desc: "TV • Assassin • Black", category: "Classic" },
  { id: 36, name: "Watcher TV Man", faction: "TV", titan: false, flying: true, color: "Purple", emoji: "👁️", extra: "📡", desc: "TV • Flying • Purple", category: "Classic" },
  { id: 37, name: "Clockman", faction: "Clock", titan: false, flying: false, color: "Gold", emoji: "⏰", extra: "⏳", desc: "Clock • Ground • Gold", category: "Clock" },
  { id: 38, name: "Titan Clockman", faction: "Clock", titan: true, flying: true, color: "Gold", emoji: "🕰️", extra: "👑", desc: "Clock • Titan • Flying", category: "Titan" },
  { id: 39, name: "Shiny Titan Rewind Clock", faction: "Clock", titan: true, flying: true, color: "Gold", emoji: "⏪", extra: "✨", desc: "Clock • Titan • Rewind", category: "Titan" },
  { id: 40, name: "Clockwoman", faction: "Clock", titan: false, flying: false, color: "Gold", emoji: "⌚", extra: "💫", desc: "Clock • Woman • Gold", category: "Clock" },
  { id: 41, name: "Upgraded Scientist Clock", faction: "Clock", titan: false, flying: true, color: "Gold", emoji: "🧭", extra: "⚙️", desc: "Clock • Flying • Gold", category: "Clock" },
  { id: 42, name: "Chief Clockman", faction: "Clock", titan: false, flying: false, color: "Gold", emoji: "🧐", extra: "⏱️", desc: "Clock • Leader • Gold", category: "Clock" },
  { id: 43, name: "Drillman", faction: "Drill", titan: false, flying: false, color: "Yellow", emoji: "🔩", extra: "⛏️", desc: "Drill • Ground • Yellow", category: "Drill" },
  { id: 44, name: "Titan Drillman", faction: "Drill", titan: true, flying: false, color: "Orange", emoji: "🐉", extra: "🔥", desc: "Drill • Titan • Orange", category: "Titan" },
  { id: 45, name: "Sergeant Drillman", faction: "Drill", titan: false, flying: false, color: "Yellow", emoji: "🪖", extra: "🛠️", desc: "Drill • Soldier • Yellow", category: "Drill" },
  { id: 46, name: "Pencilman", faction: "Pencil", titan: false, flying: false, color: "Yellow", emoji: "✏️", extra: "📝", desc: "Pencil • Ground • Yellow", category: "Pencil" },
  { id: 47, name: "Titan Pencilwoman", faction: "Pencil", titan: true, flying: true, color: "Pink", emoji: "🖌️", extra: "🎨", desc: "Pencil • Titan • Woman", category: "Titan" },
  { id: 48, name: "Larry", faction: "Special", titan: false, flying: false, color: "Gray", emoji: "💀", extra: "🦴", desc: "Special • Skeleton • Gray", category: "Special" },
  { id: 49, name: "Chef TV Man", faction: "TV", titan: false, flying: false, color: "White", emoji: "👨‍🍳", extra: "🍳", desc: "Food • TV • White", category: "Food" },
  { id: 50, name: "Taco Cameraman", faction: "Camera", titan: false, flying: false, color: "Yellow", emoji: "🌮", extra: "🌶️", desc: "Food • Camera • Yellow", category: "Food" },
  { id: 51, name: "Burrito Speakerman", faction: "Speaker", titan: false, flying: false, color: "Brown", emoji: "🌯", extra: "🔥", desc: "Food • Speaker • Brown", category: "Food" },
  { id: 52, name: "Cake TV Man", faction: "TV", titan: false, flying: false, color: "Pink", emoji: "🎂", extra: "🍓", desc: "Food • TV • Pink", category: "Food" },
  { id: 53, name: "Toilet Turkey", faction: "Toilet", titan: false, flying: false, color: "Brown", emoji: "🦃", extra: "🍗", desc: "Food • Toilet • Brown", category: "Food" },
  { id: 54, name: "Pizza Cameraman", faction: "Camera", titan: false, flying: false, color: "Red", emoji: "🍕", extra: "🧀", desc: "Food • Camera • Red", category: "Food" },
  { id: 55, name: "Ramen Chef TV Man", faction: "TV", titan: false, flying: false, color: "Orange", emoji: "🍜", extra: "🥢", desc: "Food • TV • Orange", category: "Food" },
  { id: 56, name: "Bartholomew", faction: "Special", titan: false, flying: false, color: "Purple", emoji: "👾", extra: "👑", desc: "Special • Cosmic • Purple", category: "Special" },
  { id: 57, name: "Caveman Cameraman", faction: "Camera", titan: false, flying: false, color: "Brown", emoji: "🦴", extra: "🪨", desc: "Future/Time • Camera • Brown", category: "TimeTravel" },
  { id: 58, name: "Future Speakerman", faction: "Speaker", titan: false, flying: true, color: "Cyan", emoji: "🛸", extra: "🔮", desc: "Future/Time • Flying • Cyan", category: "TimeTravel" },
  { id: 59, name: "Paradox TV Man", faction: "TV", titan: true, flying: true, color: "Purple", emoji: "🌀", extra: "⏳", desc: "Future/Time • Titan • Purple", category: "TimeTravel" },
  { id: 60, name: "Chrono Toilet", faction: "Toilet", titan: false, flying: true, color: "Gold", emoji: "⏱️", extra: "🚽", desc: "Future/Time • Flying • Gold", category: "TimeTravel" },
  { id: 61, name: "Lava Cameraman", faction: "Camera", titan: false, flying: false, color: "Red", emoji: "🌋", extra: "🔥", desc: "Elemental • Fire • Red", category: "Elemental" },
  { id: 62, name: "Frost Speakerman", faction: "Speaker", titan: false, flying: false, color: "Cyan", emoji: "🧊", extra: "❄️", desc: "Elemental • Ice • Cyan", category: "Elemental" },
  { id: 63, name: "Storm TV Man", faction: "TV", titan: false, flying: true, color: "Yellow", emoji: "⛈️", extra: "⚡", desc: "Elemental • Flying • Yellow", category: "Elemental" },
  { id: 64, name: "Inferno Titan Speakerman", faction: "Speaker", titan: true, flying: true, color: "Orange", emoji: "☄️", extra: "🔥", desc: "Elemental • Titan • Orange", category: "Elemental" },
  { id: 65, name: "Glacier Titan Cameraman", faction: "Camera", titan: true, flying: true, color: "Blue", emoji: "🏔️", extra: "🧊", desc: "Elemental • Titan • Blue", category: "Elemental" },
  { id: 66, name: "Thunder Clockman", faction: "Clock", titan: false, flying: true, color: "Yellow", emoji: "⚡", extra: "⏰", desc: "Elemental • Flying • Yellow", category: "Elemental" },
  { id: 67, name: "Skibidi Toilet", faction: "Toilet", titan: false, flying: false, color: "White", emoji: "🚽", extra: "🎶", desc: "Toilet • Ground • White", category: "Toilet" },
  { id: 68, name: "G-Man Toilet", faction: "Toilet", titan: true, flying: true, color: "Gold", emoji: "😎", extra: "⚡", desc: "Boss • Titan • Flying", category: "Boss" },
  { id: 69, name: "Scientist Toilet", faction: "Toilet", titan: true, flying: false, color: "Gray", emoji: "🥽", extra: "🧪", desc: "Boss • Titan • Gray", category: "Boss" },
  { id: 70, name: "Astro Detainer Toilet", faction: "Toilet", titan: true, flying: true, color: "Orange", emoji: "🛸", extra: "🦀", desc: "Boss • Titan • Flying", category: "Boss" },
  { id: 71, name: "Astro Juggernaut", faction: "Toilet", titan: true, flying: true, color: "Red", emoji: "🛡️", extra: "💥", desc: "Boss • Titan • Shield", category: "Boss" },
  { id: 72, name: "Astro Mothership", faction: "Toilet", titan: true, flying: true, color: "Purple", emoji: "👾", extra: "🌌", desc: "Boss • Titan • Cosmic", category: "Boss" },
  { id: 73, name: "Rocket Toilet", faction: "Toilet", titan: false, flying: true, color: "Red", emoji: "🚀", extra: "💣", desc: "Toilet • Flying • Red", category: "Toilet" },
  { id: 74, name: "DJ Toilet", faction: "Toilet", titan: false, flying: false, color: "Black", emoji: "🎧", extra: "🎵", desc: "Toilet • Music • Black", category: "Toilet" },
  { id: 75, name: "Hydra Toilet", faction: "Toilet", titan: true, flying: false, color: "Green", emoji: "🐍", extra: "☠️", desc: "Toilet • Titan • Green", category: "Toilet" },
  { id: 76, name: "Vacuum Toilet", faction: "Toilet", titan: false, flying: false, color: "Gray", emoji: "🌪️", extra: "🧹", desc: "Toilet • Ground • Gray", category: "Toilet" },
  { id: 77, name: "Glitch Toilet", faction: "Toilet", titan: false, flying: true, color: "Purple", emoji: "👾", extra: "⚡", desc: "Toilet • Flying • Purple", category: "Toilet" },
  { id: 78, name: "Sinister Titan Clockman", faction: "Clock", titan: true, flying: true, color: "Black", emoji: "🕰️", extra: "💀", desc: "Boss • Titan • Clock", category: "Boss" },

  // 8 HIDDEN SECRET UNITS (#79 - #86)
  { id: 79, name: "Secret Agent", faction: "Special", titan: false, flying: false, color: "Black", emoji: "🕵️", extra: "💼", desc: "Secret • Special • Black", category: "Secret", secretOnly: true },
  { id: 80, name: "Astro Overseer", faction: "Toilet", titan: false, flying: true, color: "Red", emoji: "👁️", extra: "🛸", desc: "Secret • Flying • Red", category: "Secret", secretOnly: true },
  { id: 81, name: "Golden G-Man", faction: "Toilet", titan: true, flying: true, color: "Gold", emoji: "👑", extra: "😎", desc: "Secret • Titan • Gold", category: "Secret", secretOnly: true },
  { id: 82, name: "Glitch Titan", faction: "TV", titan: true, flying: true, color: "Purple", emoji: "👾", extra: "🌀", desc: "Secret • Titan • Glitch", category: "Secret", secretOnly: true },
  { id: 83, name: "Contraband Cameraman", faction: "Camera", titan: false, flying: false, color: "Black", emoji: "📦", extra: "🕶️", desc: "Secret • Camera • Black", category: "Secret", secretOnly: true },
  { id: 84, name: "Syndicate Shadow TV", faction: "TV", titan: false, flying: true, color: "Purple", emoji: "🎰", extra: "🌑", desc: "Secret • TV • Purple", category: "Secret", secretOnly: true },
  { id: 85, name: "Void Titan Overlord", faction: "Special", titan: true, flying: true, color: "Purple", emoji: "🌌", extra: "👑", desc: "Secret • Titan • Void", category: "Secret", secretOnly: true },
  { id: 86, name: "Admin Creator Cameraman", faction: "Camera", titan: true, flying: true, color: "Gold", emoji: "🛠️", extra: "✨", desc: "Secret • Titan • Gold", category: "Secret", secretOnly: true }
];

function getAvailableUnits() {
  return UNITS.filter(u => !u.secretOnly || saveData.unlockedSecretUnits.includes(u.id));
}

let currentMode = "normal", activeBoard = [], flippedIds = new Set(), secretUnit = null, bossRound = 1;
let timerInterval = null, timeLeft = 180, impossibleTimer = null, peer = null, conn = null, isMultiplayer = false, isHostPlayer = false;

const FACTION_GRADIENTS = {
  Camera: "linear-gradient(135deg, #0284c7, #1e293b)", Speaker: "linear-gradient(135deg, #dc2626, #1e1b18)",
  TV: "linear-gradient(135deg, #9333ea, #1e1b4b)", Clock: "linear-gradient(135deg, #d97706, #292524)",
  Drill: "linear-gradient(135deg, #ca8a04, #27272a)", Pencil: "linear-gradient(135deg, #ec4899, #1f2937)",
  Toilet: "linear-gradient(135deg, #16a34a, #14532d)", Special: "linear-gradient(135deg, #6366f1, #0f172a)"
};
function updateHud() {
  document.getElementById("coinCount").textContent = saveData.coins.toLocaleString();
  document.getElementById("streakCount").textContent = saveData.streak;
  document.getElementById("wipeCount").textContent = saveData.wipes;
  document.getElementById("boostCount").textContent = saveData.boosts;

  const arenaWipe = document.getElementById("arenaWipeCount");
  if (arenaWipe) arenaWipe.textContent = saveData.wipes;
  const arenaBoost = document.getElementById("arenaBoostCount");
  if (arenaBoost) arenaBoost.textContent = saveData.boosts;
  const modalBoost = document.getElementById("modalBoostCount");
  if (modalBoost) modalBoost.textContent = saveData.boosts;

  const annPill = document.getElementById("annihilatorPill"), annCount = document.getElementById("annihilatorCount");
  const arenaAnnBtn = document.getElementById("arenaAnnihilatorBtn"), arenaAnnCount = document.getElementById("arenaAnnihilatorCount");
  if (saveData.annihilators > 0) {
    if (annPill) annPill.classList.remove("hidden");
    if (annCount) annCount.textContent = saveData.annihilators;
    if (arenaAnnBtn) arenaAnnBtn.classList.remove("hidden");
    if (arenaAnnCount) arenaAnnCount.textContent = saveData.annihilators;
  } else {
    if (annPill) annPill.classList.add("hidden");
    if (arenaAnnBtn) arenaAnnBtn.classList.add("hidden");
  }

  const instPill = document.getElementById("instantWinPill"), instCount = document.getElementById("instantWinCount");
  const arenaInstBtn = document.getElementById("arenaInstantWinBtn"), arenaInstCount = document.getElementById("arenaInstantCount");
  if (saveData.instantWins > 0) {
    if (instPill) instPill.classList.remove("hidden");
    if (instCount) instCount.textContent = saveData.instantWins;
    if (arenaInstBtn) arenaInstBtn.classList.remove("hidden");
    if (arenaInstCount) arenaInstCount.textContent = saveData.instantWins;
  } else {
    if (instPill) instPill.classList.add("hidden");
    if (arenaInstBtn) arenaInstBtn.classList.add("hidden");
  }

  const secretsPill = document.getElementById("secretsFoundPill");
  const secretsCount = document.getElementById("secretsFoundCount");
  if (saveData.foundSecrets.length > 0 && secretsPill && secretsCount) {
    secretsPill.classList.remove("hidden");
    secretsCount.textContent = saveData.foundSecrets.length + "/15";
  }

  if (saveData.foundSecrets.length >= 5) {
    const vaultBtn = document.getElementById("vaultModeBtn");
    if (vaultBtn) vaultBtn.classList.remove("hidden");
  }

  const menuClicker = document.getElementById("menuClickerBtn");
  if (menuClicker && saveData.clickerUnlocked) menuClicker.classList.remove("hidden");

  if (saveData.clickerClicks >= 100000000000) saveData.supremeShopUnlocked = true;
  const supBtn = document.getElementById("supremeShopBtn");
  if (supBtn && saveData.supremeShopUnlocked) supBtn.classList.remove("hidden");

  if (saveData.coins >= 1000) unlockEnding("rich_player");
  if (saveData.coins >= 10000) {
    unlockEnding("pirate_badge");
    unlockSecretUnit(81, "Golden G-Man");
    registerSecret("pirate_gman");
  }
  if (saveData.coins >= 50000) unlockEnding("treasure_hunter");

  const badgePill = document.getElementById("wealthBadgePill");
  if (badgePill) {
    if (saveData.supremeCrownOwned) { badgePill.textContent = "👑 Supreme Crown (2x Coins)"; badgePill.classList.remove("hidden"); }
    else if (saveData.unlockedEndings.includes("treasure_hunter")) { badgePill.textContent = "🧭 Treasure Hunter"; badgePill.classList.remove("hidden"); }
    else if (saveData.unlockedEndings.includes("pirate_badge")) { badgePill.textContent = "🏴‍☠️ Pirate"; badgePill.classList.remove("hidden"); }
  }

  const clickScore = document.getElementById("clickerScore");
  if (clickScore) clickScore.textContent = saveData.clickerClicks.toLocaleString();
  const availScore = document.getElementById("availableClicksDisplay");
  if (availScore) availScore.textContent = saveData.spendableClicks.toLocaleString();

  document.getElementById("endingProgress").textContent = saveData.unlockedEndings.length + "/" + ENDINGS_CATALOG.length;
  const modalEnd = document.getElementById("modalEndingCount");
  if (modalEnd) modalEnd.textContent = saveData.unlockedEndings.length + "/" + ENDINGS_CATALOG.length;

  if (saveData.fiveBotsUnlocked) document.getElementById("fiveBotsBtn").classList.remove("hidden");
  if (saveData.trollPanelUnlocked) {
    document.getElementById("menuTrollBtn").classList.remove("hidden");
    document.getElementById("arenaTrollBtn").classList.remove("hidden");
  }

  const bgContainer = document.getElementById("bgGridContainer");
  if (bgContainer) {
    if (saveData.trollBgUnlocked && !document.getElementById("trollBgBtn")) {
      const btn = document.createElement("button");
      btn.id = "trollBgBtn"; btn.className = "bg-chip"; btn.textContent = "🌈 TROLL TROLL TROLL";
      btn.onclick = () => selectBg("bg-troll", 0);
      bgContainer.appendChild(btn);
    }
    if (saveData.goldenFlushUnlocked && !document.getElementById("goldenFlushBgBtn")) {
      const btn = document.createElement("button");
      btn.id = "goldenFlushBgBtn"; btn.className = "bg-chip"; btn.textContent = "✨ Golden Flush";
      btn.onclick = () => selectBg("bg-goldenflush", 0);
      bgContainer.appendChild(btn);
    }
    if (saveData.cosmicVoidUnlocked && !document.getElementById("cosmicVoidBgBtn")) {
      const btn = document.createElement("button");
      btn.id = "cosmicVoidBgBtn"; btn.className = "bg-chip"; btn.textContent = "🌌 Cosmic Void";
      btn.onclick = () => selectBg("bg-cosmicvoid", 0);
      bgContainer.appendChild(btn);
    }
  }
}

function selectBg(cls, reqClicks) {
  if (reqClicks > 0 && saveData.clickerClicks < reqClicks) {
    showCustomPopup("🔒 Reach " + reqClicks.toLocaleString() + " clicks in Toilet Clicker to unlock! (Current: " + saveData.clickerClicks.toLocaleString() + ")");
    return;
  }
  document.body.className = cls === "default" ? "" : cls;
  showCustomPopup("🎨 Custom Background Applied!");
}

function unlockEnding(id) {
  if (!saveData.unlockedEndings.includes(id)) {
    saveData.unlockedEndings.push(id);
    persistSave();
    const found = ENDINGS_CATALOG.find(e => e.id === id);
    if (found) {
      showCustomPopup("🏆 Badge / Ending Unlocked: " + found.name + "!");
      addChatMessage("🏆 SYSTEM", "Unlocked: " + found.name + " — " + found.desc);
    }
  }
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startGame(mode, fromRemote) {
  clearTimers();
  currentMode = mode;
  flippedIds.clear();
  document.getElementById("chatBox").innerHTML = "";
  document.getElementById("menuPanel").classList.add("hidden");
  document.getElementById("gameArena").classList.remove("hidden");
  document.getElementById("bossProgressBadge").classList.add("hidden");
  document.getElementById("timerBadge").classList.add("hidden");
  document.getElementById("mpAnswerBtns").classList.add("hidden");

  if (isMultiplayer && !fromRemote && conn && conn.open && mode !== "impossible") {
    conn.send({ type: "start_mode", mode: mode });
  }

  const playArea = document.getElementById("arenaPlayArea");
  const hintBtn = document.getElementById("arenaSmartHintBtn");
  const wipeBtn = document.getElementById("arenaWipeBtn");

  if (mode === "impossible") {
    activeBoard = [];
    document.getElementById("modeTitle").textContent = "💀 You Literally Can't Beat This";
    if (playArea) playArea.classList.add("hidden");
    if (hintBtn) hintBtn.classList.add("hidden");
    if (wipeBtn) wipeBtn.classList.add("hidden");
    const annBtn = document.getElementById("arenaAnnihilatorBtn");
    if (annBtn) annBtn.classList.add("hidden");
    const instBtn = document.getElementById("arenaInstantWinBtn");
    if (instBtn) instBtn.classList.add("hidden");

    let waited = 0;
    impossibleTimer = setInterval(() => {
      waited++;
      if (waited === 60) { saveData.fiveBotsUnlocked = true; unlockEnding("wait_1m"); persistSave(); }
      if (waited === 150) { unlockEnding("wait_2_5m"); persistSave(); }
      if (waited === 300) { saveData.trollBgUnlocked = true; unlockEnding("wait_5m"); persistSave(); }
      if (waited === 450) { unlockEnding("wait_7_5m"); persistSave(); }
      if (waited === 600) { saveData.trollPanelUnlocked = true; unlockEnding("wait_10m"); persistSave(); }
    }, 1000);
    return;
  }

  if (playArea) playArea.classList.remove("hidden");
  if (hintBtn) hintBtn.classList.remove("hidden");
  if (wipeBtn) wipeBtn.classList.remove("hidden");
  updateHud();

  const pool = getAvailableUnits();
  const mpTag = isMultiplayer ? "🌐 MP • " : "";

  if (mode === "custom") {
    if (saveData.customDeck.length < 24) {
      showCustomPopup("🃏 Pick 24 units in the Deck Builder first (or tap Auto-Fill 24)!");
      returnToMenu(); openModal("deckModal"); return;
    }
    activeBoard = UNITS.filter(u => saveData.customDeck.includes(u.id));
    document.getElementById("modeTitle").textContent = mpTag + "🃏 Custom Deck (24)";
  } else if (mode === "extreme") {
    activeBoard = shuffleArray(pool).slice(0, 50);
    document.getElementById("modeTitle").textContent = mpTag + "🔥 50-Card Extreme";
  } else if (mode === "fast") {
    timeLeft = 90;
    activeBoard = shuffleArray(pool).slice(0, 24);
    document.getElementById("modeTitle").textContent = mpTag + "⚡ Fast Play (1m 30s)";
    document.getElementById("timerBadge").classList.remove("hidden");
    startCountdown("⌛ Time's up! Fast Play round ended.");
  } else if (mode === "fivebots") {
    activeBoard = shuffleArray(pool).slice(0, 24);
    document.getElementById("modeTitle").textContent = mpTag + "🤖 5 Bots vs. You (24)";
  } else if (mode === "vault") {
    const secrets = UNITS.filter(u => u.secretOnly);
    const others = shuffleArray(pool.filter(u => !u.secretOnly)).slice(0, 24 - secrets.length);
    activeBoard = shuffleArray([...secrets, ...others]);
    document.getElementById("modeTitle").textContent = mpTag + "🔐 Classified Vault (24)";
  } else if (mode === "bossrush") {
    bossRound = 1; timeLeft = 180;
    activeBoard = shuffleArray(pool).slice(0, 24);
    const bosses = pool.filter(u => u.category === "Boss");
    secretUnit = bosses[Math.floor(Math.random() * bosses.length)];
    if (!activeBoard.some(u => u.id === secretUnit.id)) activeBoard[0] = secretUnit;
    activeBoard = shuffleArray(activeBoard);
    document.getElementById("modeTitle").textContent = mpTag + "👹 Boss Rush Mode";
    document.getElementById("bossProgressBadge").classList.remove("hidden");
    document.getElementById("bossProgressBadge").textContent = "Boss " + bossRound + "/5";
    document.getElementById("timerBadge").classList.remove("hidden");
    startCountdown("⌛ Time's up! The Bosses overwhelmed your defenses.");
  } else {
    activeBoard = shuffleArray(pool).slice(0, 24);
    document.getElementById("modeTitle").textContent = isMultiplayer ? "🌐 Multiplayer Standard (24)" : "🎮 Solo Standard (24)";
  }

  if (mode !== "bossrush") secretUnit = activeBoard[Math.floor(Math.random() * activeBoard.length)];
  if (isMultiplayer) {
    document.getElementById("mpAnswerBtns").classList.remove("hidden");
    addChatMessage("🌐 ROOM", "Multiplayer " + mode.toUpperCase() + " started! Ask questions or click YES / NO.");
  } else {
    addChatMessage("🤖 BOT", "I picked a secret unit! Use Quick-Ask, Quick-Remove, or A–Z letters to narrow it down.");
  }
  renderArenaToolbars();
  renderBoard();
}

function startCountdown(timeoutMsg) {
  document.getElementById("timerBadge").textContent = "⏱️ " + timeLeft + "s";
  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("timerBadge").textContent = "⏱️ " + timeLeft + "s";
    if (timeLeft <= 0) { clearTimers(); showCustomPopup(timeoutMsg); returnToMenu(); }
  }, 1000);
}

function clearTimers() {
  if (timerInterval) clearInterval(timerInterval);
  if (impossibleTimer) clearInterval(impossibleTimer);
  timerInterval = null; impossibleTimer = null;
}

function renderBoard() {
  const grid = document.getElementById("boardGrid");
  grid.innerHTML = "";
  const hasPortraits = saveData.ownedShop.includes("unit_portraits");
  const hasExtraEmojis = saveData.ownedShop.includes("extra_emojis");

  activeBoard.forEach(unit => {
    const isFlipped = flippedIds.has(unit.id);
    const card = document.createElement("div");
    card.className = "unit-card " + (isFlipped ? "flipped " : "") + saveData.equippedBorder;
    card.onclick = () => toggleFlip(unit.id);

    const portraitStyle = hasPortraits ? 'style="background:' + (FACTION_GRADIENTS[unit.faction] || "#1e293b") + ';"' : "";
    const portraitClass = hasPortraits ? "unit-visual portrait-mode" : "unit-visual";
    const crownHtml = (hasPortraits && unit.titan) ? '<span class="portrait-crown">👑</span>' : "";
    const sparkle = hasExtraEmojis ? "✨" : "";

    card.innerHTML =
      '<div>' +
        '<div class="' + portraitClass + '" ' + portraitStyle + '>' +
          '<span>' + unit.emoji + unit.extra + sparkle + '</span>' +
          crownHtml +
        '</div>' +
        '<div class="unit-name">' + unit.name + '</div>' +
        '<div class="unit-desc">' + unit.desc + '</div>' +
      '</div>' +
      '<button class="guess-btn" onclick="event.stopPropagation(); makeFinalGuess(' + unit.id + ')">🎯 Guess</button>';
    grid.appendChild(card);
  });
  document.getElementById("remainingCount").textContent = activeBoard.length - flippedIds.size;
}

function toggleFlip(id) {
  if (flippedIds.has(id)) flippedIds.delete(id);
  else flippedIds.add(id);
  renderBoard();
}

function useSmartHintBoost() {
  if (saveData.boosts <= 0) { showCustomPopup("⚡ No Smart Hint Boosts left! Claim free boosts or buy a pack in the Shop."); return; }
  const candidates = activeBoard.filter(u => !flippedIds.has(u.id) && u.id !== secretUnit.id);
  if (candidates.length === 0) return;
  saveData.boosts--;
  const count = Math.min(4, candidates.length);
  shuffleArray(candidates).slice(0, count).forEach(u => flippedIds.add(u.id));
  persistSave(); renderBoard();
  addChatMessage("⚡ SMART HINT", "Eliminated " + count + " wrong units!");
}

function useHalfBoardWipe() {
  if (saveData.wipes <= 0) { showCustomPopup("💣 No Half-Board Wipes left! Buy one in the Shop."); return; }
  const candidates = activeBoard.filter(u => !flippedIds.has(u.id) && u.id !== secretUnit.id);
  if (candidates.length === 0) return;
  saveData.wipes--;
  const halfCount = Math.max(1, Math.floor(candidates.length / 2));
  shuffleArray(candidates).slice(0, halfCount).forEach(u => flippedIds.add(u.id));
  unlockEnding("wipe_master"); persistSave(); renderBoard();
  addChatMessage("💣 BOOSTER", "Half-Board Wipe eliminated " + halfCount + " wrong units!");
}

function useAnnihilatorWipe() {
  if (saveData.annihilators <= 0) { showCustomPopup("☢️ No 75% Board Annihilators left!"); return; }
  const candidates = activeBoard.filter(u => !flippedIds.has(u.id) && u.id !== secretUnit.id);
  if (candidates.length === 0) return;
  saveData.annihilators--;
  const wipeCount = Math.max(1, Math.floor(candidates.length * 0.75));
  shuffleArray(candidates).slice(0, wipeCount).forEach(u => flippedIds.add(u.id));
  unlockEnding("annihilator_master"); persistSave(); renderBoard();
  addChatMessage("☢️ ANNIHILATOR", "75% Board Annihilator wiped out " + wipeCount + " wrong units!");
}

function useInstantWinToken() {
  if (saveData.instantWins <= 0) return;
  saveData.instantWins--; persistSave();
  showCustomPopup("💎 Contraband Instant Win Used!");
  makeFinalGuess(secretUnit.id);
}
function renderArenaToolbars() {
  const askBar = document.getElementById("quickAskBar");
  const hasExtra = saveData.ownedShop.includes("extra_emojis");
  const questions = [
    { label: "🤖 Titan?", q: "Is it a Titan?" }, { label: "🪽 Flying?", q: "Can it fly?" },
    { label: "📷 Camera?", q: "Is it Camera faction?" }, { label: "🔊 Speaker?", q: "Is it Speaker faction?" },
    { label: "📺 TV?", q: "Is it TV faction?" }, { label: "⏰ Clock?", q: "Is it Clock faction?" },
    { label: "🚽 Toilet?", q: "Is it Toilet faction?" }, { label: "🌮 Food?", q: "Is it a Food unit?" },
    { label: "⏳ Future / Time Travel?", q: "Is it a Future or Time Travel unit?" }, { label: "⚡ Elemental?", q: "Is it an Elemental unit?" }
  ];
  if (hasExtra) questions.push({ label: "👹 Boss?", q: "Is it a Boss unit?" }, { label: "🟣 Purple/Blue?", q: "Is it Purple or Blue?" }, { label: "🔴 Red/Gold?", q: "Is it Red or Gold?" });
  askBar.innerHTML = "";
  questions.forEach(item => {
    const btn = document.createElement("button");
    btn.className = "c-dark mini-btn"; btn.textContent = item.label;
    btn.onclick = () => askSpecificQuestion(item.q);
    askBar.appendChild(btn);
  });

  const removeBar = document.getElementById("quickRemoveBar");
  const removeFilters = [
    { label: "❌ Non-Titans", fn: u => !u.titan }, { label: "❌ Titans", fn: u => u.titan },
    { label: "❌ Ground", fn: u => !u.flying }, { label: "❌ Flying", fn: u => u.flying },
    { label: "❌ Non-Camera", fn: u => u.faction !== "Camera" }, { label: "❌ Non-Speaker", fn: u => u.faction !== "Speaker" },
    { label: "❌ Non-TV", fn: u => u.faction !== "TV" }, { label: "❌ Non-Clock", fn: u => u.faction !== "Clock" },
    { label: "❌ Non-Toilet", fn: u => u.faction !== "Toilet" }, { label: "❌ Non-Food", fn: u => u.category !== "Food" },
    { label: "❌ Non-Future", fn: u => u.category !== "TimeTravel" }, { label: "❌ Non-Elemental", fn: u => u.category !== "Elemental" }
  ];
  removeBar.innerHTML = "";
  removeFilters.forEach(f => {
    const btn = document.createElement("button");
    btn.className = "c-red mini-btn"; btn.textContent = f.label;
    btn.onclick = () => quickRemoveUnits(f.fn, f.label);
    removeBar.appendChild(btn);
  });

  const alphaBar = document.getElementById("alphabetBar");
  alphaBar.innerHTML = "";
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(letter => {
    const btn = document.createElement("button");
    btn.className = "letter-btn"; btn.textContent = letter;
    btn.onclick = () => askStartingLetter(letter);
    alphaBar.appendChild(btn);
  });
}

function quickRemoveUnits(filterFn, label) {
  let flippedNow = 0;
  activeBoard.forEach(u => { if (!flippedIds.has(u.id) && filterFn(u)) { flippedIds.add(u.id); flippedNow++; } });
  renderBoard(); showCustomPopup("🧹 " + label + ": Flipped " + flippedNow + " cards!");
}

function askStartingLetter(letter) {
  const q = "Does it start with the letter " + letter + "?";
  addChatMessage("🧑 YOU", q);
  if (isMultiplayer && conn && conn.open) { conn.send({ type: "chat", text: q }); return; }
  const startsWith = secretUnit.name.toUpperCase().startsWith(letter);
  setTimeout(() => addChatMessage("🤖 BOT", startsWith ? "YES ✅ — Its name starts with " + letter + "!" : "NO ❌ — Does not start with " + letter + "."), 200);
}

function addChatMessage(sender, text) {
  const box = document.getElementById("chatBox");
  const row = document.createElement("div");
  row.className = "chat-msg"; row.innerHTML = "<b>" + sender + ":</b> " + text;
  box.appendChild(row); box.scrollTop = box.scrollHeight;
}

function sendQuestion() {
  const input = document.getElementById("questionInput");
  const text = input.value.trim();
  if (!text) return;
  input.value = ""; askSpecificQuestion(text);
}

function askSpecificQuestion(text) {
  addChatMessage("🧑 YOU", text);
  if (isMultiplayer && conn && conn.open) { conn.send({ type: "chat", text }); return; }
  const answer = evaluateBotAnswer(text.toLowerCase(), secretUnit);
  setTimeout(() => addChatMessage("🤖 BOT", answer), 220);
}

function evaluateBotAnswer(q, u) {
  if (q.includes("skibidi") || q.includes("tell me a secret") || q.includes("who made this") || q.includes("order 66") || q.includes("toilet army")) {
    unlockEnding("curious_mind");
    registerSecret("chat_easter_egg");
    if (q.includes("order 66") || q.includes("toilet army")) triggerToiletRain();
    return "🕵️ SECRET TRANSMISSION: You found a hidden chat frequency! Keep hunting all 15 secrets!";
  }
  const letterMatch = q.match(/start(?:s)? with (?:the letter )?([a-z])\b/i);
  if (letterMatch) {
    const ltr = letterMatch[1].toUpperCase();
    return u.name.toUpperCase().startsWith(ltr) ? "YES ✅ — Its name starts with " + ltr + "!" : "NO ❌ — Does not start with " + ltr + ".";
  }
  if (q.includes("titan")) return u.titan ? "YES ✅ — It is a Titan!" : "NO ❌ — Not a Titan.";
  if (q.includes("fly") || q.includes("flying")) return u.flying ? "YES ✅ — It can fly!" : "NO ❌ — Ground unit.";
  if (q.includes("camera")) return u.faction === "Camera" ? "YES ✅ — Camera faction!" : "NO ❌ — Not Camera.";
  if (q.includes("speaker")) return u.faction === "Speaker" ? "YES ✅ — Speaker faction!" : "NO ❌ — Not Speaker.";
  if (q.includes("tv")) return u.faction === "TV" ? "YES ✅ — TV faction!" : "NO ❌ — Not TV.";
  if (q.includes("clock")) return u.faction === "Clock" ? "YES ✅ — Clock faction!" : "NO ❌ — Not Clock.";
  if (q.includes("drill")) return u.faction === "Drill" ? "YES ✅ — Drill faction!" : "NO ❌ — Not Drill.";
  if (q.includes("pencil")) return u.faction === "Pencil" ? "YES ✅ — Pencil faction!" : "NO ❌ — Not Pencil.";
  if (q.includes("toilet")) return u.faction === "Toilet" ? "YES ✅ — Toilet faction!" : "NO ❌ — Not Toilet.";
  if (q.includes("woman")) return u.name.toLowerCase().includes("woman") ? "YES ✅ — Female unit!" : "NO ❌ — Not a woman unit.";
  if (q.includes("food") || q.includes("chef") || q.includes("taco") || q.includes("burrito") || q.includes("cake") || q.includes("turkey") || q.includes("pizza")) return u.category === "Food" ? "YES ✅ — Food Update unit!" : "NO ❌ — Not a Food unit.";
  if (q.includes("time travel") || q.includes("caveman") || q.includes("future") || q.includes("chrono")) return u.category === "TimeTravel" ? "YES ✅ — Future / Time Travel unit!" : "NO ❌ — Not Future or Time Travel.";
  if (q.includes("element") || q.includes("lava") || q.includes("frost") || q.includes("storm")) return u.category === "Elemental" ? "YES ✅ — Elemental unit!" : "NO ❌ — Not Elemental.";
  if (q.includes("boss")) return u.category === "Boss" ? "YES ✅ — Heavy Boss unit!" : "NO ❌ — Not a Boss.";
  if (q.includes("secret")) return u.category === "Secret" ? "YES ✅ — It is a classified Secret Unit!" : "NO ❌ — Standard roster unit.";
  if (q.includes("purple or blue")) return (u.color === "Purple" || u.color === "Blue" || u.color === "Cyan") ? "YES ✅ — Purple/Blue tones!" : "NO ❌ — Different color.";
  if (q.includes("red or gold")) return (u.color === "Red" || u.color === "Gold" || u.color === "Orange") ? "YES ✅ — Red/Gold/Orange tones!" : "NO ❌ — Different color.";
  if (q.includes(u.color.toLowerCase())) return "YES ✅ — Main color is " + u.color + "!";
  return "🤔 Hint: It's in the " + u.faction + " faction and its main color is " + u.color + ".";
}

function makeFinalGuess(unitId) {
  const guessed = UNITS.find(u => u.id === unitId);
  if (!guessed) return;
  const mult = saveData.supremeCrownOwned ? 2 : 1;

  if (guessed.id === secretUnit.id) {
    if (currentMode === "bossrush") {
      if (bossRound < 5) {
        bossRound++; timeLeft += 20; flippedIds.clear();
        const pool = getAvailableUnits();
        activeBoard = shuffleArray(pool).slice(0, 24);
        const bosses = pool.filter(u => u.category === "Boss");
        secretUnit = bosses[Math.floor(Math.random() * bosses.length)];
        if (!activeBoard.some(u => u.id === secretUnit.id)) activeBoard[0] = secretUnit;
        activeBoard = shuffleArray(activeBoard);
        document.getElementById("bossProgressBadge").textContent = "Boss " + bossRound + "/5";
        showCustomPopup("👹 Boss Defeated! +20s Bonus Time! Next: Boss " + bossRound + "/5");
        addChatMessage("👹 BOSS RUSH", "Boss defeated! +20s bonus time! Next: Boss " + bossRound + "/5.");
        renderBoard(); return;
      } else {
        clearTimers();
        const reward = 100 * mult;
        saveData.coins += reward; saveData.streak++;
        unlockEnding("boss_trophy");
        unlockSecretUnit(80, "Astro Overseer");
        registerSecret("boss_overseer");
        persistSave();
        showCustomPopup("🏆 BOSS RUSH VICTORY! Beat all 5 Bosses & earned +" + reward + " Coins!");
        returnToMenu(); return;
      }
    }

    const baseWin = currentMode === "vault" ? 50 : 25;
    const reward = baseWin * mult;
    saveData.coins += reward; saveData.streak++; unlockEnding("first_win");
    if (currentMode === "fast") unlockEnding("fast_win");
    if (currentMode === "fivebots") unlockEnding("five_bots_win");
    if (currentMode === "vault") unlockEnding("vault_keeper");
    if (saveData.streak >= 5) unlockEnding("streak_5");
    if (saveData.streak === 10) {
      saveData.coins += 250;
      unlockEnding("streak_10");
      registerSecret("streak_10_secret", "🎖️ SECRET STREAK BONUS: 10 Wins! +250 Coins!");
    }
    if (saveData.streak === 25) {
      saveData.coins += 1000;
      unlockEnding("streak_25");
      registerSecret("streak_25_secret", "👑 GRANDMASTER SECRET: 25 Wins! +1,000 Coins!");
    }
    if (guessed.category === "TimeTravel") unlockEnding("time_paradox");
    if (guessed.category === "Elemental") unlockEnding("elemental_master");
    if (guessed.category === "Food") unlockEnding("food_critic");
    if (currentMode === "custom") unlockEnding("custom_architect");
    if (currentMode === "extreme") unlockEnding("extreme_survivor");
    if (isMultiplayer) {
      unlockEnding("mp_victor");
      if (conn && conn.open) conn.send({ type: "win", unitName: guessed.name });
    }
    persistSave();
    showCustomPopup("🎉 YOU WIN! Secret unit: " + secretUnit.name + "! +" + reward + " Coins (Streak: " + saveData.streak + ")");
    returnToMenu();
  } else {
    saveData.streak = 0; unlockEnding("wrong_guess"); persistSave();
    flippedIds.add(guessed.id); renderBoard();
    showCustomPopup("❌ " + guessed.name + " is NOT the secret unit! Streak reset.");
    addChatMessage("❌ WRONG", guessed.name + " is NOT the secret unit! Win streak reset.");
  }
}

function returnToMenu() {
  clearTimers();
  document.getElementById("gameArena").classList.add("hidden");
  document.getElementById("menuPanel").classList.remove("hidden");
}

function openModal(id, keepShopTab) {
  if (id === "shopModal") {
    if (!keepShopTab) { isSupremeShopOpen = false; isBlackMarketOpen = false; }
    zeroCoinTaps = 0;
    renderShop();
  }
  if (id === "deckModal") renderDeckBuilder();
  if (id === "endingsModal") renderEndings();
  if (id === "clickerModal") updateClickerUi();
  document.getElementById(id).classList.add("open");
}

function openSupremeShop() {
  isSupremeShopOpen = true; isBlackMarketOpen = false; renderShop();
  document.getElementById("shopModal").classList.add("open");
}

function closeModal(id) { document.getElementById(id).classList.remove("open"); }

// UI & MENU SECRET TAP TRIGGERS
function tapMainLogo() {
  mainLogoTaps++;
  if (mainLogoTaps === 10) {
    saveData.goldenFlushUnlocked = true;
    unlockEnding("toilet_whisperer");
    registerSecret("logo_10_taps", "✨ SECRET UNLOCKED: Golden Flush Custom Background!");
    persistSave();
  }
}

function tapStreakPill() {
  streakPillTaps++;
  if (streakPillTaps === 7) {
    triggerPizzaRain();
    registerSecret("streak_7_taps", "🔥 SECRET STREAK FLEX: Pizza Fireworks!");
  }
}

function handleUpdateBtnClick() {
  updateBtnTaps++;
  if (updateBtnTaps === 10) {
    unlockSecretUnit(86, "Admin Creator Cameraman");
    registerSecret("dev_note_10_taps");
    updateBtnTaps = 0;
  }
  openModal("updateModal");
}

// TOILET CLICKER + TURBO FLUSH FEVER
const CLICK_UPGRADES = [
  { id: "u2", power: 2, baseCost: 50 }, { id: "u5", power: 5, baseCost: 200 }, { id: "u10", power: 10, baseCost: 600 },
  { id: "u25", power: 25, baseCost: 1500 }, { id: "u50", power: 50, baseCost: 4000 }, { id: "u100", power: 100, baseCost: 10000 },
  { id: "u250", power: 250, baseCost: 25000 }, { id: "u500", power: 500, baseCost: 60000 }, { id: "u1000", power: 1000, baseCost: 150000 }
];

let recentTapTimestamps = [];
let turboActiveUntil = 0;

function getUpgradeCost(upg) {
  const timesBought = saveData.upgradeCounts[upg.id] || 0;
  return Math.floor(upg.baseCost * Math.pow(1.25, timesBought));
}

function updateClickerUi() {
  const turboMult = Date.now() < turboActiveUntil ? 2 : 1;
  const pwrEl = document.getElementById("clickPowerDisplay");
  if (pwrEl) pwrEl.textContent = (saveData.clickPower * turboMult).toLocaleString();
  const availEl = document.getElementById("availableClicksDisplay");
  if (availEl) availEl.textContent = saveData.spendableClicks.toLocaleString();
  const totalEl = document.getElementById("clickerScore");
  if (totalEl) totalEl.textContent = saveData.clickerClicks.toLocaleString();

  const turboEl = document.getElementById("turboBanner");
  if (turboEl) {
    if (turboMult === 2) turboEl.classList.remove("hidden");
    else turboEl.classList.add("hidden");
  }

  const grid = document.getElementById("upgradeBoxesGrid");
  if (!grid) return;
  grid.innerHTML = "";
  CLICK_UPGRADES.forEach(upg => {
    const timesBought = saveData.upgradeCounts[upg.id] || 0;
    const currentCost = getUpgradeCost(upg);
    const box = document.createElement("div");
    box.className = "upg-box";
    box.innerHTML =
      '<div>' +
        '<div style="font-weight:800;font-size:1.05rem;color:#fff;">+' + upg.power.toLocaleString() + ' Per Tap</div>' +
        '<div style="font-size:0.8rem;color:#cbd5e1;margin-top:3px;">Adds +' + upg.power.toLocaleString() + ' to tap power (Bought: ' + timesBought + ')</div>' +
      '</div>' +
      '<button class="c-gold" onclick="buySpecificClickUpgrade(\'' + upg.id + '\')">Buy (' + currentCost.toLocaleString() + ' Clicks)</button>';
    grid.appendChild(box);
  });
}

function buySpecificClickUpgrade(upgId) {
  const upg = CLICK_UPGRADES.find(u => u.id === upgId);
  if (!upg) return;
  const currentCost = getUpgradeCost(upg);
  if (saveData.spendableClicks < currentCost) { showCustomPopup("Need " + currentCost.toLocaleString() + " Clicks!"); return; }
  saveData.spendableClicks -= currentCost;
  saveData.clickPower += upg.power;
  saveData.upgradeCounts[upg.id] = (saveData.upgradeCounts[upg.id] || 0) + 1;
  persistSave(); updateClickerUi();
  showCustomPopup("+" + upg.power.toLocaleString() + " Tap Power Added! Total: +" + saveData.clickPower.toLocaleString() + " Per Tap");
}

function clickTitanUnit(customAmount) {
  const now = Date.now();
  if (typeof customAmount !== "number") {
    recentTapTimestamps.push(now);
    recentTapTimestamps = recentTapTimestamps.filter(t => now - t <= 10000);
    if (recentTapTimestamps.length >= 50 && now > turboActiveUntil) {
      turboActiveUntil = now + 15000;
      unlockEnding("turbo_flush");
      registerSecret("turbo_flush_secret", "⚡ TURBO FLUSH FEVER! 2x Click Power for 15 seconds!");
    }
  }
  const turboMult = now < turboActiveUntil ? 2 : 1;
  const gain = typeof customAmount === "number" ? customAmount : (saveData.clickPower * turboMult);
  saveData.clickerClicks += gain;
  saveData.spendableClicks += gain;

  if (saveData.clickerClicks >= 5000) { unlockEnding("cookie_bg"); unlockEnding("clicker_5k"); }
  if (saveData.clickerClicks >= 100000000000 && !saveData.supremeShopUnlocked) {
    saveData.supremeShopUnlocked = true;
    registerSecret("supreme_shop_100b", "👑 SECRET UNLOCKED: SUPREME SHOP (50% OFF all items)!");
  }
  while (saveData.clickerClicks >= saveData.nextBillionTarget) {
    const reached = saveData.nextBillionTarget;
    saveData.coins += 1000;
    saveData.nextBillionTarget = reached === 1000000000 ? 10000000000 : saveData.nextBillionTarget + 10000000000;
    showCustomPopup("Reached " + reached.toLocaleString() + " Clicks! +1,000 Coins! Next: " + saveData.nextBillionTarget.toLocaleString());
  }
  persistSave(); updateClickerUi();
}

function clickCornerToilet() {
  if (!saveData.clickerUnlocked) {
    saveData.clickerUnlocked = true;
    clickTitanUnit(10 * saveData.clickPower);
    showCustomPopup("🎉 SECRET UNLOCKED: 🚽 Toilet Clicker added to the main menu!");
    return;
  }
  clickTitanUnit(10 * saveData.clickPower);
  showCustomPopup("🚽 +" + (10 * saveData.clickPower).toLocaleString() + " Clicks!");
}
function claimFreeDailyBoost() { saveData.boosts += 3; persistSave(); showCustomPopup("🎁 +3 Smart Hint Boosts added!"); }
function getItemPrice(item) { return (isSupremeShopOpen && !isBlackMarketOpen && !item.noDiscount) ? Math.floor(item.cost * 0.5) : item.cost; }

function tapShopHeader() {
  if (saveData.blackMarketUnlocked) return;
  shopHeaderTaps++;
  if (shopHeaderTaps >= 7) {
    saveData.blackMarketUnlocked = true;
    isBlackMarketOpen = true;
    unlockEnding("black_market_agent");
    unlockSecretUnit(79, "Secret Agent");
    registerSecret("black_market_7_taps", "🕵️ SECRET UNLOCKED: The TTD Black Market!");
    persistSave();
    renderShop();
  }
}

function toggleBlackMarket() {
  isBlackMarketOpen = !isBlackMarketOpen;
  renderShop();
}

function renderShop() {
  const headerTitle = document.getElementById("shopModalHeader");
  const bmBtn = document.getElementById("blackMarketToggleBtn");
  if (bmBtn) {
    if (saveData.blackMarketUnlocked) {
      bmBtn.classList.remove("hidden");
      bmBtn.textContent = isBlackMarketOpen ? "🛒 Regular Coin Shop" : "🕵️ TTD Black Market";
    } else {
      bmBtn.classList.add("hidden");
    }
  }

  if (headerTitle) {
    if (isBlackMarketOpen) {
      headerTitle.style.color = "#c084fc";
      headerTitle.innerHTML = '🕵️ TTD Black Market (Coins: <span id="shopCoins">' + saveData.coins.toLocaleString() + '</span>)';
    } else if (isSupremeShopOpen) {
      headerTitle.style.color = "#fde047";
      headerTitle.innerHTML = '👑 Supreme Shop — 50% OFF! (Coins: <span id="shopCoins">' + saveData.coins.toLocaleString() + '</span>)';
    } else {
      headerTitle.style.color = "#fbbf24";
      headerTitle.innerHTML = '🛒 Coin & Streak Shop (Coins: <span id="shopCoins">' + saveData.coins.toLocaleString() + '</span>)';
    }
  }

  const grid = document.getElementById("shopGrid");
  grid.innerHTML = "";

  let itemsToShow = isBlackMarketOpen ? [...BLACK_MARKET_ITEMS] : [...SHOP_ITEMS];
  if (isSupremeShopOpen && !isBlackMarketOpen) {
    itemsToShow.push({
      id: "supreme_crown",
      name: "👑 Supreme Admin Crown",
      cost: 5000,
      repeatable: false,
      noDiscount: true,
      desc: "Turns your HUD badge golden and permanently DOUBLES all match Coin rewards (+50 Coins per win)!"
    });
  }

  itemsToShow.forEach(item => {
    const owned = saveData.ownedShop.includes(item.id) || (item.id === "supreme_crown" && saveData.supremeCrownOwned);
    const finalCost = getItemPrice(item);
    const card = document.createElement("div");
    card.className = "shop-item";
    let btnLabel = "Buy (" + finalCost.toLocaleString() + " 🪙)";
    let btnClass = isBlackMarketOpen ? "c-blackmarket" : (isSupremeShopOpen ? "c-purple" : "c-gold");

    if (owned && !item.repeatable) {
      if (item.borderClass) {
        const isEquipped = saveData.equippedBorder === item.borderClass;
        btnLabel = isEquipped ? "✅ Equipped" : "Equip Border";
        btnClass = isEquipped ? "c-green" : "c-cyan";
      } else {
        btnLabel = "✅ Owned";
        btnClass = "c-green";
      }
    }

    card.innerHTML =
      '<div>' +
        '<div style="font-weight:700;margin-bottom:4px;">' + item.name + '</div>' +
        '<div style="font-size:0.78rem;color:#cbd5e1;">' + item.desc + '</div>' +
      '</div>' +
      '<button class="' + btnClass + '" onclick="buyShopItem(\'' + item.id + '\')">' + btnLabel + '</button>';
    grid.appendChild(card);
  });
}

function buyShopItem(id) {
  const allItems = [...SHOP_ITEMS, ...BLACK_MARKET_ITEMS, { id: "supreme_crown", name: "👑 Supreme Admin Crown", cost: 5000, repeatable: false, noDiscount: true }];
  const item = allItems.find(i => i.id === id);
  if (!item) return;

  const isOwned = saveData.ownedShop.includes(id) || (id === "supreme_crown" && saveData.supremeCrownOwned);
  if (isOwned && !item.repeatable) {
    if (item.borderClass) {
      saveData.equippedBorder = item.borderClass;
      if (item.borderClass === "border-glitch") {
        unlockSecretUnit(82, "Glitch Titan");
        registerSecret("glitch_border_titan");
      }
      persistSave(); renderShop(); showCustomPopup("✅ Equipped " + item.name + "!");
      if (!document.getElementById("gameArena").classList.contains("hidden")) renderBoard();
    }
    return;
  }

  const finalCost = getItemPrice(item);
  if (saveData.coins < finalCost) {
    if (saveData.coins === 0 && !saveData.foundSecrets.includes("zero_coin_charity")) {
      zeroCoinTaps++;
      if (zeroCoinTaps >= 5) {
        saveData.coins += 50;
        unlockEnding("broke_detective");
        registerSecret("zero_coin_charity", "🥺 SECRET: The Shopkeeper felt bad for your 0 Coins and gave you +50 Coins!");
        persistSave(); renderShop();
        return;
      }
    }
    showCustomPopup("🪙 Not enough coins! Need " + finalCost.toLocaleString() + " Coins.");
    return;
  }

  saveData.coins -= finalCost;
  if (item.id === "half_wipe") {
    saveData.wipes++;
  } else if (item.id === "bonus_boosts") {
    saveData.boosts += 5;
  } else if (item.id === "bm_annihilator") {
    saveData.annihilators++;
  } else if (item.id === "supreme_crown") {
    saveData.supremeCrownOwned = true;
    registerSecret("supreme_crown_secret", "👑 Supreme Admin Crown Equipped! All match Coin wins are now DOUBLED!");
  } else if (item.id === "bm_crate_contraband") {
    persistSave(); renderShop();
    openAnimatedCrate("contraband");
    return;
  } else if (item.id === "bm_crate_syndicate") {
    persistSave(); renderShop();
    openAnimatedCrate("syndicate");
    return;
  } else if (item.id === "bm_crate_void") {
    persistSave(); renderShop();
    openAnimatedCrate("void");
    return;
  } else if (item.id === "bm_fortune") {
    persistSave(); renderShop();
    openFortuneCookie();
    return;
  } else {
    saveData.ownedShop.push(item.id);
    unlockEnding("shopaholic");
    if (item.borderClass) {
      saveData.equippedBorder = item.borderClass;
      if (item.borderClass === "border-glitch") {
        unlockSecretUnit(82, "Glitch Titan");
        registerSecret("glitch_border_titan");
      }
    }
  }
  persistSave(); renderShop(); showCustomPopup("🛒 Purchased " + item.name + "!");
  if (!document.getElementById("gameArena").classList.contains("hidden")) renderBoard();
}

function collectCrateAndReturnToShop() {
  closeModal("crateModal");
  openModal("shopModal", true);
}

// ANIMATED CRATE ROULETTE & FORTUNE COOKIE
const CRATE_POOLS = {
  contraband: {
    title: "📦 Opening Contraband Crate...",
    icon: "📦",
    rewards: [
      { label: "🪙 +800 Coins", weight: 35, fn: () => { saveData.coins += 800; } },
      { label: "⚡ +8 Smart Hints", weight: 30, fn: () => { saveData.boosts += 8; } },
      { label: "💣 +1 Half-Board Wipe", weight: 20, fn: () => { saveData.wipes += 1; } },
      { label: "🕵️ Contraband Cameraman", weight: 10, jackpot: true, fn: () => { unlockSecretUnit(83, "Contraband Cameraman"); registerSecret("crate_contraband_unit"); } },
      { label: "💎 JACKPOT: +1 Instant Win!", weight: 5, jackpot: true, fn: () => { saveData.instantWins += 1; registerSecret("crate_instant_win", "💎 ULTRA RARE 5% JACKPOT: +1 Free Instant Win!"); } }
    ]
  },
  syndicate: {
    title: "🎰 Opening Syndicate Crate...",
    icon: "🎰",
    rewards: [
      { label: "🪙 +2,500 Coins", weight: 35, fn: () => { saveData.coins += 2500; } },
      { label: "☢️ +1 75% Annihilator", weight: 30, fn: () => { saveData.annihilators += 1; } },
      { label: "💣 +3 Half-Board Wipes", weight: 20, fn: () => { saveData.wipes += 3; } },
      { label: "🎰 Syndicate Shadow TV", weight: 15, jackpot: true, fn: () => { unlockSecretUnit(84, "Syndicate Shadow TV"); registerSecret("crate_syndicate_unit"); } }
    ]
  },
  void: {
    title: "🌌 Opening Void Overlord Crate...",
    icon: "🌌",
    rewards: [
      { label: "🪙 +10,000 Coins", weight: 35, fn: () => { saveData.coins += 10000; } },
      { label: "☢️ +3 75% Annihilators", weight: 30, fn: () => { saveData.annihilators += 3; } },
      { label: "🌌 Void Titan Overlord", weight: 20, jackpot: true, fn: () => { unlockSecretUnit(85, "Void Titan Overlord"); registerSecret("crate_void_unit"); } },
      { label: "✨ Cosmic Void BG", weight: 15, jackpot: true, fn: () => { saveData.cosmicVoidUnlocked = true; registerSecret("crate_void_bg", "🌌 SECRET UNLOCKED: Cosmic Void Custom Background!"); } }
    ]
  }
};

function pickWeightedReward(rewards) {
  const total = rewards.reduce((sum, r) => sum + r.weight, 0);
  let roll = Math.random() * total;
  for (const r of rewards) {
    if (roll < r.weight) return r;
    roll -= r.weight;
  }
  return rewards[0];
}

function openAnimatedCrate(tier) {
  const config = CRATE_POOLS[tier];
  if (!config) return;
  closeModal("shopModal");

  const modal = document.getElementById("crateModal");
  const titleEl = document.getElementById("crateModalTitle");
  const iconEl = document.getElementById("crateIconDisplay");
  const winBox = document.getElementById("rouletteWindow");
  const strip = document.getElementById("rouletteStrip");
  const resultEl = document.getElementById("crateResultBanner");
  const closeBtn = document.getElementById("crateCloseBtn");

  titleEl.textContent = config.title;
  iconEl.textContent = config.icon;
  winBox.classList.remove("hidden");
  resultEl.textContent = "Spinning...";
  closeBtn.classList.add("hidden");

  const winner = pickWeightedReward(config.rewards);
  const winningIndex = 24;
  strip.style.transition = "none";
  strip.style.transform = "translateX(0px)";
  strip.innerHTML = "";

  for (let i = 0; i < 32; i++) {
    const item = i === winningIndex ? winner : config.rewards[Math.floor(Math.random() * config.rewards.length)];
    const slot = document.createElement("div");
    slot.className = "roulette-slot" + (item.jackpot ? " jackpot" : "");
    slot.textContent = item.label;
    strip.appendChild(slot);
  }

  modal.classList.add("open");

  setTimeout(() => {
    const slotWidth = 148;
    const centerOffset = (winBox.offsetWidth / 2) - (slotWidth / 2);
    const targetX = (winningIndex * slotWidth) - centerOffset;
    strip.style.transition = "transform 3.3s cubic-bezier(0.12, 0.85, 0.22, 1)";
    strip.style.transform = "translateX(-" + targetX + "px)";
  }, 60);

  setTimeout(() => {
    winner.fn();
    persistSave();
    renderShop();
    resultEl.textContent = "🎉 YOU WON: " + winner.label + "!";
    closeBtn.classList.remove("hidden");
  }, 3500);
}

const FORTUNE_RIDDLES = [
  "🥠 Riddle: 'Tap the royal throne atop the main menu ten times to summon a Golden Flush...'",
  "🥠 Riddle: 'Visit the merchant with zero coins in your pocket and knock five times for charity...'",
  "🥠 Riddle: 'Ask the bot in chat if it is skibidi, or command it to execute Order 66...'",
  "🥠 Riddle: 'Tap the Update Log button in the corner ten times to uncover the Admin Creator...'",
  "🥠 Riddle: 'Fifty taps in ten seconds inside the Toilet Clicker unleashes Turbo Flush Fever...'",
  "🥠 Riddle: 'Try typing secret words like SECRET26, GMAN, ASTRO, SKIBIDI, or OVERLORD into the promo box...'"
];

function openFortuneCookie() {
  closeModal("shopModal");
  const modal = document.getElementById("crateModal");
  document.getElementById("crateModalTitle").textContent = "🥠 Cracking Fortune Cookie...";
  document.getElementById("crateIconDisplay").textContent = "🥠";
  document.getElementById("rouletteWindow").classList.add("hidden");
  const closeBtn = document.getElementById("crateCloseBtn");
  const resultEl = document.getElementById("crateResultBanner");
  closeBtn.classList.add("hidden");
  resultEl.textContent = "Cracking...";
  modal.classList.add("open");

  setTimeout(() => {
    const bonusCoins = 50 + Math.floor(Math.random() * 251);
    saveData.coins += bonusCoins;
    persistSave();
    renderShop();
    const riddle = FORTUNE_RIDDLES[Math.floor(Math.random() * FORTUNE_RIDDLES.length)];
    resultEl.innerHTML = riddle + '<br><span style="color:#4ade80;font-size:0.95rem;">+ ' + bonusCoins + ' Bonus Coins inside!</span>';
    closeBtn.classList.remove("hidden");
  }, 900);
}

function renderDeckBuilder() {
  document.getElementById("deckSelectedCount").textContent = saveData.customDeck.length;
  const grid = document.getElementById("deckGrid");
  grid.innerHTML = "";
  getAvailableUnits().forEach(u => {
    const selected = saveData.customDeck.includes(u.id);
    const chip = document.createElement("div");
    chip.className = "deck-chip " + (selected ? "selected" : "");
    chip.textContent = u.emoji + u.extra + " " + u.name;
    chip.onclick = () => {
      if (selected) saveData.customDeck = saveData.customDeck.filter(x => x !== u.id);
      else if (saveData.customDeck.length < 24) saveData.customDeck.push(u.id);
      persistSave(); renderDeckBuilder();
    };
    grid.appendChild(chip);
  });
}

function autoFillDeck() {
  const remaining = shuffleArray(getAvailableUnits().filter(u => !saveData.customDeck.includes(u.id)));
  while (saveData.customDeck.length < 24 && remaining.length > 0) saveData.customDeck.push(remaining.pop().id);
  persistSave(); renderDeckBuilder();
}

function clearDeck() { saveData.customDeck = []; persistSave(); renderDeckBuilder(); }

function renderEndings() {
  const list = document.getElementById("endingsList");
  list.innerHTML = "";
  ENDINGS_CATALOG.forEach(e => {
    const unlocked = saveData.unlockedEndings.includes(e.id);
    const row = document.createElement("div");
    row.style.padding = "9px"; row.style.borderRadius = "10px";
    row.style.background = unlocked ? "rgba(22, 163, 74, 0.25)" : "rgba(30, 41, 59, 0.7)";
    row.style.border = "1px solid rgba(255,255,255,0.14)";
    row.innerHTML = unlocked
      ? "<b>" + e.name + '</b> — <span style="color:#cbd5e1;font-size:0.84rem;">' + e.desc + "</span>"
      : '<b>🔒 Locked Ending</b> — <span style="color:#64748b;font-size:0.84rem;">Keep playing to unlock!</span>';
    list.appendChild(row);
  });
}

function redeemPromo() {
  const input = document.getElementById("promoInput");
  const code = input.value.trim().toUpperCase();
  input.value = "";
  if (!code) return;
  if (saveData.redeemedCodes.includes(code)) { showCustomPopup("⚠️ Code already redeemed!"); return; }

  const coinCodes = { "BOSS26": 500, "TTD2026": 300, "TIMETRAVEL": 250 };
  if (coinCodes[code]) {
    saveData.coins += coinCodes[code]; saveData.redeemedCodes.push(code);
    unlockEnding("promo_hunter"); persistSave(); showCustomPopup("🎟️ Redeemed! +" + coinCodes[code] + " Coins!");
  } else if (code === "TTD2025" || code === "FOODUPDATE") {
    saveData.boosts += 5; saveData.redeemedCodes.push(code);
    unlockEnding("promo_hunter"); persistSave(); showCustomPopup("🎟️ Redeemed! +5 Smart Hint Boosts!");
  } else if (code === "CLICK5K") {
    saveData.clickerClicks += 5000; saveData.spendableClicks += 5000; saveData.redeemedCodes.push(code);
    unlockEnding("clicker_5k"); persistSave(); showCustomPopup("👆 Redeemed! +5,000 Toilet Clicker Score!");
  } else if (code === "SECRET26") {
    saveData.coins += 400; saveData.redeemedCodes.push(code);
    unlockEnding("promo_hunter"); registerSecret("code_secret26", "🕵️ SECRET CODE: +400 Coins!"); persistSave();
  } else if (code === "GMAN") {
    saveData.annihilators += 1; saveData.redeemedCodes.push(code);
    registerSecret("code_gman", "☢️ SECRET CODE: +1 75% Board Annihilator!"); persistSave();
  } else if (code === "ASTRO") {
    saveData.wipes += 3; saveData.redeemedCodes.push(code);
    unlockSecretUnit(80, "Astro Overseer");
    registerSecret("code_astro", "🛸 SECRET CODE: +3 Half-Board Wipes & Astro Overseer!"); persistSave();
  } else if (code === "BLACKMARKET") {
    saveData.blackMarketUnlocked = true; saveData.redeemedCodes.push(code);
    unlockEnding("black_market_agent");
    registerSecret("black_market_7_taps", "🕵️ SECRET CODE: TTD Black Market Unlocked!"); persistSave();
  } else if (code === "SKIBIDI") {
    saveData.coins += 150; saveData.redeemedCodes.push(code);
    triggerToiletRain();
    registerSecret("code_skibidi", "🚽 SECRET CODE: Toilet Rain + 150 Coins!"); persistSave();
  } else if (code === "OVERLORD") {
    saveData.cosmicVoidUnlocked = true; saveData.redeemedCodes.push(code);
    registerSecret("code_overlord", "🌌 SECRET CODE: Cosmic Void Background Unlocked!"); persistSave();
  } else if (code === "PIZZARAIN") {
    triggerPizzaRain();
  } else if (code === "TROLL") {
    saveData.fiveBotsUnlocked = true; saveData.trollBgUnlocked = true; saveData.trollPanelUnlocked = true;
    unlockEnding("wait_10m"); persistSave(); showCustomPopup("😈 Unlocked 5 Bots vs. You, TROLL TROLL TROLL BG, and Host Admin Troll Panel!");
  } else {
    showCustomPopup("❌ Invalid promo code!");
  }
}

function toggleBgDrawer() { document.getElementById("bgDrawer").classList.toggle("hidden"); }

function triggerPizzaRain() {
  unlockEnding("pizza_party"); showCustomPopup("🍕 PIZZA RAIN ACTIVATED!");
  for (let i = 0; i < 28; i++) {
    const el = document.createElement("div");
    el.className = "pizza-drop"; el.textContent = "🍕";
    el.style.left = Math.random() * 95 + "vw"; el.style.animationDuration = (2 + Math.random() * 2) + "s";
    document.body.appendChild(el); setTimeout(() => el.remove(), 4200);
  }
}

function triggerToiletRain() {
  for (let i = 0; i < 28; i++) {
    const el = document.createElement("div");
    el.className = "pizza-drop"; el.textContent = "🚽";
    el.style.left = Math.random() * 95 + "vw"; el.style.animationDuration = (2 + Math.random() * 2) + "s";
    document.body.appendChild(el); setTimeout(() => el.remove(), 4200);
  }
}

function shuffleBoardEvent() {
  activeBoard = shuffleArray(activeBoard); renderBoard();
  showCustomPopup("🌀 The board was scrambled!"); addChatMessage("🌀 EVENT", "The board was scrambled!");
}
// ALL-MODES ONLINE MULTIPLAYER
function hostShortRoom() {
  if (typeof Peer === "undefined") {
    showCustomPopup("⚠️ Multiplayer library still loading—check connection and try again!");
    return;
  }
  const shortCode = "TTD-" + Math.floor(100 + Math.random() * 900);
  const banner = document.getElementById("mpRoomBanner");
  if (banner) {
    banner.classList.remove("hidden");
    banner.textContent = "Creating Room " + shortCode + "...";
  }
  if (peer) {
    try { peer.destroy(); } catch (e) {}
  }
  isHostPlayer = true;
  peer = new Peer("ttd-gw-" + shortCode.toLowerCase());
  peer.on("open", () => {
    if (banner) {
      banner.textContent = "✅ Room " + shortCode + " Ready! Friend joins with " + shortCode + " — then pick ANY mode to start!";
    }
  });
  peer.on("connection", connection => {
    conn = connection;
    setupConnection();
  });
  peer.on("error", err => {
    if (banner) {
      banner.textContent = "⚠️ Room error (" + (err.type || "busy") + ") — tap Host a Game again!";
    }
  });
}

function joinShortRoom() {
  if (typeof Peer === "undefined") {
    showCustomPopup("⚠️ Multiplayer library still loading—check connection and try again!");
    return;
  }
  const inputEl = document.getElementById("joinCodeInput");
  let rawCode = inputEl ? inputEl.value.trim().toUpperCase() : "";
  if (!rawCode) {
    showCustomPopup("⚠️ Enter a room code (like TTD-123 or 1234)!");
    return;
  }
  const normalized = (/^\d{3}$/.test(rawCode) ? "TTD-" + rawCode : rawCode).toLowerCase();
  const displayCode = normalized.toUpperCase();
  const banner = document.getElementById("mpRoomBanner");
  if (banner) {
    banner.classList.remove("hidden");
    banner.textContent = "Joining Room " + displayCode + "...";
  }
  if (peer) {
    try { peer.destroy(); } catch (e) {}
  }
  isHostPlayer = false;
  peer = new Peer();
  peer.on("open", () => {
    conn = peer.connect("ttd-gw-" + normalized, { reliable: true });
    setupConnection();
  });
  peer.on("error", err => {
    if (banner) {
      banner.textContent = "⚠️ Could not join " + displayCode + " — check the code and try again!";
    }
  });
}

function setupConnection() {
  if (!conn) return;
  isMultiplayer = true;
  conn.on("open", () => {
    const banner = document.getElementById("mpRoomBanner");
    if (banner) {
      banner.classList.remove("hidden");
      banner.textContent = isHostPlayer
        ? "🌐 Friend Connected! Pick ANY game mode below (Standard, Fast Play, 50-Card Extreme, Boss Rush, Custom Deck)!"
        : "🌐 Connected to Host! Waiting for Host to pick a game mode (or tap any mode to start)...";
    }
    showCustomPopup("🌐 Online Multiplayer Connected! All game modes enabled!");
  });
  conn.on("data", data => {
    if (data.type === "start_mode") startGame(data.mode, true);
    if (data.type === "chat") addChatMessage("🤠 FRIEND", data.text);
    if (data.type === "reply") addChatMessage("🤠 FRIEND", data.text);
    if (data.type === "win") {
      showCustomPopup("🌐 Your friend guessed " + data.unitName + " and won!");
      returnToMenu();
    }
  });
  conn.on("close", () => {
    isMultiplayer = false;
    showCustomPopup("⚠️ Friend disconnected from the room.");
  });
}

function sendMpReply(ans) {
  addChatMessage("😎 YOU", ans);
  if (conn && conn.open) conn.send({ type: "reply", text: ans });
}

updateHud();
