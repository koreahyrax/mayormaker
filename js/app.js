import {
  CANDIDATES,
  AGE_GROUPS,
  GENDERS,
  QUESTIONS,
  UNSURE_CHOICE,
  AI_DISCLAIMER,
} from "./data.js";

const STORAGE_KEY = "seoul-mayor-maker-v1";

const $ = (sel) => document.querySelector(sel);

let dialogueTimers = [];

/** 대사 페이드 길이 + 읽을 여유 (ms) */
const DIALOGUE_FADE_MS = 1300;
const DIALOGUE_PAUSE_MS = 900;

/** 왕의 말 (결과 직전) */
const KING_DIALOGUE_LINES = [
  "그대여 그대는 아이를 훌륭하게 키웠구려.",
  "내 그대에게 아이를 맡긴 것이 참 대행이야..",
  "그대의 아이는 그대에게 많이 배워 훌륭한 서울시장의 꿈을 품고 자랐다네",
  "그대의 아이는 자라서 ...",
];

const KING_LINE_FADE_MS = 1700;
const KING_LINE_PAUSE_MS = 900;
const KING_AFTER_DONE_MS = 2200;

/** 1위 후보별 결과 화면 캐릭터 */
const RESULT_CHARACTER_SRC = {
  jeongwono: "jung.png",
  osehun: "oh.png",
};

const RESULT_CHARACTER_DEFAULT = "20boy.png";

function getResultCharacterSrc(candidateId) {
  return RESULT_CHARACTER_SRC[candidateId] ?? RESULT_CHARACTER_DEFAULT;
}

let kingTimers = [];

function clearKingTimers() {
  kingTimers.forEach((id) => clearTimeout(id));
  kingTimers = [];
}

function scheduleKing(fn, ms) {
  const id = setTimeout(fn, ms);
  kingTimers.push(id);
  return id;
}

function clearDialogueTimers() {
  dialogueTimers.forEach((id) => clearTimeout(id));
  dialogueTimers = [];
}

function scheduleDialogue(fn, ms) {
  const id = setTimeout(fn, ms);
  dialogueTimers.push(id);
  return id;
}

const state = {
  gender: null,
  age: null,
  questionIndex: 0,
  answers: [],
  scores: Object.fromEntries(Object.keys(CANDIDATES).map((k) => [k, 0])),
};

function loadState() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    Object.assign(state, saved);
  } catch {
    /* ignore */
  }
}

function saveState() {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetState() {
  state.gender = null;
  state.age = null;
  state.questionIndex = 0;
  state.answers = [];
  state.scores = Object.fromEntries(Object.keys(CANDIDATES).map((k) => [k, 0]));
  sessionStorage.removeItem(STORAGE_KEY);
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((el) => {
    el.classList.toggle("screen--active", el.id === id);
    el.hidden = el.id !== id;
  });
}

function initStart() {
  const disclaimerStart = $("#disclaimer-start");
  const disclaimerResult = $("#disclaimer-result");
  if (disclaimerStart && !disclaimerStart.textContent.trim()) {
    disclaimerStart.textContent = AI_DISCLAIMER;
  }
  if (disclaimerResult && !disclaimerResult.textContent.trim()) {
    disclaimerResult.textContent = AI_DISCLAIMER;
  }

  const genderEl = $("#gender-chips");
  const ageEl = $("#age-chips");

  GENDERS.forEach((g) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.textContent = g;
    btn.dataset.value = g;
    btn.addEventListener("click", () => selectChip(genderEl, g, "gender"));
    genderEl.appendChild(btn);
  });

  AGE_GROUPS.forEach((a) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.textContent = a;
    btn.dataset.value = a;
    btn.addEventListener("click", () => selectChip(ageEl, a, "age"));
    ageEl.appendChild(btn);
  });

  $("#start-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!state.gender || !state.age) return;
    state.questionIndex = 0;
    state.answers = [];
    state.scores = Object.fromEntries(Object.keys(CANDIDATES).map((k) => [k, 0]));
    saveState();
    showScreen("screen-quiz");
    renderQuestion();
  });
}

function selectChip(container, value, field) {
  container.querySelectorAll(".chip").forEach((c) => {
    c.classList.toggle("chip--selected", c.dataset.value === value);
  });
  state[field] = value;
  $("#btn-start").disabled = !(state.gender && state.age);
}

function growthStars(index) {
  const filled = Math.min(3, Math.floor((index / QUESTIONS.length) * 3) + 1);
  return "★".repeat(filled) + "☆".repeat(3 - filled);
}

