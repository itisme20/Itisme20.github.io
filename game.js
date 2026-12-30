// ==========================================
// ULTIMATE TTD GUESS WHO! — NEW YEAR'S 2027 + ROBBER PATCH (HALF 1 OF 2)
// ==========================================

(function ensurePeerJS() {
  if (typeof window.Peer !== "undefined") return;
  const s = document.createElement("script");
  s.src = ["https:/", "unpkg.com", "peerjs@1.5.4", "dist", "peerjs.min.js"].join("/");
  document.head.appendChild(s);
})();

const UNITS = [
  // CAMERA FACTION
  { id: 1, name: "Cameraman", emoji: "📷", faction: "Camera", category: "Standard", rarity: "Rare", titan: false, flying: false, weapon: true },
  { id: 2, name: "Large Cameraman", emoji: "📸", faction: "Camera", category: "Standard", rarity: "Rare", titan: false, flying: false, weapon: true },
  { id: 3, name: "Titan Cameraman", emoji: "🤖", faction: "Camera", category: "Standard", rarity: "Mythic", titan: true, flying: true, weapon: true },
  { id: 4, name: "Upgraded Titan Cameraman", emoji: "🛡️", faction: "Camera", category: "Standard", rarity: "Godly", titan: true, flying: true, weapon: true },
  { id: 5, name: "Plungerman", emoji: "🪠", faction: "Camera", category: "Standard", rarity: "Epic", titan: false, flying: false, weapon: true },
  { id: 6, name: "Camerawoman", emoji: "🎥", faction: "Camera", category: "Standard", rarity: "Epic", titan: false, flying: false, weapon: true },
  { id: 7, name: "Scientist Cameraman", emoji: "🔬", faction: "Camera", category: "Standard", rarity: "Rare", titan: false, flying: false, weapon: false },
  { id: 8, name: "Medic Cameraman", emoji: "🩺", faction: "Camera", category: "Standard", rarity: "Rare", titan: false, flying: false, weapon: false },
  { id: 9, name: "Mafia Boss Cameraman", emoji: "🎩", faction: "Camera", category: "Standard", rarity: "Legendary", titan: false, flying: false, weapon: true },
  { id: 10, name: "Green Laser Cameraman", emoji: "🔫", faction: "Camera", category: "Standard", rarity: "Legendary", titan: false, flying: false, weapon: true },
  { id: 11, name: "Cyber Titan Cameraman", emoji: "🦾", faction: "Camera", category: "Standard", rarity: "Godly", titan: true, flying: true, weapon: true },
  { id: 12, name: "Forcefield Cameraman", emoji: "🔵", faction: "Camera", category: "Standard", rarity: "Epic", titan: false, flying: false, weapon: false },
  { id: 13, name: "Large Forcefield Cameraman", emoji: "🔷", faction: "Camera", category: "Standard", rarity: "Legendary", titan: false, flying: false, weapon: true },
  { id: 14, name: "Announcer Cameraman", emoji: "📣", faction: "Camera", category: "Standard", rarity: "Epic", titan: false, flying: false, weapon: false },
  { id: 15, name: "Spider Camera", emoji: "🕷️", faction: "Camera", category: "Standard", rarity: "Epic", titan: false, flying: false, weapon: true },
  { id: 16, name: "Engineer Cameraman", emoji: "🔧", faction: "Camera", category: "Standard", rarity: "Legendary", titan: false, flying: false, weapon: true },
  { id: 17, name: "Corrupted Cameraman", emoji: "☣️", faction: "Camera", category: "Standard", rarity: "Mythic", titan: false, flying: false, weapon: true },
  { id: 18, name: "Chief Scientist Cameraman", emoji: "🧬", faction: "Camera", category: "Standard", rarity: "Mythic", titan: false, flying: false, weapon: true },
  { id: 19, name: "Laser Gun Cameraman", emoji: "🔦", faction: "Camera", category: "Standard", rarity: "Rare", titan: false, flying: false, weapon: true },
  { id: 20, name: "Titan Telanthric", emoji: "💎", faction: "Camera", category: "Standard", rarity: "Ultimate", titan: true, flying: true, weapon: true },

  // SPEAKER FACTION
  { id: 21, name: "Dark Speakerman", emoji: "🕶️", faction: "Speaker", category: "Standard", rarity: "Legendary", titan: false, flying: false, weapon: true },
  { id: 22, name: "Speakerman", emoji: "🔊", faction: "Speaker", category: "Standard", rarity: "Rare", titan: false, flying: false, weapon: false },
  { id: 23, name: "Large Speakerman", emoji: "📢", faction: "Speaker", category: "Standard", rarity: "Rare", titan: false, flying: false, weapon: false },
  { id: 24, name: "Titan Speakerman", emoji: "🎸", faction: "Speaker", category: "Standard", rarity: "Mythic", titan: true, flying: true, weapon: true },
  { id: 25, name: "Upgraded Titan Speakerman", emoji: "🔥", faction: "Speaker", category: "Standard", rarity: "Godly", titan: true, flying: true, weapon: true },
  { id: 26, name: "Speakerwoman", emoji: "🎶", faction: "Speaker", category: "Standard", rarity: "Epic", titan: false, flying: false, weapon: true },
  { id: 27, name: "DJ Speakerman", emoji: "🎧", faction: "Speaker", category: "Standard", rarity: "Legendary", titan: false, flying: false, weapon: false },
  { id: 28, name: "Hyper Titan Speakerman", emoji: "💥", faction: "Speaker", category: "Standard", rarity: "Ultimate", titan: true, flying: true, weapon: true },
  { id: 29, name: "Axe Upgraded Titan Speakerman", emoji: "🪓", faction: "Speaker", category: "Standard", rarity: "Godly", titan: true, flying: true, weapon: true },
  { id: 30, name: "Speaker Strider", emoji: "🦿", faction: "Speaker", category: "Standard", rarity: "Epic", titan: false, flying: false, weapon: true },
  { id: 31, name: "Golden Titan Speakerman", emoji: "🏆", faction: "Speaker", category: "Standard", rarity: "Ultimate", titan: true, flying: true, weapon: true },
  { id: 32, name: "Jetpack Speakerman", emoji: "🚀", faction: "Speaker", category: "Standard", rarity: "Epic", titan: false, flying: true, weapon: true },

  // TV FACTION
  { id: 33, name: "TV Man", emoji: "📺", faction: "TV", category: "Standard", rarity: "Epic", titan: false, flying: false, weapon: false },
  { id: 34, name: "Large TV Man", emoji: "🖥️", faction: "TV", category: "Standard", rarity: "Legendary", titan: false, flying: false, weapon: false },
  { id: 35, name: "Titan TV Man", emoji: "👾", faction: "TV", category: "Standard", rarity: "Mythic", titan: true, flying: false, weapon: true },
  { id: 36, name: "Upgraded Titan Cinemaman", emoji: "🎬", faction: "TV", category: "Standard", rarity: "Godly", titan: true, flying: true, weapon: true },
  { id: 37, name: "TV Woman", emoji: "💜", faction: "TV", category: "Standard", rarity: "Legendary", titan: false, flying: true, weapon: false },
  { id: 38, name: "Shadow TV Man", emoji: "🌑", faction: "TV", category: "Standard", rarity: "Mythic", titan: false, flying: true, weapon: true },
  { id: 39, name: "DJ TV Man", emoji: "📻", faction: "TV", category: "Standard", rarity: "Godly", titan: false, flying: true, weapon: false },
  { id: 40, name: "Polycephaly", emoji: "📡", faction: "TV", category: "Standard", rarity: "Legendary", titan: false, flying: false, weapon: true },
  { id: 41, name: "Spider TV", emoji: "🕸️", faction: "TV", category: "Standard", rarity: "Mythic", titan: false, flying: false, weapon: true },

  // CLOCK & TIME TRAVEL FACTION
  { id: 42, name: "Clockman", emoji: "⏰", faction: "Clock", category: "TimeTravel", rarity: "Rare", titan: false, flying: false, weapon: false },
  { id: 43, name: "Large Clockman", emoji: "🕰️", faction: "Clock", category: "TimeTravel", rarity: "Epic", titan: false, flying: false, weapon: true },
  { id: 44, name: "Titan Clockman", emoji: "⏳", faction: "Clock", category: "TimeTravel", rarity: "Mythic", titan: true, flying: true, weapon: true },
  { id: 45, name: "Upgraded Titan Clockman", emoji: "👑", faction: "Clock", category: "TimeTravel", rarity: "Ultimate", titan: true, flying: true, weapon: true },
  { id: 46, name: "Clockwoman", emoji: "⌚", faction: "Clock", category: "TimeTravel", rarity: "Legendary", titan: false, flying: false, weapon: true },
  { id: 47, name: "Alarm Clockman", emoji: "🔔", faction: "Clock", category: "TimeTravel", rarity: "Rare", titan: false, flying: false, weapon: false },
  { id: 48, name: "Future Large Clockman", emoji: "🔮", faction: "Clock", category: "TimeTravel", rarity: "Mythic", titan: false, flying: true, weapon: true },
  { id: 49, name: "Caveman Cameraman", emoji: "🦴", faction: "Camera", category: "TimeTravel", rarity: "Epic", titan: false, flying: false, weapon: true },
  { id: 50, name: "Chrono Cameraman", emoji: "⌛", faction: "Camera", category: "TimeTravel", rarity: "Legendary", titan: false, flying: true, weapon: true },
  { id: 51, name: "Sinister Titan Clockman", emoji: "👁️", faction: "Clock", category: "TimeTravel", rarity: "Ultimate", titan: true, flying: true, weapon: true },
  { id: 52, name: "Golden Future Large Clockman", emoji: "✨", faction: "Clock", category: "TimeTravel", rarity: "Godly", titan: false, flying: true, weapon: true },
  { id: 53, name: "Chief Clockman", emoji: "🧐", faction: "Clock", category: "TimeTravel", rarity: "Mythic", titan: false, flying: false, weapon: false },
  { id: 54, name: "Upgraded Scientist Clockman", emoji: "⚙️", faction: "Clock", category: "TimeTravel", rarity: "Legendary", titan: false, flying: true, weapon: true },
  { id: 55, name: "Titan Rewind Clockman", emoji: "⏪", faction: "Clock", category: "TimeTravel", rarity: "Godly", titan: true, flying: true, weapon: true },
  { id: 56, name: "Golden Titan Clockman", emoji: "🌟", faction: "Clock", category: "TimeTravel", rarity: "Ultimate", titan: true, flying: true, weapon: true },

  // DRILL & PENCIL FACTIONS
  { id: 57, name: "Drillman", emoji: "🔩", faction: "Drill", category: "Standard", rarity: "Rare", titan: false, flying: false, weapon: true },
  { id: 58, name: "Titan Drillman", emoji: "🐉", faction: "Drill", category: "Standard", rarity: "Mythic", titan: true, flying: true, weapon: true },
  { id: 59, name: "Upgraded Titan Drillman", emoji: "🦖", faction: "Drill", category: "Standard", rarity: "Ultimate", titan: true, flying: true, weapon: true },
  { id: 60, name: "Assassin Drillman", emoji: "🗡️", faction: "Drill", category: "Standard", rarity: "Legendary", titan: false, flying: false, weapon: true },
  { id: 61, name: "Sergeant Drillman", emoji: "🎖️", faction: "Drill", category: "Standard", rarity: "Epic", titan: false, flying: false, weapon: true },
  { id: 62, name: "Pencilman", emoji: "✏️", faction: "Pencil", category: "Standard", rarity: "Rare", titan: false, flying: false, weapon: true },
  { id: 63, name: "Titan Pencilwoman", emoji: "🎨", faction: "Pencil", category: "Standard", rarity: "Godly", titan: true, flying: true, weapon: true },
  { id: 64, name: "Hammer Pencilman", emoji: "🔨", faction: "Pencil", category: "Standard", rarity: "Epic", titan: false, flying: false, weapon: true },

  // TOILET & SPACE FACTIONS
  { id: 65, name: "Skibidi Toilet", emoji: "🚽", faction: "Toilet", category: "Standard", rarity: "Rare", titan: false, flying: false, weapon: false },
  { id: 66, name: "G-Man Toilet", emoji: "😎", faction: "Toilet", category: "Standard", rarity: "Mythic", titan: true, flying: true, weapon: true },
  { id: 67, name: "Scientist Toilet", emoji: "🧪", faction: "Toilet", category: "Standard", rarity: "Mythic", titan: true, flying: false, weapon: true },
  { id: 68, name: "DJ Toilet", emoji: "🎵", faction: "Toilet", category: "Standard", rarity: "Epic", titan: false, flying: true, weapon: false },
  { id: 69, name: "Astro Detainer", emoji: "🛸", faction: "Toilet", category: "Space", rarity: "Godly", titan: true, flying: true, weapon: true },
  { id: 70, name: "Astro Juggernaut", emoji: "☄️", faction: "Toilet", category: "Space", rarity: "Ultimate", titan: true, flying: true, weapon: true },
  { id: 71, name: "Glitch Toilet", emoji: "⚡", faction: "Toilet", category: "Standard", rarity: "Legendary", titan: false, flying: true, weapon: false },
  { id: 72, name: "Astro Mothership", emoji: "🌌", faction: "Toilet", category: "Space", rarity: "Ultimate", titan: true, flying: true, weapon: true },
  { id: 73, name: "Rocket Toilet", emoji: "🧨", faction: "Toilet", category: "Standard", rarity: "Rare", titan: false, flying: true, weapon: true },

  // FOOD CATEGORY
  { id: 74, name: "Pizza Cameraman", emoji: "🍕", faction: "Camera", category: "Food", rarity: "Epic", titan: false, flying: false, weapon: true },
  { id: 75, name: "Burger Speakerman", emoji: "🍔", faction: "Speaker", category: "Food", rarity: "Epic", titan: false, flying: false, weapon: false },
  { id: 76, name: "Taco TV Man", emoji: "🌮", faction: "TV", category: "Food", rarity: "Legendary", titan: false, flying: false, weapon: false },
  { id: 77, name: "Donut Toilet", emoji: "🍩", faction: "Toilet", category: "Food", rarity: "Rare", titan: false, flying: true, weapon: false },
  { id: 78, name: "Chef TV Man", emoji: "👨‍🍳", faction: "TV", category: "Food", rarity: "Mythic", titan: false, flying: false, weapon: true },
  { id: 79, name: "Ice Cream Speakerman", emoji: "🍦", faction: "Speaker", category: "Food", rarity: "Rare", titan: false, flying: false, weapon: false },

  // ELEMENTAL CATEGORY
  { id: 80, name: "Lava Cameraman", emoji: "🌋", faction: "Camera", category: "Elemental", rarity: "Legendary", titan: false, flying: false, weapon: true },
  { id: 81, name: "Frost Speakerman", emoji: "❄️", faction: "Speaker", category: "Elemental", rarity: "Legendary", titan: false, flying: false, weapon: true },
  { id: 82, name: "Storm TV Man", emoji: "⛈️", faction: "TV", category: "Elemental", rarity: "Mythic", titan: false, flying: true, weapon: true },
  { id: 83, name: "Titan Yeti TV Man", emoji: "🧊", faction: "TV", category: "Elemental", rarity: "Godly", titan: true, flying: false, weapon: true },
  { id: 84, name: "Magma Titan Drillman", emoji: "🔥", faction: "Drill", category: "Elemental", rarity: "Godly", titan: true, flying: true, weapon: true },
  { id: 85, name: "Blizzard Clockman", emoji: "🌨️", faction: "Clock", category: "Elemental", rarity: "Mythic", titan: false, flying: true, weapon: true },

  // HOLIDAY & NEW YEAR'S 2027 UNITS
  { id: 86, name: "Santa TV Man", emoji: "🎅", faction: "TV", category: "Holiday", rarity: "Mythic", titan: false, flying: true, weapon: false },
  { id: 87, name: "Elf Cameraman", emoji: "🧝", faction: "Camera", category: "Holiday", rarity: "Rare", titan: false, flying: false, weapon: true },
  { id: 88, name: "Leprechaun Cameraman", emoji: "🍀", faction: "Camera", category: "Holiday", rarity: "Epic", titan: false, flying: false, weapon: false },
  { id: 89, name: "Titan Clover Man", emoji: "☘️", faction: "Camera", category: "Holiday", rarity: "Godly", titan: true, flying: true, weapon: true },
  { id: 90, name: "Firework Cam", emoji: "🎆", faction: "Camera", category: "Holiday", rarity: "Mythic", titan: false, flying: true, weapon: true, crateOnly: "firework" },
  { id: 91, name: "Party Speakerman", emoji: "🎉", faction: "Speaker", category: "Holiday", rarity: "Legendary", titan: false, flying: false, weapon: true, crateOnly: "firework" },
  { id: 92, name: "2027 Countdown TV Man", emoji: "🕛", faction: "TV", category: "Holiday", rarity: "Godly", titan: false, flying: true, weapon: true, crateOnly: "firework" },

  // ROBBER PATCH UNITS
  { id: 93, name: "Robber Cam", emoji: "🥷", faction: "Camera", category: "Robber", rarity: "Mythic", titan: false, flying: false, weapon: true, crateOnly: "robber" },
  { id: 94, name: "Chug Speakerman", emoji: "🥤", faction: "Speaker", category: "Robber", rarity: "Legendary", titan: false, flying: false, weapon: true, crateOnly: "robber" },
  { id: 95, name: "Bandit TV Man", emoji: "🎭", faction: "TV", category: "Robber", rarity: "Godly", titan: false, flying: true, weapon: true, crateOnly: "robber" },

  // EXTRA ELITE UNITS TO REACH 100
  { id: 96, name: "G-Toilet 4.0", emoji: "👑", faction: "Toilet", category: "Standard", rarity: "Godly", titan: true, flying: true, weapon: true },
  { id: 97, name: "Detainer Astro Claw", emoji: "🦀", faction: "Toilet", category: "Space", rarity: "Mythic", titan: false, flying: true, weapon: true },
  { id: 98, name: "Titan Present Man", emoji: "🎁", faction: "Camera", category: "Holiday", rarity: "Godly", titan: true, flying: false, weapon: true },
  { id: 99, name: "Shadow Assassin Drillman", emoji: "🥷", faction: "Drill", category: "Standard", rarity: "Mythic", titan: false, flying: true, weapon: true },
  { id: 100, name: "Ultimate Celestial Clockman", emoji: "🌠", faction: "Clock", category: "TimeTravel", rarity: "Ultimate", titan: true, flying: true, weapon: true }
];

