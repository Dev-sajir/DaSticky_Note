/**
 * DaSticky Note  v3
 * Track your Feature. Track your Plan. Track your Goal. Become Successful.
 * All 9 feedback fixes applied from scratch.
 */
"use strict";

// ─────────────────────────────────────────
//  CONSTANTS
// ─────────────────────────────────────────

const PARENT_COLORS = [
  { name: "Yellow", hex: "#ffd966" },
  { name: "Pink", hex: "#f8b4b4" },
  { name: "Mint", hex: "#b2e0c0" },
  { name: "Sky", hex: "#b0d4f5" },
  { name: "Lavender", hex: "#d8baff" },
  { name: "Peach", hex: "#ffc98a" },
  { name: "Seafoam", hex: "#b8ece4" },
  { name: "Apricot", hex: "#f4c8a0" },
];

// FIX 9: 8 preset sub-note colors, cycled automatically on new note
const SUB_COLORS = [
  "#fff9c4",
  "#ffd6d6",
  "#d4f1d4",
  "#d6eaff",
  "#ead6ff",
  "#ffe0c4",
  "#d6f5f5",
  "#ffecd6",
];

const CAT_ICONS = [
  // Goals – target
  `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="13" stroke="#e05252" stroke-width="2"/><circle cx="16" cy="16" r="8" stroke="#e05252" stroke-width="2"/><circle cx="16" cy="16" r="3.5" fill="#e05252"/><line x1="16" y1="3" x2="16" y2="7" stroke="#e05252" stroke-width="2" stroke-linecap="round"/></svg>`,
  // Ideas – bulb
  `<svg viewBox="0 0 32 32" fill="none"><path d="M16 5C11.58 5 8 8.58 8 13c0 3.1 1.65 5.82 4.1 7.35V22a1 1 0 001 1h5.8a1 1 0 001-1v-1.65C22.35 18.82 24 16.1 24 13c0-4.42-3.58-8-8-8z" fill="#f5c842" stroke="#c49a00" stroke-width="1.4"/><rect x="12" y="24" width="8" height="2" rx="1" fill="#c49a00"/><rect x="13" y="27" width="6" height="2" rx="1" fill="#c49a00"/></svg>`,
  // Learning – book
  `<svg viewBox="0 0 32 32" fill="none"><path d="M16 10C13 7 7 8 7 8v16s6-1 9 2V10z" fill="#7ec8e3" stroke="#3a8fb5" stroke-width="1.4" stroke-linejoin="round"/><path d="M16 10c3-3 9-2 9-2v16s-6-1-9 2V10z" fill="#7ec8e3" stroke="#3a8fb5" stroke-width="1.4" stroke-linejoin="round"/><line x1="16" y1="10" x2="16" y2="26" stroke="#3a8fb5" stroke-width="1.4"/></svg>`,
  // Health – heart
  `<svg viewBox="0 0 32 32" fill="none"><path d="M16 26S6 19.5 6 12.5A6.5 6.5 0 0116 8a6.5 6.5 0 0110 4.5C26 19.5 16 26 16 26z" fill="#f87171" stroke="#c53030" stroke-width="1.4"/><polyline points="9,16 12,16 14,12 16,20 18,14 20,16 23,16" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`,
  // Growth – sprout
  `<svg viewBox="0 0 32 32" fill="none"><path d="M16 26V14" stroke="#4a9c5d" stroke-width="2" stroke-linecap="round"/><path d="M16 18c0 0-5-2-5-7 0 0 5 0 5 7z" fill="#6bc47a" stroke="#4a9c5d" stroke-width="1.2"/><path d="M16 15c0 0 5-2 5-7 0 0-5 0-5 7z" fill="#6bc47a" stroke="#4a9c5d" stroke-width="1.2"/><path d="M11 26h10" stroke="#4a9c5d" stroke-width="2" stroke-linecap="round"/></svg>`,
  // Inspiration – star
  `<svg viewBox="0 0 32 32" fill="none"><polygon points="16,4 18.9,12.2 27.6,12.2 20.9,17.4 23.2,26 16,21 8.8,26 11.1,17.4 4.4,12.2 13.1,12.2" fill="#fbbf24" stroke="#d97706" stroke-width="1.3" stroke-linejoin="round"/></svg>`,
  // Projects – folder
  `<svg viewBox="0 0 32 32" fill="none"><path d="M5 10h22v14a2 2 0 01-2 2H7a2 2 0 01-2-2V10z" fill="#93c5fd" stroke="#3b82f6" stroke-width="1.4"/><path d="M5 10V9a2 2 0 012-2h5l2 3H5z" fill="#60a5fa" stroke="#3b82f6" stroke-width="1.4" stroke-linejoin="round"/><line x1="10" y1="17" x2="22" y2="17" stroke="#3b82f6" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  // Personal – person
  `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="10" r="5" fill="#f9a8d4" stroke="#ec4899" stroke-width="1.4"/><path d="M6 27c0-5.52 4.48-10 10-10s10 4.48 10 10" fill="#fce7f3" stroke="#ec4899" stroke-width="1.4" stroke-linecap="round"/></svg>`,
];

const DEFAULT_TITLES = [
  "Goals",
  "Ideas",
  "Learning",
  "Health",
  "Growth",
  "Inspiration",
  "Projects",
  "Personal",
];

// FIX 11: dummy notes shown on first load
const DUMMY_NOTES = [
  { pi: 0, text: "Run a 5K by end of month 🏃", color: "#d4f1d4" },
  { pi: 1, text: "Build a habit tracker app idea 💡", color: "#fff9c4" },
  { pi: 6, text: "Finish the landing page redesign", color: "#d6eaff" },
  { pi: 3, text: "Drink 8 glasses of water daily 💧", color: "#ffd6d6" },
];

// ─────────────────────────────────────────
//  STORAGE  (chrome.storage.local with localStorage fallback)
// ─────────────────────────────────────────

const Store = {
  async get(k) {
    if (typeof chrome !== "undefined" && chrome.storage)
      return new Promise((r) =>
        chrome.storage.local.get([k], (res) => r(res[k])),
      );
    const v = localStorage.getItem(k);
    return v ? JSON.parse(v) : undefined;
  },
  async set(k, v) {
    if (typeof chrome !== "undefined" && chrome.storage)
      return new Promise((r) => chrome.storage.local.set({ [k]: v }, r));
    localStorage.setItem(k, JSON.stringify(v));
  },
};

// ─────────────────────────────────────────
//  DEFAULT DATA
// ─────────────────────────────────────────

function makeDefault() {
  const notes = Array.from({ length: 8 }, (_, i) => ({
    id: `p${i}`,
    title: DEFAULT_TITLES[i],
    colorIndex: i,
    subNotes: [],
  }));
  DUMMY_NOTES.forEach((d, i) => {
    notes[d.pi].subNotes.push({
      id: `dummy_${i}`,
      text: d.text,
      color: d.color,
      pinned: i < 2,
      createdAt: Date.now() - i * 60000,
      updatedAt: Date.now() - i * 60000,
    });
  });
  return { theme: "light", notes };
}

// ─────────────────────────────────────────
//  SOUND  (Web Audio API — zero files)
// ─────────────────────────────────────────

const SFX = (() => {
  let ctx;
  const ac = () =>
    ctx || (ctx = new (window.AudioContext || window.webkitAudioContext)());
  const tone = (f, dur = 0.1, type = "sine", vol = 0.13) => {
    try {
      const c = ac(),
        o = c.createOscillator(),
        g = c.createGain();
      o.connect(g);
      g.connect(c.destination);
      o.type = type;
      o.frequency.value = f;
      g.gain.setValueAtTime(vol, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
      o.start();
      o.stop(c.currentTime + dur);
    } catch (_) {}
  };
  return {
    add() {
      tone(880, 0.07);
      setTimeout(() => tone(1100, 0.09), 75);
    },
    del() {
      tone(220, 0.16, "triangle", 0.17);
    },
    open() {
      tone(660, 0.06, "sine", 0.09);
    },
    save() {
      tone(740, 0.07);
      setTimeout(() => tone(987, 0.08), 65);
    },
  };
})();

// ─────────────────────────────────────────
//  CONFETTI
// ─────────────────────────────────────────

function confetti(x, y, n = 14) {
  const cols = [
    "#ffd966",
    "#f8b4b4",
    "#b2e0c0",
    "#b0d4f5",
    "#d8baff",
    "#ffc98a",
  ];
  for (let i = 0; i < n; i++) {
    const el = document.createElement("div");
    el.className = "confetti-piece";
    const s = 5 + Math.random() * 8;
    el.style.cssText = `left:${x + (Math.random() - 0.5) * 70}px;top:${y + (Math.random() - 0.5) * 50}px;
      width:${s}px;height:${s}px;background:${cols[i % cols.length]};
      animation-duration:${0.5 + Math.random() * 0.5}s`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }
}

// ─────────────────────────────────────────
//  TOAST
// ─────────────────────────────────────────

function toast(msg, ms = 2200) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  document.getElementById("toastContainer").appendChild(el);
  setTimeout(() => {
    el.classList.add("removing");
    setTimeout(() => el.remove(), 300);
  }, ms);
}

// ─────────────────────────────────────────
//  WCAG CONTRAST
// ─────────────────────────────────────────

function textCol(hex) {
  const r = parseInt(hex.slice(1, 3), 16),
    g = parseInt(hex.slice(3, 5), 16),
    b = parseInt(hex.slice(5, 7), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.55
    ? "rgba(0,0,0,0.72)"
    : "rgba(255,255,255,0.92)";
}

function rgbToHex(rgb) {
  if (!rgb) return null;
  if (rgb.startsWith("#")) return rgb;
  const m = rgb.match(/\d+/g);
  if (!m || m.length < 3) return null;
  return (
    "#" +
    m
      .slice(0, 3)
      .map((v) => parseInt(v).toString(16).padStart(2, "0"))
      .join("")
  );
}

// ─────────────────────────────────────────
//  STATE
// ─────────────────────────────────────────

const S = {
  data: null,
  activeParent: null,
  activeSub: null,
  activeSubParent: null,
  filterParent: "all",
  dragSrc: null,
  dragArea: null,
  editingTitle: false,
  colorIdx: 0, // FIX 9: cycles through SUB_COLORS per new note
};

// ─────────────────────────────────────────
//  INIT
// ─────────────────────────────────────────

async function init() {
  const saved = await Store.get("daStickyData");
  S.data = saved || makeDefault();
  applyTheme(S.data.theme);
  buildFilterBar();
  initFilterToggle();
  renderAll();
  wireHeader();
  wireModal();
  wirePopup();
  wireSearch();
  document.addEventListener("keydown", onKey);
}

// ─────────────────────────────────────────
//  THEME
// ─────────────────────────────────────────

function applyTheme(t) {
  S.data.theme = t;
  document.documentElement.setAttribute("data-theme", t);
  document.getElementById("themeToggle").innerHTML =
    t === "dark"
      ? `<svg width="15" height="15" viewBox="0 0 20 20" fill="none"><path d="M17 12.3A7 7 0 018.7 4a7 7 0 108.3 8.3z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`
      : `<svg width="15" height="15" viewBox="0 0 20 20" fill="none"><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.22 4.22l1.42 1.42M14.36 14.36l1.42 1.42M4.22 15.78l1.42-1.42M14.36 5.64l1.42-1.42" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="10" cy="10" r="3.5" stroke="currentColor" stroke-width="1.8"/></svg>`;
}

