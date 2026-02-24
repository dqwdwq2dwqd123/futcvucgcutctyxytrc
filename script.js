// Pastel Pink Dictionary — only "Mistake" can be deleted (then redirects to paragraph.html)

const DEFAULT_ENTRIES = [
  {
    id: crypto.randomUUID(),
    word: "Affection",
    part: "noun",
    definition: "Something which Zakria has SOOO SOO SOOO MUCH FOR MARIA."
  },
  {
    id: crypto.randomUUID(),
    word: "Adore",
    part: "verb",
    definition: "Something which Zakria does when it comes to anything Poop related, common uses include 'I adore you Maria'."
  },
  {
    id: crypto.randomUUID(),
    word: "Cherish",
    part: "verb",
    definition: "To protect and appreciate something, I cherish you Maria Sabir."
  },
  {
    id: crypto.randomUUID(),
    word: "Devotion",
    part: "noun",
    definition: "A permanent form of love that doesn't vanish no matter what, I am devoted to you darling."
  },
  {
    id: crypto.randomUUID(),
    word: "Care",
    part: "noun",
    definition: "A feeling of concern, protection, and emotional investment in someone, I care so so so much about you darling."
  },
  {
    id: crypto.randomUUID(),
    word: "Mistake",
    part: "noun",
    definition: "We DONT NEED THE DEFINITION OF THIS WORD DARLING, THERE SHOULD BE A DELETE BUTTON NEAR THIS WORD, WE PRESS THAT AND NEVER LOOK BACKKK, all jokes aside poop, press the delete button and watch the word get wiped from existence."
  }
];

const els = {
  wordList: document.getElementById("wordList"),
  searchInput: document.getElementById("searchInput"),
  countPill: document.getElementById("countPill"),

  emptyState: document.getElementById("emptyState"),
  entryView: document.getElementById("entryView"),
  allGone: document.getElementById("allGone"),

  entryWord: document.getElementById("entryWord"),
  entryPart: document.getElementById("entryPart"),
  entryIpa: document.getElementById("entryIpa"),
  entryDef: document.getElementById("entryDef"),

  deleteBtn: document.getElementById("deleteBtn"),
  resetBtn: document.getElementById("resetBtn")
};

let entries = structuredClone(DEFAULT_ENTRIES);
let selectedId = null;
let searchTerm = "";

// ---------- render ----------
function getFilteredEntries() {
  const t = searchTerm.trim().toLowerCase();
  if (!t) return entries;
  return entries.filter(e => e.word.toLowerCase().includes(t));
}

function renderList() {
  const filtered = getFilteredEntries();

  els.wordList.innerHTML = "";

  els.countPill.textContent =
    `${filtered.length} word${filtered.length === 1 ? "" : "s"}`;

  if (entries.length === 0) {
    els.emptyState.classList.add("hidden");
    els.entryView.classList.add("hidden");
    els.allGone.classList.remove("hidden");
    return;
  } else {
    els.allGone.classList.add("hidden");
  }

  if (filtered.length === 0) {
    const li = document.createElement("li");
    li.style.cursor = "default";
    li.style.opacity = "0.8";
    li.innerHTML =
      `<span class="word">No matches</span>
       <span class="badge">try another search</span>`;
    els.wordList.appendChild(li);
    return;
  }

  for (const e of filtered) {
    const li = document.createElement("li");
    li.dataset.id = e.id;
    li.className = e.id === selectedId ? "active" : "";
    li.innerHTML = `
      <span class="word">${escapeHtml(e.word)}</span>
      <span class="badge">${escapeHtml(e.part)}</span>
    `;
    li.addEventListener("click", () => selectEntry(e.id));
    els.wordList.appendChild(li);
  }
}

function renderEntry() {
  if (!selectedId) {
    els.entryView.classList.add("hidden");
    els.emptyState.classList.remove("hidden");
    return;
  }

  const e = entries.find(x => x.id === selectedId);

  if (!e) {
    selectedId = null;
    els.entryView.classList.add("hidden");
    els.emptyState.classList.remove("hidden");
    return;
  }

  els.emptyState.classList.add("hidden");
  els.entryView.classList.remove("hidden");

  els.entryWord.textContent = e.word;
  els.entryPart.textContent = e.part;

  // you’re not using ipa field in entries, so clear it
  if (els.entryIpa) els.entryIpa.textContent = "";

  els.entryDef.textContent = e.definition;

  // 🔒 Only allow delete for "Mistake"
  const isMistake = e.word.toLowerCase() === "mistake";

  els.deleteBtn.dataset.id = e.id;
  els.deleteBtn.style.display = isMistake ? "inline-flex" : "none";
}

function renderAll() {
  renderList();
  renderEntry();
}

// ---------- actions ----------
function selectEntry(id) {
  selectedId = id;
  renderAll();
}

function deleteSelected() {
  if (!selectedId) return;

  const selected = entries.find(e => e.id === selectedId);
  if (!selected) return;

  // Hard lock — only delete Mistake
  if (selected.word.toLowerCase() !== "mistake") return;

  const idx = entries.findIndex(e => e.id === selectedId);
  if (idx === -1) return;

  // remove Mistake from dictionary
  entries.splice(idx, 1);

  // pick next selection
  if (entries.length === 0) {
    selectedId = null;
  } else {
    const next = entries[idx] || entries[idx - 1];
    selectedId = next ? next.id : null;
  }

  renderAll();

  // Redirect to scratch page
  // (Optional fade if you add: body.redirecting { opacity:0; transition:opacity .65s ease; } )
  document.body.classList.add("redirecting");
  setTimeout(() => {
    window.location.href = "paragraph.html";
  }, 650);
}

function resetDictionary() {
  entries = structuredClone(DEFAULT_ENTRIES);
  selectedId = entries[0]?.id ?? null;
  searchTerm = "";
  els.searchInput.value = "";
  renderAll();
}

// ---------- events ----------
els.searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderList();
});

els.deleteBtn.addEventListener("click", () => {
  const selected = entries.find(x => x.id === selectedId);
  if (!selected) return;

  if (selected.word.toLowerCase() !== "mistake") return;

  const ok = confirm("Delete “Mistake” from the dictionary?");
  if (!ok) return;

  deleteSelected();
});

els.resetBtn.addEventListener("click", resetDictionary);

// ---------- helpers ----------
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// initial selection
selectedId = entries[0]?.id ?? null;
renderAll();