// ALL NORMAL BACKGROUNDS ARE 100% FREE + SECRET BACKGROUNDS UNLOCK IN-GAME!
const BACKGROUNDS = [
  { id: "bg-default", name: "Default Dark-Red" },
  { id: "bg-camera", name: "Camera Blue" },
  { id: "bg-speaker", name: "Speaker Red" },
  { id: "bg-tv", name: "TV Purple" },
  { id: "bg-clock", name: "Clock Gold" },
  { id: "bg-drill", name: "Drill Orange" },
  { id: "bg-astro", name: "Astro Galaxy" },
  { id: "bg-plaza", name: "Trading Plaza" },
  { id: "bg-neon", name: "Neon Cyber" },
  { id: "bg-godly", name: "Godly Aura" },
  // SECRET BACKGROUNDS (appear automatically once unlocked!)
  { id: "bg-void", name: "🔮 Secret: Sinister Void", secret: true },
  { id: "bg-newyear", name: "🎆 Secret: New Year 2027", secret: true },
  { id: "bg-troll", name: "🌈 Secret: TROLL TROLL TROLL", secret: true },
  { id: "bg-admin", name: "👑 Secret: Admin Rainbow", secret: true }
];

const ENDINGS_LIST = [
  { id: "first_win", name: "1. First Victory", desc: "Win your very first match." },
  { id: "streak_3", name: "2. Hat Trick", desc: "Reach a 3-win streak." },
  { id: "streak_5", name: "3. Unstoppable", desc: "Reach a 5-win streak." },
  { id: "streak_10", name: "4. Legendary Streak", desc: "Reach a 10-win streak." },
  { id: "fast_win", name: "5. Speedrunner", desc: "Win a Fast Play match." },
  { id: "extreme_win", name: "6. Extreme Survivor", desc: "Win 50-Card Extreme Mode." },
  { id: "boss_win", name: "7. Boss Slayer", desc: "Defeat all 5 Bosses in Boss Rush." },
  { id: "boss_6_win", name: "8. Robber King Slayer", desc: "Defeat Secret Boss 6 (5% Rare Spawn)." },
  { id: "custom_win", name: "9. Deck Master", desc: "Win using a Custom Deck." },
  { id: "mp_win", name: "10. Online Champion", desc: "Win an Online Multiplayer match." },
  { id: "wait_1m", name: "11. 1 Minute in the Void", desc: "Wait 1 minute in You Literally Can't Beat This." },
  { id: "wait_2_5m", name: "12. 2.5 Minutes of Silence", desc: "Wait 2.5 minutes in You Literally Can't Beat This." },
  { id: "wait_5m", name: "13. 5-Min Troll Ambush", desc: "Wait 5 minutes for TROLL background & 1v5 Bots!" },
  { id: "wait_7_5m", name: "14. 7.5 Minutes Unfazed", desc: "Wait 7.5 minutes in You Literally Can't Beat This." },
  { id: "wait_10m", name: "15. 10-Min Void Walker", desc: "Wait 10 minutes in You Literally Can't Beat This." },
  { id: "wait_15m", name: "16. 15-Min Admin Panel", desc: "Wait 15 minutes to unlock the Secret Admin Panel!" },
  { id: "wait_30m", name: "17. 30-Min Half-Hour Legend", desc: "Wait 30 minutes in You Literally Can't Beat This." },
  { id: "wait_1hr", name: "18. 1-HOUR GOD OF PATIENCE", desc: "Wait 1 FULL HOUR for +100,000 Coins!" },
  { id: "clicker_100", name: "19. Toilet Tapper", desc: "Tap Toilet Clicker 100 times." },
  { id: "clicker_5k", name: "20. Cookie Clicker", desc: "Reach 5,000 Toilet Clicks." },
  { id: "rich_200", name: "21. Gem Hoarder", desc: "Hold 200+ Coins at once." },
  { id: "rich_1000", name: "22. Plaza Tycoon", desc: "Hold 1,000+ Coins at once." },
  { id: "rich_100k", name: "23. 100K Billionaire", desc: "Hold 100,000+ Coins at once." },
  { id: "wipe_used", name: "24. Clean Sweep", desc: "Use a Half-Board Wipe." },
  { id: "gold_border", name: "25. Golden Deck", desc: "Unlock Official Gold Card Borders." },
  { id: "extra_emojis", name: "26. Emoji Collector", desc: "Unlock Extra Unit Emojis." },
  { id: "robber_crate", name: "27. Heist Crew", desc: "Open a Robber Crate." },
  { id: "robber_cam_pull", name: "28. Master Thief", desc: "Pull Robber Cam from a Robber Crate." },
  { id: "firework_crate", name: "29. Pyrotechnician", desc: "Open a Firework Crate." },
  { id: "firework_cam_pull", name: "30. 2027 Celebrator", desc: "Pull Firework Cam from a Firework Crate." },
  { id: "firework_toy_10", name: "31. Sky Lighter", desc: "Launch 10 Firework Toys." },
  { id: "safe_cracked", name: "32. All-Safe Cracker", desc: "Crack the 3-Digit All-Safe Dial." },
  { id: "vault_win", name: "33. Vault Operative", desc: "Win a Classified Vault match." },
  { id: "lucky_spin", name: "34. Wheel Spinner", desc: "Spin the Lucky Wheel." },
  { id: "quest_claimed", name: "35. Quest Hunter", desc: "Claim a Daily Quest reward." },
  { id: "rarity_scan", name: "36. Rarity Detective", desc: "Use the Rarity Scanner in-game." },
  { id: "one_clue", name: "37. Sharp Eye", desc: "Use a 1-Card Clue in-game." },
  { id: "tap_upgrade", name: "38. Heavy Hitter", desc: "Upgrade your Boss Tap Damage." },
  { id: "pizza_admin", name: "39. Pizza Rain Secret", desc: "Tap Pizza/Chef icon 5 times on the board!" },
  { id: "admin_bg", name: "40. Rainbow Admin", desc: "Unlock Admin Rainbow Background." },
  { id: "troll_panel", name: "41. Master Admin", desc: "Unlock Secret Admin Panel at 15m in the Void." },
  { id: "camera_sweep", name: "42. Camera Commander", desc: "Quick-Remove Camera units." },
  { id: "ultimate_ask", name: "43. Ultimate Hunter", desc: "Ask if the unit is Ultimate rarity." },
  { id: "clock_master", name: "44. Time Lord", desc: "Win with a Clock unit as your secret." },
  { id: "food_lover", name: "45. Midnight Snack", desc: "Win with a Food unit as your secret." },
  { id: "elemental_fury", name: "46. Elemental Chaos", desc: "Win with an Elemental unit." },
  { id: "robber_escape", name: "47. Siren Alarm", desc: "Experience a Robber Escape Event." },
  { id: "sniper_guess", name: "48. Sniper Guess", desc: "Guess right with 15+ cards still up." },
  { id: "all_crates", name: "49. Crate Collector", desc: "Open both Robber and Firework crates." },
  { id: "true_completionist", name: "50. Ultimate TTD Legend", desc: "Unlock 35+ Endings." }
];