// ─────────────────────────────────────────
//  FIX 5: FILTER BAR — built first, stays sticky under top-bar
// ─────────────────────────────────────────

function buildFilterBar() {
  const bar = document.getElementById("filterBar");
  // remove old chips (keep toggle button)
  [...bar.querySelectorAll(".filter-chip")].forEach((e) => e.remove());

  // All chip
  const allChip = document.createElement("button");
  allChip.className = "filter-chip";
  allChip.dataset.filter = "all";
  allChip.textContent = "All";
  if (S.filterParent === "all") allChip.classList.add("active");
  allChip.addEventListener("click", () => setFilter("all"));
  bar.appendChild(allChip);

  // Category chips
  S.data.notes.forEach((note) => {
    const chip = document.createElement("button");
    chip.className = "filter-chip";
    chip.dataset.filter = note.id;
    chip.innerHTML = `<span class="filter-chip-dot" style="background:${PARENT_COLORS[note.colorIndex].hex}"></span>${esc(note.title)}`;
    chip.addEventListener("click", () => setFilter(note.id));
    bar.appendChild(chip);
  });
}

function initFilterToggle() {
  const btn = document.getElementById("filterToggleBtn");
  const bar = document.getElementById("filterBar");
  let isOpen = false;

  btn.addEventListener("click", () => {
    isOpen = !isOpen;

    if (isOpen) {
      // switch button to close icon
      btn.classList.add("open");
      btn.innerHTML = `
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
          <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg> Filter`;

      // animate chips in one by one (GSAP-style stagger via setTimeout)
      const chips = [...bar.querySelectorAll(".filter-chip")];
      chips.forEach((chip, i) => {
        chip.style.transition = "none";
        chip.classList.remove("chip-visible");
        // force reflow so transition resets cleanly
        void chip.offsetWidth;
        chip.style.transition = `opacity 0.22s ease ${i * 55}ms, transform 0.28s cubic-bezier(0.34,1.56,0.64,1) ${i * 55}ms`;
        requestAnimationFrame(() => chip.classList.add("chip-visible"));
      });
    } else {
      closeFilterChips();
    }
  });

  function closeFilterChips() {
    isOpen = false;
    btn.classList.remove("open");
    btn.innerHTML = `
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
        <path d="M2 4h12M4 8h8M6 12h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
      Filter`;

    const chips = [...bar.querySelectorAll(".filter-chip")];
    chips.forEach((chip, i) => {
      const rev = chips.length - 1 - i;
      chip.style.transition = `opacity 0.15s ease ${rev * 30}ms, transform 0.18s ease ${rev * 30}ms`;
      chip.classList.remove("chip-visible");
    });
  }

  // expose so setFilter can auto-close after selecting
  bar._closeChips = closeFilterChips;
}

