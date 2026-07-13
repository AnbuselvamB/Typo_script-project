(() => {
  "use strict";

  /* ---------------------------------------------------
     Dialogue bank — original Tanglish captions
  --------------------------------------------------- */
  const DIALOGUES = [ "Aahaan?",
    "Eppa!! Kelambiruchu pa, kelambiruchu pa!",
    "Naanga adi vangatha area-ve kedayathu.",
    "Nallavanukku nalladhu seyradhula verum aasai dhaan irukkum. Kettavanukku kettadhu seyradhula peraasai irukkum.",
    "Sothulayum adi vaangiyachu sethulayum adi vaangiyachu.",
    "Vaaya moodra korangu",
    "Namma vaazhanum semmaya vaazhandaanda-nu sollra maadhiri vaazhanum. Adhukku thevai-na edhuvum seyyalaam. Evanaiyum kollalaam, thappillai.",
    "Why blood? Same blood.",
    "kiyaaree setting-aa. Vengaiyan magan othai-la nikka. Dhillu irundhaa moththamaa vaanga.",
    "Ungaluku ellam kaattukku raajaavaana singathoda kathai dhaan theriyum. Andha singathaiye kaalam kaalama dummy panni oda vidura hyena-va theriyadhula. Idhu appadippatta oru hyena-voda kathai. Singathai varutheduthu vedhanaipaduthi, adhai anu anuvaa rasichu sandhoshapatta hyena-voda kathai.",
    "Vada pochey",
    "Naan vandhuttannu sollu. Thirumbi vandhuttannu. Irupathainju varushathukku munnadi eppadi ponaeno, Kabali appadiye thirumbi vandhuttannu sollu. Kabalida!",
    "Thirudanukku thel kottuna pothittu irukkanum. Neenga ellam thirudanunga, naan thelu. Naan kottuna pothittu irukkanum. Ippo nee ennai suttaalum, yen edhukkunnu kekkuradhukku enakku oru naadhi illa. Ennada yaarume illaadhavanukku edhukku ivvalo panam? Yen ithanai pera emaathuraan? Thaane unakku kelvi. Yennaa ennaala mudiyum.",
    "Pesikittu iruken mama..!",
    "Build up panrano peela vidrano athu mukkiyam ila. Naama edhu pannalum intha olagam nammala odaney uthu pakanum. Naadhari thanam pannalum naasookka pananum.",
    "Building strong-uh basement weak-uh!",
    "Excuchse me? Antha korangu bomma enna vela? ",
    "Feeling ah? Ena, ena feeling-uh? ",
    "Yei, oru uyir innoru uyira kolradhula thappillai. Adhaan nature. Adhunaalathaan kadavul oru uyir kolla innoru uyira padaichirukkaan. Kolradhu thappunna maattukku kombaiyum, paambukku vishathaiyum, thelukku kodukkaiyum edhukku koduthirukkaan?",
    "Entha oru vishayathayum plan pannama panna ippadi thaan. plan panni pannanum.. oh-kay? Listen to our Thalaivan and plan your 2021!",
    "Hello.. naa varuthamilla vaalibar sanga thalaivar Kaipulla pesren. Yar pesarathu?",
    "Ungalukku unmaiyile enga janthu mela akkarai irundha, naanga vaazhra edathulaiye enga life-ah improve pannunga. Athaan correct-u.",
    "Sanda-naa satta kizhiyan dhan ya seiyum! Sandai-la kizhiyatha satta enga iruku? Nalla kekuraangaiyya deetial-uh.. ",
    "Adhula vaangura mark ellam pathaama, TNPSC exam-kku vera thaniya oru rendu maasam ukkaarndhu padichu, adhula vaangura cutoff mark-um use less-a poyi. Amma nagaiya adamaanam vechu college-la seat vaangi, first year-la irundhu fourth year varaikkum vacha arrear ellam fourth year-la moththama clear panni indha society-kulla nuzhanjaa.",
    "Idhu Kaala illa. Ennoda kottai. Oru pidi mannukooda nee ingirundhu kondu poga mudiyaadhu."
];

  /* ---------------------------------------------------
     Meme tiers — funny reaction shown on the results card,
     picked by final WPM. Drop your own images into
     assets/memes/ using these exact filenames (or edit
     the paths below to match whatever you use).
  --------------------------------------------------- */
  const MEME_TIERS = [
    { max: 5,       img: "assets/memes/slow.jpg",   caption: "Semma slow bro... nadandhu poyiruvom vegama!" },
    { max: 15,       img: "assets/memes/medium.jpg", caption: "Sari sari, aana innum konjam speed venum." },
    { max: 35,       img: "assets/memes/good.jpg",   caption: "Ithu dhaan bro nalla vibe!" },
    { max: 40,       img: "assets/memes/fast.jpg",   caption: "Adhu thaan mass entry!" },
    { max: 60,       img: "assets/memes/god.jpg",    caption: "Thalaivar level speed. Vera level!" }
  ];

  function getMemeForWpm(wpm) {
    return MEME_TIERS.find((t) => wpm <= t.max) || MEME_TIERS[MEME_TIERS.length - 1];
  }

  /* ---------------------------------------------------
     Local history — no backend, just localStorage
  --------------------------------------------------- */
  const HISTORY_KEY = "tc_history";
  const HISTORY_LIMIT = 50;

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveHistoryEntry(entry) {
    const history = loadHistory();
    history.unshift(entry);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, HISTORY_LIMIT)));
    } catch (e) {
      // localStorage full or unavailable — fail silently, not critical to the test
    }
  }

  function timeAgo(iso) {
    const diffMs = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return "just now";
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return `${days}d ago`;
  }

  function renderHistory() {
    const history = loadHistory();
    historyList.innerHTML = "";

    if (history.length === 0) {
      const empty = document.createElement("p");
      empty.className = "history-empty";
      empty.textContent = "No takes yet. Type a scene first.";
      historyList.appendChild(empty);
      return;
    }

    history.forEach((entry) => {
      const item = document.createElement("div");
      item.className = "history-item";

      const top = document.createElement("div");
      top.className = "history-item-top";

      const wpm = document.createElement("span");
      wpm.className = "history-wpm";
      wpm.textContent = `${entry.wpm} wpm`;

      const meta = document.createElement("span");
      meta.className = "history-meta";
      meta.textContent = `${entry.accuracy}% · ${timeAgo(entry.date)}`;

      top.appendChild(wpm);
      top.appendChild(meta);

      const line = document.createElement("p");
      line.className = "history-line";
      line.textContent = `"${entry.dialogue}"`;

      item.appendChild(top);
      item.appendChild(line);
      historyList.appendChild(item);
    });
  }

  /* ---------------------------------------------------
     DOM refs
  --------------------------------------------------- */
  const subtitleText = document.getElementById("subtitleText");
  const subtitleBox = document.getElementById("subtitleBox");
  const captureInput = document.getElementById("captureInput");
  const sceneTag = document.getElementById("sceneTag");
  const timerVal = document.getElementById("timerVal");
  const wpmLiveVal = document.getElementById("wpmLiveVal");
  const results = document.getElementById("results");
  const resWpm = document.getElementById("resWpm");
  const resAcc = document.getElementById("resAcc");
  const resTime = document.getElementById("resTime");
  const resChars = document.getElementById("resChars");
  const resultsLine = document.getElementById("resultsLine");
  const btnAgain = document.getElementById("btnAgain");
  const memeImg = document.getElementById("memeImg");
  const memeCaption = document.getElementById("memeCaption");
  const historyBtn = document.getElementById("historyBtn");
  const historyPanel = document.getElementById("historyPanel");
  const historyClose = document.getElementById("historyClose");
  const historyList = document.getElementById("historyList");

  /* ---------------------------------------------------
     State
  --------------------------------------------------- */
  let target = "";
  let dialogueIndex = -1;
  let typed = []; // { char, correct }
  let startTime = null;
  let finished = false;
  let totalKeystrokes = 0;
  let correctKeystrokes = 0;
  let tickHandle = null;

  function pickDialogue() {
    let next = dialogueIndex;
    if (DIALOGUES.length > 1) {
      while (next === dialogueIndex) {
        next = Math.floor(Math.random() * DIALOGUES.length);
      }
    } else {
      next = 0;
    }
    dialogueIndex = next;
    target = DIALOGUES[dialogueIndex];
    sceneTag.textContent = `SCENE ${String(dialogueIndex + 1).padStart(2, "0")} / ${DIALOGUES.length}`;
  }

  function buildChars() {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < target.length; i++) {
      const span = document.createElement("span");
      span.className = "ch pending";
      span.textContent = target[i];
      span.dataset.i = i;
      frag.appendChild(span);
    }
    subtitleText.innerHTML = "";
    subtitleText.appendChild(frag);
  }

  function render() {
    const spans = subtitleText.children;
    for (let i = 0; i < spans.length; i++) {
      const span = spans[i];
      span.classList.remove("pending", "correct", "incorrect", "current");
      if (i < typed.length) {
        span.classList.add(typed[i].correct ? "correct" : "incorrect");
      } else if (i === typed.length) {
        span.classList.add("current");
      } else {
        span.classList.add("pending");
      }
    }
  }

  function resetState() {
    typed = [];
    startTime = null;
    finished = false;
    totalKeystrokes = 0;
    correctKeystrokes = 0;
    if (tickHandle) {
      clearInterval(tickHandle);
      tickHandle = null;
    }
    timerVal.textContent = "0";
    wpmLiveVal.textContent = "0";
  }

  function newScene() {
    resetState();
    pickDialogue();
    buildChars();
    render();
    results.classList.remove("show");
    results.setAttribute("aria-hidden", "true");
    focusInput();
  }

  function focusInput() {
    captureInput.focus({ preventScroll: true });
  }

  function startTimerIfNeeded() {
    if (startTime) return;
    startTime = performance.now();
    tickHandle = setInterval(tick, 200);
  }

  function tick() {
    if (!startTime || finished) return;
    const elapsed = (performance.now() - startTime) / 1000;
    timerVal.textContent = Math.floor(elapsed).toString();
    const minutes = elapsed / 60;
    const wpm = minutes > 0 ? Math.round((correctKeystrokes / 5) / minutes) : 0;
    wpmLiveVal.textContent = wpm.toString();
  }

  function finishTest() {
    finished = true;
    if (tickHandle) {
      clearInterval(tickHandle);
      tickHandle = null;
    }
    const elapsed = Math.max((performance.now() - startTime) / 1000, 0.001);
    const minutes = elapsed / 60;
    const wpm = Math.round((correctKeystrokes / 5) / minutes);
    const accuracy = totalKeystrokes > 0
      ? Math.round((correctKeystrokes / totalKeystrokes) * 100)
      : 100;

    resWpm.textContent = wpm.toString();
    resAcc.textContent = `${accuracy}%`;
    resTime.textContent = `${elapsed.toFixed(1)}s`;
    resChars.textContent = target.length.toString();
    resultsLine.textContent = `\u201C${target}\u201D`;

    // Funny bit: swap in a meme based on how fast they typed.
    const meme = getMemeForWpm(wpm);
    memeImg.src = meme.img;
    memeImg.alt = meme.caption;
    memeCaption.textContent = meme.caption;

    // Save this run to localStorage — no backend, no login.
    saveHistoryEntry({
      wpm,
      accuracy,
      dialogue: target,
      date: new Date().toISOString()
    });

    results.classList.add("show");
    results.setAttribute("aria-hidden", "false");
  }

  function handleChar(key) {
    if (finished) return;
    if (typed.length >= target.length) return;

    startTimerIfNeeded();

    const correct = key === target[typed.length];
    typed.push({ char: key, correct });
    totalKeystrokes++;
    if (correct) correctKeystrokes++;

    render();

    if (typed.length === target.length) {
      finishTest();
    }
  }

  function handleBackspace() {
    if (finished) return;
    if (typed.length === 0) return;
    typed.pop();
    render();
  }

  /* ---------------------------------------------------
     Input handling
  --------------------------------------------------- */
  captureInput.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      newScene();
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      focusInput();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === "Backspace") {
      e.preventDefault();
      handleBackspace();
      return;
    }

    if (e.key.length === 1) {
      e.preventDefault();
      handleChar(e.key);
    }
  });

  // Global Tab / Escape catch, so it works even before first focus
  document.addEventListener("keydown", (e) => {
    if (document.activeElement === captureInput) return;
    if (historyPanel.classList.contains("show")) return; // don't steal keys while panel is open
    if (e.key === "Tab") {
      e.preventDefault();
      newScene();
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      focusInput();
    }
  });

  captureInput.addEventListener("focus", () => {
    subtitleBox.classList.remove("idle");
  });
  captureInput.addEventListener("blur", () => {
    subtitleBox.classList.add("idle");
  });

  subtitleBox.addEventListener("click", focusInput);
  btnAgain.addEventListener("click", newScene);

  /* ---------------------------------------------------
     History panel controls
  --------------------------------------------------- */
  historyBtn.addEventListener("click", () => {
    renderHistory();
    historyPanel.classList.add("show");
    historyPanel.setAttribute("aria-hidden", "false");
  });

  function closeHistory() {
    historyPanel.classList.remove("show");
    historyPanel.setAttribute("aria-hidden", "true");
    focusInput();
  }

  historyClose.addEventListener("click", closeHistory);
  historyPanel.addEventListener("click", (e) => {
    if (e.target === historyPanel) closeHistory();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && historyPanel.classList.contains("show")) {
      closeHistory();
    }
  });

  /* ---------------------------------------------------
     Boot
  --------------------------------------------------- */
  newScene();
  // Try to focus on load (may be blocked until user gesture on some browsers)
  window.addEventListener("load", () => setTimeout(focusInput, 300));
})();
