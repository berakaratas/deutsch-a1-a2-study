(() => {
  "use strict";

  const G_KEY = "deutsch_a1a2_goethe_progress_v1";
  const G_SESSION_KEY = "deutsch_a1a2_goethe_session_v1";
  const AI_KEY_STORAGE = "deutsch_a1a2_gemini_key_v1";
  const data = window.GOETHE_DATA;
  if (!data) return;

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function loadJson(key, fb) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fb;
    } catch {
      return fb;
    }
  }

  let gProg = loadJson(G_KEY, {
    drafts: {},       // writingId -> text
    scores: {},       // writingId -> { score, max }
    doneSpeak: {},    // scenarioId -> true
    doneForms: {},    // formId -> true
    kalip: {}         // "A1|pattern" -> true (learned)
  });
  gProg.drafts = gProg.drafts || {};
  gProg.scores = gProg.scores || {};
  gProg.doneSpeak = gProg.doneSpeak || {};
  gProg.doneForms = gProg.doneForms || {};
  gProg.kalip = gProg.kalip || {};

  const saveG = () => localStorage.setItem(G_KEY, JSON.stringify(gProg));
  const getApiKey = () => (localStorage.getItem(AI_KEY_STORAGE) || "").trim();
  const speak = (text, rate) => window.DeApp && window.DeApp.speakText(text, rate);
  const toast = (msg) => window.DeApp && window.DeApp.showToast(msg);

  const SUBS = ["plan", "hoeren", "lesen", "schreiben", "sprechen", "deneme", "kalip", "redemittel"];
  const EXAM_SUBS = ["plan", "hoeren", "lesen", "deneme"]; // drawn by exam.js, always one level at a time
  let activeSub = "plan";
  let speakKind = "cards";    // cards | dialog
  let activeLevel = "all";    // all | A1 | A2
  let activeScenarioId = data.speaking[0].id;
  let chatHistory = [];       // { role: 'bot'|'user', text, tr?, feedback?, isAi? }
  let turnIndex = 0;
  let scenarioScore = 0;
  let scenarioDone = false;
  let aiFreeMode = false;

  let writeKind = "email";    // email | form
  let activeWriteId = data.writing[0].id;
  let activeFormId = data.forms[0].id;

  let kHide = false;          // hide the German side for self-testing
  let kTodoOnly = false;      // show only patterns not learned yet
  let formDrafts = {};        // formId -> { fieldId: value }

  // ---------- Resume where the user left off ----------
  function saveGSession() {
    const s = {
      activeSub, speakKind, activeLevel, activeScenarioId, chatHistory, turnIndex, scenarioScore, scenarioDone, aiFreeMode,
      writeKind, activeWriteId, activeFormId, formDrafts, chatDraft: $("gChatInput").value,
      kHide, kTodoOnly, kSearch: $("kSearch").value
    };
    try { localStorage.setItem(G_SESSION_KEY, JSON.stringify(s)); } catch {}
  }

  function restoreGSession() {
    const s = loadJson(G_SESSION_KEY, null);
    if (!s || typeof s !== "object") return;
    const has = (list, id) => list.some((x) => x.id === id);
    if (SUBS.includes(s.activeSub)) activeSub = s.activeSub;
    // Sessions saved before the cards existed were always in the dialogue
    speakKind = s.speakKind === "cards" ? "cards" : "dialog";
    if (["all", "A1", "A2"].includes(s.activeLevel)) activeLevel = s.activeLevel;
    if (["email", "form"].includes(s.writeKind)) writeKind = s.writeKind;
    if (has(data.writing, s.activeWriteId)) activeWriteId = s.activeWriteId;
    if (has(data.forms, s.activeFormId)) activeFormId = s.activeFormId;
    formDrafts = s.formDrafts || {};
    kHide = !!s.kHide;
    kTodoOnly = !!s.kTodoOnly;
    $("kSearch").value = s.kSearch || "";
    $("gChatInput").value = s.chatDraft || "";

    const sc = data.speaking.find((x) => x.id === s.activeScenarioId);
    if (!sc) return;
    activeScenarioId = sc.id;
    if (!Array.isArray(s.chatHistory) || !(s.scenarioDone || s.turnIndex < sc.turns.length)) return;
    chatHistory = s.chatHistory;
    turnIndex = s.turnIndex;
    scenarioScore = s.scenarioScore || 0;
    scenarioDone = !!s.scenarioDone;
    aiFreeMode = !!s.aiFreeMode && !!getApiKey();
    // Page was closed while the AI was still answering: hand the text back to resend
    const last = chatHistory[chatHistory.length - 1];
    if (last && last.role === "user") {
      chatHistory.pop();
      if (!$("gChatInput").value) $("gChatInput").value = last.text;
    }
  }

  window.addEventListener("pagehide", saveGSession);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") saveGSession(); });

  let gRec = null;
  let gListening = false;

  // Common German nouns that should be capitalized in A1/A2 texts
  const COMMON_NOUNS = [
    "name", "alter", "land", "stadt", "beruf", "hobby", "hobbys", "freund", "freundin",
    "freunde", "tag", "tage", "woche", "wochen", "monat", "jahr", "uhr", "zeit", "termin",
    "party", "geburtstag", "urlaub", "wetter", "sonne", "regen", "meer", "strand", "hotel",
    "zimmer", "doppelzimmer", "einzelzimmer", "frühstück", "parkplatz", "preis", "geld",
    "kurs", "deutschkurs", "prüfung", "schule", "unterricht", "arbeit", "büro", "wohnung",
    "haus", "küche", "bad", "balkon", "bahnhof", "bus", "zug", "verspätung", "stau",
    "blumen", "post", "briefkasten", "schlüssel", "hilfe", "dank", "grüße", "abend",
    "nacht", "kaffee", "tee", "wasser", "kuchen", "salat", "musik", "getränke",
    "buch", "kuchen", "geschenk", "ausflug", "see", "berg", "park", "café", "restaurant",
    "familie", "mutter", "vater", "bruder", "schwester", "eltern", "kinder", "anzeige",
    "deutschland", "türkei", "istanbul", "ankara", "berlin", "münchen", "hamburg", "wien",
    "montag", "dienstag", "mittwoch", "donnerstag", "freitag", "samstag", "sonntag",
    "januar", "februar", "märz", "april", "mai", "juni", "juli", "august", "september",
    "oktober", "november", "dezember"
  ];

  // Optional Gemini API helper
  async function callGemini(systemInstruction, promptText) {
    const key = getApiKey();
    if (!key) return null;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`;
    const body = {
      system_instruction: { parts: [{ text: systemInstruction }] },
      contents: [{ role: "user", parts: [{ text: promptText }] }],
      generationConfig: { temperature: 0.5, maxOutputTokens: 600 }
    };
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      throw new Error(`API ${res.status}`);
    }
    const json = await res.json();
    const text = json?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    return text.trim();
  }

  function updateAiBadge() {
    const hasKey = !!getApiKey();
    const badge = $("gAiStatusBadge");
    if (!badge) return;
    if (hasKey) {
      badge.textContent = "✨ Canlı Gemini AI Aktif";
      badge.className = "goethe-ai-badge is-live";
    } else {
      badge.textContent = "🤖 Dahili Goethe Koçu";
      badge.className = "goethe-ai-badge";
    }
    const keyStatus = $("geminiKeyStatus");
    if (keyStatus) {
      keyStatus.textContent = hasKey ? "Anahtar kaydedildi (canlı yapay zeka açık)." : "Anahtar girilmedi (dahili Goethe koçu kullanılır).";
    }
  }

  const examLevel = () => (activeLevel === "all" ? "A1" : activeLevel);

  function renderGoethe() {
    updateAiBadge();
    document.querySelectorAll(".goethe-subtab").forEach((b) => {
      b.classList.toggle("active", b.dataset.sub === activeSub);
    });
    document.querySelectorAll(".g-lvl-btn").forEach((b) => {
      const exam = EXAM_SUBS.includes(activeSub);
      b.classList.toggle("active", b.dataset.glvl === (exam ? examLevel() : activeLevel));
      b.classList.toggle("hidden", exam && b.dataset.glvl === "all");
    });
    document.querySelectorAll("[data-skind]").forEach((b) => b.classList.toggle("active", b.dataset.skind === speakKind));
    $("gSpeakKind").classList.toggle("hidden", activeSub !== "sprechen");
    $("gPanelSprechen").classList.toggle("hidden", activeSub !== "sprechen" || speakKind !== "dialog");
    $("gPanelCards").classList.toggle("hidden", activeSub !== "sprechen" || speakKind !== "cards");
    $("gPanelPlan").classList.toggle("hidden", activeSub !== "plan");
    $("gPanelTest").classList.toggle("hidden", activeSub !== "hoeren" && activeSub !== "lesen");
    $("gPanelMock").classList.toggle("hidden", activeSub !== "deneme");
    $("gPanelSchreiben").classList.toggle("hidden", activeSub !== "schreiben");
    $("gPanelKalip").classList.toggle("hidden", activeSub !== "kalip");
    $("gPanelRedemittel").classList.toggle("hidden", activeSub !== "redemittel");
    $("gLevelRow").classList.toggle("hidden", activeSub === "redemittel");

    if (EXAM_SUBS.includes(activeSub)) {
      window.ExamApp.render(activeSub, examLevel());
    } else if (activeSub === "sprechen" && speakKind === "cards") {
      window.ExamApp.render("cards", activeLevel);
    } else if (activeSub === "sprechen") {
      renderScenarioList();
      if (!chatHistory.length) startScenario(activeScenarioId, false);
      else renderChat();
    } else if (activeSub === "schreiben") {
      renderWriteControls();
    } else if (activeSub === "kalip") {
      renderKalip();
    } else {
      renderRedemittel();
    }
    saveGSession();
  }

  // ---------- 1. SPRECHEN ----------
  function filteredScenarios() {
    return data.speaking.filter((s) => activeLevel === "all" || s.level === activeLevel);
  }

  function renderScenarioList() {
    const list = filteredScenarios();
    if (!list.find((s) => s.id === activeScenarioId) && list.length) {
      activeScenarioId = list[0].id;
      chatHistory = [];
    }
    $("gScenarioList").innerHTML = list.map((s) => {
      const done = !!gProg.doneSpeak[s.id];
      const active = s.id === activeScenarioId;
      return `
        <button class="g-topic-card ${active ? "active" : ""}" data-sid="${esc(s.id)}">
          <div class="g-topic-top">
            <span class="badge badge-level ${s.level === "A2" ? "level-a2" : ""}">${s.level}</span>
            <span class="g-topic-part">${esc(s.part)}</span>
            ${done ? `<span class="g-done-dot" title="Tamamlandı">✓</span>` : ""}
          </div>
          <div class="g-topic-title">${esc(s.trTitle)}</div>
          <div class="g-topic-sub">${esc(s.title)}</div>
        </button>`;
    }).join("");
    $("gScenarioList").querySelectorAll(".g-topic-card").forEach((btn) => {
      btn.addEventListener("click", () => startScenario(btn.dataset.sid, true));
    });
  }

  function startScenario(sid, announce) {
    stopVoice();
    activeScenarioId = sid;
    const sc = data.speaking.find((s) => s.id === sid) || data.speaking[0];
    turnIndex = 0;
    scenarioScore = 0;
    scenarioDone = false;
    aiFreeMode = !!getApiKey();
    chatHistory = [
      { role: "bot", text: sc.turns[0].botDe, tr: sc.turns[0].botTr, isAi: aiFreeMode }
    ];
    renderScenarioList();
    renderChat();
    if (announce) {
      speak(sc.turns[0].botDe);
    }
  }

  function renderChat() {
    const sc = data.speaking.find((s) => s.id === activeScenarioId) || data.speaking[0];
    $("gChatTitle").textContent = `${sc.level} ${sc.part} • ${sc.trTitle}`;
    $("gChatRole").textContent = sc.role;
    $("gChatSitDe").textContent = sc.situationDe;
    $("gChatSitTr").textContent = sc.situationTr;

    const turn = !scenarioDone && sc.turns[turnIndex] ? sc.turns[turnIndex] : null;
    $("gChatProgress").textContent = aiFreeMode
      ? `Canlı AI • ${chatHistory.filter((m) => m.role === "user").length} cevap`
      : (scenarioDone ? `Tamamlandı (${scenarioScore}/${sc.turns.length})` : `Soru ${Math.min(turnIndex + 1, sc.turns.length)} / ${sc.turns.length}`);

    const box = $("gChatMessages");
    box.innerHTML = chatHistory.map((m, idx) => {
      if (m.role === "bot") {
        return `
          <div class="chat-msg bot">
            <div class="chat-bubble">
              <div class="chat-text">${esc(m.text)}</div>
              ${m.tr ? `<div class="chat-tr hidden" data-tr-idx="${idx}">${esc(m.tr)}</div>` : ""}
              <div class="chat-actions">
                <button type="button" class="chat-mini-btn" data-say="${idx}">🔊 Dinle</button>
                ${m.tr ? `<button type="button" class="chat-mini-btn" data-tr="${idx}">TR</button>` : ""}
              </div>
            </div>
          </div>`;
      }
      return `
        <div class="chat-msg user">
          <div class="chat-bubble">
            <div class="chat-text">${esc(m.text)}</div>
            ${m.feedback ? `<div class="chat-fb ${m.fbType || "ok"}">${m.feedback}</div>` : ""}
          </div>
        </div>`;
    }).join("");

    box.querySelectorAll("[data-say]").forEach((b) => {
      b.addEventListener("click", () => speak(chatHistory[b.dataset.say].text));
    });
    box.querySelectorAll("[data-tr]").forEach((b) => {
      b.addEventListener("click", () => {
        const el = box.querySelector(`[data-tr-idx="${b.dataset.tr}"]`);
        if (el) el.classList.toggle("hidden");
      });
    });
    box.scrollTop = box.scrollHeight;
    saveGSession();

    // Redemittel chips for current turn
    const rmWrap = $("gChatRedemittel");
    if (turn) {
      rmWrap.innerHTML = turn.redemittel.map((r) => `<button type="button" class="rm-chip" data-rm="${esc(r)}">+ ${esc(r)}</button>`).join("");
      rmWrap.querySelectorAll(".rm-chip").forEach((c) => {
        c.addEventListener("click", () => {
          const inp = $("gChatInput");
          inp.value = (inp.value ? inp.value + " " : "") + c.dataset.rm.replace(/\.{3}/g, "").trim();
          inp.focus();
        });
      });
      $("gChatHintText").textContent = `İpucu: ${turn.hint}`;
    } else {
      rmWrap.innerHTML = "";
      $("gChatHintText").textContent = aiFreeMode
        ? "İstediğin kadar konuşmaya devam edebilirsin. Bitirmek için başka konu seç."
        : "Senaryo tamamlandı! Tekrar denemek için 'Yeniden Başla'ya bas veya soldan başka konu seç.";
    }
  }

  function evaluateTurnLocal(text, turn) {
    const low = text.toLowerCase();
    const hits = turn.keywords.filter((k) => low.includes(k));
    const notes = [];
    if (!/^[A-ZÄÖÜ]/.test(text)) notes.push("Cümleye büyük harfle başlayabilirsin.");
    if (!/[.!?]$/.test(text)) notes.push("Sonuna nokta veya soru işareti eklemek iyi olur.");
    const words = text.split(/\s+/).filter(Boolean).length;
    if (words < 3) notes.push("Sınavda tek kelime yerine kısa bir tam cümle kurmak daha fazla puan getirir.");
    if (/\b(weil|dass)\b/i.test(text) && !/,/.test(text)) {
      notes.push("'weil / dass' öncesinde virgül koymayı unutma ve fiili cümlenin sonuna al.");
    }

    if (hits.length > 0 && words >= 3) {
      scenarioScore++;
      const extra = notes.length ? ` Küçük ipucu: ${notes.join(" ")}` : "";
      return { ok: true, type: "ok", html: `✓ Çok güzel cevap!${extra}` };
    }
    if (hits.length > 0) {
      scenarioScore += 0.5;
      return { ok: true, type: "info", html: `△ Doğru yöndesin! Örnek tam cümle: <em>${esc(turn.sampleReply)}</em>` };
    }
    return { ok: false, type: "err", html: `İpucu: Bu soru için şu tarz bir cevap verebilirsin:<br><em>${esc(turn.sampleReply)}</em>` };
  }

  async function sendChatReply() {
    const inp = $("gChatInput");
    const text = inp.value.trim();
    if (!text) return;
    inp.value = "";

    const sc = data.speaking.find((s) => s.id === activeScenarioId) || data.speaking[0];

    // If user has Gemini API key -> live AI examiner conversation
    if (getApiKey()) {
      aiFreeMode = true;
      const userMsg = { role: "user", text, feedback: "⏳ Yapay zeka değerlendiriyor...", fbType: "info" };
      chatHistory.push(userMsg);
      renderChat();

      const recentLog = chatHistory
        .slice(-8)
        .map((m) => `${m.role === "bot" ? "Prüfer" : "Lernender"}: ${m.text}`)
        .join("\n");

      const sys = `${sc.aiContext}
Antworte immer im JSON-Format ohne Markdown-Codeblocks:
{
  "feedbackTr": "Lernendenin son cümlesine kısa, cesaretlendirici Türkçe geri bildirim ve varsa düzeltilmiş Almanca hali (1-2 cümle).",
  "replyDe": "Almanca ${sc.level} seviyesinde kısa ve doğal bir yanıt + bir takip sorusu (en fazla 2 kısa cümle).",
  "replyTr": "replyDe metninin Türkçe çevirisi."
}`;
      try {
        const raw = await callGemini(sys, `Bisheriger Dialog:\n${recentLog}\n\nLetzte Antwort des Lernenden: "${text}"`);
        const cleaned = raw.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
        const parsed = JSON.parse(cleaned);
        userMsg.feedback = esc(parsed.feedbackTr || "Cevabın alındı!");
        userMsg.fbType = "ok";
        const botText = parsed.replyDe || "Sehr gut! Und was noch?";
        chatHistory.push({ role: "bot", text: botText, tr: parsed.replyTr || "", isAi: true });
        gProg.doneSpeak[sc.id] = true;
        saveG();
        renderScenarioList();
        renderChat();
        speak(botText);
        return;
      } catch (err) {
        userMsg.feedback = `Canlı AI'ye ulaşılamadı (${esc(err.message)}), dahili koça geçiliyor.`;
        userMsg.fbType = "info";
        aiFreeMode = false;
        // Fallback to local turn evaluation below
        const turn = sc.turns[turnIndex];
        if (turn) {
          const ev = evaluateTurnLocal(text, turn);
          userMsg.feedback = ev.html;
          userMsg.fbType = ev.type;
          advanceLocalTurn(sc);
          return;
        }
        renderChat();
        return;
      }
    }

    // Built-in smart Goethe coach
    if (scenarioDone) {
      toast("Senaryo bitti — 'Yeniden Başla' ile tekrar deneyebilirsin.");
      return;
    }
    const turn = sc.turns[turnIndex];
    const ev = evaluateTurnLocal(text, turn);
    chatHistory.push({ role: "user", text, feedback: ev.html, fbType: ev.type });
    advanceLocalTurn(sc);
  }

  function advanceLocalTurn(sc) {
    turnIndex++;
    if (turnIndex < sc.turns.length) {
      const nextTurn = sc.turns[turnIndex];
      chatHistory.push({ role: "bot", text: nextTurn.botDe, tr: nextTurn.botTr });
      renderChat();
      speak(nextTurn.botDe);
    } else {
      scenarioDone = true;
      const pct = Math.round((scenarioScore / sc.turns.length) * 100);
      chatHistory.push({
        role: "bot",
        text: `${sc.closingDe} (Skor: %${pct})`,
        tr: `${sc.closingTr} — ${sc.turns.length} sorudan ${scenarioScore} puan aldın.`
      });
      gProg.doneSpeak[sc.id] = true;
      saveG();
      renderScenarioList();
      renderChat();
      speak(sc.closingDe);
    }
  }

  // Voice Input for Speaking Chat (manual start/stop — stays open across pauses)
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let gWantListening = false;
  let gBaseText = "";
  let gFinalText = "";

  function stopVoice() {
    if (window.ExamApp) window.ExamApp.stop();
    gWantListening = false;
    gListening = false;
    if (gRec) {
      try { gRec.stop(); } catch {}
    }
    const btn = $("gChatMicBtn");
    if (btn) {
      btn.classList.remove("listening");
      btn.title = "Konuşmayı başlat (basınca açılır, tekrar basınca kapanır)";
    }
  }

  function startChatRecognition() {
    if (!gWantListening || !SR) return;
    gRec = new SR();
    gRec.lang = (window.DeApp && window.DeApp.getVoiceLang()) || "de-DE";
    gRec.continuous = true;
    gRec.interimResults = true;
    gRec.maxAlternatives = 1;

    gRec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const transcript = e.results[i][0].transcript;
        if (e.results[i].isFinal) gFinalText += transcript + " ";
        else interim += transcript;
      }
      const combined = [gBaseText, gFinalText.trim(), interim.trim()].filter(Boolean).join(" ");
      $("gChatInput").value = combined;
    };

    gRec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        stopVoice();
        toast("Mikrofon izni verilmedi. Tarayıcı ayarlarından izin ver.");
      } else if (e.error === "no-speech" && gWantListening) {
        // Ignore silence timeout while user hasn't pressed stop
      } else if (e.error === "aborted") {
        // Manual stop
      } else if (!gWantListening) {
        stopVoice();
      }
    };

    gRec.onend = () => {
      if (gWantListening) {
        // Browser auto-stopped after a pause; keep listening seamlessly until user clicks stop
        try {
          startChatRecognition();
        } catch {
          stopVoice();
        }
      } else {
        gListening = false;
        const btn = $("gChatMicBtn");
        if (btn) btn.classList.remove("listening");
      }
    };

    try {
      gRec.start();
    } catch {
      stopVoice();
    }
  }

  function toggleVoice() {
    if (!SR) {
      toast("Bu tarayıcıda ses tanıma desteklenmiyor (Chrome/Edge önerilir).");
      return;
    }
    if (gWantListening || gListening) {
      stopVoice();
      toast("Mikrofon kapatıldı.");
      return;
    }
    window.speechSynthesis && window.speechSynthesis.cancel();
    gBaseText = $("gChatInput").value.trim();
    gFinalText = "";
    gWantListening = true;
    gListening = true;
    const btn = $("gChatMicBtn");
    if (btn) {
      btn.classList.add("listening");
      btn.title = "Dinleniyor — durdurmak için tekrar bas";
    }
    startChatRecognition();
  }

  // ---------- 2. SCHREIBEN ----------
  function filteredWriting() {
    return data.writing.filter((w) => activeLevel === "all" || w.level === activeLevel);
  }

  function renderWriteControls() {
    document.querySelectorAll("[data-wkind]").forEach((b) => b.classList.toggle("active", b.dataset.wkind === writeKind));
    $("gWriteEmailPanel").classList.toggle("hidden", writeKind !== "email");
    $("gWriteFormPanel").classList.toggle("hidden", writeKind !== "form");

    if (writeKind === "email") renderEmailWriter();
    else renderFormWriter();
  }

  function renderEmailWriter() {
    const list = filteredWriting();
    if (!list.find((w) => w.id === activeWriteId) && list.length) activeWriteId = list[0].id;
    $("gWriteTopicList").innerHTML = list.map((w) => {
      const sc = gProg.scores[w.id];
      return `
        <button class="g-topic-card ${w.id === activeWriteId ? "active" : ""}" data-wid="${esc(w.id)}">
          <div class="g-topic-top">
            <span class="badge badge-level ${w.level === "A2" ? "level-a2" : ""}">${w.level}</span>
            <span class="g-topic-part">${esc(w.part)}</span>
            ${sc ? `<span class="g-score-mini">${sc.score}/${sc.max}</span>` : ""}
          </div>
          <div class="g-topic-title">${esc(w.title)}</div>
          <div class="g-topic-sub">${w.register === "formal" ? "Resmi (Sie)" : "Samimi (du)"} • ${esc(w.targetWords)}</div>
        </button>`;
    }).join("");
    $("gWriteTopicList").querySelectorAll(".g-topic-card").forEach((b) => {
      b.addEventListener("click", () => {
        activeWriteId = b.dataset.wid;
        renderEmailWriter();
      });
    });

    const task = data.writing.find((w) => w.id === activeWriteId) || data.writing[0];
    $("gWriteTitle").textContent = `${task.level} ${task.part} • ${task.title}`;
    $("gWriteMeta").textContent = `${task.register === "formal" ? "Resmi Dil (Sie)" : "Samimi Dil (du)"} • Hedef: ${task.targetWords}`;
    $("gWritePromptDe").innerHTML = esc(task.promptDe).replace(/\n/g, "<br>");
    $("gWritePromptTr").textContent = task.promptTr;
    $("gWritePromptTr").classList.add("hidden");
    $("gWriteSampleBox").classList.add("hidden");
    $("gToggleSampleBtn").textContent = "Örnek Cevabı Göster";
    $("gWriteSampleDe").innerHTML = esc(task.sampleDe).replace(/\n/g, "<br>");
    $("gWriteSampleTr").textContent = task.sampleTr;

    // Redemittel chips
    $("gWriteRedemittel").innerHTML = task.redemittel.map((r) => `<button type="button" class="rm-chip" data-wrm="${esc(r)}">+ ${esc(r)}</button>`).join("");
    $("gWriteRedemittel").querySelectorAll(".rm-chip").forEach((c) => {
      c.addEventListener("click", () => {
        const ta = $("gWriteInput");
        const ins = c.dataset.wrm.replace(/\.{3}/g, "");
        ta.value = ta.value ? `${ta.value.trimEnd()}\n${ins}` : ins;
        gProg.drafts[task.id] = ta.value;
        saveG();
        updateWriteWordCount();
        ta.focus();
      });
    });

    $("gWriteInput").value = gProg.drafts[task.id] || "";
    updateWriteWordCount();
    $("gWriteEvalBox").classList.add("hidden");
  }

  function updateWriteWordCount() {
    const task = data.writing.find((w) => w.id === activeWriteId) || data.writing[0];
    const count = $("gWriteInput").value.trim().split(/\s+/).filter(Boolean).length;
    $("gWriteWordCount").textContent = `${count} kelime (hedef: ${task.targetWords})`;
  }

  // Typical A1/A2 mistakes of Turkish speakers: [pattern, tip]
  const MISTAKES = [
    [/\bich habe (\d+|\p{L}+zig|\p{L}+zehn) jahre( alt)?\b/iu, "Yaş söylerken 'sein' kullan: 'Ich bin 25 Jahre alt.'"],
    [/\b(habe|hast|hat|haben|habt)\b[^.!?]*\b(gegangen|gekommen|geflogen|gereist|geblieben|aufgestanden|umgezogen|angekommen)\b/i, "gehen, kommen, fliegen, bleiben gibi fiillerin Perfekt'i 'sein' ile kurulur: 'Ich bin gegangen.'"],
    [/\b(in|nach|aus) türkei\b/i, "Türkei artikel ister: 'in die Türkei', 'in der Türkei', 'aus der Türkei'."],
    [/\bam (\d{1,2}([:.]\d{2})?) uhr\b/i, "Saatten önce 'um' gelir: 'um 8 Uhr'."],
    [/\b(um|in) (montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag)\b/i, "Günlerden önce 'am' gelir: 'am Montag'."],
    [/\bzu hause (gehen|fahren|kommen)\b|\b(gehe|fahre|komme) (ich )?zu hause\b/i, "Eve gitmek 'nach Hause', evde olmak 'zu Hause' ile söylenir."],
    [/\b(deshalb|dann|danach|leider|heute|morgen) ich\b/i, "Cümle başka bir kelimeyle başlarsa fiil ikinci sıradadır: 'Deshalb kann ich …', 'Morgen komme ich …'."],
    [/\bfreue mich (für|über) (dich|euch|sie) zu\b|\bich freue (auf|über)\b/i, "Fiil dönüşlüdür: 'Ich freue mich auf …'."],
    [/\bich interessiere (für|an)\b/i, "Fiil dönüşlüdür: 'Ich interessiere mich für …'."],
    [/\bviele dank\b/i, "Doğrusu 'Vielen Dank'."],
    [/\b(weil|dass|wenn) (ich|er|sie|wir|es|du) (bin|habe|hat|ist|kann|muss|möchte|will|sind|haben|können|müssen) \p{L}+/iu, "weil, dass ve wenn cümlelerinde çekimli fiil en sona gider: '…, weil ich krank bin.'"],
    [/\b(kann|muss|möchte|will|kannst|können|könnten|müssen)\b[^.!?,\n]*\bzu (kommen|gehen|machen|helfen|bringen|schicken|lernen)\b/i, "Modal fiillerden sonra 'zu' kullanılmaz: 'Ich kann kommen.'"]
  ];

  function evaluateWritingLocal(rawText, task) {
    const text = rawText.replace(/\s+/g, " ").trim(); // content patterns may span line breaks
    const words = text.trim().split(/\s+/).filter(Boolean);
    const wc = words.length;
    const checks = [];
    let score = 0;
    const maxScore = 10;

    // 1. Content points (up to 6 points = 2 per bullet)
    task.points.forEach((pt) => {
      const ok = pt.regex.test(text);
      if (ok) score += 2;
      checks.push({ ok, label: ok ? `✓ İçerik: ${pt.label}` : `✗ Eksik görünüyor: ${pt.label}` });
    });

    // 2. Greeting & closing (2 points)
    const isFormal = task.register === "formal";
    const hasGreeting = isFormal
      ? /sehr geehrte|guten tag|(hallo|liebe|lieber) (herr|frau)\b/i.test(text)
      : /liebe|lieber|hallo|hey|guten tag|hi\b/i.test(text);
    const hasClosing = isFormal
      ? /mit freundlichen grüßen|freundliche grüße|viele grüße|herzliche grüße/i.test(text)
      : /(viele|liebe|herzliche|schöne) grüße|bis bald|bis gleich|bis samstag|dein|deine|lg\b/i.test(text);

    if (hasGreeting) { score += 1; checks.push({ ok: true, label: "✓ Uygun selamlama kullanılmış." }); }
    else checks.push({ ok: false, label: isFormal ? "✗ Resmi selamlama ekle (ör. 'Sehr geehrte Damen und Herren,')." : "✗ Samimi bir hitap ekle (ör. 'Liebe/Lieber ...,' veya 'Hallo ...,')." });

    if (hasClosing) { score += 1; checks.push({ ok: true, label: "✓ Uygun kapanış ifadesi var." }); }
    else checks.push({ ok: false, label: isFormal ? "✗ Resmi kapanış ekle (ör. 'Mit freundlichen Grüßen')." : "✗ Samimi bir kapanış ekle (ör. 'Viele Grüße' / 'Bis bald')." });

    // 3. Word count (1 point)
    if (wc >= task.minWords) {
      score += 1;
      checks.push({ ok: true, label: `✓ Kelime sayısı yeterli (${wc} kelime).` });
    } else if (wc > 0) {
      checks.push({ ok: false, label: `✗ Metin biraz kısa (${wc} kelime). En az ~${task.minWords} kelime hedefle.` });
    }

    // 4. Grammar & orthography heuristics (1 point)
    const tips = MISTAKES.filter(([re]) => re.test(text)).map(([, tip]) => tip);
    if (task.maxWords && wc > task.maxWords + 10) tips.push(`Görev ${task.targetWords} istiyor, sen ${wc} yazdın. Uzun metin fazladan puan getirmez, hata riskini artırır.`);
    if (!/[.!?]/.test(text)) tips.push("Cümle sonlarına nokta, soru (?) veya ünlem (!) işareti koy.");
    const lowercaseNouns = new Set();
    words.forEach((rawTok) => {
      const clean = rawTok.replace(/[^a-zA-ZäöüßÄÖÜ]/g, "");
      if (clean && COMMON_NOUNS.includes(clean) && clean === clean.toLowerCase()) {
        lowercaseNouns.add(clean);
      }
    });
    if (lowercaseNouns.size > 0) {
      const sample = Array.from(lowercaseNouns).slice(0, 4).map((n) => `${n} → ${n[0].toUpperCase() + n.slice(1)}`).join(", ");
      tips.push(`Almancada isimler büyük harfle başlar: ${sample}.`);
    }
    if (isFormal && /\b(ihr|ihre|ihnen)\b/.test(text)) {
      tips.push("Resmi yazımda 'Sie / Ihnen / Ihr' her zaman büyük harfle yazılır.");
    }
    if (isFormal && /\b(du|dich|dir|dein|deine)\b/i.test(text)) {
      tips.push("Bu görev resmi (Sie) — 'du' yerine 'Sie' kullanmaya dikkat et.");
    }
    if (/\b(weil|dass)\b/i.test(text) && !/,\s*(weil|dass)\b/i.test(text)) {
      tips.push("'weil' ve 'dass' kelimelerinden önce virgül koymayı unutma.");
    }
    if (/\bich bin\b/i.test(text) && /(?:\.|!|\?)\s+ich\b/.test(text)) {
      tips.push("Noktadan sonra yeni cümleye büyük harfle başla ('Ich').");
    }

    if (tips.length === 0 && wc >= 10) {
      score += 1;
      checks.push({ ok: true, label: "✓ Yazım ve noktalama düzenli görünüyor." });
    } else if (tips.length > 0) {
      checks.push({ ok: false, label: `✗ Düzeltilecek dilbilgisi / yazım noktası: ${tips.length}` });
    }

    return { score, max: maxScore, checks, tips };
  }

  async function runWritingEvaluation() {
    const task = data.writing.find((w) => w.id === activeWriteId) || data.writing[0];
    const text = $("gWriteInput").value.trim();
    if (!text) {
      toast("Önce Almanca metnini yaz.");
      return;
    }
    gProg.drafts[task.id] = text;

    const local = evaluateWritingLocal(text, task);
    gProg.scores[task.id] = { score: local.score, max: local.max };
    saveG();

    const box = $("gWriteEvalBox");
    box.classList.remove("hidden");
    const pct = Math.round((local.score / local.max) * 100);
    const tier = pct >= 80 ? "ok" : pct >= 55 ? "info" : "err";

    box.innerHTML = `
      <div class="eval-head ${tier}">
        <strong>Tahmini Puan: ${local.score} / ${local.max} (%${pct})</strong>
        <span>${pct >= 80 ? "Sınav için güçlü bir metin." : pct >= 55 ? "İyi gidiyorsun, eksikleri tamamlayabilirsin." : "Kontrol listesine bakarak tekrar dene!"}</span>
      </div>
      <ul class="eval-list">
        ${local.checks.map((c) => `<li class="${c.ok ? "ok" : "warn"}">${esc(c.label)}</li>`).join("")}
      </ul>
      ${local.tips.length ? `<div class="eval-tips"><strong>Düzeltme Önerileri:</strong><ul>${local.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>` : ""}
      ${getApiKey() ? `<div class="eval-ai-box" id="gWriteAiResult">⏳ Gemini AI detaylı dilbilgisi incelemesi yapıyor...</div>` : `<div class="eval-note">İstersen Ayarlar'dan ücretsiz Gemini API anahtarı ekleyerek cümle cümle canlı yapay zeka düzeltmesi de alabilirsin.</div>`}
    `;

    // Refresh topic card score badge without resetting the evaluation box
    const cardBtn = $("gWriteTopicList").querySelector(`[data-wid="${task.id}"] .g-topic-top`);
    if (cardBtn) {
      let scoreEl = cardBtn.querySelector(".g-score-mini");
      if (!scoreEl) {
        scoreEl = document.createElement("span");
        scoreEl.className = "g-score-mini";
        cardBtn.appendChild(scoreEl);
      }
      scoreEl.textContent = `${local.score}/${local.max}`;
    }

    if (getApiKey()) {
      const sys = `Du bist ein erfahrener Goethe-Prüfer für ${task.level} Schreiben. Bewerte den Text des Lernenden auf Türkisch (klar, ermutigend, prägnant).
Format (plain readable text):
1) Goethe Puanı (10 üzerinden)
2) Güçlü Yönler
3) Hatalar ve Düzeltmeler (madde madde)
4) Düzeltilmiş Almanca Versiyon`;
      try {
        const aiText = await callGemini(sys, `Aufgabe: ${task.aiTask}\n\nText des Lernenden:\n${text}`);
        const el = $("gWriteAiResult");
        if (el) {
          el.innerHTML = `<strong>✨ Gemini AI Detaylı Değerlendirmesi:</strong><div class="eval-ai-text">${esc(aiText).replace(/\n/g, "<br>")}</div>`;
        }
      } catch (err) {
        const el = $("gWriteAiResult");
        if (el) el.textContent = `Canlı AI değerlendirmesi alınamadı (${err.message}). Yukarıdaki dahili değerlendirmeyi kullanabilirsin.`;
      }
    }
  }

  // Form Filler (A1 Teil 1)
  function renderFormWriter() {
    $("gFormTopicList").innerHTML = data.forms.map((f) => `
      <button class="g-topic-card ${f.id === activeFormId ? "active" : ""}" data-fid="${esc(f.id)}">
        <div class="g-topic-top">
          <span class="badge badge-level">${f.level}</span>
          <span class="g-topic-part">Teil 1</span>
          ${gProg.doneForms[f.id] ? `<span class="g-done-dot">✓</span>` : ""}
        </div>
        <div class="g-topic-title">${esc(f.trTitle)}</div>
        <div class="g-topic-sub">${esc(f.title)}</div>
      </button>`).join("");
    $("gFormTopicList").querySelectorAll(".g-topic-card").forEach((b) => {
      b.addEventListener("click", () => { activeFormId = b.dataset.fid; renderFormWriter(); });
    });

    const f = data.forms.find((x) => x.id === activeFormId) || data.forms[0];
    $("gFormTitle").textContent = f.trTitle;
    $("gFormScenarioDe").textContent = f.scenarioDe;
    $("gFormScenarioTr").textContent = f.scenarioTr;
    $("gFormFeedback").classList.add("hidden");

    $("gFormFields").innerHTML = f.fields.map((fld) => {
      if (fld.type === "select") {
        return `
          <label class="g-form-field">
            <span>${esc(fld.label)}</span>
            <select data-field="${esc(fld.id)}">
              ${fld.options.map((o) => `<option value="${esc(o)}">${esc(o || "Seç...")}</option>`).join("")}
            </select>
          </label>`;
      }
      return `
        <label class="g-form-field">
          <span>${esc(fld.label)}</span>
          <input type="text" data-field="${esc(fld.id)}" placeholder="..." />
        </label>`;
    }).join("");

    const draft = formDrafts[f.id] || {};
    $("gFormFields").querySelectorAll("[data-field]").forEach((el) => {
      if (draft[el.dataset.field]) el.value = draft[el.dataset.field];
    });
  }

  function checkForm() {
    const f = data.forms.find((x) => x.id === activeFormId) || data.forms[0];
    let correct = 0;
    f.fields.forEach((fld) => {
      const el = $("gFormFields").querySelector(`[data-field="${fld.id}"]`);
      const val = (el.value || "").trim();
      const ok = fld.expected.test(val);
      el.classList.toggle("field-ok", ok);
      el.classList.toggle("field-err", !ok);
      if (ok) correct++;
    });
    const fb = $("gFormFeedback");
    fb.classList.remove("hidden");
    if (correct === f.fields.length) {
      gProg.doneForms[f.id] = true;
      saveG();
      fb.className = "feedback-banner ok";
      fb.textContent = `Harika! ${correct}/${f.fields.length} alan tamamen doğru.`;
    } else {
      fb.className = "feedback-banner err";
      fb.textContent = `${correct}/${f.fields.length} alan doğru. Kırmızı işaretli alanları metinden tekrar kontrol et.`;
    }
  }

  function fillFormSample() {
    const f = data.forms.find((x) => x.id === activeFormId) || data.forms[0];
    f.fields.forEach((fld) => {
      const el = $("gFormFields").querySelector(`[data-field="${fld.id}"]`);
      el.value = fld.sample;
      el.classList.remove("field-err");
      el.classList.add("field-ok");
    });
  }

  // ---------- 3. REDEMITTEL & EXAM INFO ----------
  function renderRedemittel() {
    $("gExamInfoGrid").innerHTML = data.examInfo.map((info) => `
      <div class="g-info-card">
        <div class="g-info-head">
          <span class="badge badge-level ${info.level === "A2" ? "level-a2" : ""}">${info.level}</span>
          <h3>${esc(info.title)}</h3>
        </div>
        <ul>${info.items.map((it) => `<li>${esc(it)}</li>`).join("")}</ul>
      </div>`).join("");

    $("gPhrasesList").innerHTML = data.phrases.map((grp) => `
      <div class="g-phrase-group">
        <h3>${esc(grp.cat)}</h3>
        <div class="g-phrase-items">
          ${grp.items.map((it) => `
            <div class="g-phrase-row">
              <div>
                <div class="g-phrase-de">${esc(it[0])}</div>
                <div class="g-phrase-tr">${esc(it[1])}</div>
              </div>
              <button type="button" class="row-icon-btn speak" data-psay="${esc(it[0].replace(/\.{3}/g, ""))}" title="Dinle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
              </button>
            </div>`).join("")}
        </div>
      </div>`).join("");

    $("gPhrasesList").querySelectorAll("[data-psay]").forEach((b) => {
      b.addEventListener("click", () => speak(b.dataset.psay));
    });
  }

  // ---------- 4. 200 KALIP ----------
  const kalipGroups = window.KALIP_DATA || [];
  const kalipKey = (level, de) => `${level}|${de}`;

  function renderKalip() {
    const q = $("kSearch").value.trim().toLocaleLowerCase("tr");
    const inLevel = kalipGroups.filter((g) => activeLevel === "all" || g.level === activeLevel);
    const learnedIn = (g) => g.items.filter((it) => gProg.kalip[kalipKey(g.level, it[0])]).length;
    const total = inLevel.reduce((n, g) => n + g.items.length, 0);
    $("kProgress").textContent = `${inLevel.reduce((n, g) => n + learnedIn(g), 0)} / ${total} öğrenildi`;
    [["kHideBtn", kHide], ["kTodoBtn", kTodoOnly]].forEach(([id, on]) => {
      $(id).classList.toggle("active", on);
      $(id).setAttribute("aria-pressed", String(on));
    });

    const html = inLevel.map((g) => {
      const items = g.items.filter((it) =>
        (!kTodoOnly || !gProg.kalip[kalipKey(g.level, it[0])]) &&
        (!q || [g.cat, ...it].join(" ").toLocaleLowerCase("tr").includes(q)));
      if (!items.length) return "";
      return `
        <div class="g-phrase-group">
          <div class="k-group-head">
            <span class="badge badge-level ${g.level === "A2" ? "level-a2" : ""}">${g.level}</span>
            <h3>${esc(g.cat)}</h3>
            <span class="muted-small">${learnedIn(g)} / ${g.items.length}</span>
          </div>
          <div class="g-phrase-items">
            ${items.map(([de, tr, ex, exTr, note]) => {
              const key = kalipKey(g.level, de);
              const learned = !!gProg.kalip[key];
              return `
              <div class="g-phrase-row k-row ${kHide ? "is-hidden" : ""}" data-key="${esc(key)}">
                <div class="k-text">
                  <div class="g-phrase-de k-de" lang="de">${esc(de)}</div>
                  <div class="g-phrase-tr">${esc(tr)}</div>
                  <div class="k-ex">
                    <div class="k-de" lang="de">${esc(ex)}</div>
                    <div class="g-phrase-tr">${esc(exTr)}</div>
                  </div>
                  ${note ? `<div class="k-note">${esc(note)}</div>` : ""}
                  <button type="button" class="k-reveal">Almancasını göster</button>
                </div>
                <div class="k-actions">
                  <button type="button" class="row-icon-btn speak" data-kact="speak" data-ex="${esc(ex)}" title="Örnek cümleyi dinle" aria-label="Örnek cümleyi dinle">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                  </button>
                  <button type="button" class="row-icon-btn learned ${learned ? "active" : ""}" data-kact="learned" title="Öğrenildi" aria-label="Öğrenildi" aria-pressed="${learned}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                  </button>
                </div>
              </div>`;
            }).join("")}
          </div>
        </div>`;
    }).join("");
    $("kList").innerHTML = html || `<div class="g-phrase-group">${q ? "Bu aramaya uyan kalıp yok." : "Buradaki tüm kalıpları öğrendin! 🎉"}</div>`;
  }

  $("kList").addEventListener("click", (e) => {
    const row = e.target.closest(".k-row");
    if (!row) return;
    const btn = e.target.closest("[data-kact]");
    if (btn && btn.dataset.kact === "speak") {
      speak(btn.dataset.ex);
    } else if (btn) {
      const key = row.dataset.key;
      if (gProg.kalip[key]) delete gProg.kalip[key];
      else gProg.kalip[key] = true;
      saveG();
      // Keep the rows already revealed open after re-rendering
      const open = new Set([...$("kList").querySelectorAll(".k-row:not(.is-hidden)")].map((r) => r.dataset.key));
      renderKalip();
      $("kList").querySelectorAll(".k-row").forEach((r) => { if (open.has(r.dataset.key)) r.classList.remove("is-hidden"); });
    } else {
      row.classList.remove("is-hidden");
    }
  });
  $("kSearch").addEventListener("input", renderKalip);
  $("kHideBtn").addEventListener("click", () => { kHide = !kHide; renderKalip(); });
  $("kTodoBtn").addEventListener("click", () => { kTodoOnly = !kTodoOnly; renderKalip(); });

  // Event Wiring
  document.querySelectorAll(".goethe-subtab").forEach((b) => {
    b.addEventListener("click", () => { stopVoice(); activeSub = b.dataset.sub; renderGoethe(); });
  });
  document.querySelectorAll(".g-lvl-btn").forEach((b) => {
    b.addEventListener("click", () => { stopVoice(); activeLevel = b.dataset.glvl; chatHistory = []; renderGoethe(); });
  });

  document.querySelectorAll("[data-skind]").forEach((b) => {
    b.addEventListener("click", () => { stopVoice(); speakKind = b.dataset.skind; renderGoethe(); });
  });

  $("gChatSendBtn").addEventListener("click", sendChatReply);
  $("gChatInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendChatReply(); }
  });
  $("gChatMicBtn").addEventListener("click", toggleVoice);
  $("gChatRestartBtn").addEventListener("click", () => startScenario(activeScenarioId, true));
  $("gChatSpeakPromptBtn").addEventListener("click", () => {
    const lastBot = [...chatHistory].reverse().find((m) => m.role === "bot");
    if (lastBot) speak(lastBot.text);
  });

  document.querySelectorAll(".g-chat-umlaut").forEach((b) => {
    b.addEventListener("click", () => {
      const inp = $("gChatInput");
      inp.value += b.dataset.char;
      inp.focus();
    });
  });

  document.querySelectorAll("[data-wkind]").forEach((b) => {
    b.addEventListener("click", () => { writeKind = b.dataset.wkind; renderWriteControls(); });
  });
  $("gWriteInput").addEventListener("input", () => {
    gProg.drafts[activeWriteId] = $("gWriteInput").value;
    saveG();
    updateWriteWordCount();
  });
  document.querySelectorAll(".g-write-umlaut").forEach((b) => {
    b.addEventListener("click", () => {
      const ta = $("gWriteInput");
      const ch = b.dataset.char;
      const start = ta.selectionStart ?? ta.value.length;
      const end = ta.selectionEnd ?? ta.value.length;
      ta.value = ta.value.slice(0, start) + ch + ta.value.slice(end);
      ta.focus();
      ta.setSelectionRange(start + ch.length, start + ch.length);
      gProg.drafts[activeWriteId] = ta.value;
      saveG();
      updateWriteWordCount();
    });
  });
  $("gTogglePromptTrBtn").addEventListener("click", () => $("gWritePromptTr").classList.toggle("hidden"));
  $("gToggleSampleBtn").addEventListener("click", () => {
    const isHidden = $("gWriteSampleBox").classList.toggle("hidden");
    $("gToggleSampleBtn").textContent = isHidden ? "Örnek Cevabı Göster" : "Örnek Cevabı Gizle";
  });
  $("gListenSampleBtn").addEventListener("click", () => {
    const task = data.writing.find((w) => w.id === activeWriteId);
    if (task) speak(task.sampleDe);
  });
  $("gListenDraftBtn").addEventListener("click", () => {
    const txt = $("gWriteInput").value.trim();
    if (txt) speak(txt);
    else toast("Önce bir şeyler yaz.");
  });
  $("gEvalWriteBtn").addEventListener("click", runWritingEvaluation);
  $("gClearDraftBtn").addEventListener("click", () => {
    $("gWriteInput").value = "";
    delete gProg.drafts[activeWriteId];
    saveG();
    updateWriteWordCount();
    $("gWriteEvalBox").classList.add("hidden");
  });

  $("gFormFields").addEventListener("input", (e) => {
    const field = e.target.dataset.field;
    if (field) (formDrafts[activeFormId] = formDrafts[activeFormId] || {})[field] = e.target.value;
  });
  $("gFormCheckBtn").addEventListener("click", checkForm);
  $("gFormSampleBtn").addEventListener("click", fillFormSample);

  // Settings modal Gemini key integration
  const saveKeyBtn = $("saveGeminiKeyBtn");
  if (saveKeyBtn) {
    $("geminiKeyInput").value = getApiKey();
    saveKeyBtn.addEventListener("click", () => {
      const k = $("geminiKeyInput").value.trim();
      if (k) localStorage.setItem(AI_KEY_STORAGE, k);
      else localStorage.removeItem(AI_KEY_STORAGE);
      updateAiBadge();
      toast(k ? "Gemini AI anahtarı kaydedildi!" : "Anahtar kaldırıldı.");
    });
  }

  // Expose entry hook for app.js
  window.GoetheApp = {
    open: () => renderGoethe(),
    stopVoice,
    getLevel: () => activeLevel,
    getProgress: () => gProg,
    evaluateWriting: evaluateWritingLocal,
    go(sub, kind) {
      stopVoice();
      if (EXAM_SUBS.includes(activeSub)) activeLevel = examLevel();
      activeSub = sub;
      if (kind) speakKind = kind;
      renderGoethe();
      $("viewGoethe").scrollIntoView({ block: "start" });
    }
  };

  // app.js restores its mode before this file loads, so open the exam view here if needed
  restoreGSession();
  if (window.DeApp && window.DeApp.getMode() === "goethe") renderGoethe();
})();