function setFilter(val) {
  S.filterParent = val;
  document
    .querySelectorAll(".filter-chip")
    .forEach((c) => c.classList.toggle("active", c.dataset.filter === val));
  const label = document.getElementById("notesLabel");
  if (val === "all") {
    label.innerHTML = `<svg width="12" height="12" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M5 6h6M5 9h4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg> All Notes`;
  } else {
    const note = getNote(val);
    const idx = S.data.notes.indexOf(note);
    label.innerHTML = `<span style="display:inline-flex;width:18px;height:18px">${CAT_ICONS[idx] || ""}</span> ${esc(note?.title || "")} Notes`;
  }
  renderMainNotes();
  const bar = document.getElementById("filterBar");
  if (bar._closeChips) bar._closeChips();
}

// ─────────────────────────────────────────
//  RENDER ALL
// ─────────────────────────────────────────

function renderAll() {
  renderPinned();
  renderMainNotes();
  renderCategories();
}

// ─────────────────────────────────────────
//  PINNED  (max 3, gold-highlighted)
// ─────────────────────────────────────────

function renderPinned() {
  const area = document.getElementById("pinnedArea");
  const empty = document.getElementById("emptyPinMsg");

  const pinned = [];
  S.data.notes.forEach((n) =>
    n.subNotes.forEach((s) => {
      if (s.pinned) pinned.push({ s, n });
    }),
  );
  const show = pinned.slice(0, 3);

  document.getElementById("pinCountBadge").textContent = `${show.length} / 3`;
  [...area.children]
    .filter((c) => c.id !== "emptyPinMsg")
    .forEach((c) => c.remove());

  if (!show.length) {
    empty.style.display = "";
    return;
  }
  empty.style.display = "none";

  show.forEach(({ s: sub, n: note }, i) => {
    const bg = sub.color || PARENT_COLORS[note.colorIndex]?.hex || "#ffd966";
    const card = document.createElement("div");
    card.className = "pinned-card";
    card.style.backgroundColor = bg;
    card.innerHTML = `
      <span class="pin-glow">📌</span>
      <p class="pinned-card-text" style="color:${textCol(bg)}">${esc(sub.text || "")}</p>
      <span class="pinned-card-num">#${i + 1}</span>
    `;
    card.addEventListener("click", () => {
      S.activeParent = note.id;
      S.activeSubParent = note.id;
      openSubPopup(sub.id, note.id);
    });
    area.appendChild(card);
  });
}

