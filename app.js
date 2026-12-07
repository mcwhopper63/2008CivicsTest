(() => {
  const STORAGE_KEY = "civics2008_progress_v1";
  const AUTOREAD_KEY = "civics2008_autoread_v1";
  const QUESTIONS = window.CIVICS_QUESTIONS || [];
  const TEST_LENGTH = 10;
  const PASS_SCORE = 6;

  // ==================== STATE ====================
  let currentView = "study";
  let progress = loadProgress(); // { [id]: "know" | "learning" }
  let autoRead = loadAutoRead();
  const audioPlayer = new Audio();
  let audioRequestId = 0;
  let activeAudioKey = null; // e.g., "q1" or "a1" while playing
  let activeFilter = "all"; // "all" | "learning" | "know" | "unstudied"
  let deck = []; // array of question objects
  let deckIndex = 0;
  let historyStack = []; // previous question IDs for Previous button
  let isShuffled = false;

  // Test state
  let testQuestions = [];
  let testIndex = 0;
  let testScore = 0;
  let testAnsweredCount = 0;
  let selectedOption = null;
  let missedQuestions = [];

  // ==================== DOM ELEMENTS ====================
  const tabStudy = document.getElementById("tab-study");
  const tabTest = document.getElementById("tab-test");
  const viewStudy = document.getElementById("view-study");
  const viewTest = document.getElementById("view-test");

  // Study DOM
  const countLearning = document.getElementById("count-learning");
  const countKnow = document.getElementById("count-know");
  const countUnstudied = document.getElementById("count-unstudied");
  const filterPills = document.querySelectorAll(".stat-pill");
  const deckStatus = document.getElementById("deck-status");
  const btnShowAll = document.getElementById("btn-show-all");

  const flashcard = document.getElementById("flashcard");
  const emptyDeck = document.getElementById("empty-deck");
  const emptyDeckMsg = document.getElementById("empty-deck-msg");
  const btnEmptyAll = document.getElementById("btn-empty-all");
  const studyActions = document.getElementById("study-actions");

  const cardNum = document.getElementById("card-num");
  const cardNumBack = document.getElementById("card-num-back");
  const cardCat = document.getElementById("card-cat");
  const cardQuestion = document.getElementById("card-question");
  const cardAnswers = document.getElementById("card-answers");
  const cardStatusTag = document.getElementById("card-status-tag");

  const btnLearning = document.getElementById("btn-learning");
  const btnKnow = document.getElementById("btn-know");
  const btnPrev = document.getElementById("btn-prev");
  const btnShuffle = document.getElementById("btn-shuffle");
  const btnReset = document.getElementById("btn-reset");
  const btnSpeakFront = document.getElementById("btn-speak-front");
  const btnSpeakBack = document.getElementById("btn-speak-back");
  const toggleAutoRead = document.getElementById("toggle-autoread");

  // Test DOM
  const testActive = document.getElementById("test-active");
  const testResults = document.getElementById("test-results");
  const testProgress = document.getElementById("test-progress");
  const testScoreEl = document.getElementById("test-score");
  const testProgressBar = document.getElementById("test-progress-bar");
  const testCat = document.getElementById("test-cat");
  const testQuestionEl = document.getElementById("test-question");
  const testOptionsEl = document.getElementById("test-options");
  const testFeedback = document.getElementById("test-feedback");
  const btnSubmitAnswer = document.getElementById("btn-submit-answer");
  const btnNextQuestion = document.getElementById("btn-next-question");
  const btnEndTest = document.getElementById("btn-end-test");

  const resultsBadge = document.getElementById("results-badge");
  const resultsTitle = document.getElementById("results-title");
  const resultsSubtitle = document.getElementById("results-subtitle");
  const missedSection = document.getElementById("missed-section");
  const missedList = document.getElementById("missed-list");
  const btnMarkMissed = document.getElementById("btn-mark-missed");
  const btnRetake = document.getElementById("btn-retake");
  const btnBackStudy = document.getElementById("btn-back-study");

  // ==================== STORAGE ====================
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }

  function loadAutoRead() {
    try {
      return localStorage.getItem(AUTOREAD_KEY) === "true";
    } catch {
      return false;
    }
  }

  function saveAutoRead(val) {
    try {
      localStorage.setItem(AUTOREAD_KEY, String(val));
    } catch {
      // ignore
    }
  }

  // ==================== AUDIO ====================
  function clearSpeakingState() {
    activeAudioKey = null;
    btnSpeakFront.classList.remove("speaking");
    btnSpeakBack.classList.remove("speaking");
  }

  function stopAudio() {
    audioRequestId++;
    audioPlayer.pause();
    if (audioPlayer.readyState > 0) {
      audioPlayer.currentTime = 0;
    }
    clearSpeakingState();
  }

  function playCurrentAudio(side, toggleIfPlaying = false) {
    if (deck.length === 0) return;
    const q = deck[deckIndex];
    const key = `${side}${q.id}`;

    // Allow tapping an active Listen button again to silence it
    if (toggleIfPlaying && activeAudioKey === key && !audioPlayer.paused) {
      stopAudio();
      return;
    }

    stopAudio();
    const reqId = ++audioRequestId;
    activeAudioKey = key;

    const targetBtn = side === "a" ? btnSpeakBack : btnSpeakFront;
    targetBtn.classList.add("speaking");
    audioPlayer.src = `audio/${key}.mp3`;
    audioPlayer.play().catch(() => {
      // Ignore stale AbortErrors from superseded play() calls
      if (reqId === audioRequestId) {
        clearSpeakingState();
      }
    });
  }

  audioPlayer.addEventListener("ended", clearSpeakingState);
  audioPlayer.addEventListener("error", clearSpeakingState);

  // ==================== HELPERS ====================
  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getStatus(id) {
    return progress[id] || "unstudied";
  }

  // ==================== NAVIGATION ====================
  function switchView(view, skipTestConfirm = false) {
    if (view === currentView) return;

    // Confirm before abandoning an in-progress practice test
    const isTestInProgress =
      currentView === "test" &&
      !testActive.classList.contains("hidden") &&
      testAnsweredCount > 0;
    if (!skipTestConfirm && isTestInProgress) {
      if (!confirm("End this practice test early?")) return;
    }

    currentView = view;
    const isStudy = view === "study";
    tabStudy.classList.toggle("active", isStudy);
    tabStudy.setAttribute("aria-selected", String(isStudy));
    tabTest.classList.toggle("active", !isStudy);
    tabTest.setAttribute("aria-selected", String(!isStudy));

    viewStudy.classList.toggle("active", isStudy);
    viewTest.classList.toggle("active", !isStudy);

    if (isStudy) {
      // Refresh counts & current card without reshuffling her active deck
      updateCounts();
      if (activeFilter !== "all") {
        rebuildDeck(false);
      } else {
        renderCard(false);
      }
    } else {
      stopAudio();
      startNewTest();
    }
  }

  tabStudy.addEventListener("click", () => switchView("study"));
  tabTest.addEventListener("click", () => switchView("test"));

  // ==================== STUDY LOGIC ====================
  function updateCounts() {
    let learning = 0;
    let know = 0;
    for (const q of QUESTIONS) {
      const s = getStatus(q.id);
      if (s === "learning") learning++;
      else if (s === "know") know++;
    }
    const unstudied = QUESTIONS.length - learning - know;

    countLearning.textContent = learning;
    countKnow.textContent = know;
    countUnstudied.textContent = unstudied;
  }

  function updateDeckStatusText() {
    const filterNames = {
      all: "all",
      learning: "Still Learning",
      know: "Know",
      unstudied: "Unstudied"
    };

    if (activeFilter === "all") {
      deckStatus.textContent = `Showing all ${deck.length} questions${isShuffled ? " (shuffled)" : ""}`;
      btnShowAll.classList.add("hidden");
    } else {
      deckStatus.textContent = `Filter: ${filterNames[activeFilter]} (${deck.length})`;
      btnShowAll.classList.remove("hidden");
    }
  }

  function rebuildDeck(resetIndex = true) {
    updateCounts();

    const filtered = QUESTIONS.filter((q) => {
      if (activeFilter === "all") return true;
      return getStatus(q.id) === activeFilter;
    });

    deck = isShuffled ? shuffleArray(filtered) : filtered;
    if (resetIndex || deckIndex >= deck.length) {
      deckIndex = 0;
    }

    // Update filter pills UI
    filterPills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.filter === activeFilter);
    });

    updateDeckStatusText();
    renderCard();
  }

  function renderCard(triggerAutoRead = false) {
    stopAudio();
    // Reset flip instantly so the next card's answer never flashes during transition
    flashcard.style.transition = "none";
    flashcard.classList.remove("flipped");
    void flashcard.offsetWidth;
    flashcard.style.transition = "";

    if (deck.length === 0) {
      flashcard.classList.add("hidden");
      studyActions.classList.add("hidden");
      emptyDeck.classList.remove("hidden");
      emptyDeckMsg.textContent =
        activeFilter === "learning"
          ? "No cards in Still Learning — nice work!"
          : activeFilter === "unstudied"
          ? "You’ve studied all 100 questions!"
          : "No cards in this filter yet.";
      return;
    }

    flashcard.classList.remove("hidden");
    studyActions.classList.remove("hidden");
    emptyDeck.classList.add("hidden");

    const q = deck[deckIndex];
    const numLabel = `#${q.id} (${deckIndex + 1} of ${deck.length})`;
    cardNum.textContent = numLabel;
    cardNumBack.textContent = numLabel;
    cardCat.textContent = q.category;
    cardQuestion.textContent = q.q;

    cardAnswers.innerHTML = "";
    for (const ans of q.a) {
      const li = document.createElement("li");
      li.textContent = ans;
      cardAnswers.appendChild(li);
    }

    const status = getStatus(q.id);
    cardStatusTag.className = "card-status-tag";
    if (status === "learning") {
      cardStatusTag.textContent = "Still Learning";
      cardStatusTag.classList.add("learning");
    } else if (status === "know") {
      cardStatusTag.textContent = "Know";
      cardStatusTag.classList.add("know");
    } else {
      cardStatusTag.textContent = "";
    }

    if (triggerAutoRead && autoRead) {
      playCurrentAudio("q");
    }
  }

  function flipCard() {
    if (deck.length === 0) return;
    const isNowFlipped = flashcard.classList.toggle("flipped");
    if (autoRead) {
      playCurrentAudio(isNowFlipped ? "a" : "q");
    } else {
      stopAudio();
    }
  }

  function markCurrent(status) {
    if (deck.length === 0) return;
    const current = deck[deckIndex];
    historyStack.push(current.id);
    progress[current.id] = status;
    saveProgress();
    updateCounts();

    // If we're viewing a filtered bucket and the card no longer belongs to it,
    // remove it from the current deck slice so she moves right to the next card.
    if (activeFilter !== "all" && activeFilter !== status) {
      deck.splice(deckIndex, 1);
      if (deckIndex >= deck.length) deckIndex = 0;
    } else {
      deckIndex = (deckIndex + 1) % deck.length;
    }

    updateDeckStatusText();
    renderCard(true);
  }

  function goPrevious() {
    if (deck.length === 0) return;
    while (historyStack.length > 0) {
      const prevId = historyStack.pop();
      const idx = deck.findIndex((q) => q.id === prevId);
      if (idx !== -1) {
        deckIndex = idx;
        renderCard(true);
        return;
      }
    }
    deckIndex = (deckIndex - 1 + deck.length) % deck.length;
    renderCard(true);
  }

  // Study Event Listeners
  btnSpeakFront.addEventListener("click", (e) => {
    e.stopPropagation();
    playCurrentAudio("q", true);
  });

  btnSpeakBack.addEventListener("click", (e) => {
    e.stopPropagation();
    playCurrentAudio("a", true);
  });

  toggleAutoRead.checked = autoRead;
  toggleAutoRead.addEventListener("change", () => {
    autoRead = toggleAutoRead.checked;
    saveAutoRead(autoRead);
    if (autoRead && deck.length > 0) {
      const side = flashcard.classList.contains("flipped") ? "a" : "q";
      playCurrentAudio(side);
    } else {
      stopAudio();
    }
  });

  flashcard.addEventListener("click", flipCard);
  flashcard.addEventListener("keydown", (e) => {
    if (e.target.closest("button")) return;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();
      flipCard();
    }
  });

  btnLearning.addEventListener("click", () => markCurrent("learning"));
  btnKnow.addEventListener("click", () => markCurrent("know"));
  btnPrev.addEventListener("click", goPrevious);

  btnShuffle.addEventListener("click", () => {
    isShuffled = !isShuffled;
    historyStack = [];
    btnShuffle.textContent = isShuffled ? "Unshuffle" : "Shuffle";
    rebuildDeck(true);
  });

  btnReset.addEventListener("click", () => {
    if (!confirm("Reset all Still Learning and Know progress?")) return;
    progress = {};
    saveProgress();
    historyStack = [];
    activeFilter = "all";
    rebuildDeck(true);
  });

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const target = pill.dataset.filter;
      activeFilter = activeFilter === target ? "all" : target;
      historyStack = [];
      rebuildDeck(true);
    });
  });

  btnShowAll.addEventListener("click", () => {
    activeFilter = "all";
    historyStack = [];
    rebuildDeck(true);
  });

  btnEmptyAll.addEventListener("click", () => {
    activeFilter = "all";
    historyStack = [];
    rebuildDeck(true);
  });

  // Keyboard shortcuts on desktop when Study view is active
  document.addEventListener("keydown", (e) => {
    if (!viewStudy.classList.contains("active")) return;
    if (e.target.closest("button, input, label, a")) return;
    if (e.key === "ArrowLeft") markCurrent("learning");
    else if (e.key === "ArrowRight") markCurrent("know");
    else if (e.key === " ") {
      e.preventDefault();
      flipCard();
    }
  });

  // ==================== TEST LOGIC ====================
  function startNewTest() {
    testQuestions = shuffleArray(QUESTIONS).slice(0, TEST_LENGTH);
    testIndex = 0;
    testScore = 0;
    testAnsweredCount = 0;
    missedQuestions = [];

    testResults.classList.add("hidden");
    testActive.classList.remove("hidden");
    renderTestQuestion();
  }

  function buildOptions(correctQ) {
    const distractors = [];
    const usedTexts = new Set([correctQ.short.toLowerCase()]);
    const pool = shuffleArray(QUESTIONS);

    for (const q of pool) {
      if (q.id === correctQ.id) continue;
      const key = q.short.toLowerCase();
      if (usedTexts.has(key)) continue;
      usedTexts.add(key);
      distractors.push(q.short);
      if (distractors.length === 3) break;
    }

    return shuffleArray([correctQ.short, ...distractors]);
  }

  function renderTestQuestion() {
    selectedOption = null;
    const q = testQuestions[testIndex];

    testProgress.textContent = `Question ${testIndex + 1} of ${TEST_LENGTH}`;
    testScoreEl.textContent = `Score: ${testScore}/${testAnsweredCount}`;
    testProgressBar.style.width = `${((testIndex + 1) / TEST_LENGTH) * 100}%`;

    testCat.textContent = q.category;
    testQuestionEl.textContent = q.q;

    testFeedback.classList.add("hidden");
    testFeedback.className = "test-feedback hidden";
    btnSubmitAnswer.classList.remove("hidden");
    btnSubmitAnswer.disabled = true;
    btnNextQuestion.classList.add("hidden");

    const options = buildOptions(q);
    testOptionsEl.innerHTML = "";

    options.forEach((optText) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = optText;
      btn.addEventListener("click", () => {
        selectedOption = optText;
        testOptionsEl.querySelectorAll(".option-btn").forEach((b) => {
          b.classList.toggle("selected", b === btn);
        });
        btnSubmitAnswer.disabled = false;
      });
      testOptionsEl.appendChild(btn);
    });
  }

  btnSubmitAnswer.addEventListener("click", () => {
    if (!selectedOption) return;
    const q = testQuestions[testIndex];
    const isCorrect = selectedOption === q.short;

    testAnsweredCount++;
    if (isCorrect) {
      testScore++;
    } else {
      missedQuestions.push(q);
    }

    testScoreEl.textContent = `Score: ${testScore}/${testAnsweredCount}`;

    // Lock options & highlight
    testOptionsEl.querySelectorAll(".option-btn").forEach((btn) => {
      btn.disabled = true;
      if (btn.textContent === q.short) {
        btn.classList.add("correct");
        btn.textContent = `✓ ${btn.textContent}`;
      } else if (btn.textContent === selectedOption && !isCorrect) {
        btn.classList.add("wrong");
      }
    });

    testFeedback.classList.remove("hidden");
    if (isCorrect) {
      testFeedback.classList.add("correct");
      testFeedback.textContent = "✓ Correct!";
    } else {
      testFeedback.classList.add("wrong");
      testFeedback.textContent = `✗ Incorrect. Correct answer: ${q.short}`;
    }

    btnSubmitAnswer.classList.add("hidden");
    btnNextQuestion.textContent =
      testIndex === TEST_LENGTH - 1 ? "See Results →" : "Next Question →";
    btnNextQuestion.classList.remove("hidden");
  });

  btnNextQuestion.addEventListener("click", () => {
    if (testIndex < TEST_LENGTH - 1) {
      testIndex++;
      renderTestQuestion();
    } else {
      showTestResults();
    }
  });

  btnEndTest.addEventListener("click", () => {
    switchView("study");
  });

  function showTestResults() {
    testActive.classList.add("hidden");
    testResults.classList.remove("hidden");

    const passed = testScore >= PASS_SCORE;
    resultsBadge.textContent = passed ? "PASSED" : "KEEP STUDYING";
    resultsBadge.className = `results-badge ${passed ? "pass" : "fail"}`;
    resultsTitle.textContent = passed ? "Great job!" : "Almost there!";
    resultsSubtitle.textContent = `You scored ${testScore} out of ${TEST_LENGTH} (${PASS_SCORE} needed to pass).`;

    if (missedQuestions.length > 0) {
      missedSection.classList.remove("hidden");
      missedList.innerHTML = "";
      missedQuestions.forEach((q) => {
        const li = document.createElement("li");
        const qDiv = document.createElement("div");
        qDiv.className = "missed-q";
        qDiv.textContent = `#${q.id}. ${q.q}`;
        const aDiv = document.createElement("div");
        aDiv.className = "missed-a";
        aDiv.textContent = `Answer: ${q.short}`;
        li.appendChild(qDiv);
        li.appendChild(aDiv);
        missedList.appendChild(li);
      });
      btnMarkMissed.disabled = false;
      btnMarkMissed.textContent = "Add Missed to “Still Learning”";
    } else {
      missedSection.classList.add("hidden");
    }
  }

  btnMarkMissed.addEventListener("click", () => {
    missedQuestions.forEach((q) => {
      progress[q.id] = "learning";
    });
    saveProgress();
    btnMarkMissed.disabled = true;
    btnMarkMissed.textContent = "Added to “Still Learning” ✓";
  });

  btnRetake.addEventListener("click", startNewTest);
  btnBackStudy.addEventListener("click", () => switchView("study"));

  // ==================== INIT ====================
  rebuildDeck(true);
})();
