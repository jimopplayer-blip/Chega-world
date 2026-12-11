// =========================================================
// EDIT ELO SCORES HERE (Everyone starts at 0)
// =========================================================
const eloPlayers = [
  { name: "Ai nafis", elo: 0, pink: false },
  { name: "Anika", elo: 0, pink: false },
  { name: "Aqua", elo: 0, pink: false },
  { name: "Brute Bob", elo: 0, pink: false },
  { name: "Huzz puller", elo: 0, pink: false },
  { name: "MR: I don't wanna be online", elo: 0, pink: true },
  { name: "Mr.Zoro", elo: 0, pink: false },
  { name: "Shaim", elo: 0, pink: false },
  { name: "Tansu's Good Boy", elo: 0, pink: false },
  { name: "Tyrant", elo: 0, pink: false }
];

const CHOOSE_GAME_MIN_ELO = 300; // Must have strictly MORE than 300 Elo

// =========================================================
// ROBLOX GAME POOL (1,000+ generated titles)
// =========================================================
const baseRobloxGames = [
  "Fisch", "Murder Mystery 2", "Evade", "Murderers vs Sheriffs Duels",
  "Realistic Street Soccer", "Blox Fruits", "Pet Simulator 99", "Rivals",
  "BedWars", "Doors", "99 Nights in the Forest", "Sol's RNG",
  "Da Hood", "Arsenal", "Phantom Forces", "Tower of Hell",
  "Adopt Me!", "Brookhaven RP", "Royale High", "MeepCity",
  "Slap Battles", "Blade Ball", "Anime Defenders", "Jujutsu Shenanigans",
  "The Strongest Battlegrounds", "Mic Up", "PLS DONATE", "Build A Boat For Treasure",
  "Natural Disaster Survival", "Work at a Pizza Place", "Jailbreak", "Mad City",
  "Piggy", "Rainbow Friends", "Zombie Attack", "Dungeon Quest",
  "Bee Swarm Simulator", "Shindo Life", "King Legacy", "Grand Piece Online",
  "All Star Tower Defense", "Anime Vanguard", "Flee the Facility", "Epic Minigames",
  "Speed Run 4", "Ragdoll Engine", "Sword Fight on the Heights", "Combat Warriors",
  "Item Asylum", "Untitled Boxing Game", "Blue Lock: Rivals", "Volleyball Legends",
  "Basketball Legends", "Football Fusion 2", "Hoop Simulator", "Tennis Zero",
  "Dead Rails", "Forsaken", "Grace", "Pressure", "3008",
  "nico's nextbots", "Frontlines", "Bad Business", "Strucid", "Big Paintball 2",
  "Vehicle Legends", "Car Crushers 2", "Driving Empire", "Greenville", "Emergency Response: Liberty County",
  "Royale Seas", "Fruit Battlegrounds", "Type Soul", "Project Slayers", "Demonfall",
  "A Universal Time", "Your Bizarre Adventure", "Deepwoken", "Arcane Odyssey", "Pilgrammed",
  "Mining Simulator 2", "Bubble Gum Simulator", "Clicker Simulator", "Tapping Legends X", "Arm Wrestle Simulator",
  "Anime Fighters Simulator", "Anime Dimensions Simulator", "Shinobi Life 2", "Ninja Legends", "Legends Of Speed",
  "Super Golf!", "Club Iris", "Berry Avenue RP", "Livetopia", "Castaway",
  "Survive the Killer!", "Break In 2", "Camping", "Flicker", "Lumber Tycoon 2",
  "Retail Tycoon 2", "Theme Park Tycoon 2", "Restaurant Tycoon 2", "Miner's Haven", "Bee Boi",
  "bloxburg", "Hide and Seek Extreme", "The Mimic", "Doors Floor 2", "Apeirophobia",
  "nicos nextbots", "Evade Classic", "Zombie Uprising", "Apocalypse Rising 2", "Entry Point",
  "Notoriety", "Blackhawk Rescue Mission 5", "Centaura", "Guts & Blackpowder", "Trenches",
  "Doodle World", "Loomian Legacy", "Creatures of Sonaria", "Dragon Adventures", "Horse Life",
  "Dress to Impress", "Super Striker League", "Goal Kick Simulator", "Super League Soccer", "Azure Latch"
];

const robloxModes = [
  "1v1", "Ranked", "Hardcore", "Speedrun", "Arena",
  "Duel", "Survival", "Chaos", "Pro Lobby", "Sudden Death"
];

