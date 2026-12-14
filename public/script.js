// ==============================================================================
// SayByMe — Exact Logic, Multi-step Navigation & Traced Background HEARTS
// ==============================================================================

// Heart SVG generator helper for ambient background hearts
function createHeartSvg(fill = "#ff5c6c", stroke = "#a8323f", sw = 1.5, className = "", style = {}) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 22");
  svg.setAttribute("aria-hidden", "true");
  if (className) svg.setAttribute("class", className);

  Object.assign(svg.style, style);

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute(
    "d",
    "M12 21C5 15.5 1.5 11.8 1.5 7.4 1.5 4.2 4 2 6.8 2c2 0 3.7 1 5.2 3 1.5-2 3.2-3 5.2-3 2.8 0 5.3 2.2 5.3 5.4 0 4.4-3.5 8.1-10.5 13.600z"
  );
  path.setAttribute("fill", fill);
  path.setAttribute("stroke", stroke);
  path.setAttribute("stroke-width", String(sw));
  path.setAttribute("stroke-linejoin", "round");

  svg.appendChild(path);
  return svg;
}

// Step 1 ambient background floating hearts (8 hearts)
const HEARTS_STEP1 = [
  { l: 11.5, t: 41, z: 32, c: "#ff9aa5", d: 0.8, u: 7, plain: true },
  { l: 21, t: 55.5, z: 20, c: "#ff9aa5", d: 1.2, u: 6, plain: true },
  { l: 12.5, t: 72, z: 20, c: "#ff7a88", d: 0.3, u: 6 },
  { l: 24, t: 82, z: 32, c: "#ff9aa5", d: 2, u: 7 },
  { l: 85, t: 26, z: 18, c: "#ffb0ba", d: 0.6, u: 6, plain: true },
  { l: 89.5, t: 52, z: 38, c: "#ff9aa5", d: 1.4, u: 7, plain: true },
  { l: 85.5, t: 67, z: 18, c: "#ff8d9b", d: 0.2, u: 5.5, plain: true },
  { l: 71, t: 83.5, z: 24, c: "#ff8d9b", d: 1, u: 6, plain: true },
];

// Step 2 ambient background floating hearts (15 hearts traced from reference)
const HEARTS_STEP2 = [
  { l: 12.5, t: 23.5, z: 36, c: "#ff8d9b", d: 0, u: 6, plain: true },
  { l: 11.8, t: 41, z: 18, c: "#ff7a88", d: 0.8, u: 6.5, plain: true },
  { l: 20.5, t: 51.5, z: 28, c: "#ff7a88", d: 1.2, u: 7 },
  { l: 7.8, t: 58.5, z: 16, c: "#ff9aa5", d: 0.4, u: 5.5, plain: true },
  { l: 13, t: 69.5, z: 20, c: "#ff8d9b", d: 1.8, u: 6, plain: true },
  { l: 26, t: 69, z: 20, c: "#ff7a88", d: 0.6, u: 6.5, plain: true },
  { l: 23.5, t: 80, z: 28, c: "#ff9aa5", d: 2, u: 7 },
  { l: 85, t: 26.5, z: 34, c: "#ff9aa5", d: 1, u: 6, plain: true },
  { l: 75.2, t: 40.5, z: 24, c: "#ff8d9b", d: 0.3, u: 5.5, plain: true },
  { l: 77.8, t: 54.5, z: 26, c: "#ff7280", d: 1.5, u: 6.5 },
  { l: 74.8, t: 58.5, z: 18, c: "#ff8d9b", d: 0.9, u: 5, plain: true },
  { l: 94.5, t: 47, z: 22, c: "#ff6a78", d: 0.2, u: 6 },
  { l: 77.3, t: 78.5, z: 16, c: "#ff8d9b", d: 1.1, u: 5.5, plain: true },
  { l: 62.8, t: 85.5, z: 26, c: "#ff9aa5", d: 1.7, u: 7, plain: true },
  { l: 85.3, t: 91.5, z: 20, c: "#ff8d9b", d: 0.5, u: 6, plain: true },
];

// Step 3 ambient background floating hearts (traced from Step 3 screenshot)
const HEARTS_STEP3 = [
  { l: 14, t: 24, z: 24, c: "#ff8d9b", d: 0.5, u: 6, plain: true },
  { l: 4.8, t: 36.5, z: 20, c: "#ff7a88", d: 1.2, u: 6.5, plain: true },
  { l: 5.2, t: 48, z: 24, c: "#ff8d9b", d: 0.2, u: 5.5, plain: true },
  { l: 24.5, t: 43.5, z: 18, c: "#ff7a88", d: 1.8, u: 6 },
  { l: 23, t: 50.5, z: 20, c: "#ff8d9b", d: 0.6, u: 6.5, plain: true },
  { l: 53.5, t: 61, z: 18, c: "#ff9aa5", d: 1.4, u: 7, plain: true },
  { l: 5, t: 61.5, z: 22, c: "#ff7280", d: 2, u: 7 },
  { l: 21.8, t: 76, z: 22, c: "#ff8d9b", d: 0.8, u: 5.8, plain: true },
  { l: 26.5, t: 90, z: 20, c: "#ff7a88", d: 1.1, u: 6.2, plain: true },
  { l: 87, t: 31, z: 28, c: "#ff8d9b", d: 0.3, u: 6.5, plain: true },
  { l: 77.2, t: 56, z: 22, c: "#ff7280", d: 1.5, u: 6 },
  { l: 94.5, t: 58, z: 20, c: "#ff8d9b", d: 0.9, u: 5.5, plain: true },
  { l: 76.5, t: 82, z: 20, c: "#ff8d9b", d: 1.7, u: 7, plain: true },
  { l: 87, t: 91.5, z: 22, c: "#ff7a88", d: 0.4, u: 6, plain: true },
];

// Step 4 ambient background floating hearts (traced from Step 4 screenshot)
const HEARTS_STEP4 = [
  { l: 17, t: 25.5, z: 24, c: "#ff8d9b", d: 0.5, u: 6, plain: true },
  { l: 13.8, t: 42, z: 18, c: "#ff7a88", d: 1.2, u: 6.5, plain: true },
  { l: 24.2, t: 52.8, z: 22, c: "#ff8d9b", d: 0.3, u: 5.5, plain: true },
  { l: 8.2, t: 60, z: 16, c: "#ff7a88", d: 1.8, u: 6 },
  { l: 28, t: 81, z: 18, c: "#ff8d9b", d: 0.6, u: 6.5, plain: true },
  { l: 85.5, t: 32.5, z: 26, c: "#ff9aa5", d: 1.4, u: 7, plain: true },
  { l: 91, t: 48, z: 16, c: "#ff7280", d: 2, u: 7 },
  { l: 75.8, t: 64, z: 22, c: "#ff8d9b", d: 0.8, u: 5.8, plain: true },
  { l: 92, t: 57, z: 18, c: "#ff7a88", d: 1.1, u: 6.2, plain: true },
  { l: 75.5, t: 84.5, z: 20, c: "#ff8d9b", d: 0.4, u: 6, plain: true },
  { l: 86.8, t: 92.5, z: 22, c: "#ff7a88", d: 1.6, u: 6.8, plain: true },
];

// Step 5 ambient background floating hearts (traced from Step 5 screenshot)
const HEARTS_STEP5 = [
  { l: 5, t: 18, z: 22, c: "#ff8d9b", d: 0.5, u: 6, plain: true },
  { l: 4, t: 28, z: 18, c: "#ff7a88", d: 1.2, u: 6.5, plain: true },
  { l: 2.5, t: 54, z: 18, c: "#ff9aa5", d: 0.3, u: 5.5, plain: true },
  { l: 8, t: 65, z: 22, c: "#ff7280", d: 1.8, u: 6 },
  { l: 21.5, t: 92, z: 20, c: "#ff8d9b", d: 0.6, u: 6.5, plain: true },
  { l: 60.5, t: 17, z: 16, c: "#ff8d9b", d: 1.4, u: 7, plain: true },
  { l: 94, t: 16, z: 18, c: "#ff7280", d: 2, u: 7 },
  { l: 61.5, t: 78.5, z: 16, c: "#ff8d9b", d: 0.8, u: 5.8, plain: true },
  { l: 75.5, t: 83.5, z: 18, c: "#ff7a88", d: 1.1, u: 6.2, plain: true },
  { l: 86.8, t: 91.5, z: 20, c: "#ff8d9b", d: 0.4, u: 6, plain: true },
];

function renderBackgroundHearts(heartsList) {
  const bgHeartsLayer = document.getElementById("background-hearts-layer");
  if (!bgHeartsLayer) return;
  bgHeartsLayer.innerHTML = "";

  heartsList.forEach((h) => {
    const heartSvg = createHeartSvg(
      h.c,
      h.plain ? "none" : "#a8323f",
      1.5,
      "float",
      {
        left: `${h.l}%`,
        top: `${h.t}%`,
        width: `${h.z}px`,
        animationDelay: `${h.d}s`,
        animationDuration: `${h.u}s`,
      }
    );
    bgHeartsLayer.appendChild(heartSvg);
  });
}