let state = JSON.parse(localStorage.getItem("ttd_gw_mega_v39") || "null") || {
  coins: 60, streak: 0, wipes: 1, boosts: 0, clicks: 0, tapDmg: 1, fwLaunches: 0,
  harisBirthdayClaimed: false,
  pizzaSecretUnlocked: false,
  unlockedBgs: ["bg-default", "bg-camera", "bg-speaker", "bg-tv", "bg-clock", "bg-drill", "bg-astro", "bg-plaza", "bg-neon", "bg-godly"],
  activeBg: "bg-default",
  endings: [],
  unlockedCrateUnits: [],
  customDeck: UNITS.slice(0, 24).map(u => u.id),
  goldBorders: false,
  extraEmojis: false,
  vaultUnlocked: false,
  adminBoardUnlocked: false,
  quests: { wins: 0, fireworks: 0, bossTaps: 0, claimed: [] },
  clicker: { perTap: 1, autoPerSec: 0, claimed10B: false, upgrades: { plunger: 0, camera: 0, speaker: 0, tv: 0, titan: 0 } }
};
if (!state.clicker) {
  state.clicker = { perTap: 1, autoPerSec: 0, claimed10B: false, upgrades: { plunger: 0, camera: 0, speaker: 0, tv: 0, titan: 0 } };
}

let currentBoard = [];
let eliminatedIds = new Set();
let opponentSecret = null;
let mySecret = null;
let luckyBonusUnitId = null;
let currentMode = "standard";
let guessMode = false;
let timerInterval = null;
let elapsedSeconds = 0;
let timeLeft = 0;

const BOSS_STAGES = [
  { name: "Boss 1/5: Mini Skibidi Boss", emoji: "🚽", hp: 10 },
  { name: "Boss 2/5: Scientist Mech Boss", emoji: "🧪", hp: 25 },
  { name: "Boss 3/5: G-Man Titan Boss", emoji: "😎", hp: 50 },
  { name: "Boss 4/5: Astro Juggernaut Boss", emoji: "☄️", hp: 75 },
  { name: "Boss 5/5: Sinister Clock Overlord", emoji: "👁️", hp: 150 },
  { name: "SECRET BOSS 6/6: Robber King Vault Boss", emoji: "🥷", hp: 250 }
];
const BOSS_ATTACK_DMG = [6, 10, 14, 18, 22, 28];
let bossStageIdx = 0;
let bossCurrentHp = 10;
let playerHp = 100;
let bossMoveInterval = null;

let peer = null;
let conn = null;
let isMultiplayer = false;
let isHostPlayer = false;

function saveState() {
  if (state.endings.length >= 35 && !state.endings.includes("true_completionist")) {
    state.endings.push("true_completionist");
  }
  localStorage.setItem("ttd_gw_mega_v39", JSON.stringify(state));
  updateHud();
}

function showCustomPopup(msg) {
  const el = document.getElementById("customPopup");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add("hidden"), 3200);
}

function unlockEnding(id, silent = false) {
  if (!state.endings.includes(id)) {
    state.endings.push(id);
    if (!silent) {
      const found = ENDINGS_LIST.find(e => e.id === id);
      showCustomPopup("🏆 Ending Unlocked: " + (found ? found.name : id) + "!");
    }
    saveState();
  }
}

function updateHud() {
  document.getElementById("hudStreak").textContent = state.streak;
  document.getElementById("hudCoins").textContent = state.coins.toLocaleString();
  document.getElementById("hudWipes").textContent = state.wipes;
  document.getElementById("hudBoosts").textContent = state.boosts;
  document.getElementById("hudClicks").textContent = Math.floor(state.clicks).toLocaleString();
  document.getElementById("hudSecrets").textContent = state.endings.length + "/50";
  document.getElementById("hudEndings").textContent = state.endings.length + "/50";
  document.getElementById("vaultMenuBtn").classList.toggle("hidden", !state.vaultUnlocked);
  if (state.adminBoardUnlocked) {
    document.getElementById("trollPanelBtn").classList.remove("hidden");
  }
  const pizzaBtn = document.getElementById("trollPizzaBtn");
  if (pizzaBtn) {
    pizzaBtn.classList.toggle("hidden", !state.pizzaSecretUnlocked);
  }
  document.body.className = state.activeBg === "bg-default" ? "" : state.activeBg;
  renderBgGrid();
}

function toggleBgSection() {
  document.getElementById("bgSectionWrap").classList.toggle("hidden");
}

function renderBgGrid() {
  const grid = document.getElementById("bgSelectorGrid");
  grid.innerHTML = "";
  BACKGROUNDS.forEach(bg => {
    if (bg.secret && !state.unlockedBgs.includes(bg.id)) return;
    const btn = document.createElement("button");
    btn.className = "bg-chip" + (state.activeBg === bg.id ? " active-bg" : "");
    btn.textContent = bg.name;
    btn.onclick = () => selectBg(bg.id, 0);
    grid.appendChild(btn);
  });
}

function selectBg(id) {
  if (!state.unlockedBgs.includes(id)) state.unlockedBgs.push(id);
  state.activeBg = id;
  saveState();
}

