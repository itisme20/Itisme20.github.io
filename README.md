# Itisme20.github.io
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Ultimate TTD Guess Who!</title>
<style>
  * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
  body { margin: 0; background: #0f172a; color: #f8fafc; padding: 16px; text-align: center; }
  h1 { margin: 0 0 8px; font-size: 1.5rem; color: #38bdf8; }
  .top-bar { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; align-items: center; margin-bottom: 14px; }
  .pill { background: #1e293b; border: 1px solid #334155; padding: 8px 14px; border-radius: 999px; font-weight: 600; }
  .toggle-guess { background: #2563eb; color: white; border: none; padding: 9px 16px; border-radius: 999px; font-weight: 700; cursor: pointer; }
  .toggle-guess.active { background: #dc2626; animation: pulse 1s infinite; }
  @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.04); } }
  .banner { min-height: 28px; margin-bottom: 10px; font-weight: 700; color: #facc15; font-size: 1.1rem; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 10px; max-width: 860px; margin: 0 auto; }
  .card { background: #1e293b; border: 2px solid #38bdf8; border-radius: 12px; padding: 12px 8px; cursor: pointer; user-select: none; transition: 0.15s; }
  .card:hover { transform: translateY(-2px); }
  .card.eliminated { opacity: 0.25; border-color: #475569; text-decoration: line-through; transform: scale(0.96); }
  .emoji { font-size: 2rem; display: block; margin-bottom: 6px; }
  .name { font-size: 0.85rem; font-weight: 700; line-height: 1.2; }
  .tag { display: inline-block; margin-top: 5px; font-size: 0.7rem; padding: 2px 6px; border-radius: 6px; background: #0f172a; color: #94a3b8; }
</style>
</head>
<body>
  <h1>🚽 Ultimate TTD Guess Who!</h1>
  <div class="top-bar">
    <div class="pill" id="mySecret">Your Secret Unit: ...</div>
    <button class="toggle-guess" id="guessBtn">Mode: Eliminate Cards</button>
    <div class="pill" id="score">Wins: 0</div>
  </div>
  <div class="banner" id="banner">Tap any card to cross it off. Switch mode when ready to guess!</div>
  <div class="grid" id="grid"></div>

<script>
const UNITS = [
  { name: "Titan Santa TV Man", type: "TV • Titan • Money", icon: "🎅📺" },
  { name: "Titan Clockman", type: "Clock • Titan", icon: "⏰🤖" },
  { name: "Titan Speakerman", type: "Speaker • Titan", icon: "🔊🤖" },
  { name: "Titan Cameraman", type: "Camera • Titan", icon: "📷🤖" },
  { name: "Sinister Titan TV Man", type: "TV • Titan", icon: "😈📺" },
  { name: "Upgraded Titan Cinemaman", type: "TV • Titan", icon: "🎬🤖" },
  { name: "Glitch Cameraman", type: "Camera • Mythic", icon: "⚡📷" },
  { name: "Ghost Cameraman", type: "Camera • Spooky", icon: "👻📷" },
  { name: "Chef TV Man", type: "TV • Cooking", icon: "👨‍🍳📺" },
  { name: "Green Laser Cameraman", type: "Camera • Laser", icon: "🔫📷" },
  { name: "Scientist Cameraman", type: "Camera • Money", icon: "🧪📷" },
  { name: "Santa TV Man", type: "TV • Money", icon: "🎄📺" },
  { name: "DJ Speakerman", type: "Speaker • Boost", icon: "🎧🔊" },
  { name: "Dark Speakerman", type: "Speaker • Melee", icon: "🗡️🔊" },
  { name: "Spider TV", type: "TV • Mech", icon: "🕷️📺" },
  { name: "Mace Cameraman", type: "Camera • Melee", icon: "🔨📷" },
  { name: "Jetpack Cameraman", type: "Camera • Flying", icon: "🚀📷" },
  { name: "Corrupted Cameraman", type: "Camera • Rare", icon: "🟣📷" },
  { name: "Leprechaun Cameraman", type: "Camera • Event", icon: "🍀📷" },
  { name: "Medic Cameraman", type: "Camera • Support", icon: "🩺📷" },
  { name: "Katana Speakerman", type: "Speaker • Melee", icon: "⚔️🔊" },
  { name: "Large Speakerman", type: "Speaker • Large", icon: "📢🤖" },
  { name: "Ninja Cameraman", type: "Camera • Stealth", icon: "🥷📷" },
  { name: "Hyper Titan Speakerman", type: "Speaker • Ultimate", icon: "🔥🔊" }
];

let myUnit, enemyUnit, guessMode = false, wins = 0, locked = false;
const grid = document.getElementById("grid");
const banner = document.getElementById("banner");
const guessBtn = document.getElementById("guessBtn");

guessBtn.onclick = () => {
  if (locked) return;
  guessMode = !guessMode;
  guessBtn.textContent = guessMode ? "🎯 TAP CARD TO FINAL GUESS!" : "Mode: Eliminate Cards";
  guessBtn.classList.toggle("active", guessMode);
};

function startRound() {
  locked = false;
  guessMode = false;
  guessBtn.textContent = "Mode: Eliminate Cards";
  guessBtn.classList.remove("active");
  myUnit = UNITS[Math.floor(Math.random() * UNITS.length)];
  enemyUnit = UNITS[Math.floor(Math.random() * UNITS.length)];
  document.getElementById("mySecret").textContent = `Your Secret: ${myUnit.icon} ${myUnit.name}`;
  banner.textContent = "New round started! Tap cards to cross them off.";
  grid.innerHTML = "";
  UNITS.forEach(u => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<span class="emoji">${u.icon}</span><div class="name">${u.name}</div><span class="tag">${u.type}</span>`;
    div.onclick = () => {
      if (locked) return;
      if (!guessMode) {
        div.classList.toggle("eliminated");
      } else {
        locked = true;
        if (u.name === enemyUnit.name) {
          wins++;
          document.getElementById("score").textContent = `Wins: ${wins}`;
          banner.textContent = `🎉 YOU WIN! Opponent had ${enemyUnit.name}. Auto-resetting in 4s...`;
        } else {
          banner.textContent = `❌ Wrong! Opponent had ${enemyUnit.name}. Auto-resetting in 4s...`;
        }
        setTimeout(startRound, 4000);
      }
    };
    grid.appendChild(div);
  });
}

startRound();
</script>
</body>
</html>
