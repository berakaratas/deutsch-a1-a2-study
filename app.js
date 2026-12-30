(() => {
  "use strict";

  const STORAGE_KEY = "deutsch_a1a2_studio_v1";
  const CUSTOM_KEY = "deutsch_a1a2_custom_words_v1";
  const SETTINGS_KEY = "deutsch_a1a2_settings_v1";
  const SESSION_KEY = "deutsch_a1a2_session_v1";
  const LIST_PAGE_SIZE = 60;

  const $ = (id) => document.getElementById(id);
  const escapeHtml = (s) =>
    String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // Parse German noun article ("der Bahnhof" -> { article: "der", stem: "Bahnhof" })
  function parseGermanWord(raw) {
    const clean = raw.replace(/\s*\([^)]*\)\s*/g, "").trim();
    const m = clean.match(/^(der|die|das)\s+(.+)$/i);
    if (m) return { article: m[1].toLowerCase(), stem: m[2].trim(), full: clean };
    const refl = clean.match(/^sich\s+(.+)$/i);
    if (refl) return { article: "", stem: refl[1].trim(), full: clean };
    return { article: "", stem: clean, full: clean };
  }

  function renderColoredWord(raw) {
    const parsed = parseGermanWord(raw);
    if (parsed.article) {
      return `<span class="art-${parsed.article}">${escapeHtml(parsed.article)}</span> ${escapeHtml(raw.replace(/^(der|die|das)\s+/i, ""))}`;
    }
    return escapeHtml(raw);
  }

  function normalizeDe(s, foldUmlauts = false) {
    let out = String(s || "").toLowerCase().trim();
    if (foldUmlauts) {
      out = out.replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
    }
    return out.replace(/[^a-zäöüß0-9'\s-]/g, " ").replace(/\s+/g, " ").trim();
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function wordMatchStem(raw) {
    const p = parseGermanWord(raw);
    const w = p.stem.replace(/-$/, "");
    if (w.length > 5 && /(en|ern|eln)$/i.test(w)) {
      return w.replace(/(en|n)$/i, "");
    }
    return w;
  }

  function highlightWordInSentence(sentence, rawWord) {
    const p = parseGermanWord(rawWord);
    const stem = wordMatchStem(rawWord);
    if (!sentence || !stem) return escapeHtml(sentence);
    const candidates = [p.stem.replace(/-$/, ""), stem].filter((x) => x.length >= 2);
    const regex = new RegExp(`(${candidates.map(escapeRegExp).join("|")}[a-zäöüß]{0,4})`, "gi");
    const safe = escapeHtml(sentence);
    return safe.replace(regex, (m) => `<mark>${m}</mark>`);
  }

  // Irregular forms that can't be derived from the infinitive or the Pl:/Perf: info
  const IRREGULAR_FORMS = {
    backen: "bäckt backst", brechen: "bricht brichst brich", "dürfen": "darf darfst", empfehlen: "empfiehlt empfiehlst",
    essen: "isst iss", fahren: "fährt fährst", fallen: "fällt fällst", fangen: "fängt fängst",
    fressen: "frisst friss", geben: "gibt gibst gib", gefallen: "gefällt gefällst", haben: "hast hat habe hatte hatten",
    halten: "hält hältst", jeder: "jede jeden jedem jedes", helfen: "hilft hilfst hilf", "können": "kann kannst", laden: "lädt lädst",
    lassen: "lässt", laufen: "läuft läufst", lesen: "liest lies", "mögen": "mag magst",
    "müssen": "muss musst", nehmen: "nimmt nimmst nimm", raten: "rät rätst", schlafen: "schläft schläfst",
    schlagen: "schlägt schlägst", sehen: "sieht siehst sieh", sein: "bin bist ist sind seid war waren",
    sprechen: "spricht sprichst sprich", sterben: "stirbt", tragen: "trägt trägst", treffen: "trifft triffst triff",
    treten: "tritt trittst", vergessen: "vergisst vergiss", waschen: "wäscht wäschst", werden: "wird wirst wurde",
    werfen: "wirft wirfst wirf", wissen: "weiß weißt", wollen: "will willst"
  };
  const SEPARABLE_PREFIX = /^(zurück|statt|teil|fern|fest|nach|weg|weh|aus|auf|ein|mit|vor|los|her|hin|ab|an|zu|um)(.{3,})$/;

  function findVerbToken(tokens, infinitive) {
    const irregular = (IRREGULAR_FORMS[infinitive] || "").split(" ").filter(Boolean);
    const stem = infinitive.replace(/(en|n)$/, "");
    const endings = ["", "e", "st", "t", "en", "n", "et", "est", "te", "ten"];
    return tokens.find((t) => t.low === infinitive)
      || tokens.find((t) => irregular.includes(t.low))
      || tokens.find((t) => t.low.startsWith(stem) && endings.includes(t.low.slice(stem.length)));
  }

  // Locate the part(s) of the example sentence that belong to the word.
  // JS \b doesn't understand ä/ö/ü/ß, so whole tokens are compared instead.
  function findWordParts(sentence, w) {
    const core = parseGermanWord(w.word).stem.replace(/-$/, "").toLowerCase();
    const tokens = [...sentence.matchAll(/[a-zäöüß]+/gi)].map((m) => ({
      start: m.index, end: m.index + m[0].length, low: m[0].toLowerCase()
    }));
    const at = sentence.toLowerCase().indexOf(core);
    if (/[^a-zäöüß]/.test(core) && at >= 0) return [{ start: at, end: at + core.length }];

    const isVerb = w.pos === "v.";
    // Forms listed with the word: plural of nouns, participle of verbs
    const listed = String(w.extra || "").match(/^(?:Pl: die|Perf: (?:hat|ist))\s+([a-zäöüß]+)$/i);
    const forms = [core, listed ? listed[1].toLowerCase() : "", ...(isVerb ? [] : (IRREGULAR_FORMS[core] || "").split(" "))].filter(Boolean);
    const whole = tokens.find((t) => t.low === core) || tokens.find((t) => forms.includes(t.low));
    if (whole) return [whole];

    if (isVerb) {
      // "abfahren" -> "fährt ... ab", "spazieren gehen" -> "gehen ... spazieren"
      const split = core.match(/^(\S+)\s+(\S+)$/) || core.match(SEPARABLE_PREFIX);
      if (split) {
        const prefix = tokens.filter((t) => t.low === split[1]).pop();
        const verb = prefix && findVerbToken(tokens.filter((t) => t !== prefix), split[2]);
        if (verb) return [verb, prefix].sort((x, y) => x.start - y.start);
      }
      const verb = findVerbToken(tokens, core);
      if (verb) return [verb];
    }

    const stem = wordMatchStem(w.word).toLowerCase();
    if (stem.length >= 3) {
      const inflected = tokens.find((t) => t.low.startsWith(stem) && t.low.length - stem.length <= 4);
      if (inflected) return [inflected];
    }

    // Compounds: hide only the word itself ("Apfelsaft" -> "Apfel____")
    if (!isVerb && core.length >= 3) {
      for (const form of forms.slice().reverse()) {
        const t = tokens.find((x) => x.low.includes(form));
        if (t) {
          const start = t.start + t.low.lastIndexOf(form);
          return [{ start, end: start + form.length }];
        }
      }
    }
    return [];
  }

  function blankWordInSentence(w) {
    const blank = '<span class="cloze-blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>';
    const sentence = w.ex || "";
    const parts = findWordParts(sentence, w);
    if (!parts.length) {
      return { html: `${escapeHtml(sentence)} ${blank}`, matched: parseGermanWord(w.word).stem.replace(/-$/, "") };
    }
    let html = "";
    let pos = 0;
    parts.forEach((p) => {
      html += escapeHtml(sentence.slice(pos, p.start)) + blank;
      pos = p.end;
    });
    html += escapeHtml(sentence.slice(pos));
    return { html, matched: parts.map((p) => sentence.slice(p.start, p.end)).join(" … ") };
  }

  function sentenceContainsWord(sentence, rawWord) {
    const p = parseGermanWord(rawWord);
    const normSent = normalizeDe(sentence, false);
    const target = normalizeDe(p.stem.replace(/-$/, ""), false);
    if (!target || !normSent) return false;
    const stem = normalizeDe(wordMatchStem(rawWord), false);
    const tokens = normSent.split(/\s+/);
    return tokens.some((t) => {
      if (t === target) return true;
      if (stem.length >= 3 && t.includes(stem)) return true;
      // Handle separable verbs like "abfahren" -> "fährt ... ab"
      if (target.length >= 5 && /^(ab|an|auf|aus|ein|mit|vor|zu|zurück|fern)/.test(target)) {
        const pref = target.match(/^(zurück|fern|aus|auf|ein|mit|vor|ab|an|zu)/)[0];
        const rest = target.slice(pref.length).replace(/(en|n)$/, "");
        if (tokens.includes(pref) && normSent.includes(rest.slice(0, Math.max(3, rest.length)))) return true;
      }
      return false;
    });
  }

  function similarity(a, b) {
    a = normalizeDe(a, true);
    b = normalizeDe(b, true);
    if (!a || !b) return 0;
    if (a === b) return 1;
    const matrix = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        matrix[i][j] = Math.min(matrix[i - 1][j] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j - 1] + cost);
      }
    }
    return 1 - matrix[a.length][b.length] / Math.max(a.length, b.length);
  }

  // Initial data
  const rawGerman = Array.isArray(window.GERMAN_WORDS) ? window.GERMAN_WORDS : [];
  // IDs depend only on the word itself, so the lists can be reordered or extended freely
  const usedIds = new Set();
  function baseWordId(word) {
    let id = `de_${word}`;
    for (let n = 2; usedIds.has(id); n++) id = `de_${word}#${n}`;
    usedIds.add(id);
    return id;
  }
  const baseWords = rawGerman.map((item) => ({
    id: baseWordId(item[0]),
    word: item[0],
    pos: item[1],
    level: item[2],
    tr: item[3],
    ex: item[4],
    extra: item[5] || "",
    custom: false
  }));

  function loadJson(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  }

  let customWords = loadJson(CUSTOM_KEY, []);
  let progress = loadJson(STORAGE_KEY, {
    learned: {}, review: {}, favorite: {}, sentences: {}, seen: {}, daily: {}
  });
  let settings = Object.assign(
    { theme: "light", voiceURI: "", rate: 0.95, autoSpeak: false, autoAdvance: true },
    loadJson(SETTINGS_KEY, {})
  );

  ["learned", "review", "favorite", "sentences", "seen", "daily"].forEach((k) => {
    progress[k] = progress[k] || {};
  });

  // Move progress saved under the old position-based IDs ("de_12_der Abend") to the new ones
  function migrateWordIds() {
    let changed = false;
    ["learned", "review", "favorite", "sentences", "seen"].forEach((k) => {
      Object.keys(progress[k]).forEach((oldId) => {
        const m = oldId.match(/^de_\d+_(.+)$/);
        if (!m) return;
        const newId = `de_${m[1]}`;
        if (!(newId in progress[k])) progress[k][newId] = progress[k][oldId];
        delete progress[k][oldId];
        changed = true;
      });
    });
    return changed;
  }

  const saveProgress = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  if (migrateWordIds()) saveProgress();
  const saveCustomWords = () => localStorage.setItem(CUSTOM_KEY, JSON.stringify(customWords));
  const saveSettings = () => localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  const allWords = () => customWords.concat(baseWords);

  // State
  let mode = "flashcard";
  let deck = [];
  let deckIndex = 0;
  let fillType = "letters";
  let fillResolved = false;
  let fillBlanks = [];
  let fillClozeTarget = "";
  let lastFocusedBlank = null;
  let speakType = "word";
  let isListening = false;
  let recognition = null;
  let listFilter = "all";
  let listShown = LIST_PAGE_SIZE;
  let shuffledIds = null;
  let toastTimer = null;

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", settings.theme);
    const isDark = settings.theme === "dark";
    $("themeIconSun").classList.toggle("hidden", isDark);
    $("themeIconMoon").classList.toggle("hidden", !isDark);
  }

  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2200);
  }

  // Speech Synthesis (German)
  let cachedVoices = [];
  function populateVoices() {
    if (!("speechSynthesis" in window)) return;
    cachedVoices = window.speechSynthesis.getVoices() || [];
    const german = cachedVoices.filter((v) => /^de(-|_)/i.test(v.lang));
    const sel = $("voiceSelect");
    const prev = settings.voiceURI;
    sel.innerHTML = `<option value="">Varsayılan Almanca Ses (de-DE)</option>`;
    german
      .sort((a, b) => a.lang.localeCompare(b.lang) || a.name.localeCompare(b.name))
      .forEach((v) => {
        const opt = document.createElement("option");
        opt.value = v.voiceURI;
        opt.textContent = `${v.name} (${v.lang})`;
        sel.appendChild(opt);
      });
    sel.value = prev;
  }

  if ("speechSynthesis" in window) {
    populateVoices();
    window.speechSynthesis.onvoiceschanged = populateVoices;
  }

  function speakText(text, customRate) {
    if (!("speechSynthesis" in window)) {
      showToast("Tarayıcın sesli okumayı desteklemiyor.");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const chosen = cachedVoices.find((v) => v.voiceURI === settings.voiceURI);
    if (chosen) {
      utter.voice = chosen;
      utter.lang = chosen.lang;
    } else {
      const deDE = cachedVoices.find((v) => v.lang === "de-DE") || cachedVoices.find((v) => /^de/i.test(v.lang));
      if (deDE) utter.voice = deDE;
      utter.lang = "de-DE";
    }
    utter.rate = customRate ?? settings.rate ?? 0.95;
    window.speechSynthesis.speak(utter);
  }

  function bumpDaily() {
    const k = todayKey();
    progress.daily[k] = (progress.daily[k] || 0) + 1;
    saveProgress();
    $("todayBadge").textContent = `Bugün: ${progress.daily[k]}`;
  }

  function markSeen(id) {
    if (!progress.seen[id]) {
      progress.seen[id] = 1;
      bumpDaily();
    } else {
      progress.seen[id] += 1;
      saveProgress();
    }
  }

  function isNoun(w) {
    return !!parseGermanWord(w.word).article;
  }

  function updateStats() {
    const words = allWords();
    const total = words.length;
    const learnedCount = words.filter((w) => progress.learned[w.id]).length;
    const reviewCount = words.filter((w) => progress.review[w.id]).length;
    const favCount = words.filter((w) => progress.favorite[w.id]).length;
    const nounCount = words.filter(isNoun).length;
    const verbCount = words.filter((w) => w.pos === "v.").length;
    const sentCount = words.filter((w) => progress.sentences[w.id]).length;

    $("subtitleStats").textContent = `A1–A2 • ${total.toLocaleString("tr-TR")} kelime`;
    $("statTotal").textContent = total.toLocaleString("tr-TR");
    $("statLearned").textContent = learnedCount.toLocaleString("tr-TR");
    $("statReview").textContent = reviewCount.toLocaleString("tr-TR");
    $("statFav").textContent = favCount.toLocaleString("tr-TR");

    const pct = total ? Math.round((learnedCount / total) * 100) : 0;
    $("progressFill").style.width = `${pct}%`;
    $("progressPct").textContent = `%${pct}`;
    $("todayBadge").textContent = `Bugün: ${progress.daily[todayKey()] || 0}`;

    $("lcAll").textContent = total;
    $("lcFav").textContent = favCount;
    $("lcRev").textContent = reviewCount;
    $("lcLearned").textContent = learnedCount;
    $("lcNouns").textContent = nounCount;
    $("lcVerbs").textContent = verbCount;
    $("lcSent").textContent = sentCount;
  }

  function filterWords(group, level, query) {
    const q = (query || "").trim().toLowerCase();
    return allWords().filter((w) => {
      if (level !== "all" && w.level !== level) return false;
      if (group === "favorite" && !progress.favorite[w.id]) return false;
      if (group === "learned" && !progress.learned[w.id]) return false;
      if (group === "review" && !progress.review[w.id]) return false;
      if (group === "unseen" && (progress.learned[w.id] || progress.review[w.id])) return false;
      if (group === "nouns" && !isNoun(w)) return false;
      if (group === "verbs" && w.pos !== "v.") return false;
      if (group === "sentences" && !progress.sentences[w.id]) return false;
      if (q) {
        const hay = `${w.word} ${w.tr} ${w.ex} ${w.extra}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function rebuildDeck(keepWordId) {
    const group = $("filterSelect").value;
    const level = $("levelSelect").value;
    const sort = $("sortSelect").value;
    let items = filterWords(group, level, "");

    if (sort === "shuffle") {
      const known = new Set(shuffledIds || []);
      if (!items.every((w) => known.has(w.id))) {
        shuffledIds = shuffleArray(items.map((w) => w.id));
      }
      const order = new Map(shuffledIds.map((id, i) => [id, i]));
      items.sort((a, b) => (order.get(a.id) ?? 999999) - (order.get(b.id) ?? 999999));
    } else if (sort === "reviewFirst") {
      items.sort((a, b) => {
        const ar = progress.review[a.id] ? 0 : progress.learned[a.id] ? 2 : 1;
        const br = progress.review[b.id] ? 0 : progress.learned[b.id] ? 2 : 1;
        if (ar !== br) return ar - br;
        return parseGermanWord(a.word).stem.localeCompare(parseGermanWord(b.word).stem, "de");
      });
    } else {
      items.sort((a, b) => parseGermanWord(a.word).stem.localeCompare(parseGermanWord(b.word).stem, "de"));
    }

    deck = items;
    if (keepWordId) {
      const idx = deck.findIndex((w) => w.id === keepWordId);
      deckIndex = idx >= 0 ? idx : 0;
    } else if (deckIndex >= deck.length) {
      deckIndex = 0;
    }
    renderCurrent();
  }

  const currentWord = () => deck[deckIndex] || null;

  function setLevelBadge(el, level) {
    el.textContent = level;
    el.className = "badge badge-level";
    if (level === "A2") el.classList.add("level-a2");
  }

  function setArtikelBadge(el, rawWord) {
    const art = parseGermanWord(rawWord).article;
    if (!art) {
      el.className = "badge badge-artikel hidden";
      return;
    }
    el.textContent = art === "der" ? "der (eril)" : art === "die" ? "die (dişil)" : "das (nötr)";
    el.className = `badge badge-artikel is-${art}`;
  }

  function renderMiniStatusRow(container, w) {
    if (!w) { container.innerHTML = ""; return; }
    const isRev = !!progress.review[w.id];
    const isFav = !!progress.favorite[w.id];
    const isLearned = !!progress.learned[w.id];
    container.innerHTML = `
      <button class="mini-pill-btn review ${isRev ? "active" : ""}" data-act="review">🔄 ${isRev ? "Tekrar Listesinde" : "Tekrar Çıkart"}</button>
      <button class="mini-pill-btn fav ${isFav ? "active" : ""}" data-act="fav">${isFav ? "★ Favorilerde" : "☆ Favoriye Ekle"}</button>
      <button class="mini-pill-btn learned ${isLearned ? "active" : ""}" data-act="learned">✓ ${isLearned ? "Öğrenildi" : "Öğrenildi İşaretle"}</button>
    `;
    container.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.act;
        if (act === "review") toggleReview(w, false);
        if (act === "fav") toggleFavorite(w);
        if (act === "learned") toggleLearned(w, false);
        renderMiniStatusRow(container, w);
      });
    });
  }

  function toggleFavorite(w) {
    if (!w) return;
    if (progress.favorite[w.id]) {
      delete progress.favorite[w.id];
      showToast("Favorilerden çıkarıldı");
    } else {
      progress.favorite[w.id] = true;
      showToast("Favorilere eklendi ★");
    }
    saveProgress();
    updateStats();
    syncCardActionStates();
  }

  function toggleLearned(w, allowAdvance = true) {
    if (!w) return;
    if (progress.learned[w.id]) {
      delete progress.learned[w.id];
      showToast("Öğrenildi işareti kaldırıldı");
    } else {
      progress.learned[w.id] = true;
      delete progress.review[w.id];
      markSeen(w.id);
      showToast("Öğrenildi olarak kaydedildi ✓");
      if (allowAdvance && settings.autoAdvance && mode === "flashcard" && deck.length > 1) {
        setTimeout(() => goNext(), 360);
      }
    }
    saveProgress();
    updateStats();
    syncCardActionStates();
  }

  function toggleReview(w, reQueue = true) {
    if (!w) return;
    if (progress.review[w.id]) {
      delete progress.review[w.id];
      showToast("Tekrar listesinden çıkarıldı");
    } else {
      progress.review[w.id] = Date.now();
      delete progress.learned[w.id];
      markSeen(w.id);
      if (reQueue && mode === "flashcard" && deck.length > 3) {
        const insertAt = Math.min(deckIndex + 4, deck.length);
        deck.splice(insertAt, 0, w);
      }
      showToast("Tekrar karşına çıkartılacak 🔄");
    }
    saveProgress();
    updateStats();
    syncCardActionStates();
  }

  function syncCardActionStates() {
    const w = currentWord();
    if (!w) return;
    const isFav = !!progress.favorite[w.id];
    const isLearned = !!progress.learned[w.id];
    const isReview = !!progress.review[w.id];
    $("fcFavBtnTop").classList.toggle("active", isFav);
    $("btnMarkFav").classList.toggle("active", isFav);
    $("btnMarkFavText").textContent = isFav ? "Favorilerde" : "Favorilere Ekle";
    $("btnMarkLearned").classList.toggle("active", isLearned);
    $("btnMarkReview").classList.toggle("active", isReview);

    const statusBadge = $("fcStatusBadge");
    if (isLearned) {
      statusBadge.textContent = "Öğrenildi";
      statusBadge.className = "badge badge-status is-learned";
    } else if (isReview) {
      statusBadge.textContent = "Tekrar";
      statusBadge.className = "badge badge-status is-review";
    } else {
      statusBadge.className = "badge badge-status hidden";
    }
  }

  // Index of the closest noun in the given direction (wraps around), or -1
  function findNounIndex(from, dir) {
    for (let step = 0; step < deck.length; step++) {
      const idx = (((from + dir * step) % deck.length) + deck.length) % deck.length;
      if (isNoun(deck[idx])) return idx;
    }
    return -1;
  }

  function stepDeck(dir) {
    deckIndex = (deckIndex + dir + deck.length) % deck.length;
    if (mode === "fill" && fillType === "artikel") {
      const idx = findNounIndex(deckIndex, dir);
      if (idx >= 0) deckIndex = idx;
    }
  }

  function goNext() {
    if (!deck.length) return;
    stopListening();
    stepDeck(1);
    renderCurrent();
  }

  function goPrev() {
    if (!deck.length) return;
    stopListening();
    stepDeck(-1);
    renderCurrent();
  }

  function switchMode(newMode) {
    stopListening();
    if (window.GoetheApp) window.GoetheApp.stopVoice();
    mode = newMode;
    document.querySelectorAll(".mode-tab").forEach((t) => t.classList.toggle("active", t.dataset.mode === newMode));
    const hideDeckBar = newMode === "list" || newMode === "goethe";
    $("deckBar").classList.toggle("hidden", hideDeckBar);
    $("viewFlashcard").classList.toggle("hidden", newMode !== "flashcard");
    $("viewFill").classList.toggle("hidden", newMode !== "fill");
    $("viewSpeak").classList.toggle("hidden", newMode !== "speak");
    $("viewSentence").classList.toggle("hidden", newMode !== "sentence");
    $("viewList").classList.toggle("hidden", newMode !== "list");
    $("viewGoethe").classList.toggle("hidden", newMode !== "goethe");

    if (newMode === "list") {
      $("emptyState").classList.add("hidden");
      renderList();
    } else if (newMode === "goethe") {
      $("emptyState").classList.add("hidden");
      if (window.GoetheApp) window.GoetheApp.open();
      saveSession();
    } else {
      renderCurrent();
    }
  }

  // ---------- Resume where the user left off ----------
  let sessionReady = false; // don't overwrite the saved session before it is restored

  function saveSession() {
    if (!sessionReady) return;
    const w = currentWord();
    const session = {
      mode, fillType, speakType, listFilter, listShown, shuffledIds,
      group: $("filterSelect").value,
      level: $("levelSelect").value,
      sort: $("sortSelect").value,
      difficulty: $("fillDifficulty").value,
      listLevel: $("listLevelSelect").value,
      listSearch: $("listSearchInput").value,
      // Current word first; the following ones are fallbacks if it has left the filter meanwhile
      wordIds: deck.slice(deckIndex, deckIndex + 20).map((x) => x.id),
      deckIndex,
      sentDraft: mode === "sentence" && w ? { id: w.id, text: $("sentInput").value } : null,
      scrollY: Math.round(window.scrollY)
    };
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch {}
  }

  function restoreSession() {
    const s = loadJson(SESSION_KEY, null);
    if (!s || typeof s !== "object") {
      rebuildDeck();
      sessionReady = true;
      return;
    }
    const setSelect = (id, value) => {
      const el = $(id);
      if ([...el.options].some((o) => o.value === value)) el.value = value;
    };
    const setActive = (attr, value) => {
      const btns = [...document.querySelectorAll(`[${attr}]`)];
      if (!btns.some((b) => b.getAttribute(attr) === value)) return false;
      btns.forEach((b) => b.classList.toggle("active", b.getAttribute(attr) === value));
      return true;
    };
    setSelect("filterSelect", s.group);
    setSelect("levelSelect", s.level);
    setSelect("sortSelect", s.sort);
    setSelect("fillDifficulty", s.difficulty);
    setSelect("listLevelSelect", s.listLevel);
    $("listSearchInput").value = s.listSearch || "";
    if (setActive("data-fill-type", s.fillType)) fillType = s.fillType;
    if (setActive("data-speak-type", s.speakType)) speakType = s.speakType;
    // Quick filters such as "unseen" have no pill in the list view
    if ([...$("filterSelect").options].some((o) => o.value === s.listFilter)) {
      listFilter = s.listFilter;
      setActive("data-list-filter", s.listFilter);
    }
    listShown = Math.max(LIST_PAGE_SIZE, Number(s.listShown) || 0);
    shuffledIds = Array.isArray(s.shuffledIds) ? s.shuffledIds : null;
    if (document.querySelector(`.mode-tab[data-mode="${s.mode}"]`)) mode = s.mode;

    const inFilter = new Set(filterWords($("filterSelect").value, $("levelSelect").value, "").map((w) => w.id));
    const wordId = (Array.isArray(s.wordIds) ? s.wordIds : []).find((id) => inFilter.has(id));
    deckIndex = Math.max(0, Number(s.deckIndex) || 0);
    rebuildDeck(wordId);
    switchMode(mode);

    const w = currentWord();
    if (mode === "sentence" && w && s.sentDraft && s.sentDraft.id === w.id) $("sentInput").value = s.sentDraft.text;
    sessionReady = true;
    if (s.scrollY) requestAnimationFrame(() => window.scrollTo(0, s.scrollY));
  }

  window.addEventListener("pagehide", saveSession);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") saveSession(); });

  function renderCurrent() {
    updateStats();
    saveSession();
    if (mode === "list") { renderList(); return; }
    if (mode === "goethe") { if (window.GoetheApp) window.GoetheApp.open(); return; }
    const w = currentWord();
    const empty = !w;
    $("emptyState").classList.toggle("hidden", !empty);
    $("viewFlashcard").classList.toggle("hidden", empty || mode !== "flashcard");
    $("viewFill").classList.toggle("hidden", empty || mode !== "fill");
    $("viewSpeak").classList.toggle("hidden", empty || mode !== "speak");
    $("viewSentence").classList.toggle("hidden", empty || mode !== "sentence");
    $("deckPosition").textContent = empty ? "0 / 0" : `${deckIndex + 1} / ${deck.length}`;
    if (empty) return;

    if (mode === "flashcard") renderFlashcard(w);
    if (mode === "fill") renderFill(w);
    if (mode === "speak") renderSpeak(w);
    if (mode === "sentence") renderSentence(w);

    if (settings.autoSpeak && mode === "flashcard") {
      speakText(parseGermanWord(w.word).full);
    }
  }

  // 1. FLASHCARD
  function renderFlashcard(w) {
    $("flashcard").classList.remove("flipped");
    $("fcWord").innerHTML = renderColoredWord(w.word);
    $("fcWordBack").textContent = w.word;
    $("fcPos").textContent = w.pos;
    $("fcPosBack").textContent = w.pos;
    setLevelBadge($("fcLevel"), w.level);
    setLevelBadge($("fcLevelBack"), w.level);
    setArtikelBadge($("fcArtikelBadge"), w.word);
    $("fcMeaning").textContent = w.tr;

    const pill = $("fcExtraPill");
    pill.classList.toggle("hidden", !w.extra);
    if (w.extra) pill.textContent = w.extra;

    $("fcExample").innerHTML = highlightWordInSentence(w.ex, w.word);

    const userEx = progress.sentences[w.id];
    $("fcUserSentenceWrap").classList.toggle("hidden", !userEx);
    if (userEx) $("fcUserSentence").textContent = userEx;

    syncCardActionStates();
  }

  // 2. FILL / ARTIKEL
  function renderFill(w) {
    fillResolved = false;
    $("fillPos").textContent = w.pos;
    setLevelBadge($("fillLevel"), w.level);
    $("fillMeaning").textContent = w.tr;
    $("fillFeedback").classList.add("hidden");
    $("fillDifficultyWrap").classList.toggle("hidden", fillType !== "letters");
    $("fillLettersArea").classList.toggle("hidden", fillType !== "letters");
    $("fillClozeArea").classList.toggle("hidden", fillType !== "cloze");
    $("fillArtikelArea").classList.toggle("hidden", fillType !== "artikel");
    $("fillUmlautBar").classList.toggle("hidden", fillType === "artikel");
    $("fillHintBtn").classList.toggle("hidden", fillType !== "letters");
    $("fillCheckBtn").classList.toggle("hidden", fillType === "artikel");
    $("fillShowAnswerBtn").classList.toggle("hidden", fillType === "artikel");
    $("fillNextBtn").classList.add("hidden");

    const artHint = $("fillArtikelHint");
    if (fillType === "letters" && isNoun(w)) {
      setArtikelBadge(artHint, w.word);
    } else {
      artHint.className = "badge badge-artikel hidden";
    }

    if (fillType === "letters") {
      buildLetterSlots(w);
    } else if (fillType === "cloze") {
      const cloze = blankWordInSentence(w);
      fillClozeTarget = cloze.matched;
      $("clozeSentence").innerHTML = cloze.html;
      const inp = $("clozeInput");
      inp.value = "";
      inp.disabled = false;
      lastFocusedBlank = inp;
      setTimeout(() => inp.focus(), 60);
    } else {
      // Artikel quiz: advance to a noun if current isn't a noun
      if (!isNoun(w)) {
        const nextNounIdx = findNounIndex(deckIndex, 1);
        if (nextNounIdx === -1) {
          $("artikelNounDisplay").textContent = "—";
          $("artikelChoices").classList.add("hidden");
          showFillFeedback("info", "Bu filtrede artikelli isim (der/die/das) bulunamadı. Filtreden 'Tüm Kelimeler' veya 'Sadece İsimler' seçebilirsin.");
          renderMiniStatusRow($("fillStatusRow"), w);
          return;
        }
        deckIndex = nextNounIdx;
        w = deck[deckIndex];
        $("deckPosition").textContent = `${deckIndex + 1} / ${deck.length}`;
        $("fillPos").textContent = w.pos;
        setLevelBadge($("fillLevel"), w.level);
        $("fillMeaning").textContent = w.tr;
      }
      $("artikelChoices").classList.remove("hidden");
      const parsed = parseGermanWord(w.word);
      $("artikelNounDisplay").textContent = parsed.stem;
      document.querySelectorAll(".artikel-choice").forEach((b) => {
        b.classList.remove("right", "wrong");
        b.disabled = false;
      });
    }
    renderMiniStatusRow($("fillStatusRow"), w);
  }

  function buildLetterSlots(w) {
    const clean = parseGermanWord(w.word).stem.replace(/-$/, "");
    const ratio = parseFloat($("fillDifficulty").value) || 0.55;
    const indices = [];
    for (let i = 0; i < clean.length; i++) {
      if (/[a-zA-ZäöüßÄÖÜ]/.test(clean[i])) indices.push(i);
    }
    let pool = indices.slice();
    if (ratio <= 0.55 && pool.length > 2) pool = pool.slice(1);
    const hideCount = Math.max(1, Math.min(indices.length - (clean.length > 3 && ratio < 0.7 ? 1 : 0), Math.round(indices.length * ratio)));
    const hiddenSet = new Set(shuffleArray(pool).slice(0, hideCount));
    if (!hiddenSet.size && indices.length) hiddenSet.add(indices[indices.length - 1]);

    fillBlanks = [];
    lastFocusedBlank = null;
    const container = $("letterSlots");
    container.innerHTML = "";
    const inputs = [];

    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (!/[a-zA-ZäöüßÄÖÜ]/.test(ch)) {
        const sp = document.createElement("span");
        sp.className = "letter-tile punct";
        sp.textContent = ch;
        container.appendChild(sp);
      } else if (hiddenSet.has(i)) {
        const inp = document.createElement("input");
        inp.type = "text";
        inp.maxLength = 1;
        inp.autocomplete = "off";
        inp.autocapitalize = "none";
        inp.spellcheck = false;
        inp.className = "letter-tile blank";
        inp.setAttribute("aria-label", `${i + 1}. harf`);
        fillBlanks.push({ el: inp, expected: ch.toLowerCase(), rawChar: ch, revealed: false });
        inputs.push(inp);
        container.appendChild(inp);
      } else {
        const box = document.createElement("span");
        box.className = "letter-tile fixed";
        box.textContent = ch;
        container.appendChild(box);
      }
    }

    inputs.forEach((inp, idx) => {
      inp.addEventListener("focus", () => { lastFocusedBlank = inp; });
      inp.addEventListener("input", () => {
        inp.value = inp.value.replace(/[^a-zA-ZäöüßÄÖÜ]/g, "").slice(0, 1);
        inp.classList.remove("wrong", "correct");
        if (inp.value && idx < inputs.length - 1) {
          for (let n = idx + 1; n < inputs.length; n++) {
            if (!inputs[n].disabled) { inputs[n].focus(); break; }
          }
        }
      });
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !inp.value && idx > 0) {
          for (let p = idx - 1; p >= 0; p--) {
            if (!inputs[p].disabled) { inputs[p].focus(); break; }
          }
        } else if (e.key === "Enter") {
          if (fillResolved) goNext();
          else checkFill();
        }
      });
    });

    setTimeout(() => { if (inputs[0]) { inputs[0].focus(); lastFocusedBlank = inputs[0]; } }, 60);
  }

  function insertUmlautInFill(ch) {
    if (fillType === "cloze") {
      const inp = $("clozeInput");
      if (inp.disabled) return;
      const start = inp.selectionStart ?? inp.value.length;
      const end = inp.selectionEnd ?? inp.value.length;
      inp.value = inp.value.slice(0, start) + ch + inp.value.slice(end);
      inp.focus();
      inp.setSelectionRange(start + ch.length, start + ch.length);
      return;
    }
    const target = lastFocusedBlank && !lastFocusedBlank.disabled
      ? lastFocusedBlank
      : (fillBlanks.find((b) => !b.el.disabled && !b.el.value) || {}).el;
    if (!target) return;
    target.value = ch;
    target.dispatchEvent(new Event("input"));
  }

  function revealOneHint() {
    if (fillType !== "letters" || fillResolved) return;
    const cand = fillBlanks.find((b) => !b.revealed && b.el.value.toLowerCase() !== b.expected);
    if (!cand) return;
    cand.el.value = cand.rawChar;
    cand.el.classList.add("revealed");
    cand.el.disabled = true;
    cand.revealed = true;
    showToast("1 harf açıldı");
    const next = fillBlanks.find((b) => !b.el.disabled && !b.el.value);
    if (next) next.el.focus();
  }

  function showFillFeedback(type, html) {
    const fb = $("fillFeedback");
    fb.className = `feedback-banner ${type}`;
    fb.innerHTML = html;
    fb.classList.remove("hidden");
  }

  function checkFill() {
    const w = currentWord();
    if (!w) return;
    if (fillType === "letters") {
      let ok = true;
      let filled = 0;
      fillBlanks.forEach((b) => {
        const val = b.el.value.trim().toLowerCase();
        if (val) filled++;
        if (val === b.expected) {
          if (!b.revealed) b.el.classList.add("correct");
          b.el.classList.remove("wrong");
        } else {
          b.el.classList.add("wrong");
          b.el.classList.remove("correct");
          ok = false;
        }
      });
      if (!filled) { showFillFeedback("info", "Önce boş kutulara harf yaz 🙂"); return; }
      if (ok) {
        fillResolved = true;
        fillBlanks.forEach((b) => (b.el.disabled = true));
        markSeen(w.id);
        speakText(parseGermanWord(w.word).full);
        showFillFeedback("ok", `Harika! <strong>${renderColoredWord(w.word)}</strong>${w.extra ? ` <span style="opacity:.8">(${escapeHtml(w.extra)})</span>` : ""}<br><span style="font-weight:400">${highlightWordInSentence(w.ex, w.word)}</span>`);
        $("fillCheckBtn").classList.add("hidden");
        $("fillShowAnswerBtn").classList.add("hidden");
        $("fillNextBtn").classList.remove("hidden");
      } else {
        showFillFeedback("err", "Bazı harfler yanlış görünüyor. Kırmızı kutuları tekrar dene veya ipucu al.");
      }
    } else if (fillType === "cloze") {
      const val = normalizeDe($("clozeInput").value, false);
      const valFold = normalizeDe($("clozeInput").value, true);
      const targetCore = normalizeDe(parseGermanWord(w.word).stem.replace(/-$/, ""), false);
      const targetMatch = normalizeDe(fillClozeTarget, false);
      if (!val) { showFillFeedback("info", "Önce boşluğa gelecek kelimeyi yaz."); return; }
      const exactOk = val === targetMatch || val === targetCore;
      const foldOk = !exactOk && (valFold === normalizeDe(targetMatch, true) || valFold === normalizeDe(targetCore, true));
      if (exactOk || foldOk) {
        fillResolved = true;
        $("clozeInput").disabled = true;
        markSeen(w.id);
        speakText(w.ex);
        const note = foldOk ? " (Umlaut/ß yazımına dikkat: <strong>" + escapeHtml(fillClozeTarget) + "</strong>)" : "";
        showFillFeedback("ok", `Tebrikler! Doğru cevap: <strong>${escapeHtml(fillClozeTarget)}</strong>${note}<br><span style="font-weight:400">${highlightWordInSentence(w.ex, w.word)}</span>`);
        $("fillCheckBtn").classList.add("hidden");
        $("fillShowAnswerBtn").classList.add("hidden");
        $("fillNextBtn").classList.remove("hidden");
      } else {
        showFillFeedback("err", `Tam uymadı. İpucu: "${escapeHtml(fillClozeTarget[0])}..." ile başlıyor.`);
      }
    }
  }

  function revealFillAnswer() {
    const w = currentWord();
    if (!w) return;
    fillResolved = true;
    if (fillType === "letters") {
      fillBlanks.forEach((b) => {
        b.el.value = b.rawChar;
        b.el.disabled = true;
        if (!b.el.classList.contains("correct")) b.el.classList.add("revealed");
      });
    } else if (fillType === "cloze") {
      $("clozeInput").value = fillClozeTarget;
      $("clozeInput").disabled = true;
    }
    speakText(parseGermanWord(w.word).full);
    showFillFeedback("info", `Doğru cevap: <strong>${renderColoredWord(w.word)}</strong>${w.extra ? ` (${escapeHtml(w.extra)})` : ""}<br><span style="font-weight:400">${highlightWordInSentence(w.ex, w.word)}</span>`);
    $("fillCheckBtn").classList.add("hidden");
    $("fillShowAnswerBtn").classList.add("hidden");
    $("fillNextBtn").classList.remove("hidden");
  }

  // Artikel Quiz Click
  document.querySelectorAll(".artikel-choice").forEach((btn) => {
    btn.addEventListener("click", () => {
      const w = currentWord();
      if (!w || !isNoun(w) || fillResolved) return;
      const picked = btn.dataset.art;
      const correct = parseGermanWord(w.word).article;
      fillResolved = true;
      document.querySelectorAll(".artikel-choice").forEach((b) => {
        b.disabled = true;
        if (b.dataset.art === correct) b.classList.add("right");
        else if (b === btn) b.classList.add("wrong");
      });
      speakText(parseGermanWord(w.word).full);
      if (picked === correct) {
        markSeen(w.id);
        showFillFeedback("ok", `Doğru! <strong>${renderColoredWord(w.word)}</strong>${w.extra ? ` • ${escapeHtml(w.extra)}` : ""}`);
      } else {
        showFillFeedback("err", `Yanlış oldu — doğrusu: <strong>${renderColoredWord(w.word)}</strong>${w.extra ? ` • ${escapeHtml(w.extra)}` : ""}`);
      }
      $("fillNextBtn").classList.remove("hidden");
    });
  });

  // 3. SPEAKING (de-DE — manual start/stop: stays open across pauses)
  const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
  let wantListening = false;
  let pendingEval = false;
  let speakFinalText = "";
  let speakInterimText = "";
  let speakLastAlts = [];
  let speakActiveWord = null;

  function renderSpeak(w) {
    stopListening(false);
    $("speakPos").textContent = w.pos;
    setLevelBadge($("speakLevel"), w.level);
    $("transcriptBox").classList.add("hidden");
    $("speakFeedback").classList.add("hidden");
    $("speechUnsupported").classList.toggle("hidden", !!SpeechRecognitionAPI);
    $("micState").textContent = "Konuşmak için mikrofona bas (bitince tekrar bas)";

    if (speakType === "word") {
      $("speakTarget").innerHTML = renderColoredWord(w.word);
      $("speakMeaning").textContent = w.tr;
      $("speakInstruction").textContent = "Mikrofona bas ve kelimeyi Almanca olarak sesli söyle. Bitince tekrar bas.";
      $("speakRevealBtn").classList.add("hidden");
    } else if (speakType === "recall") {
      $("speakTarget").textContent = "???";
      $("speakMeaning").textContent = w.tr;
      $("speakInstruction").textContent = "Bu anlama gelen Almanca kelimeyi hatırla, mikrofona basıp söyle. Bitince tekrar bas.";
      $("speakRevealBtn").classList.remove("hidden");
    } else {
      $("speakTarget").innerHTML = renderColoredWord(w.word);
      $("speakMeaning").textContent = w.tr;
      $("speakInstruction").textContent = `"${parseGermanWord(w.word).stem}" kelimesini içeren Almanca cümleni söyle. Bitince mikrofona tekrar bas.`;
      $("speakRevealBtn").classList.add("hidden");
    }
    renderMiniStatusRow($("speakStatusRow"), w);
  }

  function finalizeSpokenEvaluation() {
    pendingEval = false;
    if (!speakActiveWord) return;
    const fullSpoken = `${speakFinalText} ${speakInterimText}`.trim();
    if (fullSpoken) {
      $("transcriptText").textContent = fullSpoken;
      $("transcriptBox").classList.remove("hidden");
      const candidates = speakLastAlts.length ? [fullSpoken, ...speakLastAlts] : [fullSpoken];
      evaluateSpokenTexts(candidates, speakActiveWord);
    } else {
      $("micState").textContent = "Ses algılanamadı. Tekrar denemek için mikrofona bas.";
    }
  }

  function stopListening(shouldEvaluate = false) {
    const wasListening = wantListening || isListening;
    wantListening = false;
    isListening = false;
    pendingEval = shouldEvaluate && wasListening;
    $("micBtn").classList.remove("listening");

    if (recognition) {
      try {
        recognition.stop();
        // Safety fallback in case browser doesn't fire onend promptly
        if (pendingEval) {
          setTimeout(() => { if (pendingEval) finalizeSpokenEvaluation(); }, 700);
        }
        return;
      } catch {}
    }
    if (pendingEval) finalizeSpokenEvaluation();
  }

  function beginRecognitionSession() {
    if (!wantListening || !SpeechRecognitionAPI) return;
    recognition = new SpeechRecognitionAPI();
    const chosenVoice = cachedVoices.find((v) => v.voiceURI === settings.voiceURI);
    recognition.lang = chosenVoice ? chosenVoice.lang : "de-DE";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;

    recognition.onresult = (event) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        if (res.isFinal) {
          speakFinalText += res[0].transcript + " ";
          for (let j = 0; j < res.length; j++) {
            const alt = res[j].transcript.trim();
            if (alt && !speakLastAlts.includes(alt)) speakLastAlts.push(alt);
          }
        } else {
          interim += res[0].transcript;
        }
      }
      speakInterimText = interim;
      const shown = `${speakFinalText} ${speakInterimText}`.trim();
      if (shown) {
        $("transcriptText").textContent = shown;
        $("transcriptBox").classList.remove("hidden");
      }
    };

    recognition.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        stopListening(false);
        $("micState").textContent = "Mikrofon izni verilmedi. Tarayıcı ayarlarından izin ver.";
      } else if (e.error === "no-speech" && wantListening) {
        // Ignore silence timeout while user hasn't pressed stop
      } else if (e.error === "aborted") {
        // Manual stop
      }
    };

    recognition.onend = () => {
      if (wantListening) {
        // Browser auto-stopped after a pause; keep listening until user clicks mic again
        try {
          beginRecognitionSession();
        } catch {
          stopListening(false);
        }
      } else {
        isListening = false;
        $("micBtn").classList.remove("listening");
        if (pendingEval) finalizeSpokenEvaluation();
      }
    };

    try {
      recognition.start();
    } catch {
      stopListening(false);
    }
  }

  function startListening() {
    const w = currentWord();
    if (!w) return;
    if (!SpeechRecognitionAPI) {
      $("speechUnsupported").classList.remove("hidden");
      showToast("Bu tarayıcıda mikrofon tanıma desteklenmiyor.");
      return;
    }
    if (wantListening || isListening) {
      stopListening(true);
      return;
    }
    window.speechSynthesis && window.speechSynthesis.cancel();
    speakFinalText = "";
    speakInterimText = "";
    speakLastAlts = [];
    speakActiveWord = w;
    wantListening = true;
    isListening = true;
    $("micBtn").classList.add("listening");
    $("micState").textContent = "Dinliyorum... Bitince mikrofona tekrar bas";
    $("transcriptBox").classList.add("hidden");
    $("speakFeedback").classList.add("hidden");
    beginRecognitionSession();
  }

  function evaluateSpokenTexts(alts, w) {
    const parsed = parseGermanWord(w.word);
    const spokenBest = alts[0] || "";
    const fb = $("speakFeedback");

    if (speakType === "inSentence") {
      const matched = alts.some((a) => sentenceContainsWord(a, w.word));
      fb.className = `feedback-banner ${matched ? "ok" : "err"}`;
      fb.innerHTML = matched
        ? `Harika! <strong>${escapeHtml(parsed.stem)}</strong> kelimesini cümle içinde doğru söyledin.`
        : `Cümlende <strong>${escapeHtml(parsed.stem)}</strong> net algılanmadı. Tekrar deneyebilirsin.`;
      if (matched) markSeen(w.id);
      fb.classList.remove("hidden");
      $("micState").textContent = "Tekrar denemek için mikrofona bas";
      return;
    }

    let bestScore = 0;
    alts.forEach((a) => {
      bestScore = Math.max(bestScore, similarity(a, parsed.full), similarity(a, parsed.stem));
      normalizeDe(a, false).split(/\s+/).forEach((tok) => {
        bestScore = Math.max(bestScore, similarity(tok, parsed.stem));
      });
    });

    const pct = Math.round(bestScore * 100);
    if (speakType === "recall") $("speakTarget").innerHTML = renderColoredWord(w.word);

    if (pct >= 78) {
      markSeen(w.id);
      fb.className = "feedback-banner ok";
      fb.innerHTML = `Harika telaffuz! Benzerlik: <strong>%${pct}</strong> — Hedef: <strong>${renderColoredWord(w.word)}</strong>`;
    } else if (pct >= 55) {
      fb.className = "feedback-banner info";
      fb.innerHTML = `Çok yaklaştın! (%${pct}) Doğrusu: <strong>${renderColoredWord(w.word)}</strong>. Dinleyip bir kez daha dene.`;
    } else {
      fb.className = "feedback-banner err";
      fb.innerHTML = `Algılanan: "<em>${escapeHtml(spokenBest)}</em>" (%${pct}). Doğrusu: <strong>${renderColoredWord(w.word)}</strong>.`;
    }
    fb.classList.remove("hidden");
    $("micState").textContent = "Tekrar denemek için mikrofona bas";
  }

  // 4. SENTENCE MODE
  function renderSentence(w) {
    $("sentPos").textContent = w.pos;
    setLevelBadge($("sentLevel"), w.level);
    $("sentWord").innerHTML = renderColoredWord(w.word);
    $("sentMeaning").textContent = w.tr;

    const pill = $("sentExtraPill");
    pill.classList.toggle("hidden", !w.extra);
    if (w.extra) pill.textContent = w.extra;

    $("sentExampleText").innerHTML = highlightWordInSentence(w.ex, w.word);
    $("sentExampleBox").classList.add("hidden");
    $("sentToggleExampleBtn").textContent = "Örnek Cümleyi Göster";
    $("sentFeedback").classList.add("hidden");

    const saved = progress.sentences[w.id] || "";
    $("sentInput").value = saved;
    $("savedSentencesBox").classList.toggle("hidden", !saved);
    if (saved) $("savedSentenceText").textContent = saved;
    renderMiniStatusRow($("sentStatusRow"), w);
  }

  function validateAndSaveSentence() {
    const w = currentWord();
    if (!w) return;
    const text = $("sentInput").value.trim();
    const fb = $("sentFeedback");
    if (!text) {
      fb.className = "feedback-banner info";
      fb.textContent = "Önce yukarıdaki kutuya bir Almanca cümle yaz 🙂";
      fb.classList.remove("hidden");
      return;
    }

    const hasWord = sentenceContainsWord(text, w.word);
    const wordCount = text.split(/\s+/).filter(Boolean).length;
    const tips = [];
    if (!/^[A-ZÄÖÜ]/.test(text)) tips.push("Cümleye büyük harfle başla (Almancada tüm isimler de büyük harfle başlar!).");
    if (!/[.!?]$/.test(text)) tips.push("Sonuna nokta, soru veya ünlem işareti ekle.");
    if (wordCount < 3) tips.push("Biraz daha uzun bir cümle kurarsan kelime daha iyi yerleşir.");

    progress.sentences[w.id] = text;
    markSeen(w.id);
    saveProgress();
    updateStats();
    $("savedSentencesBox").classList.remove("hidden");
    $("savedSentenceText").textContent = text;

    if (hasWord) {
      fb.className = "feedback-banner ok";
      fb.innerHTML = `Cümlen kaydedildi! <strong>${escapeHtml(parseGermanWord(w.word).stem)}</strong> kelimesini güzelce kullanmışsın.` + (tips.length ? `<br><span style="font-weight:400;font-size:13px;">Küçük not: ${tips.join(" ")}</span>` : "");
    } else {
      fb.className = "feedback-banner err";
      fb.innerHTML = `Cümlen kaydedildi ama içinde <strong>${escapeHtml(parseGermanWord(w.word).stem)}</strong> kelimesini göremedim. İstersen ekleyip tekrar kaydet!`;
    }
    fb.classList.remove("hidden");
  }

  // 5. LIST VIEW
  function renderList() {
    const q = $("listSearchInput").value;
    const level = $("listLevelSelect").value;
    const items = filterWords(listFilter, level, q);
    const total = items.length;
    saveSession();
    $("listSummary").textContent = `${total.toLocaleString("tr-TR")} kelime gösteriliyor` + (total > listShown ? ` (ilk ${listShown} tanesi)` : "");

    const container = $("wordListContainer");
    const slice = items.slice(0, listShown);
    if (!slice.length) {
      container.innerHTML = `<div class="empty-state"><div class="empty-icon">🔍</div><h2>Kelime bulunamadı</h2><p>Arama metnini veya filtreyi değiştirmeyi dene.</p></div>`;
      $("loadMoreBtn").classList.add("hidden");
      return;
    }

    container.innerHTML = slice.map((w) => {
      const isFav = !!progress.favorite[w.id];
      const isRev = !!progress.review[w.id];
      const isLearned = !!progress.learned[w.id];
      const userSent = progress.sentences[w.id];
      const levelCls = w.level === "A2" ? "level-a2" : "";
      return `
        <div class="word-row" data-id="${escapeHtml(w.id)}">
          <div class="word-row-main" data-open-id="${escapeHtml(w.id)}">
            <div class="word-row-top">
              <span class="word-row-en">${renderColoredWord(w.word)}</span>
              <span class="badge badge-pos">${escapeHtml(w.pos)}</span>
              <span class="badge badge-level ${levelCls}">${escapeHtml(w.level)}</span>
              ${w.extra ? `<span class="word-row-extra">• ${escapeHtml(w.extra)}</span>` : ""}
              ${w.custom ? `<span class="badge" style="background:var(--fav-soft);color:var(--fav);">Özel</span>` : ""}
            </div>
            <div class="word-row-tr">${escapeHtml(w.tr)}</div>
            ${w.ex ? `<div class="word-row-ex">${escapeHtml(w.ex)}</div>` : ""}
            ${userSent ? `<div class="word-row-custom-sent">✎ ${escapeHtml(userSent)}</div>` : ""}
          </div>
          <div class="word-row-actions">
            <button class="row-icon-btn speak" data-act="speak" title="Dinle" aria-label="Dinle">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            </button>
            <button class="row-icon-btn fav ${isFav ? "active" : ""}" data-act="fav" title="Favorilere ekle" aria-label="Favorilere ekle">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </button>
            <button class="row-icon-btn review ${isRev ? "active" : ""}" data-act="review" title="Tekrar karşıma çıkart" aria-label="Tekrar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
            </button>
            <button class="row-icon-btn learned ${isLearned ? "active" : ""}" data-act="learned" title="Öğrenildi" aria-label="Öğrenildi">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
            </button>
            ${w.custom ? `
            <button class="row-icon-btn del" data-act="delete" title="Sil" aria-label="Sil">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
            </button>` : ""}
          </div>
        </div>`;
    }).join("");

    $("loadMoreBtn").classList.toggle("hidden", total <= listShown);
  }

  // Wire events
  document.querySelectorAll(".mode-tab").forEach((t) => t.addEventListener("click", () => switchMode(t.dataset.mode)));
  document.querySelectorAll(".stat-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const f = pill.dataset.quickFilter;
      $("filterSelect").value = f;
      listFilter = f;
      shuffledIds = null;
      rebuildDeck();
      if (mode === "list") {
        document.querySelectorAll(".list-pill").forEach((p) => p.classList.toggle("active", p.dataset.listFilter === f));
        renderList();
      }
    });
  });

  $("filterSelect").addEventListener("change", () => { shuffledIds = null; rebuildDeck(); });
  $("levelSelect").addEventListener("change", () => { shuffledIds = null; rebuildDeck(); });
  $("sortSelect").addEventListener("change", () => { shuffledIds = $("sortSelect").value === "shuffle" ? null : shuffledIds; rebuildDeck(); });
  $("reshuffleBtn").addEventListener("click", () => { $("sortSelect").value = "shuffle"; shuffledIds = null; rebuildDeck(); showToast("Kelimeler karıştırıldı"); });
  $("resetFilterBtn").addEventListener("click", () => { $("filterSelect").value = "all"; $("levelSelect").value = "all"; rebuildDeck(); });

  $("flashcard").addEventListener("click", (e) => { if (!e.target.closest("button")) $("flashcard").classList.toggle("flipped"); });
  $("flashcard").addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); $("flashcard").classList.toggle("flipped"); } });
  $("fcSpeakBtn").addEventListener("click", (e) => { e.stopPropagation(); const w = currentWord(); if (w) speakText(parseGermanWord(w.word).full); });
  $("fcSpeakSlowBtn").addEventListener("click", (e) => { e.stopPropagation(); const w = currentWord(); if (w) speakText(parseGermanWord(w.word).full, 0.62); });
  $("fcSpeakBackBtn").addEventListener("click", (e) => { e.stopPropagation(); const w = currentWord(); if (w) speakText(parseGermanWord(w.word).full); });
  $("fcSpeakExampleBtn").addEventListener("click", (e) => { e.stopPropagation(); const w = currentWord(); if (w) speakText(w.ex); });
  $("fcSpeakUserExBtn").addEventListener("click", (e) => { e.stopPropagation(); const w = currentWord(); if (w && progress.sentences[w.id]) speakText(progress.sentences[w.id]); });
  $("fcFavBtnTop").addEventListener("click", (e) => { e.stopPropagation(); toggleFavorite(currentWord()); });

  $("btnMarkFav").addEventListener("click", () => toggleFavorite(currentWord()));
  $("btnMarkLearned").addEventListener("click", () => toggleLearned(currentWord(), true));
  $("btnMarkReview").addEventListener("click", () => toggleReview(currentWord(), true));
  $("fcNextBtn").addEventListener("click", goNext);
  $("fcPrevBtn").addEventListener("click", goPrev);
  $("jumpFillBtn").addEventListener("click", () => switchMode("fill"));
  $("jumpSpeakBtn").addEventListener("click", () => switchMode("speak"));
  $("jumpSentenceBtn").addEventListener("click", () => switchMode("sentence"));

  // Fill mode
  document.querySelectorAll("[data-fill-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      fillType = btn.dataset.fillType;
      document.querySelectorAll("[data-fill-type]").forEach((b) => b.classList.toggle("active", b === btn));
      const w = currentWord();
      if (w) renderFill(w);
    });
  });
  $("fillDifficulty").addEventListener("change", () => { const w = currentWord(); if (w) renderFill(w); });
  $("fillSpeakBtn").addEventListener("click", () => { const w = currentWord(); if (w) speakText(parseGermanWord(w.word).full); });
  $("fillHintBtn").addEventListener("click", revealOneHint);
  $("fillCheckBtn").addEventListener("click", checkFill);
  $("fillShowAnswerBtn").addEventListener("click", revealFillAnswer);
  $("fillSkipBtn").addEventListener("click", goNext);
  $("fillNextBtn").addEventListener("click", goNext);
  $("clozeInput").addEventListener("keydown", (e) => { if (e.key === "Enter") { if (fillResolved) goNext(); else checkFill(); } });

  document.querySelectorAll("#fillUmlautBar .umlaut-btn").forEach((btn) => {
    btn.addEventListener("click", () => insertUmlautInFill(btn.dataset.char));
  });
  document.querySelectorAll(".sent-umlaut").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ta = $("sentInput");
      const ch = btn.dataset.char;
      const start = ta.selectionStart ?? ta.value.length;
      const end = ta.selectionEnd ?? ta.value.length;
      ta.value = ta.value.slice(0, start) + ch + ta.value.slice(end);
      ta.focus();
      ta.setSelectionRange(start + ch.length, start + ch.length);
    });
  });

  // Speak mode
  document.querySelectorAll("[data-speak-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      speakType = btn.dataset.speakType;
      document.querySelectorAll("[data-speak-type]").forEach((b) => b.classList.toggle("active", b === btn));
      const w = currentWord();
      if (w) renderSpeak(w);
    });
  });
  $("micBtn").addEventListener("click", startListening);
  $("speakListenBtn").addEventListener("click", () => { const w = currentWord(); if (w) speakText(parseGermanWord(w.word).full); });
  $("speakSlowBtn").addEventListener("click", () => { const w = currentWord(); if (w) speakText(parseGermanWord(w.word).full, 0.62); });
  $("speakRevealBtn").addEventListener("click", () => { const w = currentWord(); if (w) $("speakTarget").innerHTML = renderColoredWord(w.word); });
  $("speakSelfCheckBtn").addEventListener("click", () => {
    const w = currentWord();
    if (!w) return;
    markSeen(w.id);
    const fb = $("speakFeedback");
    fb.className = "feedback-banner ok";
    fb.innerHTML = `Kaydedildi! <strong>${renderColoredWord(w.word)}</strong> kelimesini sesli tekrar ettin.`;
    fb.classList.remove("hidden");
  });
  $("speakPrevBtn").addEventListener("click", goPrev);
  $("speakNextBtn").addEventListener("click", goNext);

  // Sentence mode
  $("sentListenWordBtn").addEventListener("click", () => { const w = currentWord(); if (w) speakText(parseGermanWord(w.word).full); });
  $("sentToggleExampleBtn").addEventListener("click", () => {
    const isHidden = $("sentExampleBox").classList.toggle("hidden");
    $("sentToggleExampleBtn").textContent = isHidden ? "Örnek Cümleyi Göster" : "Örnek Cümleyi Gizle";
  });
  $("sentListenExampleBtn").addEventListener("click", () => { const w = currentWord(); if (w) speakText(w.ex); });
  $("sentReadMineBtn").addEventListener("click", () => {
    const txt = $("sentInput").value.trim();
    if (txt) speakText(txt); else showToast("Önce bir cümle yaz.");
  });
  $("sentSaveBtn").addEventListener("click", validateAndSaveSentence);
  $("sentDeleteSavedBtn").addEventListener("click", () => {
    const w = currentWord();
    if (!w) return;
    delete progress.sentences[w.id];
    saveProgress(); updateStats();
    $("savedSentencesBox").classList.add("hidden");
    $("sentInput").value = "";
    showToast("Cümle silindi");
  });
  $("sentPrevBtn").addEventListener("click", goPrev);
  $("sentNextBtn").addEventListener("click", goNext);

  // List events
  $("listSearchInput").addEventListener("input", () => { listShown = LIST_PAGE_SIZE; renderList(); });
  $("listLevelSelect").addEventListener("change", () => { listShown = LIST_PAGE_SIZE; renderList(); });
  document.querySelectorAll(".list-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      listFilter = pill.dataset.listFilter;
      listShown = LIST_PAGE_SIZE;
      document.querySelectorAll(".list-pill").forEach((p) => p.classList.toggle("active", p === pill));
      renderList();
    });
  });
  $("loadMoreBtn").addEventListener("click", () => { listShown += LIST_PAGE_SIZE; renderList(); });
  $("studyThisListBtn").addEventListener("click", () => {
    $("filterSelect").value = listFilter;
    $("levelSelect").value = $("listLevelSelect").value;
    shuffledIds = null;
    rebuildDeck();
    switchMode("flashcard");
  });
  $("wordListContainer").addEventListener("click", (e) => {
    const row = e.target.closest(".word-row");
    if (!row) return;
    const id = row.dataset.id;
    const w = allWords().find((x) => x.id === id);
    if (!w) return;
    const btn = e.target.closest("[data-act]");
    if (btn) {
      const act = btn.dataset.act;
      if (act === "speak") speakText(parseGermanWord(w.word).full);
      if (act === "fav") { toggleFavorite(w); renderList(); }
      if (act === "review") { toggleReview(w, false); renderList(); }
      if (act === "learned") { toggleLearned(w, false); renderList(); }
      if (act === "delete" && confirm(`"${w.word}" kelimesini silmek istiyor musun?`)) {
        customWords = customWords.filter((x) => x.id !== id);
        delete progress.favorite[id]; delete progress.learned[id]; delete progress.review[id]; delete progress.sentences[id];
        saveCustomWords(); saveProgress(); updateStats(); renderList();
        showToast("Kelime silindi");
      }
      return;
    }
    if (e.target.closest("[data-open-id]")) {
      $("filterSelect").value = listFilter;
      $("levelSelect").value = $("listLevelSelect").value;
      rebuildDeck(id);
      switchMode("flashcard");
    }
  });

  // Modals
  const closeAddModal = () => $("addWordModal").classList.add("hidden");
  $("openAddWordBtn").addEventListener("click", () => { $("addWordModal").classList.remove("hidden"); $("newWordDe").focus(); });
  $("closeAddWordBtn").addEventListener("click", closeAddModal);
  $("cancelAddWordBtn").addEventListener("click", closeAddModal);
  $("addWordModal").addEventListener("click", (e) => { if (e.target === $("addWordModal")) closeAddModal(); });
  $("addWordForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const de = $("newWordDe").value.trim();
    const tr = $("newWordTr").value.trim();
    if (!de || !tr) return;
    const newItem = {
      id: `custom_${Date.now()}`,
      word: de,
      pos: $("newWordPos").value,
      level: $("newWordLevel").value,
      tr,
      extra: $("newWordExtra").value.trim(),
      ex: $("newWordEx").value.trim() || `Ich lerne heute "${de}".`,
      custom: true
    };
    customWords.unshift(newItem);
    saveCustomWords();
    $("addWordForm").reset();
    closeAddModal();
    rebuildDeck(newItem.id);
    showToast(`"${de}" eklendi!`);
  });

  const closeSettings = () => $("settingsModal").classList.add("hidden");
  $("openSettingsBtn").addEventListener("click", () => {
    populateVoices();
    $("voiceSelect").value = settings.voiceURI || "";
    $("speechRateRange").value = settings.rate;
    $("speechRateVal").textContent = `${Number(settings.rate).toFixed(2)}x`;
    $("autoSpeakToggle").checked = !!settings.autoSpeak;
    $("autoAdvanceToggle").checked = !!settings.autoAdvance;
    $("settingsModal").classList.remove("hidden");
  });
  $("closeSettingsBtn").addEventListener("click", closeSettings);
  $("settingsModal").addEventListener("click", (e) => { if (e.target === $("settingsModal")) closeSettings(); });
  $("voiceSelect").addEventListener("change", () => { settings.voiceURI = $("voiceSelect").value; saveSettings(); });
  $("speechRateRange").addEventListener("input", () => { settings.rate = parseFloat($("speechRateRange").value); $("speechRateVal").textContent = `${settings.rate.toFixed(2)}x`; saveSettings(); });
  $("autoSpeakToggle").addEventListener("change", () => { settings.autoSpeak = $("autoSpeakToggle").checked; saveSettings(); });
  $("autoAdvanceToggle").addEventListener("change", () => { settings.autoAdvance = $("autoAdvanceToggle").checked; saveSettings(); });
  $("testVoiceBtn").addEventListener("click", () => speakText("Guten Tag! Wie geht es dir?"));
  $("resetProgressBtn").addEventListener("click", () => {
    if (confirm("Tüm favori, öğrenildi, tekrar ve yazdığın cümleleri silmek istediğine emin misin?")) {
      progress = { learned: {}, review: {}, favorite: {}, sentences: {}, seen: {}, daily: {} };
      saveProgress(); updateStats(); rebuildDeck();
      showToast("İlerleme sıfırlandı");
      closeSettings();
    }
  });

  $("themeToggleBtn").addEventListener("click", () => {
    settings.theme = settings.theme === "dark" ? "light" : "dark";
    saveSettings();
    applyTheme();
  });

  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (!$("addWordModal").classList.contains("hidden") || !$("settingsModal").classList.contains("hidden")) {
      if (e.key === "Escape") { closeAddModal(); closeSettings(); }
      return;
    }
    if (mode !== "flashcard") return;
    const w = currentWord();
    if (!w) return;
    if (e.key === " ") { e.preventDefault(); $("flashcard").classList.toggle("flipped"); }
    else if (e.key === "ArrowRight") { e.preventDefault(); goNext(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); goPrev(); }
    else if (e.key.toLowerCase() === "d") speakText(parseGermanWord(w.word).full);
    else if (e.key.toLowerCase() === "f") toggleFavorite(w);
    else if (e.key.toLowerCase() === "r") toggleReview(w, true);
    else if (e.key.toLowerCase() === "o") toggleLearned(w, true);
  });

  // Expose helpers for Goethe module
  window.DeApp = {
    speakText,
    showToast,
    getMode: () => mode,
    getVoiceLang: () => {
      const chosen = cachedVoices.find((v) => v.voiceURI === settings.voiceURI);
      return chosen ? chosen.lang : "de-DE";
    }
  };

  // Boot
  applyTheme();
  updateStats();
  restoreSession();
})();