function buildRobloxGamePool() {
  const pool = [...baseRobloxGames];
  let idx = 1;
  while (pool.length < 1000) {
    const game = baseRobloxGames[idx % baseRobloxGames.length];
    const mode = robloxModes[idx % robloxModes.length];
    const variant = `${game} — ${mode} #${idx}`;
    if (!pool.includes(variant)) {
      pool.push(variant);
    }
    idx++;
  }
  return pool;
}

const robloxGamePool = buildRobloxGamePool();

let battleState = {
  mode: "random", // "random" or "choose"
  selectedGame: null
};

function getPlayerElo(nameInput) {
  const cleaned = (nameInput || "").trim().toLowerCase();
  if (!cleaned) return null;
  const found = eloPlayers.find(p => p.name.toLowerCase() === cleaned);
  return found ? found.elo : 0;
}

function renderLeaderboard() {
  const listEl = document.getElementById("elo-leaderboard");
  if (!listEl) return;

  const sorted = [...eloPlayers].sort((a, b) => b.elo - a.elo);
  listEl.innerHTML = "";

  sorted.forEach((player, index) => {
    const li = document.createElement("li");
    li.className = "elo-row";

    const left = document.createElement("div");
    left.className = "elo-left";

    const rank = document.createElement("span");
    rank.className = "elo-rank";
    rank.textContent = `#${index + 1}`;

    const name = document.createElement("span");
    name.className = player.pink ? "elo-name pink-name" : "elo-name";
    name.textContent = player.name;

    const score = document.createElement("span");
    score.className = "elo-score";
    score.textContent = `${player.elo} Elo`;

    left.appendChild(rank);
    left.appendChild(name);
    li.appendChild(left);
    li.appendChild(score);
    listEl.appendChild(li);
  });
}

function populatePlayerDatalist() {
  const datalist = document.getElementById("elo-names-datalist");
  if (!datalist) return;
  datalist.innerHTML = "";
  eloPlayers.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p.name;
    datalist.appendChild(opt);
  });
}

function populateGameSelect(filterText = "") {
  const select = document.getElementById("game-select-dropdown");
  const countSpan = document.getElementById("game-pool-count");
  if (!select) return;

  const query = filterText.trim().toLowerCase();
  const filtered = query
    ? robloxGamePool.filter(g => g.toLowerCase().includes(query))
    : robloxGamePool;

  if (countSpan) {
    countSpan.textContent = String(filtered.length);
  }

  select.innerHTML = "";
  const listToShow = filtered.slice(0, 250);
  listToShow.forEach(game => {
    const option = document.createElement("option");
    option.value = game;
    option.textContent = game;
    select.appendChild(option);
  });

  if (listToShow.length === 0) {
    const emptyOpt = document.createElement("option");
    emptyOpt.value = "";
    emptyOpt.textContent = "No matching Roblox game";
    select.appendChild(emptyOpt);
  }
}

function updateBattleUI() {
  const f1Input = document.getElementById("fighter-one");
  const f2Input = document.getElementById("fighter-two");
  const f1Name = (f1Input?.value || "").trim() || "Who 1";
  const f2Name = (f2Input?.value || "").trim() || "Who 2";

  const challengerElo = getPlayerElo(f1Input?.value || "");
  const canChooseGame = challengerElo !== null && challengerElo > CHOOSE_GAME_MIN_ELO;

  const labelEl = document.getElementById("current-mode-label");
  const randomPanel = document.getElementById("random-game-panel");
  const choosePanel = document.getElementById("choose-game-panel");
  const gateBox = document.getElementById("elo-gate-status");
  const chooseControls = document.getElementById("choose-game-controls");
  const pickedDisplay = document.getElementById("picked-game-display");
  const summaryEl = document.getElementById("match-summary-text");

  if (labelEl) {
    labelEl.textContent = battleState.mode === "random" ? "1. Random" : "2. Choose game";
  }

  document.querySelectorAll(".mode-option").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-mode") === battleState.mode);
  });

  if (battleState.mode === "random") {
    randomPanel?.classList.remove("hidden");
    choosePanel?.classList.add("hidden");
  } else {
    randomPanel?.classList.add("hidden");
    choosePanel?.classList.remove("hidden");

    if (canChooseGame) {
      gateBox?.classList.remove("locked");
      gateBox?.classList.add("unlocked");
      if (gateBox) {
        gateBox.textContent = `Unlocked: ${f1Name} has ${challengerElo} Elo (> ${CHOOSE_GAME_MIN_ELO} Elo).`;
      }
      chooseControls?.classList.remove("hidden");
    } else {
      gateBox?.classList.remove("unlocked");
      gateBox?.classList.add("locked");
      const eloText = challengerElo === null ? "no player selected" : `${challengerElo} Elo`;
      if (gateBox) {
        gateBox.textContent = `Locked: Need MORE than ${CHOOSE_GAME_MIN_ELO} Elo to choose a game (${f1Name}: ${eloText}). Switch to 1. Random or raise Elo.`;
      }
      chooseControls?.classList.add("hidden");
    }
  }

  if (pickedDisplay) {
    pickedDisplay.textContent = battleState.selectedGame || "Click Randomize to pick a game";
  }

  if (summaryEl) {
    const gameLine = battleState.selectedGame || "Not picked yet";
    const modeText = battleState.mode === "random" ? "Random" : "Chosen (>300 Elo)";
    summaryEl.textContent =
      `1v1: ${f1Name} vs ${f2Name}\n` +
      `Challenger Elo: ${challengerElo === null ? "N/A" : challengerElo}\n` +
      `Mode: ${modeText}\n` +
      `Game: ${gameLine}`;
  }
}