/** 문항 번호(0-based)에 따른 성장 단계 캐릭터 */
function getCharacterSrc(questionIndex) {
  const n = QUESTIONS.length;
  const t1 = Math.max(0, Math.ceil(n * 0.25) - 1);
  const t2 = Math.max(t1, Math.ceil(n * 0.5) - 1);
  const t3 = Math.max(t2, Math.ceil(n * 0.75) - 1);
  if (questionIndex <= t1) return "5boy.png";
  if (questionIndex <= t2) return "10boy.png";
  if (questionIndex <= t3) return "15boy.png";
  return "20boy.png";
}

const CHARACTER_FADE_MS = 450;

function updateCharacterImage(questionIndex) {
  const img = $("#character-img");
  if (!img) return;

  const src = getCharacterSrc(questionIndex);
  const current = img.getAttribute("data-character-src");

  if (current === src) return;

  const showNew = () => {
    img.src = src;
    img.setAttribute("data-character-src", src);
    img.classList.remove("pm-character--fade-out");
    void img.offsetWidth;
    img.classList.add("pm-character--fade-in");
  };

  if (!current) {
    img.src = src;
    img.setAttribute("data-character-src", src);
    img.classList.add("pm-character--fade-in");
    return;
  }

  img.classList.remove("pm-character--fade-in");
  img.classList.add("pm-character--fade-out");

  setTimeout(showNew, CHARACTER_FADE_MS);
}

function updateSidebarStats() {
  const i = state.questionIndex;
  const base = 28 + i * 5;
  const s = state.scores;
  const vals = {
    morals: Math.min(999, base + s.jeongwono * 8 + s.osehun * 2),
    intel: Math.min(999, base + s.osehun * 8 + s.jeongwono * 2),
    social: Math.min(999, base + s.jeongwono * 8 + s.osehun * 2),
    stamina: Math.min(999, base + s.osehun * 8 + s.jeongwono * 2),
  };
  document.querySelectorAll("[data-stat]").forEach((el) => {
    const key = el.dataset.stat;
    if (vals[key] !== undefined) el.textContent = vals[key];
  });
}

function updateSidebarProfile() {
  const ageEl = $("#sidebar-age");
  const genderEl = $("#sidebar-gender");
  if (ageEl) ageEl.textContent = state.age ?? "—";
  if (genderEl) genderEl.textContent = state.gender ?? "—";
}

function renderChoices(q) {
  const list = $("#choices-list");
  list.innerHTML = "";

  const allChoices = [...q.choices, UNSURE_CHOICE];

  allChoices.forEach((choice) => {
    const row = document.createElement("div");
    row.className = "choice-row";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn" + (choice.id === "unsure" ? " choice-btn--unsure" : "");
    btn.textContent = choice.label;
    btn.addEventListener("click", () => pickAnswer(q, choice));

    const info = document.createElement("button");
    info.type = "button";
    info.className = "info-btn" + (choice.id === "unsure" ? "" : "");
    info.textContent = "i";
    info.setAttribute("aria-label", "선택지 설명 보기");
    info.addEventListener("click", (e) => {
      e.stopPropagation();
      openInfoModal(choice.info);
    });
    if (choice.id === "unsure") {
      info.classList.add("info-btn--hidden");
    }

    row.appendChild(btn);
    row.appendChild(info);
    list.appendChild(row);
  });
}

function playDialogueSequence(q) {
  clearDialogueTimers();

  const situationEl = $("#situation-text");
  const childEl = $("#child-text");
  const choicesPanel = $("#choices-panel");

  situationEl.textContent = q.situation;
  childEl.textContent = `「${q.childSays}」`;
  situationEl.classList.remove("is-visible");
  childEl.classList.remove("is-visible");
  choicesPanel?.classList.add("pm-choices--hidden");
  choicesPanel?.classList.remove("pm-choices--visible");

  requestAnimationFrame(() => {
    situationEl.classList.add("is-visible");
  });

  scheduleDialogue(() => {
    childEl.classList.add("is-visible");

    scheduleDialogue(() => {
      choicesPanel?.classList.remove("pm-choices--hidden");
      choicesPanel?.classList.add("pm-choices--visible");
      renderChoices(q);
    }, DIALOGUE_FADE_MS + DIALOGUE_PAUSE_MS);
  }, DIALOGUE_FADE_MS + DIALOGUE_PAUSE_MS);
}