// ─────────────────────────────────────────
//  MAIN NOTES GRID
// ─────────────────────────────────────────

function renderMainNotes() {
  const grid = document.getElementById("notesGrid");
  grid.innerHTML = "";

  const items = [];
  S.data.notes.forEach((note) => {
    if (S.filterParent !== "all" && note.id !== S.filterParent) return;
    note.subNotes.forEach((sub) => {
      // if note search is active, filter by query
      if (noteSearchActive && noteSearchQuery) {
        if (!(sub.text || "").toLowerCase().includes(noteSearchQuery)) return;
      }
      items.push({ sub, note });
    });
  });

  if (!items.length) {
    grid.innerHTML = `<div class="empty-subnotes" style="grid-column:1/-1">
      <span class="ei">📝</span><p>${noteSearchActive && noteSearchQuery ? `No notes matching "${noteSearchQuery}"` : "No notes yet."}</p>
      <span>${noteSearchActive ? "" : "Pick a category below or click Add Note."}</span></div>`;
    if (!noteSearchActive) grid.appendChild(mkAddCard());
    return items.length;
  }

  items.forEach(({ sub, note }, idx) =>
    grid.appendChild(mkMainCard(sub, note, idx + 1)),
  );
  if (!noteSearchActive) grid.appendChild(mkAddCard());

  return items.length;
}

// FIX 12: standalone "+ add" card
function mkAddCard() {
  const card = document.createElement("div");
  card.className = "add-note-card";
  card.innerHTML = `<svg width="22" height="22" viewBox="0 0 20 20" fill="none"><path d="M10 4V16M4 10H16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>Add Note`;
  card.addEventListener("click", () => {
    const targetId =
      S.filterParent !== "all" ? S.filterParent : S.data.notes[0].id;
    openModalAndAdd(targetId);
  });
  return card;
}