function toggleModeDropdown(forceState) {
  const dropdown = document.getElementById("mode-dropdown");
  const arrow = document.getElementById("caret-arrow");
  if (!dropdown) return;
  const shouldOpen = typeof forceState === "boolean" ? forceState : !dropdown.classList.contains("open");
  dropdown.classList.toggle("open", shouldOpen);
  arrow?.classList.toggle("rotated", shouldOpen);
}

function initEloBattle() {
  populatePlayerDatalist();
  populateGameSelect();

  const caretBtn = document.getElementById("mode-caret-btn");
  caretBtn?.addEventListener("click", () => toggleModeDropdown());

  document.querySelectorAll(".mode-option").forEach(optionBtn => {
    optionBtn.addEventListener("click", () => {
      battleState.mode = optionBtn.getAttribute("data-mode") || "random";
      toggleModeDropdown(false);
      updateBattleUI();
    });
  });

  document.getElementById("randomize-game-btn")?.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * robloxGamePool.length);
    battleState.selectedGame = robloxGamePool[randomIndex];
    updateBattleUI();
  });

  document.getElementById("game-search-input")?.addEventListener("input", (e) => {
    populateGameSelect(e.target.value);
  });

  document.getElementById("confirm-chosen-game-btn")?.addEventListener("click", () => {
    const f1Input = document.getElementById("fighter-one");
    const challengerElo = getPlayerElo(f1Input?.value || "");
    if (challengerElo === null || challengerElo <= CHOOSE_GAME_MIN_ELO) {
      updateBattleUI();
      return;
    }
    const select = document.getElementById("game-select-dropdown");
    if (select && select.value) {
      battleState.selectedGame = select.value;
      updateBattleUI();
    }
  });

  document.getElementById("fighter-one")?.addEventListener("input", updateBattleUI);
  document.getElementById("fighter-two")?.addEventListener("input", updateBattleUI);

  document.getElementById("copy-match-btn")?.addEventListener("click", async () => {
    const summaryEl = document.getElementById("match-summary-text");
    const btn = document.getElementById("copy-match-btn");
    if (!summaryEl) return;
    try {
      await navigator.clipboard.writeText(summaryEl.textContent || "");
      if (btn) {
        const old = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = old; }, 1400);
      }
    } catch {
      // Fallback if clipboard permission is blocked
    }
  });

  updateBattleUI();
}

function toggleMenu(open) {
  const overlay = document.getElementById('menuOverlay');
  if (!overlay) return;
  if (open) {
    overlay.classList.add('open');
  } else {
    overlay.classList.remove('open');
  }
}

function navigateTo(pageId) {
  if (pageId.startsWith('http://') || pageId.startsWith('https://')) {
    window.open(pageId, '_blank');
    return;
  }

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const targetPage = document.getElementById('page-' + pageId);
  if (targetPage) {
    targetPage.classList.add('active');
  }

  document.querySelectorAll('.menu-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-page') === pageId);
  });

  if (pageId === 'elo') {
    renderLeaderboard();
  } else if (pageId === 'battle') {
    updateBattleUI();
  }

  toggleMenu(false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

const blueText = document.getElementById('blue-redirect-text');
if (blueText) {
  blueText.addEventListener('click', () => {
    const destination = blueText.getAttribute('data-target');
    navigateTo(destination);
  });
}

renderLeaderboard();
initEloBattle();