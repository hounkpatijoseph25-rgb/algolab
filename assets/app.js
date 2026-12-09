(function () {
  "use strict";

  const app = document.getElementById("app");
  const breadcrumb = document.getElementById("breadcrumb");
  const sidebar = document.getElementById("sidebar");

  const STORE_KEY = "algolab-state-v1";
  const defaultState = { read: {}, best: {}, codeDone: {}, codeDrafts: {}, xp: 0, theme: "light" };
  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return Object.assign({}, defaultState, JSON.parse(raw));
    } catch (e) {}
    return Object.assign({}, defaultState);
  }
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function totalXpForLevel() { return 100; }
  function levelOf(xp) { return Math.floor(xp / totalXpForLevel()) + 1; }

  const TOTAL_CHAPTERS = CHAPTERS.length;

  function updateProgressUI() {
    const lvl = levelOf(state.xp);
    const inLevel = state.xp % totalXpForLevel();
    const sideLevel = document.getElementById("side-level");
    const sideBar = document.getElementById("side-xp-bar");
    const sideText = document.getElementById("side-xp-text");
    const xpBadge = document.getElementById("xp-badge");
    if (sideLevel) sideLevel.textContent = lvl;
    if (sideBar) sideBar.style.width = Math.min(100, (inLevel / totalXpForLevel()) * 100) + "%";
    if (sideText) sideText.textContent = state.xp + " XP · Niveau " + lvl;
    if (xpBadge) xpBadge.textContent = state.xp + " XP";
  }

  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme === "dark" ? "dark" : "light");
    const icon = document.getElementById("theme-icon");
    if (icon) icon.textContent = state.theme === "dark" ? "☀" : "☾";
  }

  function setNavActive(section) {
    document.querySelectorAll("#main-nav a").forEach((a) => {
      a.classList.toggle("active", a.getAttribute("data-nav") === section);
    });
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  }

  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

  function levelColor(l) { return l === "Facile" ? "#16a34a" : l === "Moyen" ? "#d9822b" : "#e5484d"; }

  /* =========================================================
     ROUTER
  ========================================================= */
  function route() {
    const hash = location.hash.replace(/^#\/?/, "");
    const parts = hash.split("/").filter(Boolean);
    const section = parts[0] || "home";
    window.scrollTo({ top: 0 });

    if (section === "home") { setNavActive("home"); breadcrumb.textContent = "Accueil"; renderHome(); }
    else if (section === "cours" && parts[1]) { setNavActive("cours"); renderChapter(parts[1]); }
    else if (section === "cours") { setNavActive("cours"); breadcrumb.textContent = "Le cours"; renderChapters(); }
    else if (section === "epreuves" && parts[1]) { setNavActive("epreuves"); renderExam(parts[1]); }
    else if (section === "epreuves") { setNavActive("epreuves"); breadcrumb.textContent = "Les épreuves"; renderExams(); }
    else if (section === "quiz" && parts[1]) { setNavActive("quiz"); renderQuiz(parts[1]); }
    else if (section === "quiz") { setNavActive("quiz"); breadcrumb.textContent = "Quiz"; renderQuizTopics(); }
    else if (section === "code" && parts[1]) { setNavActive("code"); renderCodeChallenge(parts[1]); }
    else if (section === "code") { setNavActive("code"); breadcrumb.textContent = "Feuille de code"; renderCodeHome(); }
    else { setNavActive("home"); breadcrumb.textContent = "Accueil"; renderHome(); }

    sidebar.classList.remove("open");
    updateProgressUI();
  }

  /* =========================================================
     HOME
  ========================================================= */
  function renderHome() {
    const readCount = Object.keys(state.read).length;
    const quizDone = Object.keys(state.best).filter((k) => k !== "all" && state.best[k] > 0).length;
    const lvl = levelOf(state.xp);

    const next = CHAPTERS.find((c) => !state.read[c.id]) || CHAPTERS[0];

    app.innerHTML = `
      <section class="hero">
        <span class="tag">L2 IRT · Algorithmique avancée</span>
        <h1>Apprends les structures de données en t'amusant.</h1>
        <p>Parcours tout le cours, entraîne-toi sur les 4 épreuves corrigées, manipule des animations interactives, écris tes algorithmes dans la feuille de code, puis teste-toi avec des quiz. Chaque réussite te fait gagner de l'XP.</p>
        <a class="btn" href="#/cours">Commencer le cours →</a>
      </section>

      <div class="stats-row">
        <div class="stat-card"><div class="stat-num">${readCount}/${TOTAL_CHAPTERS}</div><div class="stat-label">Chapitres terminés</div></div>
        <div class="stat-card"><div class="stat-num">${EXAMS.length}</div><div class="stat-label">Épreuves corrigées</div></div>
        <div class="stat-card"><div class="stat-num">${QUIZ_QUESTIONS.length}</div><div class="stat-label">Questions de quiz</div></div>
        <div class="stat-card"><div class="stat-num">${state.xp}</div><div class="stat-label">XP · Niveau ${lvl}</div></div>
      </div>

      <div class="section-head">
        <h2>Reprendre où tu t'es arrêté</h2>
        <a class="btn secondary" href="#/cours">Voir tout le cours</a>
      </div>
      <a class="chapter-card" href="#/cours/${next.id}" style="display:block;max-width:520px">
        <div class="cc-top">
          <div class="cc-num" style="background:${next.color}">${next.num}</div>
          <div>
            <div class="cc-badge">${next.tag}</div>
            <h3 style="margin:2px 0 0">${next.title}</h3>
          </div>
        </div>
        <p>${next.blurb}</p>
      </a>

      <div class="section-head"><h2>Quatre façons d'apprendre</h2></div>
      <div class="grid cols-4">
        <a class="quiz-card" href="#/cours">
          <div class="cc-num" style="background:#6d5efc;margin-bottom:12px">▤</div>
          <h3>Le cours interactif</h3>
          <p class="muted">11 chapitres avec exemples, analogies et animations : tableaux, listes, arbres, tris…</p>
        </a>
        <a class="quiz-card" href="#/epreuves">
          <div class="cc-num" style="background:#ec4899;margin-bottom:12px">✎</div>
          <h3>Les épreuves corrigées</h3>
          <p class="muted">Les 4 devoirs/contrôles, corrigés pas à pas avec les structures et algorithmes attendus.</p>
        </a>
        <a class="quiz-card" href="#/code">
          <div class="cc-num" style="background:#0ea5e9;margin-bottom:12px">{ }</div>
          <h3>La feuille de code</h3>
          <p class="muted">${CODING_CHALLENGES.length} exercices : tu écris ton algorithme, le site vérifie étape par étape.</p>
        </a>
        <a class="quiz-card" href="#/quiz">
          <div class="cc-num" style="background:#12b5a5;margin-bottom:12px">?</div>
          <h3>Les quiz QCM</h3>
          <p class="muted">${QUIZ_QUESTIONS.length} questions pour vérifier que tu as bien retenu. Gagne de l'XP et des niveaux.</p>
        </a>
      </div>

      <div class="section-head"><h2>Programme du cours</h2></div>
      <div class="grid cols-3">
        ${CHAPTERS.map(chapterCardHTML).join("")}
      </div>
    `;
  }

  function chapterCardHTML(c) {
    const done = !!state.read[c.id];
    return `
      <a class="chapter-card" href="#/cours/${c.id}">
        <div class="cc-top">
          <div class="cc-num" style="background:${c.color}">${c.num}</div>
          <div>
            <div class="cc-badge">${c.tag}</div>
            <h3 style="margin:2px 0 0">${c.title}</h3>
          </div>
        </div>
        <p>${c.blurb}</p>
        ${done ? '<div class="progress-mini"><div></div></div>' : ""}
        ${done ? '<span class="done-mark">Terminé ✓</span>' : ""}
      </a>
    `;
  }

  /* =========================================================
     CHAPTERS LIST
  ========================================================= */
  function renderChapters() {
    const readCount = Object.keys(state.read).length;
    app.innerHTML = `
      <h1>Le cours</h1>
      <p class="lead">Parcours les chapitres dans l'ordre, ou clique sur celui qui t'intéresse. Chaque chapitre terminé = 20 XP.</p>
      <div class="stats-row" style="grid-template-columns:1fr 1fr">
        <div class="stat-card"><div class="stat-num">${readCount}/${TOTAL_CHAPTERS}</div><div class="stat-label">Chapitres terminés</div></div>
        <div class="stat-card"><div class="stat-num">${Math.round((readCount / TOTAL_CHAPTERS) * 100)}%</div><div class="stat-label">Progression du cours</div></div>
      </div>
      <div class="grid cols-3" style="margin-top:18px">
        ${CHAPTERS.map(chapterCardHTML).join("")}
      </div>
    `;
  }

  /* =========================================================
     CHAPTER DETAIL
  ========================================================= */
  function renderChapter(id) {
    const idx = CHAPTERS.findIndex((c) => c.id === id);
    if (idx === -1) { location.hash = "#/cours"; return; }
    const c = CHAPTERS[idx];
    const prev = CHAPTERS[idx - 1];
    const next = CHAPTERS[idx + 1];
    const done = !!state.read[c.id];
    breadcrumb.textContent = "Cours › " + c.title;

    app.innerHTML = `
      <div class="chapter-hero" style="background:linear-gradient(135deg, ${c.color}, #2a2465)">
        <span class="tag">Chapitre ${c.num} · ${c.tag}</span>
        <h1>${c.title}</h1>
        <p>${c.blurb}</p>
      </div>
      <article class="prose">${c.content}</article>

      <div class="complete-bar">
        <div class="grow">
          <strong>${done ? "Chapitre terminé ✓" : "As-tu compris ce chapitre ?"}</strong>
          <small>${done ? "Tu peux relire à tout moment ou passer au suivant." : "Marque-le comme terminé pour gagner 20 XP."}</small>
        </div>
        <button class="btn ${done ? "secondary" : ""}" id="complete-btn">${done ? "Déjà terminé" : "Marquer comme terminé"}</button>
      </div>

      <div class="chapter-nav">
        ${prev ? `<a href="#/cours/${prev.id}"><span class="cn-label">← Précédent</span><span class="cn-title">${prev.title}</span></a>` : "<span></span>"}
        ${next ? `<a href="#/cours/${next.id}" class="right"><span class="cn-label">Suivant →</span><span class="cn-title">${next.title}</span></a>` : `<a href="#/quiz" class="right"><span class="cn-label">Terminé !</span><span class="cn-title">Passer au quiz →</span></a>`}
      </div>
    `;

    initWidgets();

    document.getElementById("complete-btn").addEventListener("click", () => {
      if (!state.read[c.id]) {
        state.read[c.id] = true;
        state.xp += 20;
        saveState();
        updateProgressUI();
        toast("+20 XP ! Chapitre terminé.");
      } else {
        toast("Chapitre déjà terminé.");
      }
      renderChapter(id);
    });
  }

  /* =========================================================
     EXAMS LIST
  ========================================================= */
  function renderExams() {
    app.innerHTML = `
      <h1>Les épreuves corrigées</h1>
      <p class="lead">Quatre annales d'algorithmique avancée, corrigées exercice par exercice. Lis l'énoncé, cherche, puis révèle la solution détaillée.</p>
      <div class="grid cols-2" style="margin-top:20px">
        ${EXAMS.map((e) => `
          <a class="exam-card" href="#/epreuves/${e.id}">
            <div class="ec-top">
              <div class="cc-num" style="background:${e.color}">${e.year.slice(0, 4)}</div>
              <span class="tag" style="background:color-mix(in srgb, ${e.color} 15%, transparent);color:${e.color}">${e.meta}</span>
            </div>
            <h3>${e.title}</h3>
            <p>${e.intro}</p>
          </a>
        `).join("")}
      </div>
    `;
  }

  /* =========================================================
     EXAM DETAIL
  ========================================================= */
  function renderExam(id) {
    const exam = EXAMS.find((e) => e.id === id);
    if (!exam) { location.hash = "#/epreuves"; return; }
    breadcrumb.textContent = "Épreuves › " + exam.title;

    app.innerHTML = `
      <div class="exam-hero" style="background:linear-gradient(135deg, ${exam.color}, #241f45)">
        <span class="tag" style="background:rgba(255,255,255,.2);color:#fff">${exam.meta}</span>
        <h1>${exam.title}</h1>
        <p>${exam.subtitle}</p>
      </div>
      ${exam.exercises.map((ex, i) => exerciseHTML(ex, i)).join("")}
      <div class="chapter-nav">
        <a href="#/epreuves"><span class="cn-label">← Retour</span><span class="cn-title">Toutes les épreuves</span></a>
        <a href="#/quiz" class="right"><span class="cn-label">Et maintenant ?</span><span class="cn-title">Se tester avec un quiz →</span></a>
      </div>
    `;

    app.querySelectorAll(".reveal-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sol = btn.nextElementSibling;
        const hidden = sol.style.display === "none" || !sol.style.display;
        if (hidden) {
          sol.style.display = "block";
          btn.textContent = "Masquer la correction";
        } else {
          sol.style.display = "none";
          btn.textContent = "Voir la correction";
        }
      });
    });
  }

  function exerciseHTML(ex, i) {
    return `
      <article class="exercise">
        <div class="exercise-head">
          <div class="ex-num">${i + 1}</div>
          <h3>${ex.title}</h3>
          <span class="pts">${ex.points}</span>
        </div>
        <div class="exercise-body">
          <div class="statement">${ex.statement}</div>
          ${ex.parts.map((p, k) => `
            <div class="taf">
              <div class="taf-q"><span class="qnum">${k + 1}.</span><span>${p.q}</span></div>
              <button class="reveal-btn">Voir la correction</button>
              <div class="solution" style="display:none">${p.answer}</div>
            </div>
          `).join("")}
        </div>
      </article>
    `;
  }

  /* =========================================================
     QUIZ TOPICS
  ========================================================= */
  function renderQuizTopics() {
    const topics = QUIZ_TOPICS.map((t) => {
      const count = t.id === "all" ? QUIZ_QUESTIONS.length : QUIZ_QUESTIONS.filter((q) => q.topic === t.id).length;
      const best = state.best[t.id];
      return `
        <a class="quiz-card" href="#/quiz/${t.id}" style="position:relative">
          <div class="cc-num" style="background:${t.color};margin-bottom:12px">?</div>
          <h3>${t.name}</h3>
          <p class="muted">${t.desc}</p>
          <div class="qc-meta"><span>${count} questions</span><span>~${Math.max(2, Math.ceil(count * 0.4))} min</span></div>
          ${best ? `<span class="quiz-best">Meilleur : ${best}%</span>` : ""}
        </a>
      `;
    }).join("");
    app.innerHTML = `
      <h1>Quiz</h1>
      <p class="lead">Choisis un thème. Chaque bonne réponse te rapporte de l'XP. Ton meilleur score est sauvegardé.</p>
      <div class="callout tip" style="margin-top:18px">
        <strong>Tu préfères écrire du code ?</strong><br/>
        Les QCM vérifient la mémoire, mais pour <em>écrire</em> un algorithme, va dans la <a href="#/code" style="color:var(--accent);font-weight:700">feuille de code</a> : tu rédiges ton algo, le site vérifie tes étapes.
      </div>
      <div class="grid cols-3" style="margin-top:20px">${topics}</div>
    `;
  }

  /* =========================================================
     CODE CHALLENGES (feuille de code)
  ========================================================= */
  function renderCodeHome() {
    const done = Object.keys(state.codeDone).length;
    const cards = CODING_CHALLENGES.map((ch) => {
      const ok = !!state.codeDone[ch.id];
      return `
        <a class="quiz-card" href="#/code/${ch.id}" style="position:relative">
          <div class="cc-num" style="background:${levelColor(ch.level)};margin-bottom:12px">{ }</div>
          <h3>${esc(ch.title)}</h3>
          <p class="muted">${esc(ch.topic)} · ${ch.checks.length} critères à valider</p>
          <div class="qc-meta"><span>${ch.level}</span><span>+${ch.xp} XP</span></div>
          ${ok ? '<span class="quiz-best">Validé ✓</span>' : ""}
        </a>
      `;
    }).join("");
    app.innerHTML = `
      <h1>La feuille de code</h1>
      <p class="lead">Lis l'énoncé, écris ton algorithme dans la feuille, puis clique sur « Vérifier mon algo ». Le site contrôle les étapes clés et te dit précisément ce qui manque.</p>
      <div class="stats-row" style="grid-template-columns:1fr 1fr">
        <div class="stat-card"><div class="stat-num">${done}/${CODING_CHALLENGES.length}</div><div class="stat-label">Exercices validés</div></div>
        <div class="stat-card"><div class="stat-num">${Math.round((done / CODING_CHALLENGES.length) * 100)}%</div><div class="stat-label">Progression</div></div>
      </div>
      <div class="grid cols-3" style="margin-top:18px">${cards}</div>
    `;
  }

  function renderCodeChallenge(id) {
    const ch = CODING_CHALLENGES.find((c) => c.id === id);
    if (!ch) { location.hash = "#/code"; return; }
    breadcrumb.textContent = "Code › " + ch.title;
    const draft = state.codeDrafts[ch.id];

    app.innerHTML = `
      <div class="chapter-hero" style="background:linear-gradient(135deg,#0ea5e9,#1b1f3b)">
        <span class="tag">${esc(ch.topic)} · ${ch.level} · +${ch.xp} XP</span>
        <h1>${esc(ch.title)}</h1>
      </div>
      <div class="exercise">
        <div class="exercise-body">
          <div class="statement">${ch.statement}</div>
          <div class="code-paper">
            <div class="code-paper-head"><span class="dots"><i></i><i></i><i></i></span> Feuille de code — écris ton algorithme</div>
            <textarea id="code-input" spellcheck="false" autocomplete="off" autocapitalize="off"></textarea>
          </div>
          <div class="widget-controls" style="margin-top:14px">
            <button class="btn" id="verify-btn">Vérifier mon algo</button>
            <button class="mini-btn" id="hint-btn">Indice</button>
            <button class="mini-btn" id="solution-btn">Voir la correction</button>
            <button class="mini-btn" id="clear-btn">Effacer</button>
          </div>
          <div id="code-result"></div>
          <div id="code-hint" class="callout tip" style="display:none"></div>
          <div id="code-solution" style="display:none;margin-top:12px"></div>
        </div>
      </div>
      <div class="chapter-nav">
        <a href="#/code"><span class="cn-label">← Retour</span><span class="cn-title">Tous les exercices</span></a>
        ${nextCodeLink(ch)}
      </div>
    `;

    const ta = document.getElementById("code-input");
    ta.value = draft || ch.starter;
    ta.addEventListener("input", () => { state.codeDrafts[ch.id] = ta.value; saveState(); });

    document.getElementById("verify-btn").addEventListener("click", () => verifyCode(ch, ta.value));

    let hintIdx = 0;
    document.getElementById("hint-btn").addEventListener("click", () => {
      const box = document.getElementById("code-hint");
      box.style.display = "block";
      box.innerHTML = "<strong>Indice " + (Math.min(hintIdx + 1, ch.hints.length)) + "/" + ch.hints.length + "</strong><br/>" + esc(ch.hints[hintIdx % ch.hints.length]);
      hintIdx++;
    });

    const solBtn = document.getElementById("solution-btn");
    solBtn.addEventListener("click", () => {
      const box = document.getElementById("code-solution");
      const hidden = box.style.display === "none";
      box.style.display = hidden ? "block" : "none";
      if (hidden) {
        box.innerHTML = '<h4 style="margin:0 0 8px;color:var(--good)">Correction de référence</h4>' + code(ch.solution);
      }
      solBtn.textContent = hidden ? "Masquer la correction" : "Voir la correction";
    });

    document.getElementById("clear-btn").addEventListener("click", () => {
      ta.value = "";
      state.codeDrafts[ch.id] = "";
      saveState();
      document.getElementById("code-result").innerHTML = "";
    });
  }

  function nextCodeLink(ch) {
    const i = CODING_CHALLENGES.findIndex((c) => c.id === ch.id);
    const next = CODING_CHALLENGES[i + 1];
    if (next) {
      return `<a href="#/code/${next.id}" class="right"><span class="cn-label">Suivant →</span><span class="cn-title">${esc(next.title)}</span></a>`;
    }
    return `<a href="#/quiz" class="right"><span class="cn-label">Terminé !</span><span class="cn-title">Se tester en QCM →</span></a>`;
  }

  function normalizeCode(src) {
    return String(src).toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/\/\/[^\n]*/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function checkPasses(test, text) {
    if (test && typeof test.test === "function") return test.test(text);
    if (typeof test === "function") return !!test(text);
    return false;
  }

  function verifyCode(ch, raw) {
    const text = normalizeCode(raw);
    const results = ch.checks.map((c) => ({ label: c.label, hint: c.hint, ok: checkPasses(c.test, text) }));
    const good = results.filter((r) => r.ok).length;
    const all = good === results.length;
    const box = document.getElementById("code-result");
    box.innerHTML = `
      <div class="code-verdict ${all ? "ok" : "no"}">
        ${all ? "✓ Bravo, ton algorithme valide tous les critères !" : "✗ " + good + " / " + results.length + " critères validés — continue, les indices t'aident."}
      </div>
      <div class="check-list">
        ${results.map((r) => `
          <div class="check-row ${r.ok ? "ok" : "no"}">
            <span class="check-ico">${r.ok ? "✓" : "✗"}</span>
            <div class="check-text">
              <strong>${esc(r.label)}</strong>
              ${r.ok ? "" : `<small>${esc(r.hint)}</small>`}
            </div>
          </div>`).join("")}
      </div>
    `;
    if (all && !state.codeDone[ch.id]) {
      state.codeDone[ch.id] = true;
      state.xp += ch.xp;
      saveState();
      updateProgressUI();
      toast("+" + ch.xp + " XP ! Exercice validé.");
    } else if (all) {
      toast("Algorithme correct ! (déjà validé)");
    }
  }

  /* =========================================================
     QUIZ ENGINE
  ========================================================= */
  let session = null;
  let answerLocked = false;

  function renderQuiz(topicId) {
    const topic = QUIZ_TOPICS.find((t) => t.id === topicId);
    if (!topic) { location.hash = "#/quiz"; return; }
    breadcrumb.textContent = "Quiz › " + topic.name;

    let pool = topicId === "all" ? QUIZ_QUESTIONS.slice() : QUIZ_QUESTIONS.filter((q) => q.topic === topicId);
    pool = shuffle(pool);
    const max = topicId === "all" ? 12 : 10;
    pool = pool.slice(0, max);

    session = { topic, questions: pool, index: 0, correct: 0, answered: false };
    renderQuestion();
  }

  function renderQuestion() {
    const s = session;
    if (s.index >= s.questions.length) { renderResult(); return; }
    answerLocked = false;
    const q = s.questions[s.index];
    const pct = Math.round((s.index / s.questions.length) * 100);

    app.innerHTML = `
      <div class="quiz-shell">
        <div class="quiz-top">
          <div class="quiz-progress">
            <div class="bar"><div class="bar-fill" style="width:${pct}%"></div></div>
          </div>
          <span class="quiz-count">${s.index + 1} / ${s.questions.length}</span>
          <span class="quiz-score">${s.correct} ✓</span>
        </div>
        <div class="quiz-question">${esc(q.q)}</div>
        <div class="quiz-options" id="quiz-options">
          ${q.options.map((opt, i) => `
            <button class="quiz-opt" data-i="${i}">
              <span class="opt-letter">${"ABCD"[i]}</span>
              <span>${esc(opt)}</span>
            </button>
          `).join("")}
        </div>
        <div id="quiz-feedback"></div>
        <div class="quiz-foot">
          <button class="btn" id="next-btn" style="display:none">${s.index + 1 < s.questions.length ? "Question suivante →" : "Voir le résultat →"}</button>
        </div>
      </div>
    `;

    app.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => chooseAnswer(parseInt(btn.getAttribute("data-i"), 10), q));
    });
    const nb = document.getElementById("next-btn");
    nb.addEventListener("click", () => { session.index++; renderQuestion(); });
  }

  function chooseAnswer(chosen, q) {
    if (answerLocked) return;
    answerLocked = true;
    const opts = app.querySelectorAll(".quiz-opt");
    opts.forEach((b) => (b.disabled = true));
    const correct = q.a === chosen;
    if (correct) session.correct++;

    opts[q.a].classList.add("correct");
    if (!correct) opts[chosen].classList.add("wrong");

    const fb = document.getElementById("quiz-feedback");
    fb.innerHTML = `
      <div class="quiz-feedback ${correct ? "ok" : "no"}">
        <strong>${correct ? "Bonne réponse ! ✓" : "Pas tout à fait ✗"}</strong>
        ${correct ? "" : "La bonne réponse était : <strong>" + esc(q.options[q.a]) + "</strong>.<br/>"}
        ${esc(q.exp)}
      </div>
    `;
    document.getElementById("next-btn").style.display = "inline-flex";
  }

  function renderResult() {
    const s = session;
    const total = s.questions.length;
    const pct = Math.round((s.correct / total) * 100);
    const prevBest = state.best[s.topic.id] || 0;
    let gainedXp = 0;
    if (pct > prevBest) {
      gainedXp = Math.round((pct - prevBest) * 0.6);
      state.best[s.topic.id] = pct;
      state.xp += gainedXp;
      saveState();
      updateProgressUI();
    }

    let badge, color, msg;
    if (pct >= 80) { badge = "Excellent"; color = "#16a34a"; msg = "Tu maîtrises ce thème. Bravo !"; }
    else if (pct >= 50) { badge = "Bien"; color = "#d9822b"; msg = "Bonne base ! Relis les points manqués."; }
    else { badge = "À revoir"; color = "#e5484d"; msg = "Pas de panique : relis le cours puis recommence."; }

    app.innerHTML = `
      <div class="quiz-shell">
        <div class="quiz-result">
          <div class="score-ring" style="--pct:${pct}%"><span>${pct}%</span></div>
          <div class="result-badge" style="background:${color}22;color:${color}">${badge}</div>
          <h2>${s.correct} / ${total} bonnes réponses</h2>
          <p class="muted">${msg}</p>
          ${gainedXp > 0 ? `<p style="color:var(--good);font-weight:700">+${gainedXp} XP gagnés !</p>` : `<p class="muted">Meilleur score précédent : ${prevBest}%</p>`}
          <div style="display:flex;gap:12px;justify-content:center;margin-top:18px;flex-wrap:wrap">
            <button class="btn" id="replay-btn">Recommencer</button>
            <a class="btn secondary" href="#/quiz">Choisir un autre thème</a>
            <a class="btn secondary" href="#/cours">Revoir le cours</a>
          </div>
        </div>
      </div>
    `;
    document.getElementById("replay-btn").addEventListener("click", () => renderQuiz(s.topic.id));
  }

  /* =========================================================
     WIDGETS
  ========================================================= */
  function initWidgets() {
    app.querySelectorAll("[data-widget]").forEach((el) => {
      const type = el.getAttribute("data-widget");
      if (type === "cx") initCx(el);
      else if (type === "array") initArray(el);
      else if (type === "search") initSearch(el);
      else if (type === "linked") initLinked(el);
      else if (type === "sort") initSort(el);
      else if (type === "tree") initTree(el);
    });
  }

  function widgetHead(title) {
    return `<div class="widget-title"><span class="dot"></span>${title}</div>`;
  }

  function initCx(root) {
    const bars = root.querySelector("#cx-bars");
    if (!bars) return;
    const data = [
      { name: "O(1)", w: 3, color: "#16a34a" },
      { name: "O(log n)", w: 12, color: "#12b5a5" },
      { name: "O(n)", w: 34, color: "#3b82f6" },
      { name: "O(n log n)", w: 62, color: "#d9822b" },
      { name: "O(n²)", w: 100, color: "#e5484d" }
    ];
    bars.innerHTML = data.map((d) => `
      <div class="cx-row">
        <span class="cx-name">${d.name}</span>
        <div class="cx-track"><div class="cx-fill" data-w="${d.w}" style="width:0;background:${d.color}"></div></div>
      </div>
    `).join("");
    setTimeout(() => {
      bars.querySelectorAll(".cx-fill").forEach((f) => { f.style.width = f.getAttribute("data-w") + "%"; });
    }, 120);
  }

  function initArray(root) {
    const values = [12, 7, 25, 4, 18, 9];
    root.innerHTML = widgetHead("Accès magique en O(1)") +
      `<div class="widget-controls">
         <button class="mini-btn" data-act="read">Lire tab[3]</button>
         <button class="mini-btn" data-act="walk">Parcourir le tableau</button>
         <button class="mini-btn" data-act="reset">Réinitialiser</button>
       </div>
       <div class="cells" id="arr-cells"></div>
       <div class="widget-msg" id="arr-msg">Clique sur une case pour voir son indice.</div>`;

    const cells = root.querySelector("#arr-cells");
    const msg = root.querySelector("#arr-msg");

    function draw() {
      cells.innerHTML = values.map((v, i) =>
        `<div class="cell" data-i="${i}" style="margin-top:18px"><span class="idx">${i}</span>${v}</div>`
      ).join("");
      cells.querySelectorAll(".cell").forEach((cell) => {
        cell.addEventListener("click", () => {
          cells.querySelectorAll(".cell").forEach((c) => c.classList.remove("found", "compare"));
          cell.classList.add("found");
          msg.innerHTML = `Case <b>${cell.getAttribute("data-i")}</b> lue directement : <b>O(1)</b>. Aucune case précédente n'a été lue !`;
        });
      });
    }
    draw();

    root.querySelectorAll(".mini-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const act = btn.getAttribute("data-act");
        cells.querySelectorAll(".cell").forEach((c) => c.classList.remove("found", "compare"));
        if (act === "read") {
          const target = cells.querySelector('.cell[data-i="3"]');
          target.classList.add("found");
          msg.innerHTML = "On saute <b>directement</b> à l'indice 3 grace au calcul d'adresse : <b>O(1)</b>.";
        } else if (act === "walk") {
          const all = cells.querySelectorAll(".cell");
          for (let i = 0; i < all.length; i++) {
            all[i].classList.add("compare");
            msg.innerHTML = `Parcours séquentiel… case <b>${i}</b>`;
            await sleep(220);
          }
          msg.innerHTML = "Parcours complet : on a visité chaque case → <b>O(n)</b>.";
        } else {
          msg.textContent = "Clique sur une case pour voir son indice.";
        }
      });
    });
  }

  function initSearch(root) {
    const arr = [2, 5, 8, 12, 16, 23, 38, 45, 56, 72, 91];
    root.innerHTML = widgetHead("Course : linéaire vs binaire") +
      `<div class="widget-controls">
         <button class="mini-btn" data-act="lin">Recherche linéaire (45)</button>
         <button class="mini-btn" data-act="bin">Recherche binaire (45)</button>
         <button class="mini-btn" data-act="reset">Réinitialiser</button>
       </div>
       <div class="cells" id="srch-cells"></div>
       <div class="widget-msg" id="srch-msg">Tableau trié : [2, 5, 8, 12, 16, 23, 38, 45, 56, 72, 91]. Cible = 45.</div>`;

    const cells = root.querySelector("#srch-cells");
    const msg = root.querySelector("#srch-msg");
    const target = 45;
    let running = false;

    function draw() {
      cells.innerHTML = arr.map((v, i) =>
        `<div class="cell" data-i="${i}" style="margin-top:18px"><span class="idx">${i}</span>${v}</div>`
      ).join("");
    }
    draw();

    root.querySelectorAll(".mini-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (running) return;
        const act = btn.getAttribute("data-act");
        if (act === "reset") {
          draw();
          msg.innerHTML = "Tableau réinitialisé. Cible = 45.";
          return;
        }
        running = true;
        root.querySelectorAll(".mini-btn").forEach((b) => (b.disabled = true));
        draw();
        const all = () => cells.querySelectorAll(".cell");

        if (act === "lin") {
          let count = 0;
          for (let i = 0; i < arr.length; i++) {
            const c = all()[i];
            c.classList.add("compare");
            count++;
            msg.innerHTML = `Linéaire : comparaison n°<b>${count}</b> (valeur ${arr[i]})`;
            await sleep(320);
            if (arr[i] === target) {
              c.classList.remove("compare"); c.classList.add("found");
              msg.innerHTML = `Trouvé ! La recherche <b>linéaire</b> a fait <b>${count}</b> comparaisons.`;
              break;
            }
            c.classList.remove("compare"); c.classList.add("removed");
          }
        } else {
          let lo = 0, hi = arr.length - 1, count = 0;
          while (lo <= hi) {
            const mid = Math.floor((lo + hi) / 2);
            const c = all()[mid];
            c.classList.add("mid");
            count++;
            msg.innerHTML = `Binaire : comparaison n°<b>${count}</b>, milieu = ${arr[mid]} (indice ${mid})`;
            await sleep(500);
            if (arr[mid] === target) {
              c.classList.remove("mid"); c.classList.add("found");
              msg.innerHTML = `Trouvé ! La recherche <b>binaire</b> a fait seulement <b>${count}</b> comparaisons.`;
              break;
            }
            c.classList.remove("mid");
            if (arr[mid] < target) {
              for (let k = lo; k <= mid; k++) all()[k].classList.add("removed");
              lo = mid + 1;
            } else {
              for (let k = mid; k <= hi; k++) all()[k].classList.add("removed");
              hi = mid - 1;
            }
            await sleep(250);
          }
        }
        running = false;
        root.querySelectorAll(".mini-btn").forEach((b) => (b.disabled = false));
      });
    });
  }

  function initLinked(root) {
    let values = [10, 20, 30];
    root.innerHTML = widgetHead("Insérer dans une liste chaînée") +
      `<div class="widget-controls">
         <button class="mini-btn" data-act="head">Insérer 5 en tête (O(1))</button>
         <button class="mini-btn" data-act="tail">Insérer 40 en queue (O(n))</button>
         <button class="mini-btn" data-act="reset">Réinitialiser</button>
       </div>
       <div class="ll-head">L.premier ↓</div>
       <div class="ll-list" id="ll-list"></div>
       <div class="widget-msg" id="ll-msg">Chaque nœud pointe sur le suivant. Le dernier pointe sur Nil.</div>`;

    const list = root.querySelector("#ll-list");
    const msg = root.querySelector("#ll-msg");
    let highlight = -1;

    function draw() {
      list.innerHTML = values.map((v, i) =>
        `<div class="ll-node ${i === highlight ? "new" : ""}">
           <div class="ll-val">${v}</div><div class="ll-ptr">•</div>
         </div>${i < values.length - 1 ? '<span class="ll-arrow">→</span>' : '<span class="ll-arrow">→</span><span class="ll-nil">Nil</span>'}`
      ).join("");
    }
    draw();

    root.querySelectorAll(".mini-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.getAttribute("data-act");
        if (act === "head") {
          values.unshift(5);
          highlight = 0;
          msg.innerHTML = "Insertion en tête : le nouveau nœud pointe sur l'ancienne tête, puis <b>L.premier</b> devient ce nœud. Coût <b>O(1)</b>.";
        } else if (act === "tail") {
          values.push(40);
          highlight = values.length - 1;
          msg.innerHTML = "Insertion en queue : on parcourt jusqu'au dernier nœud puis on relie son <b>suivant</b> au nouveau. Coût <b>O(n)</b>.";
        } else {
          values = [10, 20, 30];
          highlight = -1;
          msg.innerHTML = "Liste réinitialisée.";
        }
        draw();
      });
    });
  }

  function initSort(root) {
    const start = [5, 8, 2, 9, 1, 6, 3, 7, 4];
    let running = false;
    root.innerHTML = widgetHead("Tri à bulles, pas à pas") +
      `<div class="widget-controls">
         <button class="mini-btn" data-act="run">Lancer le tri</button>
         <button class="mini-btn" data-act="reset">Réinitialiser</button>
       </div>
       <div class="cells" id="sort-cells"></div>
       <div class="widget-msg" id="sort-msg">Compare les voisins et échange-les s'ils sont dans le mauvais ordre.</div>`;

    const cells = root.querySelector("#sort-cells");
    const msg = root.querySelector("#sort-msg");
    let arr = start.slice();

    function draw() {
      cells.innerHTML = arr.map((v, i) =>
        `<div class="cell" data-i="${i}" style="margin-top:18px"><span class="idx">${i}</span>${v}</div>`
      ).join("");
    }
    draw();

    root.querySelectorAll(".mini-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const act = btn.getAttribute("data-act");
        if (running) return;
        if (act === "reset") {
          arr = start.slice(); draw();
          msg.textContent = "Compare les voisins et échange-les s'ils sont dans le mauvais ordre.";
          return;
        }
        running = true;
        btn.disabled = true;
        arr = start.slice(); draw();
        const all = () => cells.querySelectorAll(".cell");
        const n = arr.length;
        for (let i = 0; i < n - 1; i++) {
          for (let j = 0; j < n - 1 - i; j++) {
            const a = all()[j], b = all()[j + 1];
            a.classList.add("compare"); b.classList.add("compare");
            msg.innerHTML = `Comparaison : ${arr[j]} et ${arr[j + 1]}`;
            await sleep(280);
            if (arr[j] > arr[j + 1]) {
              [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
              a.classList.remove("compare"); b.classList.remove("compare");
              a.classList.add("swap"); b.classList.add("swap");
              msg.innerHTML = `Échange : ${arr[j + 1]} &gt; ${arr[j]} → on inverse.`;
              await sleep(220);
              draw();
              all()[j].classList.add("swap"); all()[j + 1].classList.add("swap");
              await sleep(120);
            }
            draw();
          }
          all()[n - 1 - i].classList.add("sorted");
        }
        all().forEach((c) => c.classList.add("sorted"));
        msg.innerHTML = "Tableau trié ! Complexité du tri à bulles : <b>O(n²)</b>.";
        running = false;
        btn.disabled = false;
      });
    });
  }

  function initTree(root) {
    const positions = {
      8: [240, 40], 3: [130, 120], 10: [350, 120],
      1: [70, 210], 6: [190, 210], 14: [430, 210],
      4: [150, 300], 7: [230, 300], 13: [390, 300]
    };
    const edges = [[8, 3], [8, 10], [3, 1], [3, 6], [10, 14], [6, 4], [6, 7], [14, 13]];
    const tree = {
      v: 8,
      left: { v: 3, left: { v: 1 }, right: { v: 6, left: { v: 4 }, right: { v: 7 } } },
      right: { v: 10, right: { v: 14, left: { v: 13 } } }
    };

    const orders = {
      pre: ["Préfixe (Racine → Gauche → Droite)", []],
      in: ["Infixe (Gauche → Racine → Droite)", []],
      post: ["Postfixe (Gauche → Droite → Racine)", []],
      level: ["Largeur (niveau par niveau)", []]
    };
    (function pre(n){ if(!n)return; orders.pre[1].push(n.v); pre(n.left); pre(n.right); })(tree);
    (function inf(n){ if(!n)return; inf(n.left); orders.in[1].push(n.v); inf(n.right); })(tree);
    (function po(n){ if(!n)return; po(n.left); po(n.right); orders.post[1].push(n.v); })(tree);
    (function lv(n){ if(!n)return; const q=[n]; while(q.length){ const x=q.shift(); orders.level[1].push(x.v); if(x.left)q.push(x.left); if(x.right)q.push(x.right);} })(tree);

    let svg = `<svg viewBox="0 0 480 330" class="tree-svg" style="width:100%;height:auto">`;
    edges.forEach(([a, b]) => {
      const [x1, y1] = positions[a], [x2, y2] = positions[b];
      svg += `<line class="tedge" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    });
    Object.keys(positions).forEach((v) => {
      const [x, y] = positions[v];
      svg += `<g class="tnode" id="tn-${v}" transform="translate(${x},${y})">
                <circle r="21"></circle><text>${v}</text>
              </g>`;
    });
    svg += `</svg>`;

    root.innerHTML = widgetHead("Visualise les 4 parcours sur un arbre") +
      `<div class="widget-controls">
         <button class="mini-btn" data-act="pre">Préfixe</button>
         <button class="mini-btn" data-act="in">Infixe</button>
         <button class="mini-btn" data-act="post">Postfixe</button>
         <button class="mini-btn" data-act="level">Largeur</button>
         <button class="mini-btn" data-act="reset">Réinitialiser</button>
       </div>
       <div class="tree-wrap">
         <div style="flex:1;min-width:300px">${svg}</div>
         <div class="order-out">
           <div class="widget-msg" id="tree-label">Choisis un parcours.</div>
           <div class="order-chips" id="tree-chips"></div>
         </div>
       </div>`;

    const chips = root.querySelector("#tree-chips");
    const label = root.querySelector("#tree-label");
    let running = false;

    function reset() {
      root.querySelectorAll(".tnode").forEach((n) => n.classList.remove("visited", "current"));
      chips.innerHTML = "";
      label.textContent = "Choisis un parcours.";
    }

    root.querySelectorAll(".mini-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const act = btn.getAttribute("data-act");
        if (act === "reset") { reset(); return; }
        if (running) return;
        running = true;
        reset();
        const [name, order] = orders[act];
        label.innerHTML = "<b>" + name + "</b>";
        for (const v of order) {
          const node = root.querySelector("#tn-" + v);
          root.querySelectorAll(".tnode").forEach((n) => n.classList.remove("current"));
          node.classList.add("visited", "current");
          const chip = document.createElement("span");
          chip.className = "chip pop";
          chip.textContent = v;
          chips.appendChild(chip);
          await sleep(520);
        }
        root.querySelectorAll(".tnode").forEach((n) => n.classList.remove("current"));
        running = false;
      });
    });
  }

  /* =========================================================
     INIT
  ========================================================= */
  function init() {
    applyTheme();
    updateProgressUI();
    route();

    window.addEventListener("hashchange", route);

    document.getElementById("theme-toggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    document.getElementById("reset-progress").addEventListener("click", () => {
      if (confirm("Réinitialiser toute la progression (XP, chapitres, scores) ?")) {
        state = Object.assign({}, defaultState, { theme: state.theme });
        saveState();
        updateProgressUI();
        toast("Progression réinitialisée.");
        route();
      }
    });

    document.getElementById("menu-toggle").addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });

    document.querySelectorAll("#main-nav a").forEach((a) => {
      a.addEventListener("click", () => sidebar.classList.remove("open"));
    });
  }

  init();
})();