function mkMainCard(sub, note, num) {
  const card = document.createElement("div");
  card.className = "sub-note";
  card.dataset.subId = sub.id;
  card.dataset.parentId = note.id;
  card.draggable = true;
  const bg = sub.color || "#fff9c4";
  card.style.backgroundColor = bg;
  card.setAttribute("tabindex", "0");
  card.innerHTML = `
    <span class="sub-note-num">${String(num).padStart(2, "0")}</span>
    <span class="sub-note-cat-dot" style="background:${PARENT_COLORS[note.colorIndex]?.hex || "#ccc"}"></span>
    <span class="sub-note-text" style="color:${textCol(bg)}">${esc(sub.text || "")}</span>
    ${sub.pinned ? '<span class="sub-note-pin-mark">📌</span>' : ""}
  `;
  card.addEventListener("click", () => {
    S.activeParent = note.id;
    S.activeSubParent = note.id;
    openSubPopup(sub.id, note.id);
  });
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      card.click();
    }
  });

  // FIX 9: drag & drop with neighbor shift effect
  card.addEventListener("dragstart", (e) => {
    S.dragSrc = sub.id;
    S.dragArea = "main";
    card.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
  });
  card.addEventListener("dragend", () => {
    card.classList.remove("dragging");
    clearDragClasses(".sub-note");
  });
  card.addEventListener("dragover", (e) => {
    e.preventDefault();
    card.classList.add("drag-over");
    // shift the previous sibling to make space
    applyDragShift(".sub-note", card);
  });
  card.addEventListener("dragleave", () => {
    card.classList.remove("drag-over");
    clearDragClasses(".sub-note");
  });
  card.addEventListener("drop", (e) => {
    e.preventDefault();
    clearDragClasses(".sub-note");
    if (S.dragSrc && S.dragSrc !== sub.id && S.dragArea === "main") {
      reorderInParent(note.id, S.dragSrc, sub.id);
    }
    S.dragSrc = null;
  });
  return card;
}

// FIX 9: shift neighbours to give space
function applyDragShift(selector, overCard) {
  const cards = [...document.querySelectorAll(`${selector}:not(.dragging)`)];
  cards.forEach((c) => c.classList.remove("drag-shift"));
  const idx = cards.indexOf(overCard);
  if (idx > 0) cards[idx - 1].classList.add("drag-shift");
}

function clearDragClasses(selector) {
  document.querySelectorAll(selector).forEach((n) => {
    n.classList.remove("drag-over", "drag-shift", "dragging");
  });
}

// ─────────────────────────────────────────
//  CATEGORIES STRIP
// ─────────────────────────────────────────

function renderCategories() {
  const grid = document.getElementById("categoriesGrid");
  grid.innerHTML = "";
  S.data.notes.forEach((note, i) => {
    const color = PARENT_COLORS[note.colorIndex]?.hex || "#ffd966";
    const cnt = note.subNotes.length;
    const card = document.createElement("div");
    card.className = "cat-note";
    card.style.backgroundColor = color;
    card.setAttribute("tabindex", "0");
    card.innerHTML = `
      <div class="cat-icon">${CAT_ICONS[i]}</div>
      <span class="cat-title">${esc(note.title)}</span>
      <span class="cat-count">${cnt ? `${cnt} note${cnt !== 1 ? "s" : ""}` : "empty"}</span>
    `;
    card.addEventListener("click", () => openModal(note.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(note.id);
      }
    });
    grid.appendChild(card);
  });
}

// ─────────────────────────────────────────
//  MODAL OPEN / CLOSE
// ─────────────────────────────────────────

function openModal(noteId) {
  SFX.open();
  S.activeParent = noteId;
  S.editingTitle = false;
  const note = getNote(noteId);
  if (!note) return;

  const color = PARENT_COLORS[note.colorIndex]?.hex || "#ffd966";
  document
    .getElementById("modalPanel")
    .style.setProperty("--modal-accent", color);
  document.getElementById("modalNoteIcon").innerHTML =
    CAT_ICONS[S.data.notes.indexOf(note)] || CAT_ICONS[0];

  const titleEl = document.getElementById("modalTitle");
  titleEl.textContent = note.title;
  titleEl.contentEditable = "false";

  buildSwatches(note.colorIndex);
  document.getElementById("colorPickerRow").classList.add("hidden");
  renderModalSubNotes(note);

  document.getElementById("noteModal").classList.remove("hidden");
  setTimeout(() => document.getElementById("closeModal").focus(), 80);
}

function openModalAndAdd(noteId) {
  openModal(noteId);
  setTimeout(addSub, 150);
}

function closeModal() {
  const panel = document.getElementById("modalPanel");
  panel.classList.add("closing");
  setTimeout(() => {
    document.getElementById("noteModal").classList.add("hidden");
    panel.classList.remove("closing");
    S.activeParent = null;
    renderAll();
  }, 260);
}

// ─────────────────────────────────────────
//  COLOR SWATCHES (parent note)
// ─────────────────────────────────────────

function buildSwatches(activeIdx) {
  const row = document.getElementById("colorPickerRow");
  row.innerHTML = "";
  PARENT_COLORS.forEach((c, i) => {
    const sw = document.createElement("button");
    sw.className = "color-swatch" + (i === activeIdx ? " active" : "");
    sw.style.backgroundColor = c.hex;
    sw.title = c.name;
    sw.addEventListener("click", () => {
      const note = getNote(S.activeParent);
      if (!note) return;
      note.colorIndex = i;
      document
        .getElementById("modalPanel")
        .style.setProperty("--modal-accent", c.hex);
      document
        .querySelectorAll(".color-swatch")
        .forEach((s, j) => s.classList.toggle("active", j === i));
      save();
      toast(`Color → ${c.name} 🎨`);
    });
    row.appendChild(sw);
  });
}