function startGame(mode, fromRemote = false) {
  currentMode = mode;
  eliminatedIds.clear();
  guessMode = false;
  elapsedSeconds = 0;
  clearInterval(timerInterval);
  clearInterval(bossMoveInterval);

  if (isMultiplayer && isHostPlayer && !fromRemote && conn && conn.open) {
    conn.send({ type: "start_mode", mode });
  }

  if (mode === "impossible") {
    document.getElementById("menuScreen").classList.remove("active");
    document.getElementById("gameScreen").classList.remove("active");
    document.getElementById("clickerScreen").classList.remove("active");
    document.getElementById("birthdayScreen").classList.remove("active");
    document.getElementById("impossibleBlankScreen").classList.add("active");

    timerInterval = setInterval(() => {
      elapsedSeconds++;
      if (elapsedSeconds === 60) {
        unlockEnding("wait_1m", true);
        if (!state.unlockedBgs.includes("bg-void")) state.unlockedBgs.push("bg-void");
        saveState();
      }
      if (elapsedSeconds === 150) {
        unlockEnding("wait_2_5m", true);
        saveState();
      }
      if (elapsedSeconds === 300) {
        unlockEnding("wait_5m", true);
        if (!state.unlockedBgs.includes("bg-troll")) state.unlockedBgs.push("bg-troll");
        state.activeBg = "bg-troll";
        saveState();
        clearInterval(timerInterval);
        startFiveBotsAmbush();
        return;
      }
      if (elapsedSeconds === 450) {
        unlockEnding("wait_7_5m", true);
        saveState();
      }
      if (elapsedSeconds === 600) {
        unlockEnding("wait_10m", true);
        saveState();
      }
      if (elapsedSeconds === 900) {
        unlockEnding("wait_15m", true);
        unlockEnding("troll_panel", true);
        unlockEnding("admin_bg", true);
        state.adminBoardUnlocked = true;
        if (!state.unlockedBgs.includes("bg-admin")) state.unlockedBgs.push("bg-admin");
        saveState();
      }
      if (elapsedSeconds === 1800) {
        unlockEnding("wait_30m", true);
        saveState();
      }
      if (elapsedSeconds === 3600) {
        unlockEnding("wait_1hr", true);
        unlockEnding("rich_100k", true);
        state.coins += 100000;
        if (!state.unlockedBgs.includes("bg-newyear")) state.unlockedBgs.push("bg-newyear");
        saveState();
      }
    }, 1000);
    return;
  }

  let available = UNITS.filter(u => !u.crateOnly || state.unlockedCrateUnits.includes(u.id));
  let pool = [...available].sort(() => Math.random() - 0.5);

  if (mode === "custom") {
    pool = available.filter(u => state.customDeck.includes(u.id));
    if (pool.length < 12) pool = available.slice(0, 24);
  } else if (mode === "extreme") {
    pool = pool.slice(0, 50);
  } else if (mode === "boss") {
    bossStageIdx = 0;
    bossCurrentHp = BOSS_STAGES[0].hp;
    playerHp = 100;
    pool = available.filter(u => u.titan).slice(0, 12);
  } else if (mode === "vault") {
    pool = available.filter(u => u.rarity === "Godly" || u.rarity === "Ultimate" || u.category === "TimeTravel").slice(0, 24);
  } else {
    pool = pool.slice(0, 24);
  }

  currentBoard = pool;
  opponentSecret = currentBoard[Math.floor(Math.random() * currentBoard.length)];
  mySecret = currentBoard[Math.floor(Math.random() * currentBoard.length)];
  luckyBonusUnitId = Math.random() < 0.25 ? currentBoard[Math.floor(Math.random() * currentBoard.length)].id : null;

  document.getElementById("menuScreen").classList.remove("active");
  document.getElementById("impossibleBlankScreen").classList.remove("active");
  document.getElementById("clickerScreen").classList.remove("active");
  document.getElementById("birthdayScreen").classList.remove("active");
  document.getElementById("gameScreen").classList.add("active");
  document.getElementById("gameModeLabel").textContent = "Mode: " + mode.toUpperCase();
  document.getElementById("yourSecretLabel").textContent = "Your Unit: " + mySecret.emoji + " " + mySecret.name;
  document.getElementById("inGameWipes").textContent = state.wipes;
  document.getElementById("guessModeBtn").textContent = "🎯 Make Final Guess: OFF";
  document.getElementById("chatBox").innerHTML = "";
  document.getElementById("mpReplyBar").classList.toggle("hidden", !isMultiplayer);

  const bossArena = document.getElementById("bossArena");
  if (mode === "boss") {
    bossArena.classList.remove("hidden");
    updateBossArenaUi();
    startMovingBossLoop();
  } else {
    bossArena.classList.add("hidden");
  }

  if (mode === "fast") {
    timeLeft = 90;
    document.getElementById("gameTimerLabel").textContent = "⏱️ " + timeLeft + "s";
    timerInterval = setInterval(() => {
      timeLeft--;
      document.getElementById("gameTimerLabel").textContent = "⏱️ " + timeLeft + "s";
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        showCustomPopup("⏰ Time's up! The unit was " + opponentSecret.name + "!");
        state.streak = 0;
        saveState();
        returnToMenu();
      }
    }, 1000);
  } else {
    document.getElementById("gameTimerLabel").textContent = "⏱️ 0s";
    timerInterval = setInterval(() => {
      elapsedSeconds++;
      document.getElementById("gameTimerLabel").textContent = "⏱️ " + elapsedSeconds + "s";
      if (elapsedSeconds === 45 && Math.random() < 0.45) {
        triggerRobberEscapeEvent();
      }
    }, 1000);
  }

  buildToolbars();
  renderBoard();
  addChatMessage("🤖 SYSTEM", mode === "boss"
    ? "Boss Rush started! Chase the moving Boss and defeat it before your 100 HP runs out!"
    : (isMultiplayer ? "Multiplayer match started! Ask questions or eliminate units." : "Solo match started! Ask a question or tap cards to eliminate."));
}

function buildToolbars() {
  const askBar = document.getElementById("askToolbar");
  const questions = [
    { label: "Is Titan?", q: "Is your unit a Titan?", fn: u => u.titan },
    { label: "Can Fly?", q: "Can your unit fly?", fn: u => u.flying },
    { label: "Has Weapon?", q: "Does your unit have a weapon?", fn: u => u.weapon },
    { label: "Camera?", q: "Is your unit Camera faction?", fn: u => u.faction === "Camera" },
    { label: "Speaker?", q: "Is your unit Speaker faction?", fn: u => u.faction === "Speaker" },
    { label: "TV?", q: "Is your unit TV faction?", fn: u => u.faction === "TV" },
    { label: "Clock?", q: "Is your unit Clock faction?", fn: u => u.faction === "Clock" },
    { label: "Drill?", q: "Is your unit Drill faction?", fn: u => u.faction === "Drill" },
    { label: "Toilet?", q: "Is your unit a Toilet?", fn: u => u.faction === "Toilet" },
    { label: "Food?", q: "Is your unit Food category?", fn: u => u.category === "Food" },
    { label: "Future?", q: "Is your unit Future / TimeTravel?", fn: u => u.category === "TimeTravel" },
    { label: "Elemental?", q: "Is your unit Elemental?", fn: u => u.category === "Elemental" },
    { label: "Holiday?", q: "Is your unit Holiday / New Year?", fn: u => u.category === "Holiday" },
    { label: "💎 Rare?", q: "Is your unit RARE rarity?", fn: u => u.rarity === "Rare" },
    { label: "💎 Epic?", q: "Is your unit EPIC rarity?", fn: u => u.rarity === "Epic" },
    { label: "💎 Legendary?", q: "Is your unit LEGENDARY rarity?", fn: u => u.rarity === "Legendary" },
    { label: "💎 Mythic?", q: "Is your unit MYTHIC rarity?", fn: u => u.rarity === "Mythic" },
    { label: "💎 Godly?", q: "Is your unit GODLY rarity?", fn: u => u.rarity === "Godly" },
    { label: "💎 Ultimate?", q: "Is your unit ULTIMATE rarity?", fn: u => u.rarity === "Ultimate", secretTrigger: "ultimate_ask" }
  ];
  askBar.innerHTML = "";
  questions.forEach(item => {
    const btn = document.createElement("button");
    btn.className = "c-dark mini-btn";
    btn.textContent = item.label;
    btn.onclick = () => {
      if (item.secretTrigger) unlockEnding(item.secretTrigger);
      addChatMessage("😎 YOU", item.q);
      if (isMultiplayer && conn && conn.open) {
        conn.send({ type: "chat", text: item.q });
      } else {
        const ans = item.fn(opponentSecret) ? "✅ YES!" : "❌ NO!";
        addChatMessage("🤖 BOT", ans);
      }
    };
    askBar.appendChild(btn);
  });

  const removeBar = document.getElementById("quickRemoveBar");
  const removeFilters = [
    { label: "❌ Titans", fn: u => u.titan },
    { label: "❌ Non-Titans", fn: u => !u.titan },
    { label: "❌ Flying", fn: u => u.flying },
    { label: "❌ Ground (Non-Fly)", fn: u => !u.flying },
    { label: "❌ Has Weapon", fn: u => u.weapon },
    { label: "❌ No Weapon", fn: u => !u.weapon },
    { label: "❌ Camera", fn: u => u.faction === "Camera" },
    { label: "❌ Non-Camera", fn: u => u.faction !== "Camera" },
    { label: "❌ Speaker", fn: u => u.faction === "Speaker" },
    { label: "❌ Non-Speaker", fn: u => u.faction !== "Speaker" },
    { label: "❌ TV", fn: u => u.faction === "TV" },
    { label: "❌ Non-TV", fn: u => u.faction !== "TV" },
    { label: "❌ Clock", fn: u => u.faction === "Clock" },
    { label: "❌ Non-Clock", fn: u => u.faction !== "Clock" },
    { label: "❌ Drill", fn: u => u.faction === "Drill" },
    { label: "❌ Non-Drill", fn: u => u.faction !== "Drill" },
    { label: "❌ Toilet", fn: u => u.faction === "Toilet" },
    { label: "❌ Non-Toilet", fn: u => u.faction !== "Toilet" },
    { label: "❌ Food", fn: u => u.category === "Food" },
    { label: "❌ Non-Food", fn: u => u.category !== "Food" },
    { label: "❌ Future", fn: u => u.category === "TimeTravel" },
    { label: "❌ Non-Future", fn: u => u.category !== "TimeTravel" },
    { label: "❌ Elemental", fn: u => u.category === "Elemental" },
    { label: "❌ Non-Elemental", fn: u => u.category !== "Elemental" },
    { label: "❌ Holiday", fn: u => u.category === "Holiday" },
    { label: "❌ Non-Holiday", fn: u => u.category !== "Holiday" },
    { label: "❌ Rare", fn: u => u.rarity === "Rare" },
    { label: "❌ Epic", fn: u => u.rarity === "Epic" },
    { label: "❌ Legendary", fn: u => u.rarity === "Legendary" },
    { label: "❌ Mythic", fn: u => u.rarity === "Mythic" },
    { label: "❌ Godly", fn: u => u.rarity === "Godly" },
    { label: "❌ Ultimate", fn: u => u.rarity === "Ultimate" }
  ];
  removeBar.innerHTML = "";
  removeFilters.forEach(f => {
    const btn = document.createElement("button");
    btn.className = "c-red mini-btn";
    btn.textContent = f.label;
    btn.onclick = () => {
      let count = 0;
      currentBoard.forEach(u => {
        if (f.fn(u) && !eliminatedIds.has(u.id)) {
          eliminatedIds.add(u.id);
          count++;
        }
      });
      if (f.label === "❌ Camera" && count > 0) unlockEnding("camera_sweep");
      renderBoard();
      showCustomPopup("Removed " + count + " matching unit(s)!");
    };
    removeBar.appendChild(btn);
  });
}
// ==========================================
// ULTIMATE TTD GUESS WHO! — NEW YEAR'S 2027 + ROBBER PATCH (HALF 2 OF 2)
// ==========================================

// 5-MINUTE SECRET AMBUSH: YOU VS 5 BOTS!
let fiveBotsRemaining = 0;

function startFiveBotsAmbush() {
  currentMode = "vs5bots";
  fiveBotsRemaining = 5;
  eliminatedIds.clear();
  guessMode = false;

  const available = UNITS.filter(u => !u.crateOnly || state.unlockedCrateUnits.includes(u.id));
  currentBoard = [...available].sort(() => Math.random() - 0.5).slice(0, 24);
  opponentSecret = currentBoard[Math.floor(Math.random() * currentBoard.length)];
  mySecret = currentBoard[Math.floor(Math.random() * currentBoard.length)];
  luckyBonusUnitId = null;

  document.getElementById("impossibleBlankScreen").classList.remove("active");
  document.getElementById("menuScreen").classList.remove("active");
  document.getElementById("clickerScreen").classList.remove("active");
  document.getElementById("birthdayScreen").classList.remove("active");
  document.getElementById("gameScreen").classList.add("active");
  document.getElementById("bossArena").classList.add("hidden");
  document.getElementById("gameModeLabel").textContent = "🌈 1 VS 5 BOTS (Bot 1/5)";
  document.getElementById("gameTimerLabel").textContent = "🤖 5 Bots Left";
  document.getElementById("yourSecretLabel").textContent = "Your Unit: " + mySecret.emoji + " " + mySecret.name;
  document.getElementById("inGameWipes").textContent = state.wipes;
  document.getElementById("guessModeBtn").textContent = "🎯 Make Final Guess: OFF";
  document.getElementById("chatBox").innerHTML = "";
  document.getElementById("mpReplyBar").classList.add("hidden");

  buildToolbars();
  renderBoard();
  showCustomPopup("🌈 TROLL TROLL TROLL! Defeat all 5 Bots back-to-back!");
  addChatMessage("😈 TROLL SYSTEM", "You survived 5 minutes! Now beat 5 BOTS in a row to claim +500 Coins!");
}

