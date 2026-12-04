const grid = document.getElementById("calendar-grid");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalDate = document.getElementById("modal-date");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const toast = document.getElementById("toast");

const params = new URLSearchParams(window.location.search);
const simulatedDay = Number(params.get("den"));
const isTestAll = params.has("test");

let activeSlot = null;
let isAnimating = false;

// Paleta 4 barev
const C = {
  R: "#AB2019", // červená
  D: "#2C2E19", // tmavě zelená
  G: "#4C6624", // lesní zelená
  T: "#AE9998"  // teplá šedobéžová
};

// Pixelové pletené vzory ('.' = pozadí, '1' = 1. barva vzoru, '2' = 2. barva vzoru)
const KNIT_PATTERNS = {
  trees: [
    "1...1...1...1...",
    ".1.1.1.1.1.1.1.1",
    "..1...1...1...1.",
    "................",
    ".2.2.2.2.2.2.2.2",
    "................",
    "....1.......1...",
    "...111.....111..",
    "....1.......1...",
    "...111.....111..",
    "..11111...11111.",
    "...111.....111..",
    "..11111...11111.",
    ".1111111.1111111",
    "....2.......2...",
    "....2.......2...",
    "................",
    "2.2.2.2.2.2.2.2.",
    "................",
    "..1...1...1...1.",
    ".1.1.1.1.1.1.1.1",
    "1...1...1...1..."
  ],
  snowflakes: [
    "1...1...1...1...",
    ".1.1.1.1.1.1.1.1",
    "..1...1...1...1.",
    "................",
    "....2...........",
    "..2.2.2.....1...",
    "...222.....111..",
    ".2221222..11211.",
    "...222.....111..",
    "..2.2.2.....1...",
    "....2...........",
    "................",
    "2.2.2.2.2.2.2.2.",
    ".2.2.2.2.2.2.2.2",
    "................",
    "..1...1...1...1.",
    ".1.1.1.1.1.1.1.1",
    "1...1...1...1..."
  ],
  hearts: [
    "2.2.2.2.2.2.2.2.",
    "................",
    "..1...1...1...1.",
    ".1.1.1.1.1.1.1.1",
    "1...1...1...1...",
    "................",
    "..11.11.....2...",
    ".1111111...2.2..",
    ".1111111..2.1.2.",
    "..11111....2.2..",
    "...111......2...",
    "....1...........",
    "................",
    "1...1...1...1...",
    ".1.1.1.1.1.1.1.1",
    "..1...1...1...1.",
    "................",
    ".2.2.2.2.2.2.2.2"
  ],
  reindeer: [
    "222222222222222222",
    "..................",
    "1.1.1.1.1.1.1.1.1.",
    "..................",
    "..2.......1.1.....",
    ".222.......1.1....",
    "..2.......11111...",
    "..........111.....",
    "...1.....111......",
    "....1111111.......",
    "....1111111.......",
    "....111111........",
    "....1....1........",
    "...1......1.......",
    "...1......1.......",
    "..................",
    ".2.2.2.2.2.2.2.2.2",
    "2.2.2.2.2.2.2.2.2.",
    "..................",
    "111111111111111111",
    "..................",
    ".1.1.1.1.1.1.1.1.1"
  ],
  zigzags: [
    "1.......1.......",
    ".1.....1.1.....1",
    "..1...1...1...1.",
    "...1.1.....1.1..",
    "....1.......1...",
    "................",
    "2.2.2.2.2.2.2.2.",
    "................",
    "....2.......2...",
    "...212.....212..",
    "..21112...21112.",
    "...212.....212..",
    "....2.......2...",
    "................",
    ".1.1.1.1.1.1.1.1",
    "................"
  ],
  diamonds: [
    "....1.......2...",
    "...1.1.....2.2..",
    "..1.2.1...2.1.2.",
    ".1.222.1.2.111.2",
    "1.22122.2.11211.",
    ".1.222.1.2.111.2",
    "..1.2.1...2.1.2.",
    "...1.1.....2.2..",
    "....1.......2...",
    "................",
    "2.1.2.1.2.1.2.1.",
    ".1.2.1.2.1.2.1.2",
    "................",
    "11..22..11..22..",
    "................",
    ".2.2.2.2.2.2.2.2"
  ]
};

// Kontrastní rozložení vzorů a barev v 5x8 mřížce
const TILE_STYLES = {
  1:  { pattern: "snowflakes", bg: C.D, fg1: C.T, fg2: C.R },
  2:  { pattern: "trees",      bg: C.R, fg1: C.T, fg2: C.D },
  3:  { pattern: "reindeer",   bg: C.T, fg1: C.D, fg2: C.R },
  4:  { pattern: "hearts",     bg: C.G, fg1: C.T, fg2: C.D },
  5:  { pattern: "zigzags",    bg: C.G, fg1: C.T, fg2: C.D },
  6:  { pattern: "diamonds",   bg: C.D, fg1: C.T, fg2: C.G },
  7:  { pattern: "trees",      bg: C.R, fg1: C.T, fg2: C.D },
  8:  { pattern: "hearts",     bg: C.T, fg1: C.R, fg2: C.D },
  9:  { pattern: "snowflakes", bg: C.R, fg1: C.T, fg2: C.D },
  10: { pattern: "zigzags",    bg: C.G, fg1: C.T, fg2: C.R },
  11: { pattern: "trees",      bg: C.D, fg1: C.T, fg2: C.G },
  12: { pattern: "diamonds",   bg: C.T, fg1: C.G, fg2: C.D },
  13: { pattern: "reindeer",   bg: C.R, fg1: C.T, fg2: C.D },
  14: { pattern: "snowflakes", bg: C.D, fg1: C.T, fg2: C.R },
  15: { pattern: "hearts",     bg: C.G, fg1: C.T, fg2: C.D },
  16: { pattern: "zigzags",    bg: C.T, fg1: C.D, fg2: C.R },
  17: { pattern: "diamonds",   bg: C.G, fg1: C.T, fg2: C.R },
  18: { pattern: "snowflakes", bg: C.R, fg1: C.T, fg2: C.D },
  19: { pattern: "trees",      bg: C.D, fg1: C.T, fg2: C.R },
  20: { pattern: "hearts",     bg: C.R, fg1: C.T, fg2: C.D },
  21: { pattern: "zigzags",    bg: C.T, fg1: C.G, fg2: C.D },
  22: { pattern: "diamonds",   bg: C.R, fg1: C.T, fg2: C.G },
  23: { pattern: "snowflakes", bg: C.D, fg1: C.T, fg2: C.G },
  24: { pattern: "reindeer",   bg: C.G, fg1: C.T, fg2: C.R }
};