// ─────────────────────────────────────────
//  MODAL SUB-NOTES
// ─────────────────────────────────────────

function renderModalSubNotes(note) {
  const area = document.getElementById("subnotesArea");
  area.innerHTML = "";

  if (!note.subNotes.length) {
    area.innerHTML = `<div class="empty-subnotes">
      <span class="ei">📝</span><p>Nothing here yet.</p>
      <span>Hit "New Note" and start executing.</span></div>`;
    area.appendChild(mkModalAddCard());
    return;
  }

  note.subNotes.forEach((sub, idx) =>
    area.appendChild(mkModalCard(sub, note, idx + 1)),
  );
  area.appendChild(mkModalAddCard());
}

function mkModalCard(sub, note, num) {
  const card = document.createElement("div");
  card.className = "modal-sub-note";
  card.dataset.subId = sub.id;
  card.draggable = true;
  const bg = sub.color || "#fff9c4";
  card.style.backgroundColor = bg;
  card.setAttribute("tabindex", "0");
  card.innerHTML = `
    <span class="modal-sub-note-num">${String(num).padStart(2, "0")}</span>
    <span class="modal-sub-note-text" style="color:${textCol(bg)}">${esc(sub.text || "")}</span>
    ${sub.pinned ? '<span class="modal-sub-note-pin">📌</span>' : ""}
  `;
  card.addEventListener("click", () => openSubPopup(sub.id, note.id));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      card.click();
    }
  });

  // FIX 9: modal drag with shift
  card.addEventListener("dragstart", (e) => {
    S.dragSrc = sub.id;
    S.dragArea = "modal";
    card.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
  });
  card.addEventListener("dragend", () => {
    card.classList.remove("dragging");
    clearDragClasses(".modal-sub-note");
  });
  card.addEventListener("dragover", (e) => {
    e.preventDefault();
    card.classList.add("drag-over");
    applyDragShift(".modal-sub-note", card);
  });
  card.addEventListener("dragleave", () => {
    card.classList.remove("drag-over");
    clearDragClasses(".modal-sub-note");
  });
  card.addEventListener("drop", (e) => {
    e.preventDefault();
    clearDragClasses(".modal-sub-note");
    if (S.dragSrc && S.dragSrc !== sub.id && S.dragArea === "modal") {
      reorderInParent(note.id, S.dragSrc, sub.id);
      renderModalSubNotes(note);
    }
    S.dragSrc = null;
  });
  return card;
}

function mkModalAddCard() {
  const card = document.createElement("div");
  card.className = "modal-add-card";
  card.innerHTML = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 4V16M4 10H16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>Add Note`;
  card.addEventListener("click", addSub);
  return card;
}

function reorderInParent(parentId, srcId, tgtId) {
  const note = getNote(parentId);
  if (!note) return;
  const si = note.subNotes.findIndex((s) => s.id === srcId);
  const ti = note.subNotes.findIndex((s) => s.id === tgtId);
  if (si < 0 || ti < 0) return;
  const [m] = note.subNotes.splice(si, 1);
  note.subNotes.splice(ti, 0, m);
  save();
  renderMainNotes();
}

// ─────────────────────────────────────────
//  ADD SUB-NOTE
//  FIX 6: empty notes allowed — no text required
//  FIX 9: cycles through 8 colors automatically
// ─────────────────────────────────────────

function addSub() {
  const note = getNote(S.activeParent);
  if (!note) return;

  // auto-cycle color so each new note is different
  const color = SUB_COLORS[S.colorIdx % SUB_COLORS.length];
  S.colorIdx++;

  const sub = {
    id: "sub_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
    text: "", // FIX 6: starts empty, that's fine
    color,
    pinned: false,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  note.subNotes.push(sub);
  save();
  renderModalSubNotes(note);

  const btn = document.getElementById("addSubnoteBtn");
  const r = btn.getBoundingClientRect();
  confetti(r.left + r.width / 2, r.top);
  SFX.add();

  openSubPopup(sub.id, note.id);
}

// ─────────────────────────────────────────
//  SUB-NOTE POPUP
// ─────────────────────────────────────────

function openSubPopup(subId, parentId) {
  const pid = parentId || S.activeSubParent || S.activeParent;
  const note = getNote(pid);
  if (!note) return;
  const sub = note.subNotes.find((s) => s.id === subId);
  if (!sub) return;

  S.activeSub = subId;
  S.activeSubParent = pid;

  const bg = sub.color || "#fff9c4";
  const card = document.getElementById("popupCard");
  card.style.backgroundColor = bg;

  document.getElementById("popupColorDot").style.backgroundColor = bg;
  document.getElementById("popupCategoryLabel").textContent = note.title;

  const ta = document.getElementById("popupTextarea");
  ta.value = sub.text || "";
  ta.style.color = textCol(bg);

  // pin state
  const isPinned = !!sub.pinned;
  document.getElementById("pinSubnoteBtn").classList.toggle("active", isPinned);
  document.getElementById("pinBtnLabel").textContent = isPinned
    ? "Pinned"
    : "Pin";
  document.getElementById("pinBtnIcon").innerHTML = isPinned
    ? `<path d="M9 2L14 7L10 11L8 9L5 12L4 11L7 8L5 6L9 2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="currentColor"/>`
    : `<path d="M9 2L14 7L10 11L8 9L5 12L4 11L7 8L5 6L9 2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>`;

  // FIX 9: build 8 color buttons
  buildPopupColors(bg);

  document.getElementById("subnotePopup").classList.remove("hidden");
  ta.focus();
}

