<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Ultimate TTD Guess Who!</title>
<script src="https://unpkg.com"></script>
<style>
  * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
  body { margin: 0; background: #0f172a; color: #f8fafc; padding: 16px; text-align: center; }
  h1 { margin: 0 0 10px; font-size: 1.5rem; color: #38bdf8; }
  .lobby, .top-bar { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; align-items: center; margin-bottom: 14px; }
  .pill { background: #1e293b; border: 1px solid #334155; padding: 8px 14px; border-radius: 999px; font-weight: 600; }
  input { background: #1e293b; border: 1px solid #38bdf8; color: white; padding: 9px 14px; border-radius: 999px; font-weight: 700; text-transform: uppercase; width: 135px; text-align: center; }
  button { background: #2563eb; color: white; border: none; padding: 9px 16px; border-radius: 999px; font-weight: 700; cursor: pointer; }
  button.green { background: #16a34a; }
  button.purple { background: #7c3aed; }
  button.active { background: #dc2626; animation: pulse 1s infinite; }
  @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.04); } }
  .banner { min-height: 28px; margin-bottom: 12px; font-weight: 700; color: #facc15; font-size: 1.05rem; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 10px; max-width: 860px; margin: 0 auto; }
  .card { background: #1e293b; border: 2px solid #38bdf8; border-radius: 12px; padding: 12px 8px; cursor: pointer; user-select: none; transition: 0.15s; }
  .card.eliminated { opacity: 0.25; border-color: #475569; text-decoration: line-through; transform: scale(0.96); }
  .emoji { font-size: 2rem; display: block; margin-bottom: 6px; }
  .name { font-size: 0.85rem; font-weight: 700; line-height: 1.2; }
  .tag { display: inline-block; margin-top: 5px; font-size: 0.7rem; padding: 2px 6px; border-radius: 6px; background: #0f172a; color: #94a3b8; }
</style>
</head>
<body>
  <h1>🚽 Ultimate TTD Guess Who!</h1>

  <div class="lobby" id="lobby">
    <button class="purple" id="localBtn">Play Solo / In-Person</button>
    <button class="green" id="hostBtn">Create Online Room</button>
    <input id="codeInput" maxlength="4" placeholder="ROOM CODE" />
    <button id="joinBtn">Join Room</button>
  </div>

  <div class="top-bar" id="gameBar" style="display:none;">
    <div class="pill" id="roomDisplay">Mode: Solo</div>
    <div class="pill" id="mySecret">Your Secret: ...</div>
    <button id="guessBtn">Mode: Eliminate Cards</button>
    <button id="resetBtn">New Round</button>
  </div>

  <div class="banner" id="banner">Pick a mode above to load the 24 units!</div>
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

let peer, conn, myUnit, friendUnit, isOnline = false, guessMode = false, locked = false;
const banner = document.getElementById("banner");
const guessBtn = document.getElementById("guessBtn");

function makeCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

document.getElementById("localBtn").onclick = () => {
  isOnline = false;
  document.getElementById("lobby").style.display = "none";
  document.getElementById("gameBar").style.display = "flex";
  document.getElementById("roomDisplay").textContent = "Mode: Solo / Local";
  startRound();
};

function setupConnection(connection, code) {
  conn = connection;
  isOnline = true;
  document.getElementById("lobby").style.display = "none";
  document.getElementById("gameBar").style.display = "flex";
  document.getElementById("roomDisplay").textContent = "Room: " + code;

  conn.on("open", () => startRound());
  if (conn.open) startRound();

  conn.on("data", data => {
    if (data.type === "SECRET") {
      friendUnit = data.unit;
      banner.textContent = "Connected! Ask questions and tap cards to eliminate them.";
    } else if (data.type === "RESULT") {
      locked = true;
      banner.textContent = data.text + " Auto-resetting in 4s...";
      setTimeout(startRound, 4000);
    }
  });
}

document.getElementById("hostBtn").onclick = () => {
  if (typeof Peer === "undefined") {
    banner.textContent = "Online script blocked—tap Play Solo / In-Person instead!";
    return;
  }
  const code = makeCode();
  peer = new Peer("ttd-gw-" + code);
  banner.textContent = `Room Code: ${code} — waiting for your friend to join...`;
  peer.on("connection", connection => setupConnection(connection, code));
  peer.on("error", err => { banner.textContent = "Room error: " + err.type + ". Try again!"; });
};

document.getElementById("joinBtn").onclick = () => {
  const code = document.getElementById("codeInput").value.trim().toUpperCase();
  if (code.length < 4) { banner.textContent = "Enter the 4-letter Room Code first!"; return; }
  if (typeof Peer === "undefined") {
    banner.textContent = "Online script blocked—tap Play Solo / In-Person instead!";
    return;
  }
  peer = new Peer();
  banner.textContent = `Connecting to room ${code}...`;
  peer.on("open", () => {
    const connection = peer.connect("ttd-gw-" + code);
    setupConnection(connection, code);
  });
  peer.on("error", err => { banner.textContent = "Could not find room " + code + ". Check the code!"; });
};

guessBtn.onclick = () => {
  if (locked) return;
  guessMode = !guessMode;
  guessBtn.textContent = guessMode ? "🎯 TAP CARD TO FINAL GUESS!" : "Mode: Eliminate Cards";
  guessBtn.classList.toggle("active", guessMode);
};

document.getElementById("resetBtn").onclick = () => startRound();

function startRound() {
  locked = false;
  guessMode = false;
  guessBtn.textContent = "Mode: Eliminate Cards";
  guessBtn.classList.remove("active");
  myUnit = UNITS[Math.floor(Math.random() * UNITS.length)];
  document.getElementById("mySecret").textContent = `Your Secret: ${myUnit.icon} ${myUnit.name}`;

  if (isOnline) {
    banner.textContent = "Syncing secret units with friend...";
    if (conn && conn.open) conn.send({ type: "SECRET", unit: myUnit });
  } else {
    friendUnit = UNITS[Math.floor(Math.random() * UNITS.length)];
    banner.textContent = "Tap any card to cross it off. Switch mode when ready to guess!";
  }

  const grid = document.getElementById("grid");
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
        if (isOnline && !friendUnit) {
          banner.textContent = "Still waiting for your friend's unit to sync!";
          return;
        }
        locked = true;
        const won = u.name === friendUnit.name;
        const msg = won
          ? `🎉 Guessed ${u.name} — CORRECT!`
          : `❌ Guessed ${u.name}, but secret unit was ${friendUnit.name}!`;
        banner.textContent = msg + " Auto-resetting in 4s...";
        if (isOnline && conn && conn.open) conn.send({ type: "RESULT", text: msg });
        setTimeout(startRound, 4000);
      }
    };
    grid.appendChild(div);
  });
}
</script>
</body>
</html>