function createKnitSvg(day, style) {
  const ns = "http://www.w3.org/2000/svg";
  const rows = KNIT_PATTERNS[style.pattern];
  const stitch = window.innerWidth <= 560 ? 2 : 3;
  const width = rows[0].length * stitch;
  const height = rows.length * stitch;
  const patternId = `knit-${day}`;

  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "door-pattern");
  svg.setAttribute("aria-hidden", "true");

  const defs = document.createElementNS(ns, "defs");
  const pattern = document.createElementNS(ns, "pattern");
  pattern.setAttribute("id", patternId);
  pattern.setAttribute("width", width);
  pattern.setAttribute("height", height);
  pattern.setAttribute("patternUnits", "userSpaceOnUse");

  const bgRect = document.createElementNS(ns, "rect");
  bgRect.setAttribute("width", width);
  bgRect.setAttribute("height", height);
  bgRect.setAttribute("fill", style.bg);
  pattern.appendChild(bgRect);

  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === "1" || ch === "2") {
        const px = document.createElementNS(ns, "rect");
        px.setAttribute("x", x * stitch);
        px.setAttribute("y", y * stitch);
        px.setAttribute("width", stitch);
        px.setAttribute("height", stitch);
        px.setAttribute("fill", ch === "1" ? style.fg1 : style.fg2);
        px.setAttribute("shape-rendering", "crispEdges");
        pattern.appendChild(px);
      }
    }
  });

  defs.appendChild(pattern);
  svg.appendChild(defs);

  const fillRect = document.createElementNS(ns, "rect");
  fillRect.setAttribute("width", "100%");
  fillRect.setAttribute("height", "100%");
  fillRect.setAttribute("fill", `url(#${patternId})`);
  svg.appendChild(fillRect);

  return svg;
}

function getDayState(day) {
  if (simulatedDay >= 1 && simulatedDay <= 24) {
    if (day < simulatedDay) return "past";
    if (day === simulatedDay) return "today";
    return "locked";
  }

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 11 = prosinec
  const date = now.getDate();

  if (year > 2026) return "past";
  if (year < 2026 || month < 11) return "locked";
  if (day < date) return "past";
  if (day === date) return "today";
  return "locked";
}

let toastTimeout;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("visible"), 2600);
}

function openModal(item) {
  modalImg.src = item.image;
  modalImg.alt = item.title;
  modalDate.textContent = `${item.day}. prosince`;
  modalTitle.textContent = item.title;
  modalText.textContent = item.text;
  modal.classList.remove("hidden");
  requestAnimationFrame(() => modal.classList.add("visible"));
}

function closeModal() {
  modal.classList.remove("visible");
  setTimeout(() => {
    modal.classList.add("hidden");
    if (activeSlot) {
      activeSlot.classList.remove("is-opening");
      activeSlot = null;
    }
    isAnimating = false;
  }, 240);
}

function renderCalendar() {
  calendarData.forEach((item) => {
    const state = getDayState(item.day);
    const unlocked = state !== "locked" || isTestAll;
    const style = TILE_STYLES[item.day];

    const slot = document.createElement("div");
    slot.className = `door-slot day-${item.day} is-${state}`;

    const inside = document.createElement("div");
    inside.className = "door-inside";
    if (unlocked) {
      const thumb = document.createElement("img");
      thumb.src = item.image;
      thumb.alt = item.title;
      thumb.onerror = () => { thumb.style.display = "none"; };
      inside.appendChild(thumb);
    }

    const front = document.createElement("button");
    front.className = "door-front";
    front.type = "button";
    front.appendChild(createKnitSvg(item.day, style));

    const badge = document.createElement("span");
    badge.className = "door-badge";

    const num = document.createElement("span");
    num.className = "door-number";
    num.textContent = item.day;
    badge.appendChild(num);

    if (state === "today") {
      const label = document.createElement("span");
      label.className = "door-label";
      label.textContent = "otevřít";
      badge.appendChild(label);
    }

    front.appendChild(badge);

    front.addEventListener("click", () => {
      if (isAnimating) return;

      if (!unlocked) {
        slot.classList.remove("shake");
        void slot.offsetWidth;
        slot.classList.add("shake");
        showToast(`Okénko se odemkne až ${item.day}. prosince.`);
        return;
      }

      isAnimating = true;
      activeSlot = slot;

      const preload = new Image();
      preload.src = item.image;

      requestAnimationFrame(() => {
        slot.classList.add("is-opening");
        setTimeout(() => {
          openModal(item);
        }, 520);
      });
    });

    slot.appendChild(inside);
    slot.appendChild(front);
    grid.appendChild(slot);
  });
}

document.getElementById("modal-close").addEventListener("click", closeModal);
document.getElementById("modal-backdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
});

renderCalendar();