// FIX 9: 8 color swatches in popup, no free-form picker
function buildPopupColors(activeBg) {
  const wrap = document.getElementById("popupColors");
  wrap.innerHTML = "";
  SUB_COLORS.forEach((c) => {
    const btn = document.createElement("button");
    btn.className = "popup-color-btn";
    btn.style.backgroundColor = c;
    btn.title = c;
    // mark active by comparing hex
    if (c.toLowerCase() === activeBg.toLowerCase()) btn.classList.add("active");
    btn.addEventListener("click", () => {
      const card = document.getElementById("popupCard");
      card.style.backgroundColor = c;
      document.getElementById("popupColorDot").style.backgroundColor = c;
      document.getElementById("popupTextarea").style.color = textCol(c);
      document
        .querySelectorAll(".popup-color-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      // save color immediately
      const note = getNote(S.activeSubParent);
      const sub = note?.subNotes.find((s) => s.id === S.activeSub);
      if (sub) {
        sub.color = c;
        save();
      }
    });
    wrap.appendChild(btn);
  });
}

// FIX 6: save even if textarea is empty
function saveSubPopup() {
  const note = getNote(S.activeSubParent);
  if (!note || !S.activeSub) return;
  const sub = note.subNotes.find((s) => s.id === S.activeSub);
  if (!sub) return;

  sub.text = document.getElementById("popupTextarea").value; // allow empty
  sub.color =
    rgbToHex(document.getElementById("popupCard").style.backgroundColor) ||
    sub.color;
  sub.updatedAt = Date.now();

  save();
  if (!document.getElementById("noteModal").classList.contains("hidden")) {
    renderModalSubNotes(note);
  }
  renderAll();
  closeSubPopup();
  SFX.save();
  toast("Saved ✓");
}

function deleteSub() {
  const note = getNote(S.activeSubParent);
  if (!note || !S.activeSub) return;
  const idx = note.subNotes.findIndex((s) => s.id === S.activeSub);
  if (idx < 0) return;
  note.subNotes.splice(idx, 1);
  save();
  if (!document.getElementById("noteModal").classList.contains("hidden"))
    renderModalSubNotes(note);
  renderAll();
  closeSubPopup();
  SFX.del();
  toast("Note deleted 🗑️");
}

function togglePin() {
  const note = getNote(S.activeSubParent);
  if (!note || !S.activeSub) return;
  const sub = note.subNotes.find((s) => s.id === S.activeSub);
  if (!sub) return;
  const total = S.data.notes.reduce(
    (a, n) => a + n.subNotes.filter((s) => s.pinned).length,
    0,
  );
  if (!sub.pinned && total >= 3) {
    toast("Max 3 notes can be pinned 📌");
    return;
  }
  sub.pinned = !sub.pinned;
  save();
  openSubPopup(S.activeSub, S.activeSubParent);
  renderPinned();
  toast(sub.pinned ? "Pinned 📌" : "Unpinned");
}

function closeSubPopup() {
  document.getElementById("subnotePopup").classList.add("hidden");
  S.activeSub = null;
}

// ─────────────────────────────────────────
//  MODAL TITLE EDIT
// ─────────────────────────────────────────

function toggleTitleEdit() {
  const el = document.getElementById("modalTitle");
  S.editingTitle = !S.editingTitle;
  el.contentEditable = S.editingTitle ? "true" : "false";
  if (S.editingTitle) {
    el.focus();
    const r = document.createRange(),
      sel = window.getSelection();
    r.selectNodeContents(el);
    r.collapse(false);
    sel.removeAllRanges();
    sel.addRange(r);
  } else {
    const t = el.textContent.trim() || "Untitled";
    el.textContent = t;
    const note = getNote(S.activeParent);
    if (note) {
      note.title = t;
      save();
      buildFilterBar();
      toast("Title updated ✓");
    }
  }
}

// ─────────────────────────────────────────
//  SEARCH IN NOTES — swaps bar, filters inline
// ─────────────────────────────────────────

let noteSearchActive = false;
let noteSearchQuery = "";

function enterNotesSearch() {
  noteSearchActive = true;
  noteSearchQuery = "";
  document.getElementById("googleSearchForm").classList.add("hidden");
  document.getElementById("notesSearchBar").classList.remove("hidden");
  const input = document.getElementById("notesSearchInput");
  input.value = "";
  input.focus();
  updateNotesLabel("Searching notes…");
  renderMainNotes();
}

function exitNotesSearch() {
  noteSearchActive = false;
  noteSearchQuery = "";
  document.getElementById("notesSearchBar").classList.add("hidden");
  document.getElementById("googleSearchForm").classList.remove("hidden");
  document.getElementById("notesSearchInput").value = "";
  setFilter(S.filterParent);
}

function updateNotesLabel(text) {
  document.getElementById("notesLabel").innerHTML = `
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
      <rect x="1" y="2" width="10" height="12" rx="1.5" stroke="currentColor" stroke-width="1.5"/>
      <path d="M4 5h4M4 8h4M4 11h2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
      <circle cx="13" cy="13" r="2.5" stroke="currentColor" stroke-width="1.3"/>
    </svg> ${text}`;
}

// ─────────────────────────────────────────
//  WIRE EVENTS
// ─────────────────────────────────────────

function wireHeader() {
  document.getElementById("themeToggle").addEventListener("click", () => {
    applyTheme(S.data.theme === "dark" ? "light" : "dark");
    save();
  });
}

function wireModal() {
  document.getElementById("closeModal").addEventListener("click", closeModal);
  document.getElementById("addSubnoteBtn").addEventListener("click", addSub);
  document
    .getElementById("editModalTitle")
    .addEventListener("click", toggleTitleEdit);
  document.getElementById("modalTitle").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (S.editingTitle) toggleTitleEdit();
    }
  });
  document.getElementById("colorCycleBtn").addEventListener("click", () => {
    document.getElementById("colorPickerRow").classList.toggle("hidden");
  });
  document.getElementById("noteModal").addEventListener("click", (e) => {
    if (e.target === document.getElementById("noteModal")) closeModal();
  });
}