function renderQuestion() {
  const q = QUESTIONS[state.questionIndex];
  const total = QUESTIONS.length;
  const pct = ((state.questionIndex + 1) / total) * 100;

  $("#hud-week").textContent = String(q.week).padStart(2, "0");
  const dayEl = $("#hud-day");
  if (dayEl) dayEl.textContent = String(state.questionIndex + 1);
  const dayTotalEl = $("#hud-day-total");
  if (dayTotalEl) dayTotalEl.textContent = String(total);
  $("#hud-progress").style.width = `${pct}%`;
  $("#scene-tag").textContent = q.scene;
  updateCharacterImage(state.questionIndex);

  $("#choices-list").innerHTML = "";
  playDialogueSequence(q);

  saveState();
}

function openInfoModal(text) {
  $("#modal-body").textContent = text;
  const dialog = $("#info-modal");
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function closeModal(dialog) {
  if (typeof dialog.close === "function") {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }
}

function pickAnswer(question, choice) {
  clearDialogueTimers();

  const record = {
    questionId: question.id,
    choiceId: choice.id,
    label: choice.label,
    candidate: choice.candidate ?? null,
    source: choice.source ?? null,
    scene: question.scene,
    situation: question.situation,
  };

  if (choice.candidate) {
    state.scores[choice.candidate] += 1;
  }

  state.answers.push(record);
  state.questionIndex += 1;
  saveState();

  if (state.questionIndex >= QUESTIONS.length) {
    showKingEpilogue();
  } else {
    renderQuestion();
  }
}

function showKingEpilogue() {
  clearKingTimers();
  clearDialogueTimers();

  const textEl = $("#king-dialogue-text");
  if (textEl) textEl.innerHTML = "";

  showScreen("screen-king");

  let lineIndex = 0;

  const showNextLine = () => {
    if (lineIndex >= KING_DIALOGUE_LINES.length) {
      scheduleKing(() => showResult(), KING_AFTER_DONE_MS);
      return;
    }

    const line = document.createElement("p");
    line.className = "pm-king-dialogue__line";
    line.textContent = KING_DIALOGUE_LINES[lineIndex];
    textEl.appendChild(line);

    requestAnimationFrame(() => {
      line.classList.add("is-visible");
    });

    lineIndex += 1;
    scheduleKing(showNextLine, KING_LINE_FADE_MS + KING_LINE_PAUSE_MS);
  };

  scheduleKing(showNextLine, 500);
}

function computePercentages() {
  const answered = state.answers.filter((a) => a.candidate).length;
  const total = answered || 1;
  const raw = Object.entries(state.scores).map(([id, score]) => ({
    id,
    score,
    pct: Math.round((score / total) * 100),
  }));

  let sum = raw.reduce((s, r) => s + r.pct, 0);
  if (sum !== 100 && raw.length > 0) {
    const sorted = [...raw].sort((a, b) => b.score - a.score);
    sorted[0].pct += 100 - sum;
  }

  return raw
    .map((r) => ({ ...CANDIDATES[r.id], pct: r.pct, score: r.score }))
    .sort((a, b) => b.pct - a.pct);
}

function showResult() {
  clearKingTimers();
  showScreen("screen-result");
  const ranked = computePercentages();
  const top = ranked[0];

  $("#result-top-name").textContent = `${top.emoji} ${top.name}`;
  $("#result-top-percent").textContent = `${top.pct}% 일치`;
  $("#result-top-percent").style.color = top.color;
  $("#result-top-party").textContent = `${top.party} · ${top.tagline}`;

  const resultChar = $("#result-character");
  if (resultChar) {
    resultChar.src = getResultCharacterSrc(top.id);
    resultChar.alt = `${top.name}`;
  }

  const bars = $("#result-bars");
  bars.innerHTML = "";
  ranked.forEach((c, i) => {
    const row = document.createElement("div");
    row.className = "result-bar" + (i === 0 ? " result-bar--top" : "");
    row.innerHTML = `
      <span class="result-bar__label">${c.name}</span>
      <div class="result-bar__track">
        <div class="result-bar__fill" style="width:0%;background:${c.color}"></div>
      </div>
      <span class="result-bar__pct">${c.pct}%</span>
    `;
    bars.appendChild(row);
    requestAnimationFrame(() => {
      row.querySelector(".result-bar__fill").style.width = `${c.pct}%`;
    });
  });

  renderSourcesCarousel();
  saveState();
}

function renderSourcesCarousel() {
  const root = $("#sources-carousel-root");
  root.innerHTML = "";

  state.answers.forEach((ans, idx) => {
    const block = document.createElement("div");
    block.className = "source-block";

    const title = document.createElement("p");
    title.className = "source-block__q";
    title.textContent = `Q${idx + 1}. ${ans.scene}`;
    block.appendChild(title);

    const track = document.createElement("div");
    track.className = "carousel";

    const card = document.createElement("article");
    card.className = "carousel-card" + (ans.choiceId === "unsure" ? " carousel-card--unsure" : "");

    if (ans.choiceId === "unsure") {
      card.innerHTML = `
        <p class="carousel-card__choice">선택: 모르겠음</p>
        <p class="carousel-card__excerpt">이 문항에서는 특정 후보 방향으로 점수가 오르지 않았습니다.</p>
      `;
    } else {
      card.innerHTML = `
        <p class="carousel-card__choice">내 선택: ${escapeHtml(ans.label)}</p>
        <p class="carousel-card__excerpt">${escapeHtml(ans.source?.excerpt ?? "")}</p>
        <p class="carousel-card__cite">${escapeHtml(ans.source?.citation ?? "ohandjung.pdf")}</p>
        <a class="carousel-card__link" href="${escapeAttr(ans.source?.url ?? "#")}" target="_blank" rel="noopener noreferrer">출처 링크 열기 →</a>
      `;
    }

    track.appendChild(card);
    block.appendChild(track);
    root.appendChild(block);
  });
}

function escapeHtml(str) {
  const d = document.createElement("div");
  d.textContent = str;
  return d.innerHTML;
}

function escapeAttr(str) {
  return String(str).replace(/"/g, "&quot;");
}

function buildShareText() {
  const ranked = computePercentages();
  const top = ranked[0];
  const lines = [
    "【서울시장메이커】육성 결과",
    `나에게 맞는 후보: ${top.name} (${top.pct}%)`,
    "",
    ...ranked.map((c) => `· ${c.name}: ${c.pct}%`),
    "",
    AI_DISCLAIMER.slice(0, 60) + "…",
  ];
  return lines.join("\n");
}

async function shareResult() {
  const text = buildShareText();
  const url = window.location.href.split("?")[0];

  if (navigator.share) {
    try {
      await navigator.share({ title: "서울시장메이커 결과", text, url });
      return;
    } catch (err) {
      if (err.name === "AbortError") return;
    }
  }

  try {
    await navigator.clipboard.writeText(`${text}\n${url}`);
    alert("결과가 클립보드에 복사되었습니다.");
  } catch {
    prompt("아래 내용을 복사해 공유해 주세요.", `${text}\n${url}`);
  }
}

function openFeedbackModal() {
  const ranked = computePercentages();
  const box = $("#feedback-full-results");
  box.innerHTML = ranked
    .map(
      (c) => `
    <div class="feedback-row">
      <span>${c.name} (${c.party})</span>
      <strong style="color:${c.color}">${c.pct}%</strong>
    </div>`
    )
    .join("");

  const dialog = $("#feedback-modal");
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

function submitFeedback(e) {
  e.preventDefault();
  const text = $("#feedback-text").value.trim();
  const ranked = computePercentages();
  const body = encodeURIComponent(
    [
      "[서울시장메이커 정정 요청]",
      "",
      `성별: ${state.gender}`,
      `나이대: ${state.age}`,
      "",
      "결과:",
      ...ranked.map((c) => `${c.name}: ${c.pct}%`),
      "",
      "정정 요청:",
      text || "(내용 없음)",
    ].join("\n")
  );
  window.location.href = `mailto:?subject=${encodeURIComponent("서울시장메이커 정정 요청")}&body=${body}`;
}

function bindGlobal() {
  $("#modal-close").addEventListener("click", () => closeModal($("#info-modal")));
  $("#info-modal").addEventListener("click", (e) => {
    if (e.target === $("#info-modal")) closeModal($("#info-modal"));
  });

  $("#feedback-close").addEventListener("click", () => closeModal($("#feedback-modal")));
  $("#feedback-modal").addEventListener("click", (e) => {
    if (e.target === $("#feedback-modal")) closeModal($("#feedback-modal"));
  });

  $("#btn-share").addEventListener("click", shareResult);
  $("#btn-feedback").addEventListener("click", openFeedbackModal);
  $("#feedback-form").addEventListener("submit", submitFeedback);

  $("#btn-restart").addEventListener("click", () => {
    resetState();
    $("#btn-start").disabled = true;
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("chip--selected"));
    $("#feedback-text").value = "";
    showScreen("screen-start");
  });
}

function init() {
  loadState();
  initStart();
  bindGlobal();

  if (state.answers.length >= QUESTIONS.length && state.gender) {
    showResult();
  } else if (state.gender && state.age && state.questionIndex > 0) {
    showScreen("screen-quiz");
    renderQuestion();
  } else {
    showScreen("screen-start");
  }
}

init();