// ==========================================
// DEDICATED TOILET CLICKER FACTORY (10B CLICKS -> 1,000 COINS)
// ==========================================
const CLICKER_UPGRADES = [
  { key: "plunger", name: "🪠 Plunger Power", desc: "+5 Clicks per tap", baseCost: 50, tapBonus: 5, autoBonus: 0 },
  { key: "camera", name: "📷 Auto-Cameraman", desc: "+25 Clicks per second", baseCost: 250, tapBonus: 0, autoBonus: 25 },
  { key: "speaker", name: "🔊 Bass Boost", desc: "+500 Clicks per tap", baseCost: 5000, tapBonus: 500, autoBonus: 0 },
  { key: "tv", name: "📺 TV Overdrive", desc: "+25,000 Clicks per second", baseCost: 100000, tapBonus: 0, autoBonus: 25000 },
  { key: "titan", name: "🤖 Titan Hyper-Flush", desc: "+5,000,000 Clicks per tap", baseCost: 15000000, tapBonus: 5000000, autoBonus: 0 }
];

function openClickerScreen() {
  document.getElementById("menuScreen").classList.remove("active");
  document.getElementById("gameScreen").classList.remove("active");
  document.getElementById("impossibleBlankScreen").classList.remove("active");
  document.getElementById("birthdayScreen").classList.remove("active");
  document.getElementById("clickerScreen").classList.add("active");
  renderClickerScreen();
}

function closeClickerScreen() {
  document.getElementById("clickerScreen").classList.remove("active");
  document.getElementById("menuScreen").classList.add("active");
  updateHud();
}

function tapBigToiletBox() {
  const box = document.getElementById("bigToiletBox");
  box.style.transform = "scale(0.92)";
  setTimeout(() => { box.style.transform = "scale(1)"; }, 70);

  state.clicks += (state.clicker.perTap || 1);
  if (state.clicks >= 100) unlockEnding("clicker_100");
  if (state.clicks >= 5000) unlockEnding("clicker_5k");
  saveState();
  renderClickerScreen();
}

function renderClickerScreen() {
  document.getElementById("clkTotalDisplay").textContent = Math.floor(state.clicks).toLocaleString();
  document.getElementById("clkPerTapDisplay").textContent = (state.clicker.perTap || 1).toLocaleString();
  document.getElementById("clkAutoDisplay").textContent = (state.clicker.autoPerSec || 0).toLocaleString();
  document.getElementById("clkCoinsDisplay").textContent = state.coins.toLocaleString();

  const claimBtn = document.getElementById("claim10BillionBtn");
  if (state.clicker.claimed10B) {
    claimBtn.textContent = "✅ 1,000 Coins Claimed (10B Milestone Complete!)";
    claimBtn.className = "c-green";
  } else if (state.clicks >= 10000000000) {
    claimBtn.textContent = "🎉 CLAIM 1,000 COINS NOW! (10,000,000,000 Reached!)";
    claimBtn.className = "c-green";
  } else {
    claimBtn.textContent = "🏆 Claim 1,000 Coins (" + Math.floor(state.clicks).toLocaleString() + " / 10,000,000,000)";
    claimBtn.className = "c-gold";
  }

  const grid = document.getElementById("clickerUpgradesGrid");
  grid.innerHTML = "";
  CLICKER_UPGRADES.forEach(up => {
    const lvl = state.clicker.upgrades[up.key] || 0;
    const cost = Math.floor(up.baseCost * Math.pow(1.6, lvl));
    const card = document.createElement("div");
    card.className = "item-box";
    card.innerHTML =
      '<div style="font-weight:800;">' + up.name + ' (Lv. ' + lvl + ')</div>' +
      '<div style="font-size:0.8rem;color:#cbd5e1;margin:4px 0;">' + up.desc + '</div>' +
      '<button class="c-blue mini-btn" style="width:100%;">Buy (' + cost.toLocaleString() + ' Clicks)</button>';
    card.querySelector("button").onclick = () => {
      if (state.clicks < cost) {
        showCustomPopup("⚠️ Need " + cost.toLocaleString() + " Toilet Clicks!");
        return;
      }
      state.clicks -= cost;
      state.clicker.upgrades[up.key] = lvl + 1;
      state.clicker.perTap = (state.clicker.perTap || 1) + up.tapBonus;
      state.clicker.autoPerSec = (state.clicker.autoPerSec || 0) + up.autoBonus;
      saveState();
      renderClickerScreen();
    };
    grid.appendChild(card);
  });
}

function claimTenBillionReward() {
  if (state.clicker.claimed10B) {
    showCustomPopup("✅ You already claimed the 1,000 Coins reward!");
    return;
  }
  if (state.clicks < 10000000000) {
    showCustomPopup("⚠️ Reach 10,000,000,000 (10 Billion) Toilet Clicks first!");
    return;
  }
  state.clicker.claimed10B = true;
  state.coins += 1000;
  unlockEnding("rich_1000");
  saveState();
  renderClickerScreen();
  showCustomPopup("🏆 10 BILLION CLICKS REACHED! +1,000 Coins Awarded!");
}

setInterval(() => {
  if (state.clicker && state.clicker.autoPerSec > 0) {
    state.clicks += state.clicker.autoPerSec;
    if (state.clicks >= 5000) unlockEnding("clicker_5k");
    if (document.getElementById("clickerScreen").classList.contains("active")) {
      renderClickerScreen();
    } else {
      document.getElementById("hudClicks").textContent = Math.floor(state.clicks).toLocaleString();
    }
  }
}, 1000);

// ==========================================
// MOVING + ATTACKING BOSS RUSH (5% ROBBER KING RARE SPAWN)
// ==========================================
function moveBossRandomly() {
  const target = document.getElementById("bossTargetBox");
  if (!target) return;
  const rx = 18 + Math.random() * 64;
  const ry = 24 + Math.random() * 52;
  target.style.left = rx + "%";
  target.style.top = ry + "%";
}

function startMovingBossLoop() {
  clearInterval(bossMoveInterval);
  let tickCount = 0;
  bossMoveInterval = setInterval(() => {
    if (currentMode !== "boss") {
      clearInterval(bossMoveInterval);
      return;
    }
    tickCount++;
    moveBossRandomly();

    if (tickCount % 2 === 0) {
      const dmg = BOSS_ATTACK_DMG[bossStageIdx] || 10;
      playerHp -= dmg;
      const arena = document.getElementById("bossArena");
      if (arena) {
        arena.style.boxShadow = "inset 0 0 28px #ef4444";
        setTimeout(() => { arena.style.boxShadow = "none"; }, 220);
      }
      if (playerHp <= 0) {
        playerHp = 0;
        updateBossArenaUi();
        clearInterval(bossMoveInterval);
        showCustomPopup("💀 The Boss knocked you out! Upgrade Boss Tap DMG in the Coin Shop!");
        state.streak = 0;
        saveState();
        returnToMenu();
        return;
      }
      updateBossArenaUi();
    }
  }, 1100);
}

function updateBossArenaUi() {
  const b = BOSS_STAGES[bossStageIdx];
  if (!b) return;
  document.getElementById("bossTitleLabel").textContent = "👹 " + b.name + " (Hits for -" + (BOSS_ATTACK_DMG[bossStageIdx] || 10) + " HP)";
  document.getElementById("bossEmojiLabel").textContent = b.emoji;
  document.getElementById("bossTapPrompt").textContent = "👆 HIT! (-" + state.tapDmg + " HP)";
  document.getElementById("bossHpText").textContent = "👹 Boss HP: " + Math.max(0, bossCurrentHp) + " / " + b.hp;
  document.getElementById("bossHpFill").style.width = Math.max(0, (bossCurrentHp / b.hp) * 100) + "%";
  document.getElementById("playerHpText").textContent = "❤️ Your HP: " + Math.max(0, playerHp) + " / 100";
  document.getElementById("playerHpFill").style.width = Math.max(0, playerHp) + "%";
}

function tapBossTarget() {
  if (currentMode !== "boss") return;
  bossCurrentHp -= state.tapDmg;
  state.quests.bossTaps = (state.quests.bossTaps || 0) + 1;
  moveBossRandomly();

  if (bossCurrentHp <= 0) {
    if (bossStageIdx < 4) {
      bossStageIdx++;
      bossCurrentHp = BOSS_STAGES[bossStageIdx].hp;
      playerHp = Math.min(100, playerHp + 20);
      showCustomPopup("💥 Boss Defeated! +20 HP healed! Next: " + BOSS_STAGES[bossStageIdx].name + "!");
    } else if (bossStageIdx === 4) {
      unlockEnding("boss_win");
      if (Math.random() < 0.05) {
        bossStageIdx = 5;
        bossCurrentHp = BOSS_STAGES[5].hp;
        playerHp = Math.min(100, playerHp + 25);
        showCustomPopup("🚨 RARE 5% AMBUSH! SECRET BOSS 6: Robber King (250 HP)!");
      } else {
        clearInterval(bossMoveInterval);
        showCustomPopup("🏆 All 5 Bosses Defeated! Now guess the secret Titan to finish!");
        document.getElementById("bossArena").classList.add("hidden");
        return;
      }
    } else {
      clearInterval(bossMoveInterval);
      unlockEnding("boss_6_win");
      state.coins += 500;
      saveState();
      showCustomPopup("🏆 ROBBER KING DEFEATED! +500 Coins! Now guess the secret Titan to finish!");
      document.getElementById("bossArena").classList.add("hidden");
      return;
    }
  }
  updateBossArenaUi();
}

// ==========================================
// 2-EMOJI CARDS, TRAIT LABELS & 5-TAP PIZZA SECRET
// ==========================================
let pizzaIconTaps = 0;

function tapPizzaChefIcon() {
  pizzaIconTaps++;
  if (pizzaIconTaps >= 5) {
    pizzaIconTaps = 0;
    state.pizzaSecretUnlocked = true;
    unlockEnding("pizza_admin");
    saveState();
    triggerPizzaRain();
    showCustomPopup(state.adminBoardUnlocked
      ? "🍕 SECRET UNLOCKED! Pizza Rain added to the Admin Panel!"
      : "🍕 SECRET UNLOCKED! Wait 15m in the Void to open the Admin Panel & use Pizza Rain!");
  }
}

