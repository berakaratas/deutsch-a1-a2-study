// Goethe sınav hazırlığı: Sınav Planım, Dinleme, Okuma, Deneme Sınavı ve Konuşma Kartları.
// goethe.js'ten önce yüklenir; goethe.js panelleri ExamApp.render(...) ile çizdirir.
(() => {
  "use strict";

  const SETS = window.EXAM_SETS;
  const META = window.EXAM_META;
  const CARDS = window.SPEAK_CARDS;
  const DATA = window.GOETHE_DATA;
  if (!SETS || !META || !CARDS || !DATA) return;

  const KEY = "deutsch_a1a2_exam_v1";
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const nl = (s) => esc(s).replace(/\n/g, "<br>");
  const toast = (m) => window.DeApp && window.DeApp.showToast(m);
  const G = () => window.GoetheApp;
  const MOD = { hoeren: "Dinleme (Hören)", lesen: "Okuma (Lesen)", schreiben: "Yazma (Schreiben)", sprechen: "Konuşma (Sprechen)" };
  const PHASES = ["hoeren", "lesen", "schreiben", "sprechen"];
  const LETTERS = "abcdefgh";

  // ---------- Kayıt ----------
  let st = {};
  try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
  st = {
    prac: {},   // "set|mod|teil" -> { sel:[], done, ok }
    wrong: {},  // "set|mod|teil|soru" -> 1
    cards: {},  // "kart|sıra" -> 1..3 (kendi değerlendirmesi)
    hist: [],   // biten denemeler
    dates: {},  // seviye -> sınav tarihi
    ui: {}, mock: null, last: null, ...st
  };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };

  const setById = (id) => SETS.find((s) => s.id === id);
  const parseKey = (k) => { const [id, mod, ti] = k.split("|"); return { set: setById(id), mod, ti: +ti, key: k }; };
  const unlocked = (s) => !s.reserve || st.hist.some((h) => h.set === s.id);
  const teilKeys = (level, mod) => SETS.filter((s) => s.level === level && unlocked(s))
    .flatMap((s) => s[mod].map((_, ti) => `${s.id}|${mod}|${ti}`));
  const wrongKeys = (level, mod) => Object.keys(st.wrong).filter((k) => {
    const p = parseKey(k);
    return p.set && p.set.level === level && (!mod || p.mod === mod);
  });

  // ---------- Ses ----------
  let playToken = 0;
  let playing = null;       // çalan düğmenin anahtarı
  let audioFailed = false;  // bu cihazda ses çalmadı: dinleme metnini göster
  const held = [];          // Chrome, referansı kalmayan utterance'ı yarıda kesebiliyor
  const FEMALE = /female|hedda|katja|anna|petra|marlene|vicki|helena|amala|seraphina|louisa|leni|gisela|google deutsch/i;
  const MALE = /\bmale|stefan|conrad|killian|florian|markus|yannick|hans|martin|bernd|christoph|kasper|klaus|ralf|jonas/i;

  function voiceFor(who) {
    const de = (window.speechSynthesis.getVoices() || []).filter((v) => /^de/i.test(v.lang));
    const f = de.find((v) => FEMALE.test(v.name));
    const m = de.find((v) => !FEMALE.test(v.name) && MALE.test(v.name));
    if (who === "m") return m ? { v: m, pitch: 1 } : { v: f || de[0], pitch: 0.65 };
    return f ? { v: f, pitch: 1 } : { v: de[0], pitch: 1.25 };
  }

  function stopAudio() {
    playToken++;
    if (playing && "speechSynthesis" in window) window.speechSynthesis.cancel();
    playing = null;
    paintPlaying();
  }

  function paintPlaying() {
    document.querySelectorAll("[data-x=play]").forEach((b) => {
      const on = b.dataset.k === playing;
      b.classList.toggle("is-playing", on);
      const lab = b.querySelector(".x-play-lab");
      if (lab) lab.textContent = on ? (b.dataset.exam ? "Çalıyor…" : "Durdur") : b.dataset.lab;
    });
  }

  // lines: [[konuşan, metin], ...]  ·  cb: { start, fail }
  function playLines(key, lines, rate, cb = {}) {
    stopAudio();
    if (!("speechSynthesis" in window)) { cb.fail && cb.fail(); return; }
    const token = playToken;
    const parts = lines.flatMap(([who, text], li) =>
      text.replace(/([^\d\s][.!?…])\s+/g, "$1\n").split("\n").map((t, i) => ({ who, t, gap: i === 0 && li > 0 ? 380 : 60 })));
    playing = key;
    paintPlaying();
    window.speechSynthesis.cancel();
    held.length = 0;
    let started = false, startedAt = 0;
    const chars = parts.reduce((n, p) => n + p.t.length, 0);
    const fail = () => {
      if (token !== playToken) return;
      stopAudio();
      if (cb.fail) cb.fail();
    };
    const guard = setTimeout(() => { if (!started) fail(); }, 6000);
    const next = (i) => {
      if (token !== playToken) return;
      if (i >= parts.length) {
        clearTimeout(guard);
        // Ses yüklü olmayan tarayıcılar hatayı bildirmez, metni anında "bitirir"
        if (!started || Date.now() - startedAt < chars * 15) return fail();
        playing = null; paintPlaying();
        return;
      }
      const p = parts[i];
      const u = new SpeechSynthesisUtterance(p.t);
      const { v, pitch } = voiceFor(p.who);
      if (v) u.voice = v;
      u.lang = "de-DE"; u.pitch = pitch; u.rate = rate;
      u.onstart = () => {
        if (started || token !== playToken) return;
        started = true; startedAt = Date.now(); clearTimeout(guard);
        if (cb.start) cb.start();
      };
      u.onend = () => next(i + 1);
      u.onerror = () => { clearTimeout(guard); fail(); };
      held.push(u);
      setTimeout(() => { if (token === playToken) window.speechSynthesis.speak(u); }, p.gap);
    };
    next(0);
  }

  function paintVoiceNote() {
    const e = $("xVoice");
    if (!e) return;
    const voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices() : [];
    const missing = audioFailed || (voices.length > 0 && !voices.some((v) => /^de/i.test(v.lang)));
    e.innerHTML = missing ? `<div class="feedback-banner err">Bu cihazda Almanca ses bulunamadı. Windows'ta Ayarlar → Zaman ve dil → Konuşma bölümünden Almanca ses ekle veya siteyi Microsoft Edge ile aç. O zamana kadar dinleme metinlerini okuyabilirsin.</div>` : "";
  }
  if ("speechSynthesis" in window && window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener("voiceschanged", paintVoiceNote);
  function audioFail(redraw) { audioFailed = true; if (redraw) redraw(); paintVoiceNote(); toast("Ses çalınamadı."); }

  const rateOf = (level) => (level === "A1" ? 0.85 : 0.93);

  // ---------- Bölüm (Teil) çizimi ----------
  function optionsOf(T, it) {
    if (T.pool) return T.pool.map((p) => ({ html: esc(p), chip: true }));
    if (it.ads) return it.ads.map((t, i) => ({ html: `<b>${LETTERS[i]}</b> ${esc(t)}`, ad: true }));
    if (it.o) return it.o.map((t, i) => ({ html: `<b>${LETTERS[i]}</b> ${esc(t)}` }));
    return (T.yn ? ["Ja", "Nein"] : ["Richtig", "Falsch"]).map((t) => ({ html: t, chip: true }));
  }
  const answerText = (T, it) => (T.pool ? T.pool[it.a] : it.ads ? LETTERS[it.a] : it.o ? `${LETTERS[it.a]}) ${it.o[it.a]}` : (T.yn ? ["Ja", "Nein"] : ["Richtig", "Falsch"])[it.a]);

  const scriptHtml = (s) => `<details class="x-script"><summary>Dinleme metni</summary>${s.map(([w, t]) => `<p><span class="x-who">${w === "f" ? "Frau" : "Mann"}</span>${esc(t)}</p>`).join("")}</details>`;

  function audioHtml(set, ti, i, opt) {
    const fallback = audioFailed && opt.mode !== "review" ? scriptHtml((i < 0 ? set.hoeren[ti] : set.hoeren[ti].items[i]).s) : "";
    const k = `${set.id}|${ti}|${i}`;
    const max = META[set.level].hoeren.teile[ti].plays;
    if (opt.mode === "exam") {
      const left = max - (opt.plays[`${ti}|${i}`] || 0);
      return `<div class="x-audio"><button type="button" class="btn btn-secondary btn-sm" data-x="play" data-exam="1" data-k="${k}" data-lab="▶ Dinle" ${left < 1 ? "disabled" : ""}><span class="x-play-lab">▶ Dinle</span></button>
        <span class="muted-small">Kalan dinleme: ${Math.max(left, 0)}</span></div>
        ${fallback}`;
    }
    return `<div class="x-audio">
      <button type="button" class="btn btn-secondary btn-sm" data-x="play" data-k="${k}" data-lab="▶ Dinle"><span class="x-play-lab">▶ Dinle</span></button>
      <button type="button" class="btn btn-ghost btn-sm" data-x="play" data-k="${k}|slow" data-lab="Yavaş dinle"><span class="x-play-lab">Yavaş dinle</span></button>
      <span class="muted-small">Sınavda ${max === 1 ? "yalnızca 1 kez" : "2 kez"} dinletilir.</span></div>
      ${fallback}`;
  }

  const textHtml = (t) => `<article class="x-text"><h4>${esc(t.h)}</h4><p>${nl(t.b)}</p></article>`;

  // opt: { mode: practice|exam|review, sel, plays, only }
  function teilHtml(set, mod, ti, opt) {
    const T = set[mod][ti];
    const show = opt.mode === "review";
    const listen = mod === "hoeren";
    let lastText = -1;
    const items = T.items.map((it, i) => {
      if (opt.only && !opt.only.includes(i)) return "";
      let before = "";
      if (it.ti !== undefined && it.ti !== lastText) { lastText = it.ti; before = textHtml(T.texts[it.ti]); }
      const chosen = opt.sel[i];
      const answered = chosen !== undefined && chosen !== null;
      const opts = optionsOf(T, it);
      const chips = opts[0].chip;
      return `${before}<div class="x-item ${show ? (chosen === it.a ? "is-ok" : "is-bad") : ""}" data-item="${i}">
        ${listen && it.s ? audioHtml(set, ti, i, opt) : ""}
        ${it.h ? `<div class="x-sign"><span>${esc(it.h)}</span><p>${nl(it.b)}</p></div>` : ""}
        <p class="x-q" id="xq${ti}_${i}"><b>${i + 1}.</b> ${esc(it.q)}</p>
        <div class="x-opts ${chips ? "is-chips" : opts[0].ad ? "is-ads" : ""}" role="group" aria-labelledby="xq${ti}_${i}">
          ${opts.map((o, v) => `<button type="button" class="x-opt ${show && v === it.a ? "is-right" : ""} ${show && v === chosen && v !== it.a ? "is-wrong" : ""}" data-x="pick" data-ti="${ti}" data-i="${i}" data-v="${v}" aria-pressed="${chosen === v}" ${show ? "disabled" : ""}>${o.html}</button>`).join("")}
        </div>
        ${show ? `<p class="x-why"><b>${chosen === it.a ? "✓ Doğru." : answered ? `✗ Doğru cevap: ${esc(answerText(T, it).replace(/\.$/, ""))}.` : `Boş bıraktın. Doğru cevap: ${esc(answerText(T, it).replace(/\.$/, ""))}.`}</b> ${esc(it.w)}</p>${it.s ? scriptHtml(it.s) : ""}` : ""}
      </div>`;
    }).join("");
    const shared = T.texts && T.items[0].ti === undefined;
    return `
      ${listen && !show ? `<div id="xVoice"></div>` : ""}
      ${T.lead ? `<p class="x-lead">${esc(T.lead)}</p>` : ""}
      ${listen && T.s ? audioHtml(set, ti, -1, opt) + (show ? scriptHtml(T.s) : "") : ""}
      ${shared ? `<div class="${T.pool ? "x-ads" : ""}">${T.texts.map(textHtml).join("")}</div>` : ""}
      ${items}`;
  }

  const countOk = (set, mod, ti, sel, only) => set[mod][ti].items.reduce((n, it, i) => n + ((!only || only.includes(i)) && sel[i] === it.a ? 1 : 0), 0);
  function recordWrong(set, mod, ti, sel, only) {
    set[mod][ti].items.forEach((it, i) => {
      if (only && !only.includes(i)) return;
      const k = `${set.id}|${mod}|${ti}|${i}`;
      if (sel[i] === it.a) delete st.wrong[k]; else st.wrong[k] = 1;
    });
  }

  // ---------- Dinleme / Okuma alıştırması ----------
  let level = "A1";
  let testMod = "hoeren";
  let redo = null;   // yanlış tekrarı: { key, only, sel, done }

  const uiKey = () => `${testMod}_${level}`;
  function currentTeil() {
    const keys = teilKeys(level, testMod);
    const want = st.ui[uiKey()];
    if (want === "wrong") return "wrong";
    return keys.includes(want) ? want : keys.find((k) => !(st.prac[k] && st.prac[k].done)) || keys[0];
  }

  function nextRedo() {
    const first = wrongKeys(level, testMod)[0];
    if (!first) { redo = null; return; }
    const { set, mod, ti } = parseKey(first);
    const key = `${set.id}|${mod}|${ti}`;
    redo = { key, sel: [], done: false, only: wrongKeys(level, testMod).filter((k) => k.startsWith(key + "|")).map((k) => +k.split("|")[3]).sort((a, b) => a - b) };
  }

  function renderTest() {
    const root = $("gPanelTest");
    const cur = currentTeil();
    const keys = teilKeys(level, testMod);
    const nWrong = wrongKeys(level, testMod).length;
    const side = keys.map((k) => {
      const { set, ti } = parseKey(k);
      const p = st.prac[k];
      const T = set[testMod][ti];
      return `<button type="button" class="g-topic-card ${k === cur ? "active" : ""}" data-x="teil" data-k="${k}">
        <div class="g-topic-top"><span class="badge badge-level ${level === "A2" ? "level-a2" : ""}">Teil ${ti + 1}</span><span class="g-topic-part">${esc(set.title)}</span>
        ${p && p.done ? `<span class="g-score-mini">${p.ok}/${T.items.length}</span>` : ""}</div>
        <div class="g-topic-title">${esc(META[level][testMod].teile[ti].title)}</div></button>`;
    }).join("");

    let body;
    if (cur === "wrong") {
      if (!redo || parseKey(redo.key).mod !== testMod || parseKey(redo.key).set.level !== level) nextRedo();
      if (!redo) {
        body = `<div class="x-empty"><h3>Tekrar edilecek yanlışın yok</h3><p>Bir bölümü çözdüğünde yanlış yaptığın sorular burada birikir. Doğru çözünce listeden çıkar.</p></div>`;
      } else {
        const { set, ti } = parseKey(redo.key);
        body = `<div class="g-ws-head"><div><h3>Yanlışlarım: ${esc(META[level][testMod].teile[ti].title)}</h3><span class="g-ws-role">${level} Teil ${ti + 1} • ${esc(set.title)}</span></div><span class="session-badge">${nWrong} soru kaldı</span></div>
          ${teilHtml(set, testMod, ti, { mode: redo.done ? "review" : "practice", sel: redo.sel, only: redo.only })}
          <div class="study-controls">${redo.done ? `<button type="button" class="btn btn-primary" data-x="redonext">Devam et</button>` : `<button type="button" class="btn btn-primary" data-x="check">Kontrol et</button>`}</div>`;
      }
    } else {
      const { set, ti } = parseKey(cur);
      const T = set[testMod][ti];
      const m = META[level][testMod].teile[ti];
      const p = st.prac[cur] || { sel: [] };
      const next = keys[keys.indexOf(cur) + 1];
      const pct = p.done ? p.ok / T.items.length : 0;
      body = `<div class="g-ws-head"><div><h3>${level} ${testMod === "hoeren" ? "Hören" : "Lesen"} Teil ${ti + 1}: ${esc(m.title)}</h3><span class="g-ws-role">${esc(set.title)} • ${T.items.length} soru</span></div></div>
        <div class="g-situation"><div>${esc(m.de)}</div><div class="g-sit-tr"><b>Taktik:</b> ${esc(m.tip)}</div></div>
        ${p.done ? `<div class="eval-head ${pct >= 0.8 ? "ok" : pct >= 0.6 ? "info" : "err"}"><strong>${p.ok} / ${T.items.length} doğru</strong><span>${pct >= 0.8 ? "Bu bölüm sınava hazır." : pct >= 0.6 ? "Geçer düzeydesin; açıklamaları oku." : "Açıklamaları okuyup bir kez daha dene."}</span></div>` : ""}
        ${teilHtml(set, testMod, ti, { mode: p.done ? "review" : "practice", sel: p.sel })}
        <div class="study-controls">${p.done
          ? `<button type="button" class="btn btn-secondary" data-x="again">Tekrar çöz</button>${next ? `<button type="button" class="btn btn-primary" data-x="teil" data-k="${next}">Sonraki bölüm</button>` : ""}`
          : `<button type="button" class="btn btn-primary" data-x="check">Kontrol et</button>`}</div>`;
    }
    root.innerHTML = `<aside class="g-topic-list">
        <button type="button" class="g-topic-card ${cur === "wrong" ? "active" : ""}" data-x="teil" data-k="wrong"><div class="g-topic-title">Yanlışlarımı tekrar çöz</div><div class="g-topic-sub">${nWrong ? `${nWrong} soru bekliyor` : "Şu an boş"}</div></button>
        ${side}</aside><div class="g-workspace">${body}</div>`;
    paintPlaying(); paintVoiceNote();
  }

  // ---------- Deneme sınavı ----------
  let armed = false;   // "boş soru var" uyarısı gösterildi mi

  function newMock(set) {
    const seed = Date.now();
    const pick = (arr, n, salt) => arr.map((x, i) => [((seed / 7 + salt) * (i + 3) * 9301 + 49297) % 233280, i]).sort((a, b) => a[0] - b[0]).slice(0, n).map((x) => x[1]);
    const by = (teil) => CARDS.filter((c) => c.level === set.level && c.teil === teil);
    const one = (teil, n) => { const g = by(teil)[pick(by(teil), 1, teil)[0]]; return { id: g.id, idx: g.type === "intro" ? [0, 1, 2] : pick(g.cards, n, teil + 5) }; };
    return {
      set: set.id, level: set.level, phase: "hoeren", endsAt: null, teil: 0, started: seed,
      sel: { hoeren: set.hoeren.map(() => []), lesen: set.lesen.map(() => []) },
      plays: {}, form: {}, texts: {}, rate: [], shown: [],
      cards: set.level === "A1" ? [one(1), one(2, 2), one(3, 2)] : [one(1, 4), one(2, 1), one(3, 1)]
    };
  }

  const mins = (lv, ph) => META[lv][ph].min;
  const fieldOk = (f, v) => f.expected.test(String(v || "").trim());

  function modulePoints(m) {
    const set = setById(m.set);
    const r = {};
    for (const mod of ["hoeren", "lesen"]) {
      const total = set[mod].reduce((n, t) => n + t.items.length, 0);
      const ok = set[mod].reduce((n, _, ti) => n + countOk(set, mod, ti, m.sel[mod][ti]), 0);
      r[mod] = { ok, total, pts: (ok / total) * 25 };
    }
    const evals = set.schreiben.tasks.map((id) => {
      const task = DATA.writing.find((w) => w.id === id);
      const text = (m.texts[id] || "").trim();
      return text ? G().evaluateWriting(text, task) : { score: 0, max: 10, checks: [{ ok: false, label: "✗ Metin yazılmadı." }], tips: [] };
    });
    let got = evals.reduce((n, e) => n + e.score, 0), max = evals.length * 10;
    if (set.schreiben.form) {
      const f = DATA.forms.find((x) => x.id === set.schreiben.form);
      got += f.fields.filter((x) => fieldOk(x, m.form[x.id])).length; max += f.fields.length;
    }
    r.schreiben = { ok: got, total: max, pts: (got / max) * 25 };
    const w = m.level === "A1" ? [3, 6, 6] : [5, 10, 10];
    const sp = w.reduce((n, x, i) => n + x * ((m.rate[i] || 0) / 3), 0), spMax = w.reduce((a, b) => a + b);
    r.sprechen = { ok: Math.round(sp * 10) / 10, total: spMax, pts: (sp / spMax) * 25 };
    PHASES.forEach((p) => { r[p].pts = Math.round(r[p].pts * 10) / 10; });
    const written = r.hoeren.pts + r.lesen.pts + r.schreiben.pts;
    const total = Math.round(written + r.sprechen.pts);
    const pass = m.level === "A1" ? total >= 60 : total >= 60 && written >= 45 && r.sprechen.pts >= 15;
    return { r, evals, written: Math.round(written), total, pass };
  }

  function finishPhase(auto) {
    const m = st.mock;
    stopAudio(); stopRec();
    armed = false;
    m.endsAt = null; m.teil = 0;
    if (auto) toast("Süre doldu, bölüm teslim edildi.");
    const i = PHASES.indexOf(m.phase);
    if (i < 3) { m.phase = PHASES[i + 1]; save(); return; }
    const set = setById(m.set);
    ["hoeren", "lesen"].forEach((mod) => set[mod].forEach((_, ti) => recordWrong(set, mod, ti, m.sel[mod][ti])));
    const res = modulePoints(m);
    st.hist.unshift({ set: m.set, level: m.level, at: Date.now(), total: res.total, pass: res.pass, pts: Object.fromEntries(PHASES.map((p) => [p, res.r[p].pts])) });
    st.hist = st.hist.slice(0, 20);
    st.last = m; st.mock = null;
    st.ui.mockView = "result";
    save();
  }

  setInterval(() => {
    const m = st.mock;
    if (!m || !m.endsAt) return;
    const left = Math.max(0, Math.round((m.endsAt - Date.now()) / 1000));
    if (left <= 0) { finishPhase(true); if (visible("gPanelMock")) renderMock(); return; }
    const el = $("xTimer");
    if (el) { el.textContent = clock(left); el.classList.toggle("is-low", left < 180); }
  }, 1000);
  const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const visible = (id) => { const e = $(id); return !!e && e.offsetParent !== null; };

  const umlauts = (target) => `<div class="umlaut-bar" style="justify-content:flex-start;margin:8px 0 6px;"><span class="umlaut-label">Ekle:</span>${[..."äöüßÄÖÜ"].map((c) => `<button type="button" class="umlaut-btn" data-x="uml" data-t="${target}" data-c="${c}">${c}</button>`).join("")}<span class="g-word-count" data-wc="${target}"></span></div>`;
  const wc = (t) => String(t || "").trim().split(/\s+/).filter(Boolean).length;

  function mockWriting(m, set) {
    const f = set.schreiben.form && DATA.forms.find((x) => x.id === set.schreiben.form);
    return `${f ? `<h4 class="x-h">Teil 1: Formular</h4><div class="g-situation">${esc(f.scenarioDe)}</div>
      <div class="g-form-grid">${f.fields.map((x) => `<label class="g-form-field"><span>${esc(x.label.replace(/\s*\(.*\)/, ""))}</span>${x.type === "select"
        ? `<select data-form="${x.id}">${x.options.map((o) => `<option ${o === (m.form[x.id] || "") ? "selected" : ""} value="${esc(o)}">${esc(o || "–")}</option>`).join("")}</select>`
        : `<input type="text" autocomplete="off" data-form="${x.id}" value="${esc(m.form[x.id])}">`}</label>`).join("")}</div>` : ""}
      ${set.schreiben.tasks.map((id, i) => {
        const t = DATA.writing.find((w) => w.id === id);
        return `<h4 class="x-h">Teil ${i + (f ? 2 : 1)}: ${esc(t.targetWords)}</h4><div class="g-situation">${nl(t.promptDe)}</div>${umlauts(id)}
        <textarea class="sentence-textarea" rows="7" spellcheck="false" id="xw_${id}" data-write="${id}" aria-label="Metnin">${esc(m.texts[id])}</textarea>`;
      }).join("")}`;
  }

  function mockSpeaking(m) {
    const ti = m.teil;
    const pick = m.cards[ti];
    const group = CARDS.find((c) => c.id === pick.id);
    const meta = META[m.level].sprechen.teile[ti];
    return `<div class="g-situation"><div><b>Teil ${ti + 1}: ${esc(meta.title)}</b></div><div class="g-sit-tr">Sesli cevap ver ve istersen kaydet. Sonra örnek cevapla karşılaştırıp kendini dürüstçe puanla.</div></div>
      ${pick.idx.map((i) => cardHtml(group, i, !!m.shown[ti])).join("")}
      ${recHtml()}
      ${m.shown[ti] ? rateHtml(m.rate[ti], "mrate") : `<div class="study-controls"><button type="button" class="btn btn-primary" data-x="mshow">Cevapladım, örneği göster</button></div>`}`;
  }

  function renderMock() {
    const root = $("gPanelMock");
    const m = st.mock;
    $("gLevelRow").classList.toggle("hidden", !!m); // yarım denemede seviye değişmez
    if (!m) {
      if (st.ui.mockView === "result" && st.last && st.last.level === level) return renderResult(root);
      root.innerHTML = `<div class="g-workspace"><div class="g-ws-head"><h3>${esc(META[level].name)}: Deneme Sınavı</h3></div>
        <p class="x-p">Dört bölüm gerçek sınavdaki sıra ve sürelerle gelir. Kayıtlar sınavdaki kadar dinletilir, doğru cevapları ancak sonunda görürsün. Sayfayı kapatsan da kaldığın yer korunur, ama başlattığın bölümün süresi işlemeye devam eder.</p>
        <p class="x-p"><b>Geçme koşulu:</b> ${esc(META[level].pass)}</p>
        <div class="x-rows">${SETS.filter((s) => s.level === level).map((s) => {
          const h = st.hist.find((x) => x.set === s.id);
          return `<div class="x-row"><div><b>Deneme ${s.title.replace("Set ", "")}</b><div class="muted-small">${s.reserve ? "Son prova: soruları alıştırmalarda hiç görünmez, sınavdan önceki hafta çöz." : "Soruları alıştırma bölümlerinde de geçer."}${h ? ` Son sonuç: ${h.total}/100.` : ""}</div></div>
          <button type="button" class="btn ${s.reserve ? "btn-secondary" : "btn-primary"} btn-sm" data-x="mstart" data-k="${s.id}">Başla</button></div>`;
        }).join("")}</div>
        ${st.last && st.last.level === level ? `<div class="study-controls"><button type="button" class="btn btn-ghost btn-sm" data-x="mresult">Son sonucu ve cevapları göster</button></div>` : ""}</div>`;
      return;
    }
    const set = setById(m.set);
    const pi = PHASES.indexOf(m.phase);
    const test = m.phase === "hoeren" || m.phase === "lesen";
    const steps = `<ol class="x-steps">${PHASES.map((p, i) => `<li class="${i < pi ? "is-done" : i === pi ? "is-now" : ""}">${MOD[p].split(" ")[0]}</li>`).join("")}</ol>`;
    const head = (right) => `<div class="g-ws-head"><div><h3>${m.level} Deneme ${set.title.replace("Set ", "")}: ${MOD[m.phase]}</h3></div><div class="g-ws-actions">${right}<button type="button" class="btn btn-ghost btn-sm" data-x="mquit">${armed === "quit" ? "Emin misin? Denemeyi sil" : "Bırak"}</button></div></div>`;

    if (m.phase !== "sprechen" && !m.endsAt) {
      const mm = META[m.level][m.phase];
      root.innerHTML = `<div class="g-workspace">${steps}${head("")}
        <p class="x-p">Bu bölüm <b>${mm.min} dakika</b> ve ${mm.teile.length} kısımdan oluşuyor. Süre, başlattığında işlemeye başlar.</p>
        <ul class="x-list">${mm.teile.map((t, i) => `<li><b>Teil ${i + 1}</b> ${esc(t.title)}${t.plays ? ` (${t.plays === 1 ? "1 kez" : "2 kez"} dinletilir)` : ""}</li>`).join("")}</ul>
        <div class="study-controls"><button type="button" class="btn btn-primary" data-x="mgo">Bölümü başlat</button></div></div>`;
      return;
    }

    let body, foot;
    if (test) {
      const T = META[m.level][m.phase].teile;
      const count = (ti) => m.sel[m.phase][ti].filter((x) => x !== undefined && x !== null).length;
      const blank = set[m.phase].reduce((n, t, ti) => n + t.items.length - count(ti), 0);
      const last = m.teil === T.length - 1;
      body = `<div class="segmented x-teile">${T.map((t, i) => `<button type="button" class="seg-btn ${i === m.teil ? "active" : ""}" data-x="mteil" data-v="${i}">Teil ${i + 1} <span data-cnt="${i}">${count(i)}/${set[m.phase][i].items.length}</span></button>`).join("")}</div>
        <div class="g-situation">${esc(T[m.teil].de)}</div>
        ${teilHtml(set, m.phase, m.teil, { mode: "exam", sel: m.sel[m.phase][m.teil], plays: m.plays })}`;
      foot = `${last ? "" : `<button type="button" class="btn btn-secondary" data-x="mteil" data-v="${m.teil + 1}">Sonraki Teil</button>`}<button type="button" class="btn ${last ? "btn-primary" : "btn-ghost"}" data-x="mfinish" data-blank="${blank}">${armed === "blank" ? `${blank} soru boş, yine de teslim et` : "Bölümü teslim et"}</button>`;
    } else if (m.phase === "schreiben") {
      body = mockWriting(m, set);
      foot = `<button type="button" class="btn btn-primary" data-x="mfinish" data-blank="0">Bölümü teslim et</button>`;
    } else {
      body = mockSpeaking(m);
      foot = "";
    }
    root.innerHTML = `<div class="g-workspace">${steps}${head(m.endsAt ? `<span class="x-timer" id="xTimer" role="timer">${clock(Math.max(0, Math.round((m.endsAt - Date.now()) / 1000)))}</span>` : `<span class="session-badge">Teil ${m.teil + 1} / 3</span>`)}
      ${body}<div class="study-controls">${foot}</div></div>`;
    paintPlaying(); paintVoiceNote(); paintWc();
  }

  function renderResult(root) {
    const m = st.last, set = setById(m.set), res = modulePoints(m);
    const weak = PHASES.slice().sort((a, b) => res.r[a].pts - res.r[b].pts)[0];
    const f = set.schreiben.form && DATA.forms.find((x) => x.id === set.schreiben.form);
    root.innerHTML = `<div class="g-workspace"><div class="g-ws-head"><h3>${m.level} Deneme ${set.title.replace("Set ", "")}: Sonuç</h3><button type="button" class="btn btn-secondary btn-sm" data-x="mback">Denemelere dön</button></div>
      <div class="eval-head ${res.pass ? "ok" : "err"}"><strong>${res.total} / 100</strong><span>${res.pass ? "Bu sonuçla sınavı geçerdin." : "Bu sonuç geçmeye yetmiyor."}</span></div>
      <div class="x-bars">${PHASES.map((p) => bar(MOD[p], res.r[p].pts / 25, `${res.r[p].pts} / 25`)).join("")}</div>
      <p class="x-p">En çok puanı <b>${MOD[weak]}</b> bölümünden kazanabilirsin. Yanlış yaptığın dinleme ve okuma soruları "Yanlışlarımı tekrar çöz" listesine eklendi.</p>
      <p class="muted-small">Yazma puanı otomatik bir tahmin, konuşma puanı kendi değerlendirmendir. Gerçek sınavda ikisini de sınav görevlileri puanlar.</p>
      <div class="study-controls" style="justify-content:flex-start"><button type="button" class="btn btn-primary btn-sm" data-x="go" data-sub="${weak}">${MOD[weak].split(" ")[0]} çalış</button></div>
      ${["hoeren", "lesen"].map((mod) => `<details class="x-review"><summary>${MOD[mod]}: ${res.r[mod].ok} / ${res.r[mod].total} doğru</summary>${set[mod].map((_, ti) => `<h4 class="x-h">Teil ${ti + 1}: ${esc(META[m.level][mod].teile[ti].title)}</h4>${teilHtml(set, mod, ti, { mode: "review", sel: m.sel[mod][ti], plays: {} }).replace(/<div class="x-audio">[\s\S]*?<\/div>/g, "")}`).join("")}</details>`).join("")}
      <details class="x-review"><summary>${MOD.schreiben}: ${res.r.schreiben.ok} / ${res.r.schreiben.total}</summary>
        ${f ? `<h4 class="x-h">Form</h4><ul class="eval-list">${f.fields.map((x) => { const ok = fieldOk(x, m.form[x.id]); return `<li class="${ok ? "ok" : "warn"}">${ok ? "✓" : "✗"} ${esc(x.label)}: ${esc(m.form[x.id] || "boş")}${ok ? "" : ` → ${esc(x.sample)}`}</li>`; }).join("")}</ul>` : ""}
        ${set.schreiben.tasks.map((id, i) => { const t = DATA.writing.find((w) => w.id === id), e = res.evals[i];
          return `<h4 class="x-h">${esc(t.title)}: ${e.score} / ${e.max}</h4>${m.texts[id] ? `<p class="x-mine">${nl(m.texts[id])}</p>` : ""}<ul class="eval-list">${e.checks.map((c) => `<li class="${c.ok ? "ok" : "warn"}">${esc(c.label)}</li>`).join("")}</ul>${e.tips.length ? `<div class="eval-tips"><strong>Düzeltme önerileri</strong><ul>${e.tips.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}<div class="x-text"><h4>Örnek cevap</h4><p>${nl(t.sampleDe)}</p></div>`; }).join("")}
      </details></div>`;
  }

  const bar = (label, ratio, text) => `<div class="x-bar"><span>${esc(label)}</span><span class="x-track"><i style="width:${Math.round(Math.min(1, ratio) * 100)}%"></i></span><b>${esc(text)}</b></div>`;

  // ---------- Konuşma kartları ----------
  let recorder = null, recUrl = null, recStart = 0, recTick = null;
  let cardShown = false;

  function stopRec() {
    clearInterval(recTick);
    if (recorder && recorder.state !== "inactive") recorder.stop();
    recorder = null;
  }
  function dropRec() { stopRec(); if (recUrl) URL.revokeObjectURL(recUrl); recUrl = null; }

  const recHtml = () => `<div class="x-rec" id="xRec">${recInner()}</div>`;
  const recInner = () => recorder
    ? `<button type="button" class="btn btn-danger btn-sm" data-x="rec">■ Kaydı bitir</button><span class="x-timer" id="xRecTime">0:00</span>`
    : `<button type="button" class="btn btn-secondary btn-sm" data-x="rec">● ${recUrl ? "Yeniden kaydet" : "Sesimi kaydet"}</button>${recUrl ? `<audio controls src="${recUrl}"></audio>` : `<span class="muted-small">Kayıt yalnızca bu sayfada kalır, hiçbir yere gönderilmez.</span>`}`;
  const paintRec = () => { const e = $("xRec"); if (e) e.innerHTML = recInner(); };

  async function toggleRec() {
    if (recorder) { stopRec(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast("Bu tarayıcıda ses kaydı desteklenmiyor. Sesli cevap verip devam edebilirsin."); return; }
    stopAudio();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      dropRec();
      const chunks = [];
      const r = new MediaRecorder(stream);
      recorder = r;
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        clearInterval(recTick);
        if (recorder === r) recorder = null;
        recUrl = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
        paintRec();
      };
      r.start();
      recStart = Date.now();
      paintRec();
      recTick = setInterval(() => { const e = $("xRecTime"); if (e) e.textContent = clock(Math.round((Date.now() - recStart) / 1000)); }, 500);
    } catch { toast("Mikrofona erişilemedi. Tarayıcı iznini kontrol et."); }
  }

  function modelLines(g, c) {
    if (g.type === "word" || g.type === "request") return [["f", c.q], ["m", c.a]];
    if (g.type === "plan") return c.a.map(([w, t]) => [w === "Ich" ? "f" : "m", t]);
    return c.a.map((t) => ["f", t]).concat((c.f || []).flatMap(([q, a]) => [["m", q], ["f", a]]));
  }

  function cardHtml(g, i, shown) {
    const c = g.cards[i];
    const task = c.task || (g.type === "word" ? "Bu kelimeyle karşındakine bir soru sor. Sonra aynı soruyu kendin cevapla." : g.type === "request" ? "Karta uygun bir rica söyle. Sonra bu ricaya cevap ver." : "Dört ipucunun her biri için en az iki cümle kur. Hedef: 1–2 dakika.");
    const cal = (title, rows) => `<div class="x-cal"><b>${title}</b><ul>${rows.map((r) => `<li class="${/frei/.test(r) ? "is-free" : ""}">${esc(r)}</li>`).join("")}</ul></div>`;
    const model = `<div class="example-box x-model"><div class="example-head"><span>Örnek cevap</span><button type="button" class="inline-listen-btn" data-x="play" data-k="card|${g.id}|${i}" data-lab="▶ Dinle"><span class="x-play-lab">▶ Dinle</span></button></div>
      ${modelLines(g, c).map(([, t], n) => `<p>${g.type === "plan" ? `<span class="x-who">${esc(c.a[n][0])}</span>` : g.type === "word" || g.type === "request" ? `<span class="x-who">${n ? "Cevap" : g.type === "word" ? "Soru" : "Rica"}</span>` : ""}${esc(t)}</p>`).join("")}</div>`;
    return `<div class="x-card"><div class="x-card-k">${esc(c.k)}</div>${c.cues ? `<div class="x-cues">${c.cues.map((x) => `<span>${esc(x)}</span>`).join("")}</div>` : ""}
      <p class="x-p">${esc(task)}</p>
      ${g.type === "plan" ? `<div class="x-cals">${cal("Senin takvimin", c.me)}${shown ? cal("Partnerinin takvimi", c.you) : ""}</div>` : ""}
      ${shown ? model : ""}</div>`;
  }

  const rateHtml = (cur, act) => `<div class="x-rate"><span>Nasıl geçti?</span>${[["Yapamadım", 0], ["Zorlandım", 1], ["Anlaşıldım", 2], ["Akıcıydım", 3]].map(([t, v]) => `<button type="button" class="list-pill" aria-pressed="${cur === v}" data-x="${act}" data-v="${v}">${t}</button>`).join("")}</div>`;

  function renderCards(lv) {
    const list = CARDS.filter((c) => lv === "all" || c.level === lv);
    const g = list.find((c) => c.id === st.ui.card) || list[0];
    const i = Math.min(st.ui.cardI || 0, g.cards.length - 1);
    const meta = META[g.level].sprechen.teile[g.teil - 1];
    const doneN = (c) => c.cards.filter((_, n) => st.cards[`${c.id}|${n}`] >= 2).length;
    $("gPanelCards").innerHTML = `<aside class="g-topic-list">${list.map((c) => `<button type="button" class="g-topic-card ${c === g ? "active" : ""}" data-x="cgroup" data-k="${c.id}"><div class="g-topic-top"><span class="badge badge-level ${c.level === "A2" ? "level-a2" : ""}">${c.level}</span><span class="g-topic-part">Teil ${c.teil}</span><span class="g-score-mini">${doneN(c)}/${c.cards.length}</span></div><div class="g-topic-title">${esc(c.title)}</div></button>`).join("")}</aside>
      <div class="g-workspace"><div class="g-ws-head"><div><h3>${g.level} Teil ${g.teil}: ${esc(meta.title)}</h3><span class="g-ws-role">${esc(g.title)}</span></div><span class="session-badge">Kart ${i + 1} / ${g.cards.length}</span></div>
      <div class="g-situation"><div class="g-sit-tr" style="margin:0"><b>Taktik:</b> ${esc(meta.tip)}</div></div>
      ${cardHtml(g, i, cardShown)}${recHtml()}
      ${cardShown ? rateHtml(st.cards[`${g.id}|${i}`], "crate") : ""}
      <div class="study-controls"><button type="button" class="btn btn-secondary" data-x="cmove" data-v="-1" ${i ? "" : "disabled"}>Önceki</button>
      ${cardShown ? "" : `<button type="button" class="btn btn-primary" data-x="cshow">Örnek cevabı göster</button>`}
      <button type="button" class="btn btn-secondary" data-x="cmove" data-v="1" ${i < g.cards.length - 1 ? "" : "disabled"}>Sonraki kart</button></div></div>`;
    st.ui.card = g.id; st.ui.cardI = i;
    paintPlaying();
  }

  // ---------- Sınav planı ----------
  function stats(lv) {
    const prog = G().getProgress();
    const out = {};
    ["hoeren", "lesen"].forEach((mod) => {
      const keys = teilKeys(lv, mod), done = keys.filter((k) => st.prac[k] && st.prac[k].done);
      const total = done.reduce((n, k) => { const p = parseKey(k); return n + p.set[mod][p.ti].items.length; }, 0);
      const ok = done.reduce((n, k) => n + st.prac[k].ok, 0);
      out[mod] = { done: done.length, all: keys.length, unit: "bölüm", q: total ? ok / total : 0 };
    });
    const w = DATA.writing.filter((x) => x.level === lv), wd = w.filter((x) => prog.scores[x.id]);
    const forms = lv === "A1" ? DATA.forms : [], fd = forms.filter((x) => prog.doneForms[x.id]);
    out.schreiben = { done: wd.length + fd.length, all: w.length + forms.length, unit: "görev", q: wd.length + fd.length ? (wd.reduce((n, x) => n + prog.scores[x.id].score / prog.scores[x.id].max, 0) + fd.length) / (wd.length + fd.length) : 0 };
    const cs = CARDS.filter((c) => c.level === lv).flatMap((c) => c.cards.map((_, i) => st.cards[`${c.id}|${i}`]));
    const rated = cs.filter((x) => x !== undefined);
    out.sprechen = { done: rated.length, all: cs.length, unit: "kart", q: rated.length ? rated.reduce((a, b) => a + b, 0) / (rated.length * 3) : 0 };
    PHASES.forEach((p) => { const s = out[p]; s.ready = (s.done / s.all) * s.q; });
    return out;
  }

  function nextStep(lv, s) {
    if (st.mock) return { t: "Yarım kalan denemene devam et", d: `${MOD[st.mock.phase]} bölümündesin.`, sub: "deneme" };
    const nW = wrongKeys(lv).length;
    if (nW >= 8) { const mod = wrongKeys(lv, "hoeren").length >= wrongKeys(lv, "lesen").length ? "hoeren" : "lesen"; return { t: "Yanlışlarını tekrar çöz", d: `${nW} soru birikti. Yeni bölüme geçmeden önce bunları temizle.`, sub: mod, k: "wrong" }; }
    const open = PHASES.filter((p) => s[p].done < s[p].all).sort((a, b) => s[a].done / s[a].all - s[b].done / s[b].all);
    const tried = st.hist.some((h) => h.level === lv);
    const half = PHASES.every((p) => s[p].done / s[p].all >= 0.4);
    if (half && !tried) return { t: "İlk denemeni çöz", d: "Her beceriden yeterince çalıştın. Deneme, zamanın yetip yetmediğini gösterir.", sub: "deneme" };
    if (open.length) return { t: `${MOD[open[0]].split(" ")[0]} çalış`, d: `En az ilerlediğin beceri bu: ${s[open[0]].done} / ${s[open[0]].all} ${s[open[0]].unit}.`, sub: open[0] };
    return { t: "Son provayı çöz", d: "Bütün alıştırmaları bitirdin. Deneme 3'ün sorularını daha önce görmedin.", sub: "deneme" };
  }

  function renderPlan() {
    const s = stats(level), M = META[level], step = nextStep(level, s);
    const date = st.dates[level];
    const days = date ? Math.ceil((new Date(date + "T00:00") - new Date().setHours(0, 0, 0, 0)) / 864e5) : null;
    const left = PHASES.reduce((n, p) => n + s[p].all - s[p].done, 0);
    const last = st.hist.find((h) => h.level === level);
    const dayText = days === null ? "Tarihi girersen günlük hedefini hesaplarım." : days < 0 ? "Bu tarih geçti." : days === 0 ? "Sınavın bugün. Başarılar!" : `${days} gün kaldı. ${left ? `Kalan ${left} alıştırma için günde yaklaşık ${Math.ceil(left / days)} tane çöz.` : "Bütün alıştırmaları bitirdin."}`;
    $("gPanelPlan").innerHTML = `
      <div class="x-plan-top">
        <div class="x-next"><span class="muted-small">Sıradaki adım</span><h3>${esc(step.t)}</h3><p>${esc(step.d)}</p><button type="button" class="btn btn-primary" data-x="go" data-sub="${step.sub}" ${step.k ? `data-k="${step.k}"` : ""}>Başla</button></div>
        <div class="g-info-card"><label class="x-date"><b>${level} sınav tarihin</b><input type="date" id="xDate" value="${esc(date || "")}"></label><p class="muted-small">${esc(dayText)}</p>
        <p class="x-p">${last ? `Son deneme: <b>${last.total} / 100</b> (${last.pass ? "geçer" : "henüz geçmez"})` : "Henüz deneme çözmedin."}</p></div>
      </div>
      <div class="g-info-card"><h3 class="x-h">Hazırlık durumun</h3><p class="muted-small">Çubuk, hem ne kadar çalıştığını hem de ne kadar doğru yaptığını gösterir.</p>
        <div class="x-bars">${PHASES.map((p) => bar(MOD[p], s[p].ready, `${s[p].done}/${s[p].all} ${s[p].unit}${s[p].done ? ` · %${Math.round(s[p].q * 100)}` : ""}`)).join("")}</div></div>
      <div class="g-info-card"><h3 class="x-h">${esc(M.name)}: sınavda ne var?</h3><p class="x-p">${esc(M.pass)}</p>
        <div class="x-format">${PHASES.map((p) => `<div><h4>${MOD[p]} <span class="muted-small">yaklaşık ${M[p].min} dk</span></h4><ol>${M[p].teile.map((t) => `<li><b>${esc(t.title)}</b><span>${esc(t.tip)}</span></li>`).join("")}</ol><button type="button" class="btn btn-secondary btn-sm" data-x="go" data-sub="${p}">Çalış</button></div>`).join("")}</div></div>`;
  }

  // ---------- Olaylar ----------
  function paintWc() {
    document.querySelectorAll("[data-wc]").forEach((e) => { const t = $("xw_" + e.dataset.wc); if (t) e.textContent = `${wc(t.value)} kelime`; });
  }

  function onPlay(b) {
    const k = b.dataset.k;
    if (k.startsWith("card|")) {
      const [, id, i] = k.split("|");
      if (playing === k) return stopAudio();
      const g = CARDS.find((c) => c.id === id);
      return playLines(k, modelLines(g, g.cards[+i]), rateOf(g.level), { fail: () => toast("Ses çalınamadı. Cihazında Almanca ses yüklü olmayabilir.") });
    }
    const [id, ti, i, slow] = k.split("|");
    const set = setById(id);
    const s = (+i < 0 ? set.hoeren[+ti] : set.hoeren[+ti].items[+i]).s;
    if (b.dataset.exam) {
      if (playing) { toast("Önce çalan kaydın bitmesini bekle."); return; }
      const m = st.mock, pk = `${ti}|${i}`;
      playLines(k, s, rateOf(set.level), {
        start: () => {
          m.plays[pk] = (m.plays[pk] || 0) + 1; save();
          const left = set && META[set.level].hoeren.teile[+ti].plays - m.plays[pk];
          const box = document.querySelector(`[data-exam][data-k="${k}"]`);
          if (box) { box.nextElementSibling.textContent = `Kalan dinleme: ${left}`; box.disabled = left < 1; }
        },
        fail: () => audioFail(renderMock)
      });
      return;
    }
    if (playing === k) return stopAudio();
    playLines(k, s, slow ? 0.68 : rateOf(set.level), { fail: () => audioFail(renderTest) });
  }

  function onPick(b) {
    const { ti, i, v } = b.dataset;
    let arr;
    if (b.closest("#gPanelMock")) arr = st.mock.sel[st.mock.phase][+ti];
    else if (redo && currentTeil() === "wrong") arr = redo.sel;
    else { const k = currentTeil(); arr = (st.prac[k] = st.prac[k] || { sel: [], done: false }).sel; }
    arr[+i] = +v;
    save();
    b.parentElement.querySelectorAll(".x-opt").forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
    const cnt = document.querySelector(`#gPanelMock [data-cnt="${ti}"]`);
    if (cnt) {
      const m = st.mock, set = setById(m.set), filled = (x) => x !== undefined && x !== null;
      cnt.textContent = `${arr.filter(filled).length}/${set[m.phase][+ti].items.length}`;
      const fin = document.querySelector("[data-x=mfinish]");
      const blank = set[m.phase].reduce((n, t, n2) => n + t.items.length - m.sel[m.phase][n2].filter(filled).length, 0);
      if (fin) { fin.dataset.blank = blank; fin.textContent = "Bölümü teslim et"; }
      armed = false;
    }
  }

  const top = (id) => { const e = $(id); if (e && e.getBoundingClientRect().top < 0) e.scrollIntoView({ block: "start" }); };

  function onAction(b) {
    const x = b.dataset.x, m = st.mock;
    if (x === "play") return onPlay(b);
    if (x === "pick") return onPick(b);
    if (x === "rec") return void toggleRec();
    if (x === "uml") {
      const t = $("xw_" + b.dataset.t);
      t.setRangeText(b.dataset.c, t.selectionStart, t.selectionEnd, "end"); t.focus();
      t.dispatchEvent(new Event("input", { bubbles: true }));
      return;
    }
    if (x === "go") {
      const { sub, k } = b.dataset;
      if (k) st.ui[`${sub}_${level}`] = k;
      if (sub === "sprechen") G().go("sprechen", "cards"); else G().go(sub);
      save();
      return;
    }
    stopAudio();

    // Dinleme / okuma
    if (x === "teil") { st.ui[uiKey()] = b.dataset.k; redo = null; save(); renderTest(); return top("gPanelTest"); }
    if (x === "redonext") { nextRedo(); renderTest(); return top("gPanelTest"); }
    if (x === "again") { st.prac[currentTeil()].sel = []; st.prac[currentTeil()].done = false; save(); renderTest(); return top("gPanelTest"); }
    if (x === "check") {
      const cur = currentTeil();
      const target = cur === "wrong" ? redo : (st.prac[cur] = st.prac[cur] || { sel: [] });
      const { set, ti } = parseKey(cur === "wrong" ? redo.key : cur);
      const need = target.only || set[testMod][ti].items.map((_, i) => i);
      const blank = need.filter((i) => target.sel[i] === undefined || target.sel[i] === null);
      if (blank.length) {
        toast(`${blank.length} soru boş. Emin olmasan da bir seçenek işaretle; yanlış cevap puan götürmez.`);
        const el = document.querySelector(`#gPanelTest [data-item="${blank[0]}"]`);
        if (el) el.scrollIntoView({ block: "center" });
        return;
      }
      target.done = true; target.ok = countOk(set, testMod, ti, target.sel, target.only);
      recordWrong(set, testMod, ti, target.sel, target.only);
      if (cur !== "wrong") st.ui[uiKey()] = cur;
      save(); renderTest(); return top("gPanelTest");
    }

    // Konuşma kartları
    const lv = G().getLevel();
    if (x === "cgroup" || x === "cmove" || x === "crate") {
      if (x === "crate") {
        st.cards[`${st.ui.card}|${st.ui.cardI}`] = +b.dataset.v;
        const g = CARDS.find((c) => c.id === st.ui.card);
        if (st.ui.cardI < g.cards.length - 1) st.ui.cardI++; else toast("Bu gruptaki kartlar bitti.");
      } else if (x === "cgroup") { st.ui.card = b.dataset.k; st.ui.cardI = 0; } else st.ui.cardI += +b.dataset.v;
      cardShown = false; dropRec(); save(); renderCards(lv); return top("gPanelCards");
    }
    if (x === "cshow") { stopRec(); cardShown = true; return renderCards(lv); }

    // Deneme
    if (x === "mstart") { st.mock = newMock(setById(b.dataset.k)); st.ui.mockView = null; }
    else if (x === "mgo") m.endsAt = Date.now() + mins(m.level, m.phase) * 60000;
    else if (x === "mteil") { m.teil = +b.dataset.v; armed = false; }
    else if (x === "mfinish") {
      if (+b.dataset.blank && armed !== "blank") { armed = "blank"; b.textContent = `${b.dataset.blank} soru boş, yine de teslim et`; return; }
      finishPhase(false);
    } else if (x === "mquit") {
      if (armed !== "quit") { armed = "quit"; b.textContent = "Emin misin? Denemeyi sil"; return; }
      armed = false; dropRec(); st.mock = null;
    } else if (x === "mshow") { stopRec(); m.shown[m.teil] = true; }
    else if (x === "mrate") {
      m.rate[m.teil] = +b.dataset.v; dropRec();
      if (m.teil < 2) m.teil++; else finishPhase(false);
    } else if (x === "mresult") st.ui.mockView = "result";
    else if (x === "mback") st.ui.mockView = null;
    save(); renderMock(); top("gPanelMock");
  }

  ["gPanelPlan", "gPanelTest", "gPanelMock", "gPanelCards"].forEach((id) => {
    const root = $(id);
    root.addEventListener("click", (e) => { const b = e.target.closest("[data-x]"); if (b && !b.disabled) onAction(b); });
    root.addEventListener("input", (e) => {
      const d = e.target.dataset;
      if (st.mock && d.form) st.mock.form[d.form] = e.target.value;
      else if (st.mock && d.write) { st.mock.texts[d.write] = e.target.value; paintWc(); }
      else return;
      save();
    });
    root.addEventListener("change", (e) => { if (e.target.id === "xDate") { st.dates[level] = e.target.value; save(); renderPlan(); } });
  });

  window.ExamApp = {
    stop() { stopAudio(); stopRec(); },
    // sub: plan | hoeren | lesen | deneme | cards
    render(sub, lv) {
      if (sub === "cards") return renderCards(lv);
      level = lv;
      if (sub === "plan") renderPlan();
      else if (sub === "deneme") { if (st.mock) level = st.mock.level; renderMock(); }
      else { testMod = sub; renderTest(); }
    }
  };
})();