function initSayByMe() {
  const step1 = document.getElementById("step-1");
  const step2 = document.getElementById("step-2");
  const step3 = document.getElementById("step-3");
  const step4 = document.getElementById("step-4");
  const step5 = document.getElementById("step-5");
  const step7 = document.getElementById("step-7");
  const bearContainer = document.getElementById("bear-container");

  // Guard against duplicate listener attachment if initSayByMe() is invoked more than once on the same DOM
  const alreadyBound = Boolean(step7 && step7.dataset.sbmBound === "1");
  if (step7) step7.dataset.sbmBound = "1";

  function persistDraftField(key, val) {
    try { sessionStorage.setItem(key, val); } catch (e) {}
    if (!window.__SAYBYME_RECIPIENT_MODE__ && !window.location.pathname.startsWith("/preview")) {
      try { localStorage.setItem("draft_" + key, val); } catch (e) {}
    }
  }

  function readDraftField(key, fallbackVal) {
    try {
      if (window.__SAYBYME_PROPOSAL__) {
        const p = window.__SAYBYME_PROPOSAL__;
        if (key === "saybyme_sender" && p.senderName) return p.senderName;
        if (key === "saybyme_recipient" && p.recipientName) return p.recipientName;
        if (key === "saybyme_question" && p.question) return p.question;
        if (key === "saybyme_message" && p.message) return p.message;
        if (key === "saybyme_celebrations" && p.celebrations) return JSON.stringify(p.celebrations);
      }
      const s = sessionStorage.getItem(key);
      if (s) return s;
      if (!window.__SAYBYME_RECIPIENT_MODE__ && !window.location.pathname.startsWith("/preview")) {
        const l = localStorage.getItem("draft_" + key);
        if (l) return l;
      }
    } catch (e) {}
    return fallbackVal;
  }

  const homeForm = document.getElementById("home-form");
  const nameInput = document.getElementById("name-input");

  const recipientForm = document.getElementById("recipient-form");
  const recipientInput = document.getElementById("recipient-input");
  const backToStep1 = document.getElementById("back-to-step1");

  const questionForm = document.getElementById("question-form");
  const optionCards = document.querySelectorAll(".optionCard");
  const backToStep2 = document.getElementById("back-to-step2");

  const letterForm = document.getElementById("letter-form");
  const letterTextarea = document.getElementById("letter-input-text");
  const letterSalutation = document.getElementById("letterSalutation");
  const letterBodyDisplay = document.getElementById("letterBodyDisplay");
  const letterSenderName = document.getElementById("letterSenderName");
  const backToStep3 = document.getElementById("back-to-step3");
  const nudgeList = document.getElementById("nudgeList");

  const step5Form = document.getElementById("step5-form");
  const celebrateCards = document.querySelectorAll(".celebrateCard");
  const backToStep4 = document.getElementById("back-to-step4");

  // Step 7 Controls & Elements
  const previewRecipientHeading = document.getElementById("previewRecipientNameHeading");
  const summarySenderName = document.getElementById("summarySenderName");
  const summaryRecipientName = document.getElementById("summaryRecipientName");
  const summaryQuestion = document.getElementById("summaryQuestion");
  const summaryCelebrationPills = document.getElementById("summaryCelebrationPills");
  const btnBackToEdit = document.getElementById("btnBackToEdit");
  const btnGenerateLink = document.getElementById("btnGenerateLink");
  const btnReplayExperience = document.getElementById("btnReplayExperience");

  // Phone Internal Experience Stages
  const peStageWelcome = document.getElementById("peStageWelcome");
  const peWelcomeTitle = document.getElementById("peWelcomeTitle");
  const peWelcomeSubtitle = document.getElementById("peWelcomeSubtitle");
  const peWelEnvelopeWrap = document.getElementById("peWelEnvelopeWrap");
  const peWelEnvelope = document.getElementById("peWelEnvelope");
  const pePaperRecipient = document.getElementById("pePaperRecipient");
  const peWelSealBtn = document.getElementById("peWelSealBtn");
  const peSparksContainer = document.getElementById("peSparksContainer");
  const peTapHint = document.getElementById("peTapHint");

  function getHeartSvg(size = 20, className = "sbmHeartInline") {
    const h = Math.round((size * 30) / 32);
    return `<svg viewBox="0 0 32 30" width="${size}" height="${h}" class="${className}" fill="#FF728C" stroke="#92364C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 27 C14 24.5 3 17 3 9.5 C3 5 6.8 2 11.2 2 C13.6 2 15.2 3.2 16 4.5 C16.8 3.2 18.4 2 20.8 2 C25.2 2 29 5 29 9.5 C29 17 18 24.5 16 27 Z"/></svg>`;
  }

  const SPARKS = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    return {
      dx: Math.round(Math.cos(a) * (88 + (i % 3) * 18)),
      dy: Math.round(Math.sin(a) * (66 + (i % 2) * 28)) - 20,
      emoji: i % 3 === 0 ? getHeartSvg(20, "bear-pop-heart") : "✨",
      delay: 0.5 + (i % 4) * 0.04,
    };
  });

  const peStageIntro = document.getElementById("peStageIntro");
  const peIntroTitle = document.getElementById("peIntroTitle");
  const peIntroSubtitle = document.getElementById("peIntroSubtitle");
  const peIntroReadBtn = document.getElementById("peIntroReadBtn");

  const peStageLetter = document.getElementById("peStageLetter");
  const peLetterCard = document.getElementById("peLetterCard");
  const peLetterDear = document.getElementById("peLetterDear");
  const peLetterTyped = document.getElementById("peLetterTyped");
  const peLetterCaret = document.getElementById("peLetterCaret");
  const peLetterRest = document.getElementById("peLetterRest");
  const peLetterSign = document.getElementById("peLetterSign");
  const peLetterContinueBtn = document.getElementById("peLetterContinueBtn");
  const peLetterSkipBtn = document.getElementById("peLetterSkipBtn");

  // Reusable human typing engine with punctuation pauses and skip
  function createTypingEngine({ text, speed, pauses = true, onUpdate, onDone }) {
    const chars = Array.from(text);
    let n = 0;
    let timer = null;
    let finished = false;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      n = chars.length;
      finished = true;
      onUpdate({ typed: text, rest: "", done: true });
      if (onDone) onDone();
      return { skip: () => {} };
    }

    function step() {
      if (finished) return;
      if (n >= chars.length) {
        finished = true;
        onUpdate({ typed: text, rest: "", done: true });
        if (onDone) onDone();
        return;
      }

      n++;
      const typed = chars.slice(0, n).join("");
      const rest = chars.slice(n).join("");
      const isDone = n >= chars.length;
      onUpdate({ typed, rest, done: isDone });

      if (isDone) {
        finished = true;
        if (onDone) onDone();
        return;
      }

      const prev = chars[n - 1] || "";
      let delay = speed;
      if (pauses) {
        if (/[.!?…]/.test(prev)) delay += 480;      // Thoughtful deep pause after sentences
        else if (/[,;:—]/.test(prev)) delay += 260; // Gentle tender pause at commas & pauses
        else if (prev === "\n") delay += 380;       // Breathing pause at new lines
      }
      timer = setTimeout(step, delay);
    }

    timer = setTimeout(step, speed);

    return {
      skip: () => {
        if (finished) return;
        finished = true;
        if (timer) clearTimeout(timer);
        onUpdate({ typed: text, rest: "", done: true });
        if (onDone) onDone();
      },
      cancel: () => {
        finished = true;
        if (timer) clearTimeout(timer);
      },
    };
  }

  const peStageQuestion = document.getElementById("peStageQuestion");
  const peQuestionText = document.getElementById("peQuestionText");
  const peYesBtn = document.getElementById("peYesBtn");
  const peThinkBtn = document.getElementById("peThinkBtn");
  const peThinkingBox = document.getElementById("peThinkingBox");
  const peThinkingDismiss = document.getElementById("peThinkingDismiss");
  const peBearContainer = document.getElementById("peBearContainer");
  const peBearPops = document.getElementById("peBearPops");
  const peThinkingText = document.getElementById("peThinkingText");

  const BEAR_INK = "#92364C";
  const BEAR_FUR = "#FFF6F2";
  const BEAR_BLUSH = "#F7A8B4";

  function getTeddyBearSvg(mood) {
    const blushOpacity = mood === "happy" ? 0.95 : 0.7;

    let eyesSvg = "";
    if (mood === "happy") {
      eyesSvg = `
        <g fill="none" stroke="${BEAR_INK}" stroke-width="3.2" stroke-linecap="round">
          <path d="M58 66 Q64 56 70 66" />
          <path d="M90 66 Q96 56 102 66" />
        </g>`;
    } else if (mood === "sad") {
      eyesSvg = `
        <g stroke="none">
          <circle cx="64" cy="65" r="5" fill="#3A1624" />
          <circle cx="96" cy="65" r="5" fill="#3A1624" />
          <circle cx="65.8" cy="63" r="1.8" fill="#fff" />
          <circle cx="97.8" cy="63" r="1.8" fill="#fff" />
          <g stroke="${BEAR_INK}" stroke-width="2.6" fill="none" stroke-linecap="round">
            <path d="M57 58 L71 52" />
            <path d="M103 58 L89 52" />
          </g>
        </g>`;
    } else {
      eyesSvg = `
        <g class="bear-eyes" stroke="none">
          <circle cx="64" cy="64" r="4.2" fill="#3A1624" />
          <circle cx="96" cy="64" r="4.2" fill="#3A1624" />
          <circle cx="65.4" cy="62.6" r="1.4" fill="#fff" />
          <circle cx="97.4" cy="62.6" r="1.4" fill="#fff" />
        </g>`;
    }

    const tearSvg = mood === "sad" ? `
      <path
        class="bear-tear"
        d="M62 72 Q57 80 62 84 Q67 80 62 72Z"
        fill="#A9D8F5"
        stroke="#5AA7D6"
        stroke-width="1.2"
      />` : "";

    let mouthSvg = "";
    if (mood === "happy") {
      mouthSvg = `
        <g>
          <path d="M69 85 Q80 104 91 85 Z" fill="#C23A5B" />
          <ellipse cx="80" cy="91" rx="6" ry="3" fill="${BEAR_BLUSH}" stroke="none" />
        </g>`;
    } else if (mood === "sad") {
      mouthSvg = `<path d="M73 93 Q80 85 87 93" fill="none" stroke="${BEAR_INK}" stroke-width="2.6" stroke-linecap="round" />`;
    } else {
      mouthSvg = `<path d="M73 86 Q80 93 87 86" fill="none" stroke="${BEAR_INK}" stroke-width="2.6" stroke-linecap="round" />`;
    }

    return `
      <svg
        viewBox="0 0 160 176"
        class="sbm-bear is-${mood}"
        aria-hidden="true"
        focusable="false"
        style="width: 100%; height: 100%; display: block;"
      >
        <defs>
          <linearGradient id="sbm-bear-heart" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#FF7D93" />
            <stop offset="1" stop-color="#D2405E" />
          </linearGradient>
        </defs>

        <ellipse class="bear-shadow" cx="80" cy="169" rx="40" ry="5" fill="rgba(146,54,76,0.16)" />

        <g class="bear-body" stroke="${BEAR_INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
          <!-- feet -->
          <ellipse cx="58" cy="154" rx="15" ry="11" fill="${BEAR_FUR}" />
          <ellipse cx="102" cy="154" rx="15" ry="11" fill="${BEAR_FUR}" />
          <ellipse cx="58" cy="156" rx="6" ry="4.5" fill="${BEAR_BLUSH}" stroke="none" />
          <ellipse cx="102" cy="156" rx="6" ry="4.5" fill="${BEAR_BLUSH}" stroke="none" />

          <!-- body -->
          <ellipse cx="80" cy="124" rx="34" ry="32" fill="${BEAR_FUR}" />
          <ellipse cx="80" cy="131" rx="19" ry="19" fill="#FFE9E4" stroke="none" />

          <!-- heart -->
          <g transform="translate(80 128)">
            <g class="bear-heart">
              <path
                d="M0 12 C-26 -5 -19 -26 0 -12 C19 -26 26 -5 0 12Z"
                fill="url(#sbm-bear-heart)"
                stroke-width="2.2"
              />
              <path d="M-12 -9 Q-16 -4 -13 0" fill="none" stroke="#fff" stroke-opacity="0.7" stroke-width="2.2" />
            </g>
          </g>

          <!-- arms (drawn after the heart so they hug it) -->
          <g transform="translate(55 108)">
            <g class="bear-arm arm-l">
              <ellipse cx="0" cy="16" rx="9" ry="19" fill="${BEAR_FUR}" />
              <ellipse cx="0" cy="30" rx="4.5" ry="3.5" fill="${BEAR_BLUSH}" stroke="none" />
            </g>
          </g>
          <g transform="translate(105 108)">
            <g class="bear-arm arm-r">
              <ellipse cx="0" cy="16" rx="9" ry="19" fill="${BEAR_FUR}" />
              <ellipse cx="0" cy="30" rx="4.5" ry="3.5" fill="${BEAR_BLUSH}" stroke="none" />
            </g>
          </g>

          <!-- head -->
          <g class="bear-head">
            <circle cx="50" cy="32" r="14" fill="${BEAR_FUR}" />
            <circle cx="110" cy="32" r="14" fill="${BEAR_FUR}" />
            <circle cx="50" cy="32" r="7.5" fill="${BEAR_BLUSH}" stroke="none" />
            <circle cx="110" cy="32" r="7.5" fill="${BEAR_BLUSH}" stroke="none" />
            <circle cx="80" cy="68" r="40" fill="${BEAR_FUR}" />
            <ellipse cx="80" cy="82" rx="17" ry="13" fill="#FFE9E4" stroke="none" />

            <ellipse cx="55" cy="78" rx="7.5" ry="4.8" fill="${BEAR_BLUSH}" fill-opacity="${blushOpacity}" stroke="none" />
            <ellipse cx="105" cy="78" rx="7.5" ry="4.8" fill="${BEAR_BLUSH}" fill-opacity="${blushOpacity}" stroke="none" />

            <!-- eyes -->
            ${eyesSvg}

            <!-- one gentle tear when sad -->
            ${tearSvg}

            <ellipse cx="80" cy="76" rx="5.5" ry="4" fill="#5B2233" stroke="none" />

            <!-- mouth -->
            ${mouthSvg}
          </g>
        </g>
      </svg>
    `;
  }

  function renderQuestionBear(mood) {
    if (peBearContainer) {
      peBearContainer.innerHTML = getTeddyBearSvg(mood);
    }
  }

  let peChoice = "none";
  let peCelebrating = false;

  const peStageAfterYes = document.getElementById("peStageAfterYes");
  const peAfterYesContent = document.getElementById("peAfterYesContent");

  const peCelebMessage = document.getElementById("peCelebMessage");
  const peCelebMsgDear = document.getElementById("peCelebMsgDear");
  const peCelebMsgTyped = document.getElementById("peCelebMsgTyped");
  const peCelebMsgSign = document.getElementById("peCelebMsgSign");
  const peNextCelebBtn1 = document.getElementById("peNextCelebBtn1");

  const peCelebLoveCard = document.getElementById("peCelebLoveCard");
  const peCardSender = document.getElementById("peCardSender");
  const peCardRecipient = document.getElementById("peCardRecipient");
  const peCardQuestion = document.getElementById("peCardQuestion");
  const peCardYesMsg = document.getElementById("peCardYesMsg");
  const peNextCelebBtn2 = document.getElementById("peNextCelebBtn2");

  const peCelebFireworks = document.getElementById("peCelebFireworks");
  const peSkyStars = document.getElementById("peSkyStars");
  const peFireworksCanvas = document.getElementById("peFireworksCanvas");
  const peFireworksHint = document.getElementById("peFireworksHint");
  const peFireworksOverlay = document.getElementById("peFireworksOverlay");
  const peFireworksHeading = document.getElementById("peFireworksHeading");
  const peFireworksMsg = document.getElementById("peFireworksMsg");
  const peNextCelebBtn3 = document.getElementById("peNextCelebBtn3");
  const btnNextToFireworks = document.getElementById("btnNextToFireworks");

  const peStageFinale = document.getElementById("peStageFinale");
  const peFinaleTitle = document.getElementById("peFinaleTitle");
  const peFinaleSubtitle = document.getElementById("peFinaleSubtitle");

  const sbmAudioToggle = document.getElementById("sbmAudioToggle");
  const sbmGlobalAudioBtn = document.getElementById("sbmGlobalAudioBtn");
  const sbmAudioIcon = document.getElementById("sbmAudioIcon");

  let bgmAudio = null;
  let fireworksAudio = null;
  let isAudioMuted = false;
  let currentAudioMode = "idle"; // "idle" | "bgm" | "fireworks"

  function initAudioElements() {
    if (typeof window === "undefined") return;
    if (window.__SBM_AUDIO__) {
      isAudioMuted = window.__SBM_AUDIO__.muted;
      if (window.__SBM_AUDIO__.mode) currentAudioMode = window.__SBM_AUDIO__.mode;
    }

    if (!bgmAudio) {
      bgmAudio = document.getElementById("sbmBgmElement");
      if (!bgmAudio && typeof Audio !== "undefined") {
        const basePath = window.location.pathname.includes("/legacy/") ? "audio/" : "/audio/";
        const testAudio = new Audio();
        const canAac = Boolean(testAudio.canPlayType("audio/mp4; codecs=mp4a.40.2") || testAudio.canPlayType("audio/aac"));
        const bgmSrc = canAac ? basePath + "bgm.m4a" : basePath + "bgm.mp3";
        bgmAudio = new Audio(bgmSrc);
      }
      if (bgmAudio) {
        bgmAudio.loop = true;
        bgmAudio.volume = 0.55;
        bgmAudio.preload = "auto";
        try { bgmAudio.load(); } catch (e) {}
      }
    }

    if (!fireworksAudio) {
      fireworksAudio = document.getElementById("sbmFireworksElement");
      if (!fireworksAudio && typeof Audio !== "undefined") {
        const basePath = window.location.pathname.includes("/legacy/") ? "audio/" : "/audio/";
        fireworksAudio = new Audio(basePath + "fireworks.mp3");
      }
      if (fireworksAudio) {
        fireworksAudio.loop = true; // Replays again and again until Finish click
        fireworksAudio.volume = 0.65;
        fireworksAudio.preload = "auto";
        try { fireworksAudio.load(); } catch (e) {}
      }
    }
  }

  function attemptAutoplayBgm() {
    initAudioElements();
    currentAudioMode = "bgm";
    if (window.__SBM_AUDIO__) {
      window.__SBM_AUDIO__.mode = "bgm";
      isAudioMuted = window.__SBM_AUDIO__.muted;
    }
    if (isAudioMuted || !bgmAudio) return;

    bgmAudio.muted = false;
    bgmAudio.volume = 0.55;
    const p = bgmAudio.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        updateAudioToggleUI();
      }).catch(() => {
        // Autoplay policy prevented immediate playback without gesture
        const events = ["pointerdown", "touchstart", "mousedown", "mousemove", "wheel", "scroll", "keydown", "focus"];
        const unlockAudio = () => {
          if (currentAudioMode === "bgm" && !isAudioMuted && bgmAudio) {
            bgmAudio.muted = false;
            bgmAudio.volume = 0.55;
            bgmAudio.play().then(() => updateAudioToggleUI()).catch(() => {});
          }
          events.forEach((ev) => window.removeEventListener(ev, unlockAudio, true));
        };
        events.forEach((ev) => window.addEventListener(ev, unlockAudio, { once: true, capture: true, passive: true }));
      });
    }
  }

  function playBgm() {
    initAudioElements();
    currentAudioMode = "bgm";
    if (window.__SBM_AUDIO__) {
      window.__SBM_AUDIO__.mode = "bgm";
    }
    if (fireworksAudio) {
      fireworksAudio.pause();
      fireworksAudio.currentTime = 0;
    }
    updateAudioToggleUI();
    if (isAudioMuted || !bgmAudio) return;
    bgmAudio.muted = false;
    bgmAudio.volume = 0.55;
    const p = bgmAudio.play();
    if (p && typeof p.then === "function") {
      p.then(() => updateAudioToggleUI()).catch(() => {});
    }
  }

  function playFireworksAudio() {
    initAudioElements();
    currentAudioMode = "fireworks";
    if (window.__SBM_AUDIO__) {
      window.__SBM_AUDIO__.mode = "fireworks";
    }
    if (bgmAudio) {
      bgmAudio.pause();
    }
    updateAudioToggleUI();
    if (isAudioMuted || !fireworksAudio) return;
    fireworksAudio.muted = false;
    fireworksAudio.volume = 0.65;
    fireworksAudio.currentTime = 0;
    const p = fireworksAudio.play();
    if (p && typeof p.then === "function") {
      p.then(() => updateAudioToggleUI()).catch(() => {});
    }
  }

  function toggleAudio() {
    initAudioElements();
    if (typeof window.__sbmToggleAudio === "function") {
      window.__sbmToggleAudio();
      if (window.__SBM_AUDIO__) {
        isAudioMuted = window.__SBM_AUDIO__.muted;
        currentAudioMode = window.__SBM_AUDIO__.mode;
      }
      updateAudioToggleUI();
      return;
    }

    const isPlaying = (currentAudioMode === "fireworks")
      ? (fireworksAudio && !fireworksAudio.paused && !fireworksAudio.muted)
      : (bgmAudio && !bgmAudio.paused && !bgmAudio.muted);

    if (!isPlaying || isAudioMuted) {
      // Turn sound ON
      isAudioMuted = false;
      if (window.__SBM_AUDIO__) window.__SBM_AUDIO__.muted = false;
      if (currentAudioMode === "fireworks") {
        if (fireworksAudio) {
          fireworksAudio.muted = false;
          fireworksAudio.volume = 0.65;
          fireworksAudio.play().catch(() => {});
        }
      } else {
        currentAudioMode = "bgm";
        if (bgmAudio) {
          bgmAudio.muted = false;
          bgmAudio.volume = 0.55;
          bgmAudio.play().catch(() => {});
        }
      }
    } else {
      // Turn sound OFF
      isAudioMuted = true;
      if (window.__SBM_AUDIO__) window.__SBM_AUDIO__.muted = true;
      if (bgmAudio) bgmAudio.pause();
      if (fireworksAudio) fireworksAudio.pause();
    }
    updateAudioToggleUI();
  }

  function updateAudioToggleUI() {
    if (window.__SBM_AUDIO__) {
      isAudioMuted = window.__SBM_AUDIO__.muted;
    }
    const isPlaying = !isAudioMuted && (
      (currentAudioMode === "bgm" && bgmAudio && !bgmAudio.paused) ||
      (currentAudioMode === "fireworks" && fireworksAudio && !fireworksAudio.paused)
    );

    document.querySelectorAll(".sbmGlobalAudioBtn, .sbmAudioToggle").forEach((btn) => {
      if (isAudioMuted) {
        btn.classList.add("is-muted");
        btn.classList.remove("is-playing");
        btn.setAttribute("title", "Unmute music");
      } else {
        btn.classList.remove("is-muted");
        if (isPlaying) btn.classList.add("is-playing");
        btn.setAttribute("title", "Mute music");
      }
    });

    const icon = document.getElementById("sbmAudioIcon");
    if (icon) {
      icon.textContent = isAudioMuted ? "🔇" : "🔊";
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (bgmAudio) bgmAudio.pause();
      if (fireworksAudio) fireworksAudio.pause();
    } else if (!isAudioMuted) {
      if (currentAudioMode === "fireworks") {
        if (fireworksAudio) fireworksAudio.play().catch(() => {});
      } else if (currentAudioMode === "bgm") {
        if (bgmAudio) bgmAudio.play().catch(() => {});
      }
    }
  });

  const DEFAULT_MESSAGE = "I still remember the first time I heard you laugh — I knew it was a moment I'd keep. I still do. Every little thing about you matters to me. You're my favourite person.";

  const LETTER_SUGGESTIONS = [
    "I still remember the first time I heard you laugh — I knew it was a moment I'd keep. I still do. Every little thing about you matters to me. You're my favourite person.",
    "You make even my ordinary days feel special. Sometimes, just talking to you is enough to turn my whole day around. I hope you know how much happiness you bring into my life. ❤️",
    "I don't think you realise how often you make me smile without even trying. It's the little things about you that mean the most to me. If I had to choose my favourite person all over again, it would still be you. 💕",
    "Maybe I'm not always the best at expressing how I feel, but you mean more to me than words can explain. I love the comfort, laughter, and happiness you bring into my life. Having you around is something I'll never take for granted. 💌",
  ];

  let selectedQuestion = "Will you be mine?";
  let selectedCelebrations = ["memories", "fireworks"];
  let celebrationQueue = [];
  let currentCelebIdx = 0;
  let typingTimer = null;
  let fireworksEngine = null;
  let fireworksMsgTimer = null;
  let fireworksHintTimer = null;
  let fireworksRo = null;
  let fireworksVisHandler = null;

  function updateBear(pos) {
    if (!bearContainer) return;
    if (window.innerWidth <= 900) {
      bearContainer.style.display = "none";
      bearContainer.classList.remove("bearLeft");
      return;
    }
    if (pos === "left") {
      bearContainer.style.display = "block";
      bearContainer.classList.add("bearLeft");
    } else if (pos === "right") {
      bearContainer.style.display = "block";
      bearContainer.classList.remove("bearLeft");
    } else {
      bearContainer.style.display = "none";
      bearContainer.classList.remove("bearLeft");
    }
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth <= 900 && bearContainer) {
      bearContainer.style.display = "none";
      bearContainer.classList.remove("bearLeft");
    }
  });

  function showStep1() {
    step1.style.display = "flex";
    step2.style.display = "none";
    step3.style.display = "none";
    step4.style.display = "none";
    step5.style.display = "none";
    step7.style.display = "none";
    updateBear("none");
    renderBackgroundHearts(HEARTS_STEP1);
    window.history.replaceState(null, "", window.location.pathname);
    attemptAutoplayBgm();
  }

  function showStep2(fromName) {
    step1.style.display = "none";
    step2.style.display = "flex";
    step3.style.display = "none";
    step4.style.display = "none";
    step5.style.display = "none";
    step7.style.display = "none";
    updateBear("right");
    renderBackgroundHearts(HEARTS_STEP2);
    recipientInput.focus();
    const query = fromName ? `?name=${encodeURIComponent(fromName)}` : "";
    window.history.replaceState(null, "", `${window.location.pathname}${query}`);
  }

  function showStep3() {
    step1.style.display = "none";
    step2.style.display = "none";
    step3.style.display = "flex";
    step4.style.display = "none";
    step5.style.display = "none";
    step7.style.display = "none";
    updateBear("left");
    renderBackgroundHearts(HEARTS_STEP3);
    const from = readDraftField("saybyme_sender", "");
    const to = readDraftField("saybyme_recipient", "");
    const query = `?name=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&step=3`;
    window.history.replaceState(null, "", `${window.location.pathname}${query}`);

    const savedQ = sessionStorage.getItem("saybyme_question") || selectedQuestion;
    optionCards.forEach((c) => {
      const isSelected = c.getAttribute("data-question") === savedQ;
      c.classList.toggle("selected", isSelected);
      c.setAttribute("aria-checked", isSelected ? "true" : "false");
    });
  }

  function showStep4() {
    step1.style.display = "none";
    step2.style.display = "none";
    step3.style.display = "none";
    step4.style.display = "flex";
    step5.style.display = "none";
    step7.style.display = "none";
    updateBear("none");
    renderBackgroundHearts(HEARTS_STEP4);

    const from = sessionStorage.getItem("saybyme_sender") || "Someone Special";
    const to = sessionStorage.getItem("saybyme_recipient") || "Special One";
    const currentMsg = sessionStorage.getItem("saybyme_message") || DEFAULT_MESSAGE;

    letterSalutation.textContent = `Dear ${to},`;
    letterSenderName.innerHTML = `${from} <svg viewBox="0 0 24 22" class="valedictionHeart"><path d="M12 21C5 15.5 1.5 11.8 1.5 7.4 1.5 4.2 4 2 6.8 2c2 0 3.7 1 5.2 3 1.5-2 3.2-3 5.2-3 2.8 0 5.3 2.2 5.3 5.4 0 4.4-3.5 8.1-10.5 13.600z" fill="#d62e49" stroke="none"/></svg>`;
    letterBodyDisplay.textContent = currentMsg;
    letterTextarea.value = currentMsg;
    syncSuggestionCards();

    const query = `?name=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&step=4`;
    window.history.replaceState(null, "", `${window.location.pathname}${query}`);
  }

  function showStep5() {
    step1.style.display = "none";
    step2.style.display = "none";
    step3.style.display = "none";
    step4.style.display = "none";
    step5.style.display = "flex";
    step7.style.display = "none";
    updateBear("none");
    renderBackgroundHearts(HEARTS_STEP5);

    const from = sessionStorage.getItem("saybyme_sender") || "Someone Special";
    const to = sessionStorage.getItem("saybyme_recipient") || "Special One";
    const query = `?name=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&step=5`;
    window.history.replaceState(null, "", `${window.location.pathname}${query}`);
  }

  /* ------------------------------------------------------------------ */
  /* STEP 7: PROPOSAL EXPERIENCE STATE MACHINE                          */
  /* ------------------------------------------------------------------ */
  function hideAllExperienceStages() {
    if (peStageWelcome) peStageWelcome.style.display = "none";
    if (peStageIntro) peStageIntro.style.display = "none";
    if (peStageLetter) peStageLetter.style.display = "none";
    if (peStageQuestion) peStageQuestion.style.display = "none";
    if (peStageAfterYes) peStageAfterYes.style.display = "none";
    if (peCelebMessage) peCelebMessage.style.display = "none";
    if (peCelebLoveCard) peCelebLoveCard.style.display = "none";
    if (peCelebFireworks) peCelebFireworks.style.display = "none";
    if (peFireworksOverlay) peFireworksOverlay.classList.remove("is-visible");
    if (peStageFinale) peStageFinale.style.display = "none";
    if (peThinkingBox) peThinkingBox.style.display = "none";
    if (typingTimer) { clearInterval(typingTimer); typingTimer = null; }
    if (fireworksEngine) { fireworksEngine.destroy(); fireworksEngine = null; }
    if (fireworksMsgTimer) { clearTimeout(fireworksMsgTimer); fireworksMsgTimer = null; }
    if (fireworksHintTimer) { clearTimeout(fireworksHintTimer); fireworksHintTimer = null; }
    if (fireworksRo) { fireworksRo.disconnect(); fireworksRo = null; }
    stopCardDeckAutoPlay();
  }

  function startProposalExperience() {
    hideAllExperienceStages();
    attemptAutoplayBgm();

    const sender = readDraftField("saybyme_sender", "You");
    const recipient = readDraftField("saybyme_recipient", "Your Love");
    const question = readDraftField("saybyme_question", "Will you be mine?");
    const letter = readDraftField("saybyme_message", DEFAULT_MESSAGE);
    const rawCelebs = readDraftField("saybyme_celebrations", "");
    const celebs = rawCelebs ? JSON.parse(rawCelebs) : ["memories", "fireworks"];

    // Standard sequential order
    const ORDER = ["memories", "fireworks"];
    celebrationQueue = ORDER.filter((c) => celebs.includes(c));
    if (celebrationQueue.length === 0) {
      celebrationQueue = ["memories"];
    }
    currentCelebIdx = 0;

    // Populate Right-hand summary (if present in DOM)
    if (previewRecipientHeading) previewRecipientHeading.textContent = recipient;
    if (summarySenderName) summarySenderName.textContent = sender;
    if (summaryRecipientName) summaryRecipientName.textContent = recipient;
    if (summaryQuestion) summaryQuestion.textContent = question;

    const CELEB_PILLS = {
      memories: `<span class="celebPill"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#D75070" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> Cute GIFs</span>`,
      fireworks: `<span class="celebPill"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#D75070" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4m0 12v4M2 12h4m12 0h4m-3.17-6.83l-2.83 2.83m-8 8l-2.83 2.83m0-13.66l2.83 2.83m8 8l2.83 2.83"/></svg> Heart Fireworks</span>`,
      card: `<span class="celebPill"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#D75070" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> Cute GIFs</span>`,
      message: `<span class="celebPill"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#D75070" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> Cute GIFs</span>`,
    };
    if (summaryCelebrationPills) {
      summaryCelebrationPills.innerHTML = celebrationQueue
        .map((c) => CELEB_PILLS[c] || `<span class="celebPill">${c}</span>`)
        .join("");
    }

    // Setup Stage 1: Welcome
    peWelcomeTitle.textContent = `A letter for ${recipient}`;
    peWelcomeSubtitle.textContent = `Sealed with love by ${sender}`;
    pePaperRecipient.textContent = `For ${recipient}`;
    peWelEnvelope.classList.remove("is-open");
    peWelEnvelopeWrap.classList.add("sbm-bob");
    peTapHint.style.opacity = "1";
    peSparksContainer.innerHTML = SPARKS.map(
      (s) => `<span class="sbm-wel-spark" style="--dx: ${s.dx}px; --dy: ${s.dy}px; animation-delay: ${s.delay}s;">${s.emoji}</span>`
    ).join("");
    peStageWelcome.style.display = "flex";

    // Setup Stage 2: Intro
    peIntroTitle.textContent = `Hi ${recipient}…`;
    peIntroSubtitle.textContent = `${sender} wrote something just for you. Take a quiet moment and read it slowly.`;

    // Setup Stage 3: Letter
    peLetterDear.textContent = `Dear ${recipient},`;
    peLetterTyped.textContent = "";
    peLetterSign.innerHTML = `— with all my love, ${sender} ${getHeartSvg(18, "sbmHeartInline")}`;

    // Setup Stage 4: Question
    peQuestionText.textContent = question;

    // Setup Celebrations & Finale
    const yesMsgText = `You just made ${sender}'s whole world brighter. Thank you for saying yes! 💗`;
    if (peCardSender) peCardSender.textContent = sender;
    if (peCardRecipient) peCardRecipient.textContent = recipient;
    if (peCardQuestion) peCardQuestion.textContent = `“${question}”`;
    if (peCardYesMsg) peCardYesMsg.textContent = yesMsgText;

    if (peFireworksHeading) peFireworksHeading.textContent = `${recipient || "They"} said YES! 💕`;
    if (peFireworksMsg) peFireworksMsg.textContent = yesMsgText;
    if (peFinaleTitle) peFinaleTitle.textContent = `Thank you, ${recipient}`;
    if (peFinaleSubtitle) peFinaleSubtitle.textContent = `This is where ${sender} and you begin your next beautiful chapter.`;
  }

  function showExperienceIntro() {
    hideAllExperienceStages();
    peStageIntro.style.display = "flex";
    // Gentle auto-advance after 4.2s (tapping also advances)
    setTimeout(() => {
      if (peStageIntro.style.display === "flex") {
        showExperienceLetter();
      }
    }, 4200);
  }

  let letterTypingInstance = null;
  let celebTypingInstance = null;

  function showExperienceLetter() {
    hideAllExperienceStages();
    peStageLetter.style.display = "flex";

    const sender = readDraftField("saybyme_sender", "Someone Special");
    const recipient = readDraftField("saybyme_recipient", "Special One");
    const message = readDraftField("saybyme_message", DEFAULT_MESSAGE);

    peLetterDear.textContent = `Dear ${recipient},`;
    peLetterSign.innerHTML = `— with all my love, ${sender} ${getHeartSvg(18, "sbmHeartInline")}`;
    peLetterSign.style.opacity = "0";
    peLetterCaret.style.display = "inline-block";
    peLetterContinueBtn.style.display = "none";
    if (peLetterSkipBtn) peLetterSkipBtn.style.display = "none";

    peLetterTyped.textContent = "";
    if (peLetterRest) peLetterRest.textContent = "";

    const letterBodyElem = document.getElementById("peLetterBodyContainer");
    if (letterBodyElem) {
      letterBodyElem.scrollTop = 0;
    }

    if (letterTypingInstance) letterTypingInstance.cancel();

    // Slow, tender, romantic base typing speed (never rushed)
    const speed = 72;

    // Let the card settle for a calm, serene moment (0.7s) before the handwritten words begin
    setTimeout(() => {
      letterTypingInstance = createTypingEngine({
        text: message,
        speed: speed,
        pauses: true,
        onUpdate: ({ typed, rest, done }) => {
          peLetterTyped.textContent = typed;

          // Auto-scroll inside constant card only if long text actually overflows
          const letterBodyElem = document.getElementById("peLetterBodyContainer");
          if (letterBodyElem && letterBodyElem.scrollHeight > letterBodyElem.clientHeight) {
            letterBodyElem.scrollTop = letterBodyElem.scrollHeight;
          }

          if (done) {
            peLetterCaret.style.display = "none";
            peLetterSign.style.opacity = "1";
            if (peLetterSkipBtn) peLetterSkipBtn.style.display = "none";
            peLetterContinueBtn.style.display = "inline-flex";
          }
        },
      });
    }, 700);
  }

  function showExperienceQuestion() {
    hideAllExperienceStages();
    peStageQuestion.style.display = "flex";

    const question = sessionStorage.getItem("saybyme_question") || "Will you be mine? 🌹";
    peQuestionText.textContent = question;

    peChoice = "none";
    peCelebrating = false;
    peYesBtn.disabled = false;
    peThinkBtn.disabled = false;
    peThinkingBox.style.display = "none";
    if (peBearPops) peBearPops.innerHTML = "";
    renderQuestionBear("idle");
  }

  function playCurrentCelebration() {
    hideAllExperienceStages();
    if (peStageAfterYes) {
      peStageAfterYes.style.display = "flex";
      setTimeout(() => {
        if (cardDeck) cardDeck.scrollLeft = 0;
        startCardDeckAutoPlay();
      }, 50);
    }
  }

  /* ------------------------------------------------------------------ */
  /* ROMANTIC CARD DECK: CONTINUOUS AUTO-SCROLL & TOUCH/DRAG INTERACTION */
  /* ------------------------------------------------------------------ */
  const cardDeck = document.getElementById("sbmCardDeck");
  const deckDotsContainer = document.getElementById("sbmDeckDots");
  let deckAnimId = null;
  let deckResumeTimer = null;
  let autoScrollPaused = false;
  let isTouching = false;
  let isPointerDragging = false;
  let pointerStartX = 0;
  let pointerStartScroll = 0;
  let subpixelScroll = 0;
  let lastFrameTime = performance.now();
  let isDeckInitialized = false;

  function getSingleSetWidth() {
    if (!cardDeck) return 0;
    const cards = cardDeck.querySelectorAll(".sbmDeckCard");
    if (cards.length >= 6) {
      return cards[5].offsetLeft - cards[0].offsetLeft;
    }
    return cardDeck.scrollWidth / 3;
  }

  function handleInfiniteWrap() {
    if (!cardDeck || isTouching || isPointerDragging) return;
    const setWidth = getSingleSetWidth();
    if (setWidth <= 0) return;

    // 3 identical sets of 5 cards (Set 1: [0..4], Set 2: [5..9], Set 3: [10..14])
    // The middle set spans [setWidth, setWidth * 2)
    // Only wrap when user reaches near the outer bounds of Set 1 or Set 3
    if (cardDeck.scrollLeft >= setWidth * 2) {
      cardDeck.scrollLeft -= setWidth;
      subpixelScroll = cardDeck.scrollLeft;
    } else if (cardDeck.scrollLeft <= 10) {
      cardDeck.scrollLeft += setWidth;
      subpixelScroll = cardDeck.scrollLeft;
    }
  }

  function scheduleResume() {
    if (deckResumeTimer) clearTimeout(deckResumeTimer);
    deckResumeTimer = setTimeout(() => {
      autoScrollPaused = false;
      lastFrameTime = performance.now();
      if (cardDeck) subpixelScroll = cardDeck.scrollLeft;
    }, 2800);
  }

  function initCardDeck() {
    if (!cardDeck || isDeckInitialized) return;
    isDeckInitialized = true;

    // Center on middle set (Set 2) on start so user has infinite buffer in both directions
    requestAnimationFrame(() => {
      const setWidth = getSingleSetWidth();
      if (setWidth > 0) {
        cardDeck.scrollLeft = setWidth;
        subpixelScroll = setWidth;
      }
      updateActiveDot();
    });

    // Dot click navigation
    if (deckDotsContainer) {
      const dots = deckDotsContainer.querySelectorAll(".sbmDeckDot");
      dots.forEach((dot, idx) => {
        dot.addEventListener("click", () => {
          autoScrollPaused = true;
          if (deckResumeTimer) clearTimeout(deckResumeTimer);
          const cards = cardDeck.querySelectorAll(".sbmDeckCard");
          // Target middle set card so user has smooth buffer both ways
          const targetCard = cards[5 + idx];
          if (targetCard) {
            const targetLeft = targetCard.offsetLeft - (cardDeck.offsetWidth - targetCard.offsetWidth) / 2;
            cardDeck.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
            subpixelScroll = targetLeft;
          }
          scheduleResume();
        });
      });
    }

    // Touch events for mobile phones: let native hardware-accelerated momentum scroll do the work
    cardDeck.addEventListener("touchstart", () => {
      isTouching = true;
      autoScrollPaused = true;
      if (deckResumeTimer) clearTimeout(deckResumeTimer);
    }, { passive: true });

    cardDeck.addEventListener("touchend", () => {
      isTouching = false;
      scheduleResume();
      // Re-center if reached edge once user finishes dragging
      setTimeout(() => {
        if (!isTouching && !isPointerDragging) {
          handleInfiniteWrap();
        }
      }, 150);
    }, { passive: true });

    cardDeck.addEventListener("touchcancel", () => {
      isTouching = false;
      scheduleResume();
    }, { passive: true });

    // Scroll listener: syncs active dot and smoothly debounces wrap-around
    let scrollDebounce = null;
    cardDeck.addEventListener("scroll", () => {
      subpixelScroll = cardDeck.scrollLeft;
      updateActiveDot();

      if (scrollDebounce) clearTimeout(scrollDebounce);
      scrollDebounce = setTimeout(() => {
        if (!isTouching && !isPointerDragging) {
          handleInfiniteWrap();
        }
      }, 120);
    }, { passive: true });

    // Mouse drag handlers for desktop users only
    const onMouseDown = (e) => {
      isPointerDragging = true;
      autoScrollPaused = true;
      if (deckResumeTimer) clearTimeout(deckResumeTimer);
      pointerStartX = e.clientX;
      pointerStartScroll = cardDeck.scrollLeft;
      cardDeck.classList.add("is-dragging");
    };

    const onMouseMove = (e) => {
      if (!isPointerDragging) return;
      const walk = (pointerStartX - e.clientX);
      cardDeck.scrollLeft = pointerStartScroll + walk;
      subpixelScroll = cardDeck.scrollLeft;
      handleInfiniteWrap();
      updateActiveDot();
    };

    const onMouseUp = () => {
      if (!isPointerDragging) return;
      isPointerDragging = false;
      cardDeck.classList.remove("is-dragging");
      scheduleResume();
    };

    cardDeck.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  }

  function updateActiveDot() {
    if (!cardDeck || !deckDotsContainer) return;
    const setWidth = getSingleSetWidth();
    if (setWidth <= 0) return;

    // Normalize relative to 5 cards per set
    const normalizedScroll = ((cardDeck.scrollLeft % setWidth) + setWidth) % setWidth;
    const cardWidthWithGap = setWidth / 5;
    const activeIdx = Math.floor((normalizedScroll + cardWidthWithGap * 0.5) / cardWidthWithGap) % 5;

    const dots = deckDotsContainer.querySelectorAll(".sbmDeckDot");
    dots.forEach((dot, idx) => {
      if (idx === activeIdx) {
        dot.classList.add("is-active");
      } else {
        dot.classList.remove("is-active");
      }
    });
  }

  function startCardDeckAutoPlay() {
    stopCardDeckAutoPlay();
    autoScrollPaused = false;
    lastFrameTime = performance.now();
    if (cardDeck) subpixelScroll = cardDeck.scrollLeft;
    const speed = 40; // 40 pixels per second = silky smooth continuous glide

    const step = (time) => {
      if (peStageAfterYes && peStageAfterYes.style.display !== "none") {
        const dt = Math.min((time - lastFrameTime) / 1000, 0.05);
        lastFrameTime = time;

        if (!autoScrollPaused && !isPointerDragging && !isTouching && cardDeck) {
          subpixelScroll += speed * dt;
          const setWidth = getSingleSetWidth();
          if (setWidth > 0 && subpixelScroll >= setWidth * 2) {
            subpixelScroll -= setWidth;
          }
          cardDeck.scrollLeft = subpixelScroll;
        } else if (cardDeck) {
          subpixelScroll = cardDeck.scrollLeft;
        }

        updateActiveDot();
        deckAnimId = requestAnimationFrame(step);
      } else {
        deckAnimId = null;
      }
    };
    deckAnimId = requestAnimationFrame(step);
  }

  function stopCardDeckAutoPlay() {
    if (deckAnimId) {
      cancelAnimationFrame(deckAnimId);
      deckAnimId = null;
    }
    if (deckResumeTimer) {
      clearTimeout(deckResumeTimer);
      deckResumeTimer = null;
    }
  }

  /* ------------------------------------------------------------------ */
  /* SAYBYME FIREWORKS ENGINE (CANVAS 2D PHYSICS, ADDITIVE BLENDING)    */
  /* ------------------------------------------------------------------ */
  const TAU = Math.PI * 2;
  const MAX_PARTICLES = 160;
  const TRAIL = 3;
  const GOLD = "#FFD9A0";
  const CREAM = "#FFE9C7";

  const DEFAULT_PALETTE = [
    "#FF4D6D",
    "#FF758F",
    "#FF8FA3",
    "#FFB3C1",
    "#FFD6A5",
    "#FFE5EC",
    "#C9A7FF",
  ];

  const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const makeParticle = () => ({
    x: 0, y: 0, vx: 0, vy: 0, age: 0, life: 1, size: 2, color: "#fff",
    drag: 1.8, gravity: 0, flicker: false, seed: 0, trail: 0, crackle: false,
    tx: new Array(TRAIL).fill(0), ty: new Array(TRAIL).fill(0),
  });

  // Pure mathematical heart equation (precise, symmetric, romantic)
  const heartOutline = (t) => {
    const hx = 16 * Math.sin(t) ** 3;
    const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return [hx / 17, (hy - 2.5) / 17];
  };
  const circleOutline = (t) => [Math.cos(t), Math.sin(t)];
  const starOutline = (t) => {
    const seg = TAU / 10;
    const idx = Math.floor((t % TAU) / seg);
    const a = ((t % TAU) % seg) / seg;
    const r = idx % 2 === 0 ? 1 - 0.58 * a : 0.42 + 0.58 * a;
    return [Math.cos(t - Math.PI / 2) * r, Math.sin(t - Math.PI / 2) * r];
  };

  class FireworksEngine {
    constructor(canvas, palette = DEFAULT_PALETTE) {
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas 2D not supported");
      this.canvas = canvas;
      this.palette = palette;
      this.ctx = ctx;
      this.w = 0;
      this.h = 0;
      this.dpr = 1;
      this.scale = 1;

      this.live = [];
      this.pool = [];
      this.rockets = [];
      this.flashes = [];
      this.rings = [];
      this.timeline = [];
      this.sprites = new Map();

      this.time = 0;
      this.last = 0;
      this.raf = 0;
      this.running = false;
      this.auto = false;
      this.nextAuto = 0;
    }

    resize() {
      const r = this.canvas.getBoundingClientRect();
      this.w = Math.max(1, Math.round(r.width));
      this.h = Math.max(1, Math.round(r.height));
      // Fixed DPR 1.0 for instant 60 FPS on mobile and high-density retina displays
      this.dpr = 1;
      this.canvas.width = this.w;
      this.canvas.height = this.h;
      this.scale = clamp(Math.min(this.w, this.h * 0.55) / 320, 0.75, 1.25);
    }

    start() {
      if (this.running) return;
      this.running = true;
      this.last = performance.now();
      const loop = (now) => {
        if (!this.running) return;
        const dt = Math.min((now - this.last) / 1000, 0.05);
        this.last = now;
        this.step(dt);
        this.draw();
        this.raf = requestAnimationFrame(loop);
      };
      this.raf = requestAnimationFrame(loop);
    }

    stop() {
      this.running = false;
      cancelAnimationFrame(this.raf);
    }

    destroy() {
      this.stop();
      this.live = [];
      this.pool = [];
      this.rockets = [];
      this.flashes = [];
      this.rings = [];
      this.timeline = [];
      this.sprites.clear();
    }

    schedule(delaySec, fn) {
      this.timeline.push({ t: this.time + delaySec, fn });
    }

    setAuto(on) {
      this.auto = on;
      this.nextAuto = this.time + 0.6;
    }

    launch(o = {}) {
      if (this.w === 0) return;
      const tx = o.x !== undefined ? o.x : rand(this.w * 0.22, this.w * 0.78);
      const ty = o.y !== undefined ? o.y : rand(this.h * 0.16, this.h * 0.42);
      const x0 = clamp(tx + rand(-0.08, 0.08) * this.w, 0, this.w);
      const y0 = this.h + 8;
      // Faster, snappier rocket flight
      const dur = rand(0.55, 0.8);
      const vy = (-2 * (y0 - ty)) / dur;
      this.rockets.push({
        x0, y0, vx: (tx - x0) / dur, vy, g: -vy / dur, dur,
        age: 0, px: x0, py: y0, acc: 0,
        kind: o.kind || this.randomKind(), big: !!o.big,
      });
    }

    playShow() {
      // Minimal, graceful choreography: each burst has breathing room
      const script = [
        [0.2, "heart", 0.5, 0.28],
        [1.5, "double-heart", 0.5, 0.32],
        [3.0, "heart", 0.3, 0.26],
        [3.3, "heart", 0.7, 0.26],
        [4.8, "star", 0.5, 0.25],
      ];
      script.forEach(([at, kind, fx, fy]) =>
        this.schedule(at, () => this.launch({ kind, x: this.w * fx, y: this.h * fy }))
      );
      this.schedule(5.8, () => this.setAuto(true));
    }

    snapshot() {
      if (this.w === 0) this.resize();
      [
        [0.5, 0.28, "heart"],
        [0.28, 0.34, "double-heart"],
        [0.72, 0.34, "star"],
      ].forEach(([fx, fy, kind]) =>
        this.explode(kind, this.w * fx, this.h * fy, false)
      );
      for (let i = 0; i < 35; i++) this.step(1 / 60);
      this.draw();
    }

    randomKind() {
      const r = Math.random();
      if (r < 0.45) return "heart";
      if (r < 0.75) return "double-heart";
      if (r < 0.9) return "star";
      return "ring";
    }

    spawn(o) {
      if (this.live.length >= MAX_PARTICLES) return;
      const p = this.pool.pop() || makeParticle();
      p.x = o.x; p.y = o.y; p.vx = o.vx; p.vy = o.vy;
      p.life = o.life; p.size = o.size; p.color = o.color;
      p.drag = o.drag !== undefined ? o.drag : 2.2;
      p.gravity = o.gravity !== undefined ? o.gravity : 0;
      p.flicker = !!o.flicker;
      p.crackle = !!o.crackle;
      p.trail = o.trail || 0;
      p.age = 0;
      p.seed = Math.random() * TAU;
      if (p.trail > 0) {
        for (let k = 0; k < TRAIL; k++) { p.tx[k] = o.x; p.ty[k] = o.y; }
      }
      this.live.push(p);
    }

    // Precision shape emitter: zero jitter so geometry is razor-sharp
    shape(x, y, outline, n, radius, o) {
      const S = this.scale;
      const lambda = o.lambda !== undefined ? o.lambda : 2.3;
      for (let i = 0; i < n; i++) {
        const [ux, uy] = outline((i / n) * TAU);
        this.spawn({
          x, y,
          vx: ux * radius * lambda,
          vy: uy * radius * lambda,
          life: rand(1.3, 1.8),
          size: (o.size !== undefined ? o.size : 2.3) * S,
          color: typeof o.color === "function" ? o.color() : o.color,
          drag: lambda,
          gravity: (o.gravity !== undefined ? o.gravity : 45) * S,
          trail: o.trail, flicker: o.flicker, crackle: o.crackle,
        });
      }
    }

    explode(kind, x, y, big) {
      const S = this.scale * (big ? 1.25 : 1);
      const c1 = pick(this.palette);
      const c2 = pick(this.palette.filter((c) => c !== c1)) || c1;

      this.flashes.push({ x, y, r: 80 * S, age: 0, life: 0.35, color: c1 });
      this.rings.push({ x, y, max: 95 * S, age: 0, life: 0.45, color: c1 });

      switch (kind) {
        case "heart":
          // 34 precision perimeter particles forming a clean, razor-sharp heart contour
          this.shape(x, y, heartOutline, 34, 88 * S, { color: c1, life: [1.3, 1.7], size: 2.3 });
          // 1 bright twinkling center spark
          this.spawn({
            x, y, vx: 0, vy: -5 * S, life: 0.7, size: 2.2 * S, color: "#FFFFFF", flicker: true,
          });
          break;
        case "double-heart":
          // Outer heart (32 sparks) + Inner concentric heart (20 sparks)
          this.shape(x, y, heartOutline, 32, 92 * S, { color: c1, life: [1.3, 1.7], size: 2.3 });
          this.shape(x, y, heartOutline, 20, 52 * S, { color: c2, life: [1.1, 1.5], size: 2.0 });
          break;
        case "star":
          this.shape(x, y, starOutline, 30, 95 * S, { color: c1, lambda: 2.2, life: [1.2, 1.6], size: 2.2 });
          break;
        case "ring":
          this.shape(x, y, circleOutline, 28, 90 * S, { color: c1, lambda: 2.1, life: [1.2, 1.6], size: 2.2 });
          break;
        case "peony":
          this.shape(x, y, circleOutline, 36, 92 * S, {
            color: () => (Math.random() < 0.75 ? c1 : "#FFFFFF"),
            lambda: 1.9, life: [1.2, 1.7], gravity: 45, size: 2.0,
          });
          break;
        case "willow":
          this.shape(x, y, circleOutline, 22, 90 * S, {
            color: () => GOLD,
            lambda: 1.1, life: [2.0, 2.6], gravity: 65, trail: TRAIL, size: 2.0,
          });
          break;
        case "crackle":
          this.shape(x, y, circleOutline, 24, 88 * S, {
            color: () => GOLD,
            lambda: 1.8, life: [1.0, 1.4], size: 1.8, crackle: true,
          });
          break;
      }
    }

    step(dt) {
      const S = this.scale;
      this.time += dt;

      // timeline
      if (this.timeline.length) {
        const due = this.timeline.filter((e) => e.t <= this.time).sort((a, b) => a.t - b.t);
        if (due.length) {
          this.timeline = this.timeline.filter((e) => e.t > this.time);
          due.forEach((e) => e.fn());
        }
      }

      // auto show
      if (this.auto && this.time >= this.nextAuto) {
        this.launch({ kind: Math.random() < 0.65 ? "heart" : "double-heart" });
        this.nextAuto = this.time + rand(1.8, 2.8);
      }

      // rockets
      for (let i = this.rockets.length - 1; i >= 0; i--) {
        const r = this.rockets[i];
        r.age += dt;
        const t = Math.min(r.age, r.dur);
        r.px = r.x0 + r.vx * t;
        r.py = r.y0 + r.vy * t + 0.5 * r.g * t * t;
        // Minimal rocket spark trail: 10 sparks/sec
        r.acc += dt * 10;
        while (r.acc >= 1) {
          r.acc -= 1;
          this.spawn({
            x: r.px, y: r.py,
            vx: rand(-8, 8) * S, vy: rand(5, 25) * S,
            life: rand(0.2, 0.4), size: 1.3 * S, color: GOLD,
            drag: 1.5, gravity: 40 * S, flicker: true,
          });
        }
        if (r.age >= r.dur) {
          this.rockets.splice(i, 1);
          this.explode(r.kind, r.px, r.py, r.big);
        }
      }

      // particles
      for (let i = this.live.length - 1; i >= 0; i--) {
        const p = this.live[i];
        const k = Math.exp(-p.drag * dt);
        p.vx *= k;
        p.vy = p.vy * k + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.age += dt;
        if (p.trail > 0) {
          for (let j = p.trail - 1; j > 0; j--) { p.tx[j] = p.tx[j - 1]; p.ty[j] = p.ty[j - 1]; }
          p.tx[0] = p.x; p.ty[0] = p.y;
        }
        if (p.age >= p.life) {
          if (p.crackle) {
            this.spawn({
              x: p.x, y: p.y, vx: rand(-25, 25) * S, vy: rand(-25, 25) * S,
              life: rand(0.15, 0.3), size: 1.2 * S,
              color: "#FFFFFF",
              drag: 3, gravity: 30 * S, flicker: true,
            });
          }
          this.live[i] = this.live[this.live.length - 1];
          this.live.pop();
          this.pool.push(p);
        }
      }

      // flashes & rings
      for (let i = this.flashes.length - 1; i >= 0; i--) {
        this.flashes[i].age += dt;
        if (this.flashes[i].age >= this.flashes[i].life) this.flashes.splice(i, 1);
      }
      for (let i = this.rings.length - 1; i >= 0; i--) {
        this.rings[i].age += dt;
        if (this.rings[i].age >= this.rings[i].life) this.rings.splice(i, 1);
      }
    }

    // Pre-rendered 20x20 crisp glow sprite (extremely lightweight on mobile GPUs)
    sprite(color) {
      let s = this.sprites.get(color);
      if (s) return s;
      s = document.createElement("canvas");
      s.width = s.height = 20;
      const g = s.getContext("2d");
      if (!g) return s;
      const n = parseInt(color.slice(1), 16);
      const rgb = `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
      const grad = g.createRadialGradient(10, 10, 0, 10, 10, 10);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.25, `rgba(${rgb},0.95)`);
      grad.addColorStop(0.6, `rgba(${rgb},0.25)`);
      grad.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grad;
      g.fillRect(0, 0, 20, 20);
      this.sprites.set(color, s);
      return s;
    }

    draw() {
      const { ctx, w, h } = this;
      const S = this.scale;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      // shock rings
      for (const g of this.rings) {
        const t = g.age / g.life;
        ctx.globalAlpha = Math.max(0, (1 - t) * 0.35);
        ctx.strokeStyle = g.color;
        ctx.lineWidth = 1.2 * S;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.max * (1 - (1 - t) ** 3), 0, TAU);
        ctx.stroke();
      }

      // burst flashes (light the sky)
      for (const f of this.flashes) {
        const t = f.age / f.life;
        const r = f.r * (0.6 + 0.4 * t);
        ctx.globalAlpha = Math.max(0, (1 - t) ** 2 * 0.4);
        ctx.drawImage(this.sprite(f.color), f.x - r, f.y - r, r * 2, r * 2);
      }

      // rockets
      for (const r of this.rockets) {
        const t = Math.min(r.age, r.dur);
        const vy = r.vy + r.g * t;
        ctx.globalAlpha = 0.65;
        ctx.strokeStyle = GOLD;
        ctx.lineWidth = 1.6 * S;
        ctx.beginPath();
        ctx.moveTo(r.px, r.py);
        ctx.lineTo(r.px - r.vx * 0.03, r.py - vy * 0.03);
        ctx.stroke();
        ctx.globalAlpha = 1;
        const d = 10 * S;
        ctx.drawImage(this.sprite("#FFE9C7"), r.px - d / 2, r.py - d / 2, d, d);
      }

      // Pass 1: Batched willow trails
      for (let i = 0; i < this.live.length; i++) {
        const p = this.live[i];
        if (p.trail > 1) {
          const lf = 1 - p.age / p.life;
          if (lf <= 0.01) continue;
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = lf * 0.5;
          ctx.lineWidth = Math.max(0.6, p.size * 0.65);
          ctx.beginPath();
          ctx.moveTo(p.tx[0], p.ty[0]);
          for (let k = 1; k < p.trail; k++) {
            ctx.lineTo(p.tx[k], p.ty[k]);
          }
          ctx.stroke();
        }
      }

      // Pass 2: Precision glowing particle sprites
      for (let i = 0; i < this.live.length; i++) {
        const p = this.live[i];
        const lf = 1 - p.age / p.life;
        if (lf <= 0.01) continue;

        let a = lf;
        if (p.flicker) {
          a *= 0.55 + 0.45 * Math.sin(p.age * 38 + p.seed);
        }
        if (a <= 0.02) continue;

        ctx.globalAlpha = Math.min(1, a);
        const d = p.size * 3.8 * (0.6 + 0.4 * lf);
        ctx.drawImage(this.sprite(p.color), p.x - d / 2, p.y - d / 2, d, d);
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }
  }

  function initFireworksStars() {
    if (!peSkyStars || peSkyStars.children.length > 0) return;
    const STARS = Array.from({ length: 26 }, (_, i) => ({
      l: `${(i * 37 + 11) % 97}%`,
      t: `${(i * 23 + 7) % 52}%`,
      d: `${((i * 0.37) % 2.4).toFixed(2)}s`,
      s: i % 5 === 0 ? 12 : 8,
    }));
    peSkyStars.innerHTML = STARS.map(
      (s) => `<span class="sbm-twinkle" style="left: ${s.l}; top: ${s.t}; animation-delay: ${s.d}; font-size: ${s.s}px;" aria-hidden="true">✦</span>`
    ).join("");
  }

  function showFireworksCelebration() {
    stopCardDeckAutoPlay();
    hideAllExperienceStages();
    playFireworksAudio();
    if (!peCelebFireworks || !peFireworksCanvas) return;

    initFireworksStars();
    peCelebFireworks.style.display = "block";

    const recipient = sessionStorage.getItem("saybyme_recipient") || "Special One";
    const sender = sessionStorage.getItem("saybyme_sender") || "Someone Special";
    if (peFireworksHeading) {
      peFireworksHeading.textContent = `${recipient || "They"} said YES! 💕`;
    }
    if (peFireworksMsg) {
      peFireworksMsg.textContent = `You made ${sender}'s whole world brighter. Thank you for saying yes! 💗`;
    }

    if (peFireworksOverlay) {
      peFireworksOverlay.classList.remove("is-visible");
    }
    if (peFireworksHint) {
      peFireworksHint.style.opacity = "1";
    }

    // Initialize fireworks engine
    if (fireworksEngine) {
      fireworksEngine.destroy();
      fireworksEngine = null;
    }
    fireworksEngine = new FireworksEngine(peFireworksCanvas);
    fireworksEngine.resize();

    if (window.ResizeObserver) {
      if (fireworksRo) fireworksRo.disconnect();
      fireworksRo = new ResizeObserver(() => {
        if (fireworksEngine) fireworksEngine.resize();
      });
      fireworksRo.observe(peFireworksCanvas);
    }

    if (!fireworksVisHandler) {
      fireworksVisHandler = () => {
        if (!fireworksEngine) return;
        if (document.hidden) fireworksEngine.stop();
        else fireworksEngine.start();
      };
      document.addEventListener("visibilitychange", fireworksVisHandler);
    }

    // Tap the sky to launch hearts
    let lastTap = 0;
    peFireworksCanvas.onpointerdown = (e) => {
      const now = performance.now();
      if (now - lastTap < 140) return;
      lastTap = now;
      if (!fireworksEngine) return;
      const r = peFireworksCanvas.getBoundingClientRect();
      fireworksEngine.launch({
        x: e.clientX - r.left,
        y: Math.min(e.clientY - r.top, r.height * 0.62),
        kind: Math.random() < 0.55 ? "heart" : "double-heart",
      });
      if (peFireworksHint) {
        peFireworksHint.style.opacity = "0";
      }
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      fireworksEngine.snapshot();
      if (peFireworksOverlay) peFireworksOverlay.classList.add("is-visible");
      if (peFireworksHint) peFireworksHint.style.opacity = "0";
    } else {
      fireworksEngine.start();
      fireworksEngine.playShow();
      fireworksMsgTimer = setTimeout(() => {
        if (peFireworksOverlay) peFireworksOverlay.classList.add("is-visible");
      }, 3400);
      fireworksHintTimer = setTimeout(() => {
        if (peFireworksHint) peFireworksHint.style.opacity = "0";
      }, 9000);
    }
  }

  function showStep7() {
    step1.style.display = "none";
    step2.style.display = "none";
    step3.style.display = "none";
    step4.style.display = "none";
    step5.style.display = "none";
    step7.style.display = "flex";
    updateBear("none");
    renderBackgroundHearts(HEARTS_STEP5);

    const from = readDraftField("saybyme_sender", "");
    const to = readDraftField("saybyme_recipient", "");
    if (!window.location.pathname.startsWith("/preview") && !window.__SAYBYME_RECIPIENT_MODE__) {
      const query = `?name=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&step=7`;
      window.history.replaceState(null, "", `${window.location.pathname}${query}`);
    }

    startProposalExperience();
  }

  let isWelcomeOpening = false;
  let welcomeOpenTimer = null;

  function handleOpenEnvelope() {
    if (isWelcomeOpening) return;
    isWelcomeOpening = true;
    playBgm();
    peWelEnvelope.classList.add("is-open");
    peWelEnvelopeWrap.classList.remove("sbm-bob");
    peTapHint.style.opacity = "0";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (welcomeOpenTimer) clearTimeout(welcomeOpenTimer);
    // Skips the middle screen and gently reveals the letter directly as the envelope opens
    welcomeOpenTimer = setTimeout(() => {
      isWelcomeOpening = false;
      showExperienceLetter();
    }, reduce ? 250 : 1600);
  }

  // Hook up Experience Stage Transitions
  peWelSealBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    handleOpenEnvelope();
  });
  peWelEnvelope.addEventListener("click", handleOpenEnvelope);

  // Letter tap to finish typing
  if (peLetterSkipBtn) {
    peLetterSkipBtn.addEventListener("click", () => {
      if (letterTypingInstance) letterTypingInstance.skip();
    });
  }
  peLetterCard.addEventListener("click", () => {
    if (letterTypingInstance) letterTypingInstance.skip();
  });

  peLetterContinueBtn.addEventListener("click", showExperienceQuestion);

  // Question stage interactions (TeddyBear mood & POPS burst)
  peYesBtn.addEventListener("pointerenter", () => {
    if (!peCelebrating && peChoice !== "yes") {
      renderQuestionBear("happy");
    }
  });
  peYesBtn.addEventListener("pointerleave", () => {
    if (!peCelebrating && peChoice !== "yes") {
      renderQuestionBear(peChoice === "thinking" ? "sad" : "idle");
    }
  });
  peYesBtn.addEventListener("focus", () => {
    if (!peCelebrating && peChoice !== "yes") {
      renderQuestionBear("happy");
    }
  });
  peYesBtn.addEventListener("blur", () => {
    if (!peCelebrating && peChoice !== "yes") {
      renderQuestionBear(peChoice === "thinking" ? "sad" : "idle");
    }
  });

  peYesBtn.addEventListener("click", () => {
    if (peCelebrating || peChoice === "yes") return;
    peCelebrating = true;
    peChoice = "yes";
    peYesBtn.disabled = true;
    peThinkBtn.disabled = true;
    peThinkingBox.style.display = "none";
    renderQuestionBear("happy");

    if (typeof window.__SAYBYME_ON_ACCEPT__ === "function") {
      try {
        window.__SAYBYME_ON_ACCEPT__();
      } catch (err) {
        console.error("Error executing onAccept hook:", err);
      }
    }

    const POPS = Array.from({ length: 10 }, (_, i) => {
      const a = (i / 10) * Math.PI * 2;
      return {
        dx: Math.round(Math.cos(a) * (62 + (i % 3) * 14)),
        dy: Math.round(Math.sin(a) * (46 + (i % 2) * 18)) - 24,
        emoji: i % 2 ? getHeartSvg(22, "bear-pop-heart") : "✨",
        delay: (i % 5) * 0.05,
      };
    });

    if (peBearPops) {
      peBearPops.innerHTML = POPS.map(
        (p) => `<span class="bear-pop" style="--dx: ${p.dx}px; --dy: ${p.dy}px; animation-delay: ${p.delay}s;" aria-hidden="true">${p.emoji}</span>`
      ).join("");
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => {
      peCelebrating = false;
      playCurrentCelebration();
    }, reduce ? 300 : 1300);
  });

  peThinkBtn.addEventListener("click", () => {
    if (peCelebrating) return;
    peChoice = "thinking";
    renderQuestionBear("sad");
    const sender = sessionStorage.getItem("saybyme_sender") || "Your special one";
    if (peThinkingText) {
      peThinkingText.textContent = `Of course. There’s no rush at all, and no pressure. ${sender} will understand. Come back whenever your heart is ready. 🌷`;
    }
    peThinkingBox.style.display = "block";
  });

  peThinkingDismiss.addEventListener("click", () => {
    peChoice = "none";
    peThinkingBox.style.display = "none";
    renderQuestionBear("idle");
  });

  if (peNextCelebBtn1) {
    peNextCelebBtn1.addEventListener("click", () => {
      currentCelebIdx++;
      playCurrentCelebration();
    });
  }

  if (peNextCelebBtn2) {
    peNextCelebBtn2.addEventListener("click", () => {
      currentCelebIdx++;
      playCurrentCelebration();
    });
  }

  if (btnNextToFireworks) {
    btnNextToFireworks.addEventListener("click", showFireworksCelebration);
  }

  if (peNextCelebBtn3) {
    peNextCelebBtn3.addEventListener("click", () => {
      hideAllExperienceStages();
      if (peStageFinale) {
        peStageFinale.style.display = "flex";
      }
      playBgm();
    });
  }

  if (sbmAudioToggle) {
    sbmAudioToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleAudio();
    });
  }

  if (sbmGlobalAudioBtn) {
    sbmGlobalAudioBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleAudio();
    });
  }

  btnReplayExperience.addEventListener("click", () => {
    startProposalExperience();
    playBgm();
  });

  btnBackToEdit.addEventListener("click", () => {
    showStep5();
  });

  function copyTextWithFallback(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).catch(() => {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        ta.remove();
      });
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    ta.remove();
    return Promise.resolve();
  }

  function showShareModal(shareUrl, recipient) {
    let modal = document.getElementById("sbmShareModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "sbmShareModal";
      document.body.appendChild(modal);
    }

    const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
      "I made something special for you ❤️ Open it here:\n" + shareUrl
    )}`;

    modal.style.cssText = "position: fixed; inset: 0; background: rgba(26, 10, 17, 0.55); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); display: flex; align-items: center; justify-content: center; z-index: 99999; padding: 20px; font-family: 'Quicksand', -apple-system, BlinkMacSystemFont, sans-serif; animation: sbm-fade 0.25s ease;";

    modal.innerHTML = `
      <div style="position: relative; background: #ffffff; border-radius: 26px; padding: 36px 30px 28px; max-width: 420px; width: 100%; box-shadow: 0 30px 70px -15px rgba(114, 28, 47, 0.35), 0 0 0 1px rgba(247, 168, 180, 0.35); text-align: center; box-sizing: border-box; animation: sbm-pop 0.35s cubic-bezier(0.16, 1, 0.3, 1);">
        
        <!-- Top Close Icon Button -->
        <button id="sbmModalXBtn" type="button" aria-label="Close" style="position: absolute; top: 16px; right: 16px; width: 32px; height: 32px; border-radius: 50%; background: #FAF2F4; border: none; color: #8F5564; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 15px; transition: all 0.2s ease;">
          ✕
        </button>

        <!-- Minimal Heart Badge -->
        <div style="width: 52px; height: 52px; margin: 0 auto 16px; border-radius: 50%; background: linear-gradient(145deg, #FFF0F3 0%, #FDE4E9 100%); display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 20px -4px rgba(215, 80, 112, 0.25); border: 1px solid rgba(247, 168, 180, 0.5);">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#D75070" stroke="#D75070" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </div>

        <h3 style="font-family: 'Cormorant Garamond', Georgia, serif; font-size: 26px; font-weight: 700; color: #581827; margin: 0 0 6px 0; letter-spacing: -0.3px;">
          Your Proposal is Live
        </h3>
        <p style="font-size: 13.5px; color: #82606C; margin: 0 0 22px 0; line-height: 1.45; font-weight: 500;">
          Share this private link with <b style="color: #6C192A;">${recipient}</b> to let them experience your surprise.
        </p>

        <!-- Clean Minimal Link Field -->
        <div style="display: flex; align-items: center; justify-content: space-between; background: #FAF5F6; border: 1px solid #F1DEE4; border-radius: 14px; padding: 7px 8px 7px 14px; margin-bottom: 16px; box-sizing: border-box;">
          <span style="font-family: 'Quicksand', sans-serif; font-size: 13px; font-weight: 600; color: #5A2735; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left; padding-right: 10px;">
            ${shareUrl.replace(/^https?:\/\//, '')}
          </span>
          <button id="sbmModalMiniCopyBtn" type="button" style="flex-shrink: 0; background: #ffffff; border: 1px solid #ECCFD7; border-radius: 10px; padding: 6px 13px; font-size: 12px; font-weight: 700; color: #D75070; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; box-shadow: 0 2px 6px rgba(0,0,0,0.03); transition: all 0.15s ease;">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
            <span>Copy</span>
          </button>
        </div>

        <!-- Action CTAs -->
        <div style="display: flex; flex-direction: column; gap: 9px;">
          <button id="sbmModalCopyBtn" type="button" style="width: 100%; background: #D75070; color: #ffffff; border: none; border-radius: 14px; padding: 13px 20px; font-size: 14.5px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; box-shadow: 0 10px 22px -6px rgba(215, 80, 112, 0.45); transition: transform 0.15s ease, background 0.15s ease;">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
            <span>Copy Link</span>
          </button>

          <a href="${whatsappShareUrl}" target="_blank" rel="noopener noreferrer" class="sbmWhatsAppBtn" id="sbmModalWhatsAppBtn">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.12c-.25.7-1.45 1.34-2.01 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.08.13.08.73-.17 1.43z"/></svg>
            <span>Share on WhatsApp</span>
          </a>

          <a href="${shareUrl}" target="_blank" rel="noopener noreferrer" style="width: 100%; box-sizing: border-box; background: transparent; color: #6C1E2F; border: 1.5px solid #F0D4DC; border-radius: 14px; padding: 12px 20px; font-size: 14px; font-weight: 600; text-decoration: none; display: flex; align-items: center; justify-content: center; gap: 7px; transition: all 0.15s ease;">
            <span>Open Preview</span>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
          </a>
        </div>
      </div>
    `;

    modal.style.display = "flex";

    function copyShareLink(btn) {
      copyTextWithFallback(shareUrl);
      const originalHtml = btn.innerHTML;
      btn.innerHTML = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> <span>Copied! 💌</span>`;
      setTimeout(() => {
        btn.innerHTML = originalHtml;
      }, 2200);
    }

    const copyBtn = document.getElementById("sbmModalCopyBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => copyShareLink(copyBtn));
    }

    const miniCopyBtn = document.getElementById("sbmModalMiniCopyBtn");
    if (miniCopyBtn) {
      miniCopyBtn.addEventListener("click", () => copyShareLink(miniCopyBtn));
    }

    const xBtn = document.getElementById("sbmModalXBtn");
    if (xBtn) {
      xBtn.addEventListener("click", () => {
        modal.style.display = "none";
      });
    }

    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    });
  }

  function renderUnlockedState(shareUrl, recipient) {
    const unlockCard = document.querySelector(".step7UnlockCard");
    if (!unlockCard) return;

    const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
      "I made something special for you ❤️ Open it here:\n" + shareUrl
    )}`;

    unlockCard.innerHTML = `
      <div style="text-align: center; padding: 10px 4px 6px;">
        <div style="width: 44px; height: 44px; margin: 0 auto 12px; border-radius: 50%; background: #FFF0F3; display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 16px -4px rgba(215, 80, 112, 0.25); border: 1px solid rgba(247, 168, 180, 0.45);">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="#D75070" stroke="#D75070" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </div>
        <h3 style="font-family: 'Cormorant Garamond', Georgia, serif; font-size: 23px; font-weight: 700; color: #581827; margin: 0 0 4px 0;">
          Proposal Link Unlocked ✨
        </h3>
        <p style="font-size: 13px; color: #82606C; margin: 0 0 16px 0; font-weight: 500;">
          Ready to share with <b style="color: #6C192A;">${recipient}</b>
        </p>

        <div style="display: flex; align-items: center; justify-content: space-between; background: #ffffff; border: 1px solid #F1DEE4; border-radius: 12px; padding: 6px 8px 6px 12px; margin-bottom: 14px; box-sizing: border-box;">
          <span style="font-family: 'Quicksand', sans-serif; font-size: 12.5px; font-weight: 600; color: #5A2735; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left; padding-right: 8px;">
            ${shareUrl.replace(/^https?:\/\//, '')}
          </span>
          <button id="cardInlineCopyBtn" type="button" style="flex-shrink: 0; background: #FAF2F4; border: 1px solid #ECCFD7; border-radius: 8px; padding: 5px 11px; font-size: 11.5px; font-weight: 700; color: #D75070; cursor: pointer;">
            Copy
          </button>
        </div>

        <div style="display: flex; flex-direction: column; gap: 8px;">
          <div style="display: flex; gap: 8px;">
            <button id="cardCopyBtn" type="button" style="flex: 1; background: #D75070; color: #ffffff; border: none; border-radius: 12px; padding: 11px 14px; font-size: 13.5px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; box-shadow: 0 8px 18px -4px rgba(215, 80, 112, 0.4);">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
              <span>Copy Link</span>
            </button>
            <a href="${shareUrl}" target="_blank" rel="noopener noreferrer" style="flex: 1; box-sizing: border-box; background: #ffffff; color: #6C1E2F; border: 1.5px solid #F0D4DC; border-radius: 12px; padding: 11px 14px; font-size: 13.5px; font-weight: 600; text-decoration: none; display: flex; align-items: center; justify-content: center; gap: 6px;">
              <span>Open Preview</span>
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            </a>
          </div>
          <a href="${whatsappShareUrl}" target="_blank" rel="noopener noreferrer" class="sbmWhatsAppBtn" id="cardWhatsAppBtn" style="padding: 11px 16px; border-radius: 12px; font-size: 13.5px;">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.12c-.25.7-1.45 1.34-2.01 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.08.13.08.73-.17 1.43z"/></svg>
            <span>Share on WhatsApp</span>
          </a>
        </div>
      </div>
    `;

    function copyCardLink(btn) {
      copyTextWithFallback(shareUrl);
      const originalText = btn.innerHTML;
      btn.innerHTML = `<span>Copied! 💌</span>`;
      setTimeout(() => {
        btn.innerHTML = originalText;
      }, 2200);
    }

    const cCopyBtn = document.getElementById("cardCopyBtn");
    if (cCopyBtn) cCopyBtn.addEventListener("click", () => copyCardLink(cCopyBtn));
    const cInlineBtn = document.getElementById("cardInlineCopyBtn");
    if (cInlineBtn) cInlineBtn.addEventListener("click", () => copyCardLink(cInlineBtn));
  }

  // Helper to dynamically load Razorpay checkout script if not present
  function ensureRazorpayScript() {
    return new Promise((resolve) => {
      if (typeof window.Razorpay !== "undefined") {
        return resolve(true);
      }
      const existing = document.querySelector('script[src*="checkout.razorpay.com"]');
      if (existing) {
        existing.addEventListener("load", () => resolve(true));
        existing.addEventListener("error", () => resolve(false));
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.head.appendChild(script);
    });
  }

  // Show reassuring UPI guidance inside Instagram's in-app browser
  const igHintEl = document.getElementById("sbmIgCheckoutHint");
  if (igHintEl && /\bInstagram\b|\bFBAN\b|\bFBAV\b/i.test(navigator.userAgent || "")) {
    igHintEl.style.display = "block";
  }

  btnGenerateLink.addEventListener("click", async () => {
    const sender = readDraftField("saybyme_sender", "Someone Special");
    const recipient = readDraftField("saybyme_recipient", "Special One");
    const question = readDraftField("saybyme_question", "Will you be mine?");
    const message = readDraftField("saybyme_message", DEFAULT_MESSAGE);
    const rawCelebs = readDraftField("saybyme_celebrations", "");
    const celebrations = rawCelebs ? JSON.parse(rawCelebs) : ["memories", "fireworks"];

    // Explicitly fire Meta Pixel InitiateCheckout on Pay/Unlock button click (no PII transmitted)
    const currentPrice = 99;
    if (typeof window.fbq === "function") {
      window.fbq("track", "InitiateCheckout", {
        content_name: "Romantic Proposal Card",
        value: currentPrice,
        currency: "INR",
        num_items: 1,
      });
    }

    const origText = btnGenerateLink.innerHTML;
    btnGenerateLink.innerHTML = "<span>Securing payment... 🔒</span>";
    btnGenerateLink.disabled = true;

    // Load Razorpay script
    await ensureRazorpayScript();

    // 1. Create Razorpay order via our backend endpoint (server enforces ₹99)
    let orderData = null;
    try {
      const orderRes = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: 9900, // ₹99 (80% OFF Offer, Original ₹499)
          sender: sender,
          recipient: recipient,
        }),
      });
      if (orderRes.ok) {
        orderData = await orderRes.json();
      }
    } catch (e) {
      console.warn("Could not reach /api/razorpay/create-order, using fallback client checkout:", e);
    }

    const keyId = (orderData && orderData.keyId) || "rzp_live_U40IbdT5uMc3ZW";

    // 2. Configure Razorpay Checkout with Native UPI Intent for Instagram In-App Browser
    const options = {
      key: keyId,
      amount: (orderData && orderData.amount) || 9900, // ₹99 = 9900 paise
      currency: "INR",
      name: "SayByMe",
      description: "Unlock Private Proposal Link (₹99 • 80% OFF Offer)",
      image: "/images/logo.png",
      order_id: orderData ? orderData.orderId : undefined,
      prefill: {
        name: sender,
      },
      config: {
        display: {
          blocks: {
            upi: {
              name: "Pay with UPI Apps (GPay, PhonePe, Paytm)",
              instruments: [
                {
                  method: "upi",
                  flows: ["intent", "qr", "collect"],
                },
              ],
            },
            other: {
              name: "Cards, Netbanking & Wallets",
              instruments: [
                { method: "card" },
                { method: "netbanking" },
                { method: "wallet" },
              ],
            },
          },
          sequence: ["block.upi", "block.other"],
          preferences: {
            show_default_blocks: true,
          },
        },
      },
      retry: {
        enabled: true,
        max_count: 4,
      },
      remember_customer: false,
      timeout: 300,
      theme: {
        color: "#D75070",
      },
      handler: async function (response) {
        // Payment Succeeded! Verify server-side before unlocking or firing Purchase
        btnGenerateLink.innerHTML = "<span>Verifying payment... 🔒</span>";

        if (!response || !response.razorpay_payment_id) {
          alert("Payment could not be verified. Please contact support.");
          btnGenerateLink.innerHTML = origText;
          btnGenerateLink.disabled = false;
          return;
        }

        // Server-side signature verification
        let isVerified = !orderData;
        if (orderData && response.razorpay_signature) {
          try {
            const vRes = await fetch("/api/razorpay/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const vData = await vRes.json();
            if (!vRes.ok || !vData.verified) {
              alert(
                "Payment verification failed. If your account was debited, please contact support@saybyme.com with Payment ID: " +
                  response.razorpay_payment_id
              );
              btnGenerateLink.innerHTML = origText;
              btnGenerateLink.disabled = false;
              return;
            }
            isVerified = true;
          } catch (verErr) {
            console.error("Verification error:", verErr);
            alert(
              "Could not verify payment with server. If your account was debited, please contact support@saybyme.com with Payment ID: " +
                response.razorpay_payment_id
            );
            btnGenerateLink.innerHTML = origText;
            btnGenerateLink.disabled = false;
            return;
          }
        }

        if (!isVerified) {
          btnGenerateLink.innerHTML = origText;
          btnGenerateLink.disabled = false;
          return;
        }

        btnGenerateLink.innerHTML = "<span>Generating your private link... ✨</span>";

        async function saveProposalWithRetry() {
          const payload = JSON.stringify({
            path: "proposals:createProposal",
            args: {
              senderName: sender,
              recipientName: recipient,
              question: question,
              message: message,
              celebrations: celebrations,
            },
            format: "json",
          });
          for (let attempt = 0; attempt < 2; attempt++) {
            try {
              const res = await fetch("https://brazen-stoat-999.ap-southeast-2.convex.cloud/api/mutation", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: payload,
              });
              const data = await res.json();
              if (res.ok && data && data.status === "success" && data.value && data.value.slug) {
                return data.value.slug;
              }
            } catch (e) {
              console.warn("Convex save attempt " + (attempt + 1) + " failed:", e);
            }
            if (attempt === 0) {
              await new Promise((r) => setTimeout(r, 350));
            }
          }
          return null;
        }

        function buildHashFallback() {
          try {
            const compact = JSON.stringify({ s: sender, r: recipient, q: question, m: message, c: celebrations });
            const b64 = btoa(unescape(encodeURIComponent(compact))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
            return "#d=" + b64;
          } catch (e) {
            return "";
          }
        }

        // Save to Convex backend (with automatic retry and client hash fallback so link NEVER breaks)
        try {
          const slug = await saveProposalWithRetry();
          const shareUrl = slug
            ? `${window.location.origin}/preview/${slug}`
            : `${window.location.origin}/preview/sbm_${Math.random().toString(36).substring(2, 9)}${buildHashFallback()}`;

          showShareModal(shareUrl, recipient);
          renderUnlockedState(shareUrl, recipient);

          // Explicitly fire Meta Pixel Purchase ONLY after verified payment & confirmation screen render
          const paymentId = String(response.razorpay_payment_id || "");
          const paidAmount = orderData && orderData.amount ? Number(orderData.amount) / 100 : 99;
          if (paymentId && !paymentId.startsWith("test_bypass_")) {
            const purchaseDedupeKey = `saybyme_purchase_tracked_${paymentId}`;
            let alreadyTracked = false;
            try {
              alreadyTracked = sessionStorage.getItem(purchaseDedupeKey) === "1";
              if (!alreadyTracked) sessionStorage.setItem(purchaseDedupeKey, "1");
            } catch (e) {}
            if (!alreadyTracked && typeof window.fbq === "function") {
              window.fbq("track", "Purchase", {
                content_name: "Romantic Proposal Card",
                value: paidAmount,
                currency: "INR",
                order_id: paymentId,
              });
            }
          }
        } catch (err) {
          console.error("Convex error:", err);
          const fallbackSlug = "sbm_" + Math.random().toString(36).substring(2, 9);
          const shareUrl = `${window.location.origin}/preview/${fallbackSlug}${buildHashFallback()}`;
          showShareModal(shareUrl, recipient);
          renderUnlockedState(shareUrl, recipient);

          // Explicitly fire Meta Pixel Purchase ONLY after verified payment & confirmation screen render
          const paymentId = String(response.razorpay_payment_id || "");
          const paidAmount = orderData && orderData.amount ? Number(orderData.amount) / 100 : 99;
          if (paymentId && !paymentId.startsWith("test_bypass_")) {
            const purchaseDedupeKey = `saybyme_purchase_tracked_${paymentId}`;
            let alreadyTracked = false;
            try {
              alreadyTracked = sessionStorage.getItem(purchaseDedupeKey) === "1";
              if (!alreadyTracked) sessionStorage.setItem(purchaseDedupeKey, "1");
            } catch (e) {}
            if (!alreadyTracked && typeof window.fbq === "function") {
              window.fbq("track", "Purchase", {
                content_name: "Romantic Proposal Card",
                value: paidAmount,
                currency: "INR",
                order_id: paymentId,
              });
            }
          }
        } finally {
          btnGenerateLink.innerHTML = origText;
          btnGenerateLink.disabled = false;
        }
      },
      modal: {
        ondismiss: function () {
          btnGenerateLink.innerHTML = origText;
          btnGenerateLink.disabled = false;
        },
      },
    };

    if (typeof window.Razorpay === "function") {
      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function (resp) {
        alert("Payment was not completed. Please try again to unlock your proposal link.");
        btnGenerateLink.innerHTML = origText;
        btnGenerateLink.disabled = false;
      });
      rzp.open();
    } else {
      alert("Unable to open Razorpay payment gateway. Please check your internet connection.");
      btnGenerateLink.innerHTML = origText;
      btnGenerateLink.disabled = false;
    }
  });

  // Step 4: 4 Suggestions Logic (Click + to add to letter, - to remove)
  function syncSuggestionCards() {
    const list = document.getElementById("suggestionList");
    if (!list) return;
    const currentVal = letterTextarea.value;
    const cards = list.querySelectorAll(".suggestionCard");
    cards.forEach((card) => {
      const idx = parseInt(card.getAttribute("data-index"), 10);
      const msg = LETTER_SUGGESTIONS[idx];
      const isPresent = Boolean(msg && currentVal.includes(msg.trim()));
      card.classList.toggle("active", isPresent);
      card.classList.toggle("added", isPresent);
      const btn = card.querySelector(".sugBtn");
      if (btn) {
        btn.textContent = isPresent ? "−" : "+";
        btn.setAttribute("aria-label", isPresent ? "Remove from letter" : "Add to letter");
        btn.title = isPresent ? "Remove from letter" : "Add to letter";
      }
    });
  }

  function toggleSuggestion(idx) {
    const chosenText = LETTER_SUGGESTIONS[idx];
    if (!chosenText) return;

    let currentVal = letterTextarea.value;
    const msg = chosenText.trim();
    const isAlreadyAdded = currentVal.includes(msg);

    if (isAlreadyAdded) {
      // Remove this sentence from the letter
      if (currentVal.includes("\n\n" + msg)) {
        currentVal = currentVal.replace("\n\n" + msg, "");
      } else if (currentVal.includes(msg + "\n\n")) {
        currentVal = currentVal.replace(msg + "\n\n", "");
      } else if (currentVal.includes("\n" + msg)) {
        currentVal = currentVal.replace("\n" + msg, "");
      } else if (currentVal.includes(msg + "\n")) {
        currentVal = currentVal.replace(msg + "\n", "");
      } else {
        currentVal = currentVal.replace(msg, "");
      }
      currentVal = currentVal.trim();
    } else {
      // Add as an entry into the letter
      const trimmed = currentVal.trim();
      if (!trimmed) {
        currentVal = msg;
      } else {
        currentVal = trimmed + "\n\n" + msg;
      }
    }

    letterTextarea.value = currentVal;
    letterBodyDisplay.textContent = currentVal;
    sessionStorage.setItem("saybyme_message", currentVal);
    syncSuggestionCards();
  }

  function attachSuggestionListeners() {
    const list = document.getElementById("suggestionList");
    if (!list) return;
    const cards = list.querySelectorAll(".suggestionCard");
    cards.forEach((card) => {
      const idx = parseInt(card.getAttribute("data-index"), 10);
      const btn = card.querySelector(".sugBtn");
      const handleAction = (e) => {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        toggleSuggestion(idx);
      };
      card.onclick = handleAction;
      if (btn) btn.onclick = handleAction;
      card.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleSuggestion(idx);
        }
      };
    });
  }

  // Initialize listeners for suggestions
  attachSuggestionListeners();

  // Live update of the letter paper as user types
  letterTextarea.addEventListener("input", (e) => {
    const text = e.target.value;
    letterBodyDisplay.textContent = text;
    sessionStorage.setItem("saybyme_message", text.trim());
    syncSuggestionCards();
  });

  // Step 5 celebration cards toggle
  celebrateCards.forEach((card) => {
    card.addEventListener("click", () => {
      const type = card.getAttribute("data-celebrate");
      card.classList.toggle("active");
      if (card.classList.contains("active")) {
        if (!selectedCelebrations.includes(type)) selectedCelebrations.push(type);
      } else {
        selectedCelebrations = selectedCelebrations.filter((t) => t !== type);
      }
    });
  });

  // Step 1: Submit -> Step 2
  if (homeForm) {
    homeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = nameInput ? nameInput.value.trim() : "";
      if (!name) return;

      persistDraftField("saybyme_sender", name);
      // Meta Pixel: StartCustomization (no names or PII transmitted)
      if (window.saybymePixel && typeof window.saybymePixel.trackStartCustomization === "function") {
        window.saybymePixel.trackStartCustomization();
      }
      showStep2(name);
    });
  }

  // Step 2: Back -> Step 1
  if (backToStep1) {
    backToStep1.addEventListener("click", () => {
      showStep1();
    });
  }

  // Step 2: Submit -> Step 3
  if (recipientForm) {
    recipientForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const to = recipientInput ? recipientInput.value.trim() : "";
      if (!to) return;

      persistDraftField("saybyme_recipient", to);
      showStep3();
    });
  }

  // Step 3: Option Card Selection
  optionCards.forEach((card) => {
    card.addEventListener("click", () => {
      optionCards.forEach((c) => {
        c.classList.remove("selected");
        c.setAttribute("aria-checked", "false");
      });
      card.classList.add("selected");
      card.setAttribute("aria-checked", "true");
      selectedQuestion = card.getAttribute("data-question");
    });
  });

  // Step 3: Back -> Step 2
  if (backToStep2) {
    backToStep2.addEventListener("click", () => {
      const from = sessionStorage.getItem("saybyme_sender") || "";
      showStep2(from);
    });
  }

  // Step 3: Submit -> Step 4
  if (questionForm) {
    questionForm.addEventListener("submit", (e) => {
      e.preventDefault();
      persistDraftField("saybyme_question", selectedQuestion);
      showStep4();
    });
  }

  // Step 4: Back -> Step 3
  if (backToStep3) {
    backToStep3.addEventListener("click", () => {
      showStep3();
    });
  }

  // Step 4: Submit -> Step 5
  if (letterForm) {
    letterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const message = (letterTextarea && letterTextarea.value.trim()) || DEFAULT_MESSAGE;
      persistDraftField("saybyme_message", message);
      showStep5();
    });
  }

  // Step 5: Back -> Step 4
  if (backToStep4) {
    backToStep4.addEventListener("click", () => {
      showStep4();
    });
  }

  // Step 5: Submit -> Step 7 (Final Proposal Preview)
  if (step5Form) {
    step5Form.addEventListener("submit", (e) => {
      e.preventDefault();
      persistDraftField("saybyme_celebrations", JSON.stringify(selectedCelebrations));
      showStep7();
    });
  }

  // Initial step setup (evaluated safely after all event handlers are registered)
  try {
    if (window.__SAYBYME_RECIPIENT_MODE__ || window.location.pathname.startsWith("/preview")) {
      document.body.classList.add("recipient-view");
      showStep7();
      if (!alreadyBound) {
        initCardDeck();
      }
      window.initSayByMe = initSayByMe;
      return;
    }

    if (alreadyBound) return;

    const params = new URLSearchParams(window.location.search);
    const initialStep = params.get("step");
    const initialName = params.get("name") || readDraftField("saybyme_sender", "");
    const initialTo = params.get("to") || readDraftField("saybyme_recipient", "");

    // Meta Pixel: ViewContent when landing on the Proposal Card builder
    if (window.saybymePixel && typeof window.saybymePixel.trackViewContent === "function") {
      window.saybymePixel.trackViewContent();
    }

    if (initialStep === "7") {
      if (initialName) sessionStorage.setItem("saybyme_sender", initialName);
      if (initialTo) sessionStorage.setItem("saybyme_recipient", initialTo);
      showStep7();
    } else if (initialStep === "5") {
      if (initialName) sessionStorage.setItem("saybyme_sender", initialName);
      if (initialTo) sessionStorage.setItem("saybyme_recipient", initialTo);
      showStep5();
    } else if (initialStep === "4") {
      if (initialName) sessionStorage.setItem("saybyme_sender", initialName);
      if (initialTo) sessionStorage.setItem("saybyme_recipient", initialTo);
      showStep4();
    } else if (initialStep === "3" || (initialName && initialTo)) {
      if (initialName) sessionStorage.setItem("saybyme_sender", initialName);
      if (initialTo) sessionStorage.setItem("saybyme_recipient", initialTo);
      showStep3();
    } else if (initialName) {
      showStep2(initialName);
    } else {
      showStep1();
    }
  } catch (err) {
    console.error("Error setting initial step, falling back to Step 1:", err);
    showStep1();
  }

  // Initialize Legal Policy Modals
  function initLegalModals() {
    const backdrop = document.getElementById("legalModalBackdrop");
    const closeBtn = document.getElementById("legalModalCloseBtn");
    const title = document.getElementById("legalModalTitle");
    const content = document.getElementById("legalModalContent");

    if (!backdrop || !title || !content) return;

    function openModal(heading, html) {
      title.textContent = heading;
      content.innerHTML = html;
      backdrop.style.display = "flex";
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      backdrop.style.display = "none";
      document.body.style.overflow = "";
    }

    closeBtn?.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.style.display === "flex") closeModal();
    });

    document.getElementById("proposalPrivacyLink")?.addEventListener("click", () => {
      openModal(
        "Privacy Policy",
        "<p><strong>Effective Date:</strong> January 2026</p>" +
        "<p>At <strong>SayByMe</strong>, we understand that love letters, personal messages, and surprises represent deeply personal emotions. We treat your personal data with absolute care and confidentiality.</p>" +
        "<h4 style='margin-top: 12px; color: #d75070;'>1. What Information We Collect</h4>" +
        "<p>We collect only the names, messages, questions, and celebration preferences you enter to construct your personalized experience link. For payments, transactions are processed directly by <strong>Razorpay</strong>; SayByMe never stores raw card or banking credentials.</p>" +
        "<h4 style='margin-top: 12px; color: #d75070;'>2. How Your Data Is Used</h4>" +
        "<p>Your surprise details are used exclusively to render the interactive private proposal page for your recipient. We never sell, rent, or publicly expose your private messages to third parties or advertising networks.</p>" +
        "<h4 style='margin-top: 12px; color: #d75070;'>3. Link Privacy</h4>" +
        "<p>Your private proposal link contains an unpredictable, randomized identifier. Only people with whom you explicitly share the link can view your surprise.</p>" +
        "<p style='margin-top: 16px;'>For any privacy inquiries or data removal requests, contact our privacy team at <a href='mailto:support@saybyme.com' style='color:#d75070;'>support@saybyme.com</a>.</p>"
      );
    });

    document.getElementById("proposalTermsLink")?.addEventListener("click", () => {
      openModal(
        "Terms of Service",
        "<p><strong>Effective Date:</strong> January 2026</p>" +
        "<p>Welcome to <strong>SayByMe</strong>. By using our website and digital services, you agree to these Terms of Service.</p>" +
        "<h4 style='margin-top: 12px; color: #d75070;'>1. Service Description</h4>" +
        "<p>SayByMe provides interactive, customizable digital emotional experiences (including love proposals, anniversary moments, and apologies). Unlocking a permanent private link requires a one-time digital purchase of ₹99 (limited-time offer, original price ₹499).</p>" +
        "<h4 style='margin-top: 12px; color: #d75070;'>2. Acceptable Use</h4>" +
        "<p>You agree to use SayByMe only for lawful, positive, and consensual romantic or celebratory communications. You must not use our service to harass, threaten, impersonate, or infringe upon the rights of any individual.</p>" +
        "<h4 style='margin-top: 12px; color: #d75070;'>3. Digital Product Fulfillment</h4>" +
        "<p>Upon successful payment confirmation via our secure payment gateway, your unique private link is instantly generated and displayed on your screen, ready to copy and share.</p>" +
        "<p style='margin-top: 16px;'>Questions? Reach us anytime at <a href='mailto:support@saybyme.com' style='color:#d75070;'>support@saybyme.com</a>.</p>"
      );
    });

    document.getElementById("proposalRefundLink")?.addEventListener("click", () => {
      openModal(
        "Refund & Cancellation Policy",
        "<p><strong>Effective Date:</strong> January 2026</p>" +
        "<p>We want your special moment to be completely joyful and worry-free.</p>" +
        "<h4 style='margin-top: 12px; color: #d75070;'>1. Digital Delivery & Instant Link Recovery</h4>" +
        "<p>SayByMe digital proposal links are generated immediately upon verified payment. In the rare event of a network glitch where your payment succeeds but your link is not displayed, our system automatically provides link recovery using your transaction details.</p>" +
        "<h4 style='margin-top: 12px; color: #d75070;'>2. 100% Satisfaction & Refund Guarantee</h4>" +
        "<p>If you experience any technical defect or duplicate payment, simply write to us at <a href='mailto:support@saybyme.com' style='color:#d75070;'>support@saybyme.com</a> with your Payment ID. We will issue a full refund to your original payment method within 5–7 business days.</p>"
      );
    });
  }

  initLegalModals();

  // Initialize Card Deck & Audio for entry page
  initCardDeck();
  attemptAutoplayBgm();
  window.initSayByMe = initSayByMe;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSayByMe);
} else {
  initSayByMe();
}