function getSecondEmoji(u) {
  if (u.category === "Food") return "🍽️";
  if (u.category === "Holiday") return "🎄";
  if (u.category === "Robber") return "💰";
  if (u.category === "Space") return "🪐";
  if (u.category === "Elemental") return "⚡";
  if (u.titan && u.flying) return "🚀";
  if (u.titan) return "👑";
  if (u.weapon) return "⚔️";
  if (u.flying) return "🪽";
  return "🛡️";
}

function renderBoard() {
  const grid = document.getElementById("boardGrid");
  grid.innerHTML = "";
  let left = 0;

  currentBoard.forEach(u => {
    const isOut = eliminatedIds.has(u.id);
    if (!isOut) left++;
    const isLucky = luckyBonusUnitId === u.id;
    const card = document.createElement("div");
    card.className = "unit-card"
      + (isOut ? " eliminated" : "")
      + (mySecret && mySecret.id === u.id ? " secret-pick" : "")
      + (state.goldBorders ? " gold-border" : "")
      + (isLucky ? " lucky-bonus" : "");
    const extraBadge = state.extraEmojis ? " ✨" : "";
    const luckyBadge = isLucky ? " ⭐+50🪙" : "";
    card.innerHTML =
      '<span class="unit-emoji">' + u.emoji + getSecondEmoji(u) + extraBadge + '</span>' +
      '<div class="unit-name">' + u.name + luckyBadge + '</div>' +
      '<div class="unit-tags">' + u.faction + ' • ' + (u.titan ? "Titan" : "Unit") + ' • ' + (u.flying ? "Fly" : "Ground") + ' • ' + (u.weapon ? "⚔️ Weapon" : "No Weapon") + '</div>' +
      '<span class="rarity-pill r-' + u.rarity + '">' + u.rarity + '</span>';

    if (u.id === 74 || u.id === 78) {
      const emojiEl = card.querySelector(".unit-emoji");
      emojiEl.addEventListener("click", (e) => {
        e.stopPropagation();
        tapPizzaChefIcon();
      });
    }

    card.onclick = () => handleCardClick(u);
    grid.appendChild(card);
  });

  document.getElementById("gameLeftLabel").textContent = "Cards Left: " + left;
}

function handleCardClick(unit) {
  if (guessMode) {
    guessMode = false;
    document.getElementById("guessModeBtn").textContent = "🎯 Make Final Guess: OFF";
    if (unit.id === opponentSecret.id) {
      const remaining = currentBoard.filter(u => !eliminatedIds.has(u.id)).length;
      if (remaining >= 15) unlockEnding("sniper_guess");
      handleWin();
    } else {
      showCustomPopup("❌ Wrong guess! It was NOT " + unit.name + "!");
      eliminatedIds.add(unit.id);
      renderBoard();
    }
    return;
  }

  if (eliminatedIds.has(unit.id)) {
    eliminatedIds.delete(unit.id);
  } else {
    eliminatedIds.add(unit.id);
  }
  renderBoard();
}

function toggleGuessMode() {
  guessMode = !guessMode;
  document.getElementById("guessModeBtn").textContent = guessMode
    ? "🎯 TAP A CARD TO GUESS!"
    : "🎯 Make Final Guess: OFF";
  if (guessMode) showCustomPopup("🎯 Tap the card you think is the secret unit!");
}

function useHalfBoardWipe() {
  if (state.wipes <= 0) {
    showCustomPopup("⚠️ No Half-Wipes left! Buy more in the Coin Shop.");
    return;
  }
  const candidates = currentBoard.filter(u => !eliminatedIds.has(u.id) && u.id !== opponentSecret.id);
  if (candidates.length === 0) return;
  state.wipes -= 1;
  document.getElementById("inGameWipes").textContent = state.wipes;
  const toRemove = candidates.sort(() => Math.random() - 0.5).slice(0, Math.ceil(candidates.length / 2));
  toRemove.forEach(u => eliminatedIds.add(u.id));
  unlockEnding("wipe_used");
  saveState();
  renderBoard();
  showCustomPopup("🧹 Half-Board Wipe removed " + toRemove.length + " wrong units!");
}

function useRarityScanner() {
  if (state.coins < 15) {
    showCustomPopup("⚠️ Need 15 Coins for Rarity Scan!");
    return;
  }
  state.coins -= 15;
  unlockEnding("rarity_scan");
  saveState();
  addChatMessage("🔍 SCANNER", "Secret unit rarity is: " + opponentSecret.rarity.toUpperCase() + "!");
  showCustomPopup("🔍 Rarity Scan: " + opponentSecret.rarity.toUpperCase() + "!");
}

function useOneCardClue() {
  if (state.coins < 10) {
    showCustomPopup("⚠️ Need 10 Coins for 1-Card Clue!");
    return;
  }
  const wrongCards = currentBoard.filter(u => !eliminatedIds.has(u.id) && u.id !== opponentSecret.id);
  if (wrongCards.length === 0) return;
  state.coins -= 10;
  const pick = wrongCards[Math.floor(Math.random() * wrongCards.length)];
  eliminatedIds.add(pick.id);
  unlockEnding("one_clue");
  saveState();
  renderBoard();
  showCustomPopup("🕵️ Clue eliminated: " + pick.name + "!");
}

function triggerRobberEscapeEvent() {
  const wrongCards = currentBoard.filter(u => !eliminatedIds.has(u.id) && u.id !== opponentSecret.id);
  if (wrongCards.length < 3) return;
  const stolen = wrongCards.sort(() => Math.random() - 0.5).slice(0, 3);
  stolen.forEach(u => eliminatedIds.add(u.id));
  unlockEnding("robber_escape");
  renderBoard();
  addChatMessage("🥷 ROBBER EVENT", "Robber Cam snuck onto the board and stole 3 wrong cards for you!");
  showCustomPopup("🚨 SIREN! Robber Cam stole 3 wrong cards off your board!");
}

function handleWin() {
  if (currentMode === "vs5bots" && fiveBotsRemaining > 1) {
    fiveBotsRemaining--;
    const botNum = 6 - fiveBotsRemaining;
    eliminatedIds.clear();
    opponentSecret = currentBoard[Math.floor(Math.random() * currentBoard.length)];
    document.getElementById("gameModeLabel").textContent = "🌈 1 VS 5 BOTS (Bot " + botNum + "/5)";
    document.getElementById("gameTimerLabel").textContent = "🤖 " + fiveBotsRemaining + " Bots Left";
    renderBoard();
    showCustomPopup("🔥 Bot Defeated! " + fiveBotsRemaining + " Bots remaining!");
    return;
  }

  clearInterval(timerInterval);
  clearInterval(bossMoveInterval);
  let reward = currentMode === "vs5bots" ? 500
    : currentMode === "extreme" ? 45
    : currentMode === "boss" ? 75
    : currentMode === "vault" ? 60
    : 20;

  if (luckyBonusUnitId && opponentSecret.id === luckyBonusUnitId) {
    reward += 50;
  }

  state.streak += 1;
  if (state.streak % 3 === 0) {
    reward += 25;
  }

  state.coins += reward;
  state.quests.wins = (state.quests.wins || 0) + 1;

  unlockEnding("first_win");
  if (state.streak >= 3) unlockEnding("streak_3");
  if (state.streak >= 5) unlockEnding("streak_5");
  if (state.streak >= 10) unlockEnding("streak_10");
  if (currentMode === "fast") unlockEnding("fast_win");
  if (currentMode === "extreme") unlockEnding("extreme_win");
  if (currentMode === "custom") unlockEnding("custom_win");
  if (currentMode === "vault") unlockEnding("vault_win");
  if (opponentSecret && opponentSecret.faction === "Clock") unlockEnding("clock_master");
  if (opponentSecret && opponentSecret.category === "Food") unlockEnding("food_lover");
  if (opponentSecret && opponentSecret.category === "Elemental") unlockEnding("elemental_fury");
  if (state.coins >= 200) unlockEnding("rich_200");
  if (state.coins >= 1000) unlockEnding("rich_1000");
  if (state.coins >= 100000) unlockEnding("rich_100k");

  if (isMultiplayer) {
    unlockEnding("mp_win");
    if (conn && conn.open) conn.send({ type: "win", unitName: opponentSecret.name });
  }

  saveState();
  showCustomPopup("🎉 YOU WON! It was " + opponentSecret.name + "! (+" + reward + " 🪙)");
  returnToMenu();
}

function returnToMenu() {
  clearInterval(timerInterval);
  clearInterval(bossMoveInterval);
  document.getElementById("gameScreen").classList.remove("active");
  document.getElementById("impossibleBlankScreen").classList.remove("active");
  document.getElementById("clickerScreen").classList.remove("active");
  document.getElementById("birthdayScreen").classList.remove("active");
  document.getElementById("menuScreen").classList.add("active");
  updateHud();
}

function addChatMessage(sender, text) {
  const box = document.getElementById("chatBox");
  const line = document.createElement("div");
  line.className = "chat-line";
  line.innerHTML = "<b>" + sender + ":</b> " + text;
  box.appendChild(line);
  box.scrollTop = box.scrollHeight;
}

// ==========================================
// NEW YEAR'S FIREWORK TOYS
// ==========================================
function launchFireworkToy(type) {
  state.fwLaunches = (state.fwLaunches || 0) + 1;
  state.quests.fireworks = (state.quests.fireworks || 0) + 1;
  if (state.fwLaunches >= 10) unlockEnding("firework_toy_10");
  saveState();

  const emojis = type === "rocket" ? ["🚀", "🎆", "💥", "✨"]
    : type === "sparkler" ? ["✨", "🌟", "⭐", "💫"]
    : ["🎊", "🎉", "🥳", "2️⃣", "0️⃣", "2️⃣", "7️⃣"];

  const cx = window.innerWidth * (0.25 + Math.random() * 0.5);
  const cy = window.innerHeight * (0.25 + Math.random() * 0.4);

  for (let i = 0; i < 18; i++) {
    const p = document.createElement("div");
    p.className = "fw-particle";
    p.textContent = emojis[i % emojis.length];
    p.style.left = cx + "px";
    p.style.top = cy + "px";
    const angle = (Math.PI * 2 * i) / 18;
    const dist = 90 + Math.random() * 140;
    p.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    p.style.setProperty("--dy", Math.sin(angle) * dist + "px");
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1450);
  }
}

// ==========================================
// COIN SHOP + ANIMATED CRATE ROULETTE + 7-TAP BLACK MARKET
// ==========================================
let cartTapCount = 0;

function tapSecretCart() {
  cartTapCount++;
  if (cartTapCount >= 7) {
    cartTapCount = 0;
    openSecretBlackMarket();
  }
}

document.getElementById("shopModalTitle").addEventListener("pointerdown", () => {
  tapSecretCart();
});