function wirePopup() {
  document
    .getElementById("saveSubnoteBtn")
    .addEventListener("click", saveSubPopup);
  document
    .getElementById("deleteSubnoteBtn")
    .addEventListener("click", deleteSub);
  document
    .getElementById("closePopup")
    .addEventListener("click", closeSubPopup);
  document.getElementById("pinSubnoteBtn").addEventListener("click", togglePin);
  document.getElementById("subnotePopup").addEventListener("click", (e) => {
    if (e.target === document.getElementById("subnotePopup")) closeSubPopup();
  });
}

function wireSearch() {
  document
    .getElementById("switchToNotesSearch")
    .addEventListener("click", enterNotesSearch);
  document
    .getElementById("switchToGoogleSearch")
    .addEventListener("click", exitNotesSearch);
  document.getElementById("notesSearchInput").addEventListener("input", (e) => {
    noteSearchQuery = e.target.value.trim().toLowerCase();
    const count = renderMainNotes();
    const raw = e.target.value.trim();
    updateNotesLabel(
      raw
        ? `"${raw}" — ${count} note${count !== 1 ? "s" : ""} found`
        : "Searching notes…",
    );
  });
  // show "press enter" hint while typing in google bar
  const googleInput = document.getElementById("googleSearchInput");
  const searchHint = document.getElementById("searchHint");
  let hintTimer;
  googleInput.addEventListener("input", (e) => {
    clearTimeout(hintTimer);
    if (e.target.value.trim()) {
      hintTimer = setTimeout(() => searchHint.classList.add("visible"), 600);
    } else {
      searchHint.classList.remove("visible");
    }
  });
  googleInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") searchHint.classList.remove("visible");
  });
  googleInput.addEventListener("blur", () => {
    clearTimeout(hintTimer);
    searchHint.classList.remove("visible");
  });
}

// ─────────────────────────────────────────
//  KEYBOARD SHORTCUTS
// ─────────────────────────────────────────

function onKey(e) {
  if (e.key === "Escape") {
    if (noteSearchActive) {
      exitNotesSearch();
      return;
    }
    if (!document.getElementById("subnotePopup").classList.contains("hidden")) {
      closeSubPopup();
      return;
    }
    if (!document.getElementById("noteModal").classList.contains("hidden")) {
      if (S.editingTitle) {
        toggleTitleEdit();
        return;
      }
      closeModal();
      return;
    }
  }
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    if (!document.getElementById("subnotePopup").classList.contains("hidden"))
      saveSubPopup();
  }
}

// ─────────────────────────────────────────
//  HELPERS
// ─────────────────────────────────────────

function getNote(id) {
  return S.data?.notes?.find((n) => n.id === id) || null;
}
function esc(s) {
  const d = document.createElement("div");
  d.appendChild(document.createTextNode(s));
  return d.innerHTML;
}
async function save() {
  await Store.set("daStickyData", S.data);
}

// ─────────────────────────────────────────
//  BOOT
// ─────────────────────────────────────────

document.addEventListener("DOMContentLoaded", init);