function openShopModal() {
  cartTapCount = 0;
  document.getElementById("shopModalTitle").textContent = "🛒 Coin Shop — 🎆 Firework Crate, 💰 Robber Crate & Upgrades";
  const list = document.getElementById("shopItemsList");
  const items = [
    { name: "🎆 Firework Crate (New Year)", desc: "Spin the 28-card reel for Firework Cam, Party Speakerman, or 2027 Countdown TV Man!", cost: 45, action: () => openThemedCrate("firework") },
    { name: "🥷 Robber Crate (Heist)", desc: "Spin the 28-card reel for Robber Cam, Chug Speakerman, or Bandit TV Man!", cost: 45, action: () => openThemedCrate("robber") },
    { name: "⚔️ Boss Tap DMG (+1)", desc: "Current Tap DMG: " + state.tapDmg + ". Shred moving bosses faster!", cost: 35 * state.tapDmg, action: () => { state.tapDmg++; unlockEnding("tap_upgrade"); } },
    { name: "🧹 Half-Board Wipe", desc: "Eliminates half the wrong cards in a match.", cost: 25, action: () => { state.wipes++; } },
    { name: "⚡ Double Coin Boost", desc: "Use in menu for +30 instant Coins.", cost: 20, action: () => { state.boosts++; } },
    { name: "✨ Extra Unit Emojis", desc: "Adds sparkle badges to every unit card.", cost: 45, owned: state.extraEmojis, action: () => { state.extraEmojis = true; unlockEnding("extra_emojis"); } },
    { name: "👑 Official Gold Borders", desc: "Upgrades all unit cards with gold borders.", cost: 60, owned: state.goldBorders, action: () => { state.goldBorders = true; unlockEnding("gold_border"); } }
  ];
  renderShopItems(list, items, "c-gold", openShopModal);
  openModal("shopModal");
}

function openSecretBlackMarket() {
  document.getElementById("shopModalTitle").textContent = "🕶️ SECRET TTD BLACK MARKET (7-Tap Unlocked!)";
  const list = document.getElementById("shopItemsList");
  const contraband = [
    { name: "📦 Black Market Contraband Crate", desc: "Spin the contraband reel: +150 Coin Jackpot, +65 Coins, or +2 Wipes!", cost: 40, action: () => openBlackMarketCrate() },
    { name: "🥠 Cryptic Fortune Cookie", desc: "Reveals a hidden game secret & +15 bonus Coins!", cost: 30, action: () => openFortuneCookie() },
    { name: "🔑 Instant All-Safe Bypass", desc: "Unlocks Classified Vault Mode immediately!", cost: 90, owned: state.vaultUnlocked, action: () => { state.vaultUnlocked = true; unlockEnding("safe_cracked"); showCustomPopup("🗄️ Classified Vault Unlocked!"); } }
  ];
  renderShopItems(list, contraband, "c-purple", openSecretBlackMarket);
  openModal("shopModal");
  showCustomPopup("🕶️ You found the Secret Black Market!");
}

function renderShopItems(list, items, btnClass, refreshFn) {
  list.innerHTML = "";
  items.forEach(item => {
    const box = document.createElement("div");
    box.className = "item-box";
    box.innerHTML =
      '<div style="font-weight:800;margin-bottom:4px;">' + item.name + '</div>' +
      '<div style="font-size:0.82rem;color:#cbd5e1;margin-bottom:8px;">' + item.desc + '</div>' +
      '<button class="' + (item.owned ? "c-green" : btnClass) + ' mini-btn" style="width:100%;">' +
      (item.owned ? "✅ Owned" : "Buy (" + item.cost + " 🪙)") +
      '</button>';
    box.querySelector("button").onclick = () => {
      if (item.owned) {
        showCustomPopup("✅ You already own this upgrade!");
        return;
      }
      if (state.coins < item.cost) {
        showCustomPopup("⚠️ Not enough Coins!");
        return;
      }
      state.coins -= item.cost;
      item.action();
      saveState();
      if (!item.name.includes("Crate")) refreshFn();
    };
    list.appendChild(box);
  });
}

function runCrateRoulette(slots, winIndex, onFinish) {
  const overlay = document.getElementById("crateOverlay");
  const track = document.getElementById("rouletteTrack");
  const btn = document.getElementById("crateCloseBtn");

  btn.classList.add("hidden");
  track.style.transition = "none";
  track.style.transform = "translateX(0px)";
  track.innerHTML = "";

  slots.forEach((s, i) => {
    const div = document.createElement("div");
    div.className = "roulette-slot";
    div.id = "rSlot_" + i;
    div.innerHTML =
      '<div style="font-size:2.1rem;">' + s.emoji + '</div>' +
      '<div style="font-weight:800;font-size:0.72rem;line-height:1.15;margin:3px 0;">' + s.name + '</div>' +
      '<span class="rarity-pill r-' + (s.rarity || "Mythic") + '">' + (s.rarity || "Loot") + '</span>';
    track.appendChild(div);
  });

  overlay.classList.add("open");

  const slotStep = 118;
  const jitter = (Math.random() - 0.5) * 32;
  const targetOffset = (winIndex * slotStep) + 54 + jitter;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      track.style.transition = "transform 3.1s cubic-bezier(0.12, 0.85, 0.22, 1)";
      track.style.transform = "translateX(-" + targetOffset + "px)";
    });
  });

  setTimeout(() => {
    const winCard = document.getElementById("rSlot_" + winIndex);
    if (winCard) winCard.classList.add("winner-glow");
    onFinish();
    btn.classList.remove("hidden");
  }, 3200);
}

function openBlackMarketCrate() {
  closeModal("shopModal");
  document.getElementById("crateAnimIcon").textContent = "📦";
  document.getElementById("crateAnimTitle").textContent = "🕶️ Spinning Black Market Crate...";
  document.getElementById("crateAnimDesc").textContent = "Rolling contraband...";

  const pool = [
    { emoji: "💎", name: "JACKPOT +150🪙", rarity: "Ultimate", fn: () => { state.coins += 150; state.wipes += 2; }, desc: "CONTRABAND JACKPOT! +150 Coins & +2 Half-Wipes!" },
    { emoji: "🪙", name: "+65 Coins Stash", rarity: "Legendary", fn: () => { state.coins += 65; }, desc: "+65 Coins added to your wallet!" },
    { emoji: "🧹", name: "+2 Wipes & 25🪙", rarity: "Mythic", fn: () => { state.wipes += 2; state.coins += 25; }, desc: "+2 Half-Board Wipes & +25 Coins!" }
  ];

  const roll = Math.random();
  const winOutcome = roll < 0.25 ? pool[0] : roll < 0.65 ? pool[1] : pool[2];
  const winIndex = 22;
  const slots = [];
  for (let i = 0; i < 28; i++) {
    slots.push(i === winIndex ? winOutcome : pool[Math.floor(Math.random() * pool.length)]);
  }

  runCrateRoulette(slots, winIndex, () => {
    winOutcome.fn();
    saveState();
    document.getElementById("crateAnimIcon").textContent = winOutcome.emoji;
    document.getElementById("crateAnimTitle").textContent = "🎉 " + winOutcome.name + "!";
    document.getElementById("crateAnimDesc").textContent = winOutcome.desc;
    launchFireworkToy("sparkler");
  });
}

function openFortuneCookie() {
  const fortunes = [
    "🥠 'Try safe dial 777 or 202 to crack the All-Safe!'",
    "🥠 'Wait 5 minutes in You Literally Can't Beat This for a Troll ambush...'",
    "🥠 'Wait 15 minutes in the void to unlock the Secret Admin Panel!'",
    "🥠 'Tap Pizza Cameraman or Chef TV Man icon 5 times on the board...'"
  ];
  state.coins += 15;
  saveState();
  showCustomPopup(fortunes[Math.floor(Math.random() * fortunes.length)] + " (+15 🪙)");
}

function openThemedCrate(type) {
  closeModal("shopModal");
  if (type === "robber") unlockEnding("robber_crate");
  if (type === "firework") unlockEnding("firework_crate");
  if (state.endings.includes("robber_crate") && state.endings.includes("firework_crate")) {
    unlockEnding("all_crates");
  }

  document.getElementById("crateAnimIcon").textContent = type === "firework" ? "🎆" : "🥷";
  document.getElementById("crateAnimTitle").textContent = type === "firework" ? "🎆 Spinning Firework Crate..." : "🥷 Spinning Robber Crate...";
  document.getElementById("crateAnimDesc").textContent = "Rolling exclusive units...";

  const poolIds = type === "firework" ? [90, 91, 92] : [93, 94, 95];
  const poolUnits = poolIds.map(id => UNITS.find(u => u.id === id));
  const wonUnit = poolUnits[Math.floor(Math.random() * poolUnits.length)];

  const winIndex = 22;
  const slots = [];
  for (let i = 0; i < 28; i++) {
    const u = i === winIndex ? wonUnit : poolUnits[Math.floor(Math.random() * poolUnits.length)];
    slots.push({ emoji: u.emoji + getSecondEmoji(u), name: u.name, rarity: u.rarity });
  }

  runCrateRoulette(slots, winIndex, () => {
    let dupeNote = "";
    if (!state.unlockedCrateUnits.includes(wonUnit.id)) {
      state.unlockedCrateUnits.push(wonUnit.id);
    } else {
      state.coins += 35;
      dupeNote = " (Duplicate +35 🪙!)";
    }

    if (wonUnit.id === 90) unlockEnding("firework_cam_pull");
    if (wonUnit.id === 93) unlockEnding("robber_cam_pull");

    saveState();
    document.getElementById("crateAnimIcon").textContent = wonUnit.emoji + getSecondEmoji(wonUnit);
    document.getElementById("crateAnimTitle").textContent = "🎉 PULLED: " + wonUnit.name.toUpperCase() + "!";
    document.getElementById("crateAnimDesc").textContent = "Rarity: " + wonUnit.rarity + " • Added to your roster & Deck Builder!" + dupeNote;
    launchFireworkToy(type === "firework" ? "confetti" : "sparkler");
  });
}

function closeCrateOverlay() {
  document.getElementById("crateOverlay").classList.remove("open");
}

// ==========================================
// DAILY QUESTS, LUCKY SPIN & ALL-SAFE DIAL
// ==========================================
function openQuestsModal() {
  const list = document.getElementById("questsList");
  const quests = [
    { id: "q_wins", title: "🏆 Win 2 Matches", cur: state.quests.wins || 0, goal: 2, reward: 60 },
    { id: "q_fw", title: "🎆 Launch 5 Fireworks", cur: state.quests.fireworks || 0, goal: 5, reward: 45 },
    { id: "q_boss", title: "👹 Tap Bosses 25 Times", cur: state.quests.bossTaps || 0, goal: 25, reward: 75 }
  ];
  list.innerHTML = "";
  quests.forEach(q => {
    const claimed = (state.quests.claimed || []).includes(q.id);
    const done = q.cur >= q.goal;
    const box = document.createElement("div");
    box.className = "item-box";
    box.innerHTML =
      '<div style="font-weight:800;">' + q.title + '</div>' +
      '<div style="font-size:0.82rem;color:#fde68a;margin:4px 0;">Progress: ' + Math.min(q.cur, q.goal) + ' / ' + q.goal + ' • Reward: +' + q.reward + ' 🪙</div>' +
      '<button class="' + (claimed ? "c-dark" : done ? "c-green" : "c-blue") + ' mini-btn" style="width:100%;">' +
      (claimed ? "✅ Claimed" : done ? "Claim +" + q.reward + " 🪙" : "In Progress") +
      '</button>';
    box.querySelector("button").onclick = () => {
      if (claimed || !done) return;
      state.quests.claimed.push(q.id);
      state.coins += q.reward;
      unlockEnding("quest_claimed");
      saveState();
      openQuestsModal();
      showCustomPopup("🎉 Quest Claimed! +" + q.reward + " Coins!");
    };
    list.appendChild(box);
  });
  openModal("questsModal");
}

function spinLuckyWheel() {
  if (state.coins < 15) {
    showCustomPopup("⚠️ Need 15 Coins to spin the Lucky Wheel!");
    return;
  }
  state.coins -= 15;
  unlockEnding("lucky_spin");
  const prizes = [
    { label: "🪙 +50 Coins!", fn: () => { state.coins += 50; } },
    { label: "🧹 +2 Half-Wipes!", fn: () => { state.wipes += 2; } },
    { label: "⚡ +2 Boosts!", fn: () => { state.boosts += 2; } },
    { label: "💎 JACKPOT +150 Coins!", fn: () => { state.coins += 150; } },
    { label: "🪙 +10 Coins!", fn: () => { state.coins += 10; } }
  ];
  const pick = prizes[Math.floor(Math.random() * prizes.length)];
  pick.fn();
  saveState();
  showCustomPopup("🎡 Lucky Wheel landed on: " + pick.label);
}

function crackAllSafe() {
  const dial = document.getElementById("safeDialInput").value.trim();
  if (dial === "777" || dial === "202") {
    if (state.vaultUnlocked) {
      showCustomPopup("🔐 All-Safe is already unlocked!");
      return;
    }
    state.vaultUnlocked = true;
    state.coins += 2500;
    unlockEnding("safe_cracked");
    saveState();
    showCustomPopup("🔓 ALL-SAFE CRACKED! +2,500 Coins & Classified Vault Unlocked!");
  } else {
    showCustomPopup("❌ Wrong Safe Combination! (Hint: 3 lucky digits)");
  }
}

function useBoostInMenu() {
  if (state.boosts <= 0) {
    showCustomPopup("⚠️ No Boosts! Buy one in the Coin Shop.");
    return;
  }
  state.boosts -= 1;
  state.coins += 30;
  saveState();
  showCustomPopup("⚡ Boost Activated! +30 Coins!");
}

// ==========================================
// ENDINGS, DECK BUILDER & PROMO CODES
// ==========================================
function openEndingsModal() {
  const list = document.getElementById("endingsList");
  list.innerHTML = "";
  ENDINGS_LIST.forEach(e => {
    const unlocked = state.endings.includes(e.id);
    const box = document.createElement("div");
    box.className = "item-box";
    box.style.opacity = unlocked ? "1" : "0.52";
    box.innerHTML =
      '<div style="font-weight:800;">' + (unlocked ? "✅" : "🔒") + ' ' + e.name + '</div>' +
      '<div style="font-size:0.8rem;color:#cbd5e1;margin-top:4px;">' + e.desc + '</div>';
    list.appendChild(box);
  });
  openModal("endingsModal");
}

function openDeckModal() {
  const list = document.getElementById("deckBuilderList");
  list.innerHTML = "";
  const available = UNITS.filter(u => !u.crateOnly || state.unlockedCrateUnits.includes(u.id));
  available.forEach(u => {
    const selected = state.customDeck.includes(u.id);
    const box = document.createElement("div");
    box.className = "item-box";
    box.style.cursor = "pointer";
    box.style.borderColor = selected ? "#34d399" : "rgba(255,255,255,0.2)";
    box.innerHTML = '<b>' + u.emoji + getSecondEmoji(u) + ' ' + u.name + '</b><div style="font-size:0.75rem;color:#fde68a;">' + u.rarity + ' • ' + (selected ? "✅ In Deck" : "Tap to Add") + '</div>';
    box.onclick = () => {
      if (state.customDeck.includes(u.id)) {
        state.customDeck = state.customDeck.filter(id => id !== u.id);
      } else {
        if (state.customDeck.length >= 24) {
          showCustomPopup("⚠️ Max 24 units in Custom Deck!");
          return;
        }
        state.customDeck.push(u.id);
      }
      saveState();
      openDeckModal();
    };
    list.appendChild(box);
  });
  openModal("deckModal");
}

let usedCodes = JSON.parse(localStorage.getItem("ttd_gw_used_codes_v39") || "[]");

function redeemSecretCode() {
  const input = document.getElementById("codeInput");
  const code = input.value.trim().toUpperCase();
  input.value = "";
  if (!code) return;

  if (code === "2027") {
    if (usedCodes.includes(code)) {
      showCustomPopup("⚠️ Already redeemed 2027!");
      return;
    }
    usedCodes.push(code);
    localStorage.setItem("ttd_gw_used_codes_v39", JSON.stringify(usedCodes));
    state.coins += 202;
    launchFireworkToy("rocket");
    launchFireworkToy("sparkler");
    launchFireworkToy("confetti");
    saveState();
    showCustomPopup("🎆 HAPPY 2027! +202 Coins & Triple Firework Finale!");
  } else if (code === "NEWYEAR2027") {
    if (usedCodes.includes(code)) {
      showCustomPopup("⚠️ Already redeemed NEWYEAR2027!");
      return;
    }
    usedCodes.push(code);
    localStorage.setItem("ttd_gw_used_codes_v39", JSON.stringify(usedCodes));
    if (!state.unlockedBgs.includes("bg-newyear")) state.unlockedBgs.push("bg-newyear");
    state.activeBg = "bg-newyear";
    state.coins += 100;
    launchFireworkToy("confetti");
    saveState();
    showCustomPopup("🎆 Happy New Year 2027! +100 Coins & Midnight Background!");
  } else if (["ROBBER", "100UNITS", "TTD2026", "GEMS"].includes(code)) {
    if (usedCodes.includes(code)) {
      showCustomPopup("⚠️ You already redeemed " + code + "!");
      return;
    }
    usedCodes.push(code);
    localStorage.setItem("ttd_gw_used_codes_v39", JSON.stringify(usedCodes));
    const bonus = code === "100UNITS" ? 80 : code === "TTD2026" ? 75 : code === "ROBBER" ? 60 : 50;
    state.coins += bonus;
    saveState();
    showCustomPopup("💎 Code Redeemed! +" + bonus + " Coins!");
  } else {
    showCustomPopup("❌ Invalid Secret Code!");
  }
}

function triggerPizzaRain() {
  for (let i = 0; i < 24; i++) {
    const p = document.createElement("div");
    p.className = "pizza-drop";
    p.textContent = "🍕";
    p.style.left = Math.random() * 95 + "vw";
    p.style.animationDelay = (Math.random() * 0.8) + "s";
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 3500);
  }
}

function shuffleBoardEvent() {
  currentBoard.sort(() => Math.random() - 0.5);
  renderBoard();
  showCustomPopup("🌀 Board Scrambled!");
}

function openModal(id) { document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }

// ==========================================
// ALL-MODES ONLINE MULTIPLAYER (STRICTLY 4 NUMBERS ONLY!)
// ==========================================
function hostShortRoom() {
  if (typeof Peer === "undefined") {
    showCustomPopup("⚠️ Multiplayer library still loading—check connection and try again!");
    return;
  }
  const fourDigitCode = String(Math.floor(1000 + Math.random() * 9000));
  const banner = document.getElementById("mpRoomBanner");
  if (banner) {
    banner.classList.remove("hidden");
    banner.textContent = "Creating Room " + fourDigitCode + "...";
  }
  if (peer) {
    try { peer.destroy(); } catch (e) {}
  }
  isHostPlayer = true;
  peer = new Peer("ttd-gw-" + fourDigitCode);
  peer.on("open", () => {
    if (banner) {
      banner.textContent = "✅ Room " + fourDigitCode + " Ready! Friend joins with " + fourDigitCode + " — then pick ANY mode to start!";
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
  const code = inputEl ? inputEl.value.trim() : "";
  if (!/^\d{4}$/.test(code)) {
    showCustomPopup("⚠️ Enter a 4-digit number code (like 1234)!");
    return;
  }
  const banner = document.getElementById("mpRoomBanner");
  if (banner) {
    banner.classList.remove("hidden");
    banner.textContent = "Joining Room " + code + "...";
  }
  if (peer) {
    try { peer.destroy(); } catch (e) {}
  }
  isHostPlayer = false;
  peer = new Peer();
  peer.on("open", () => {
    conn = peer.connect("ttd-gw-" + code, { reliable: true });
    setupConnection();
  });
  peer.on("error", () => {
    if (banner) {
      banner.textContent = "⚠️ Could not join " + code + " — check the 4 numbers and try again!";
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
        ? "🌐 Friend Connected! Pick ANY game mode below to start!"
        : "🌐 Connected to Host! Waiting for Host to pick a game mode...";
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

// ==========================================
// STEALTH SCATTERED LETTER PUZZLE FOR HARIS
// ==========================================
let bdayProgress = 0;

function updateScatteredLetters() {
  for (let i = 0; i < 8; i++) {
    const btn = document.getElementById("bdayBtn" + i);
    if (!btn) continue;
    btn.classList.toggle("lit", i < bdayProgress);
  }
}

function handleBirthdayLetterTap(idx) {
  if (idx === bdayProgress) {
    bdayProgress++;
    updateScatteredLetters();
    if (bdayProgress === 8) {
      bdayProgress = 0;
      updateScatteredLetters();
      openBirthdayScreen();
    }
  } else {
    bdayProgress = idx === 0 ? 1 : 0;
    updateScatteredLetters();
  }
}

function openBirthdayScreen() {
  if (!state.harisBirthdayClaimed) {
    state.harisBirthdayClaimed = true;
    state.coins += 1000;
    state.clicks += 5000000000;
    unlockEnding("rich_1000", true);
    unlockEnding("clicker_5k", true);
    saveState();
    document.getElementById("bdayRewardStatus").textContent = "🎁 +1,000 Coins & +5,000,000,000 Clicks Added to Your Account!";
  } else {
    document.getElementById("bdayRewardStatus").textContent = "🎂 Happy Birthday Haris! (Birthday Gift Already Claimed!)";
  }

  document.getElementById("menuScreen").classList.remove("active");
  document.getElementById("gameScreen").classList.remove("active");
  document.getElementById("clickerScreen").classList.remove("active");
  document.getElementById("impossibleBlankScreen").classList.remove("active");
  document.getElementById("birthdayScreen").classList.add("active");

  launchFireworkToy("confetti");
  launchFireworkToy("sparkler");
}

function closeBirthdayScreen() {
  document.getElementById("birthdayScreen").classList.remove("active");
  document.getElementById("menuScreen").classList.add("active");
  updateHud();
}

updateScatteredLetters();
updateHud();
