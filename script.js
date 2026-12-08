// ===== ELEMENTS =====
const video = document.getElementById("bgMusic");
const enterScreen = document.getElementById("enterScreen");
const enterMusicDeck = document.getElementById("enterMusicDeck");
const enterRewindBtn = document.getElementById("enterRewindBtn");
const enterForwardBtn = document.getElementById("enterForwardBtn");
const enterPlayToggle = document.getElementById("enterPlayToggle");
const enterPlayIcon = document.getElementById("enterPlayIcon");
const enterTrackStatus = document.getElementById("enterTrackStatus");
const enterProgressTrack = document.getElementById("enterProgressTrack");
const enterProgressFill = document.getElementById("enterProgressFill");
const enterCurrentTime = document.getElementById("enterCurrentTime");
const enterDuration = document.getElementById("enterDuration");

const hubRewindBtn = document.getElementById("hubRewindBtn");
const hubForwardBtn = document.getElementById("hubForwardBtn");
const hubPlayToggle = document.getElementById("hubPlayToggle");
const hubPlayIcon = document.getElementById("hubPlayIcon");
const hubTrackStatus = document.getElementById("hubTrackStatus");
const hubProgressTrack = document.getElementById("hubProgressTrack");
const hubProgressFill = document.getElementById("hubProgressFill");
const hubCurrentTime = document.getElementById("hubCurrentTime");
const hubDuration = document.getElementById("hubDuration");

const topHudBar = document.getElementById("topHudBar");
const globalMuteBtn = document.getElementById("globalMuteBtn");
const globalMuteIcon = document.getElementById("globalMuteIcon");
const globalBackBtn = document.getElementById("globalBackBtn");
const proToast = document.getElementById("proToast");
const bibleLayer = document.getElementById("bibleLayer");

const spatialHub = document.getElementById("spatialHub");
const openEliteBtn = document.getElementById("openEliteBtn");
const eliteDrawer = document.getElementById("eliteDrawer");
const closeEliteDrawerBtn = document.getElementById("closeEliteDrawerBtn");
const eliteCard = document.getElementById("eliteCard");
const infoScreen = document.getElementById("infoScreen");
const infoCtaLayer = document.getElementById("infoCtaLayer");
const continueToPanelBtn = document.getElementById("continueToPanelBtn");
const openVerseBtn = document.getElementById("openVerseBtn");
const openDiscordInfoBtn = document.getElementById("openDiscordInfoBtn");
const openHelpBtn = document.getElementById("openHelpBtn");
const openInfoBtn = document.getElementById("openInfoBtn");
const openVerseFromMainBtn = document.getElementById("openVerseFromMainBtn");

const discordCard = document.getElementById("discordCard");
const helpCard = document.getElementById("helpCard");
const copyDiscordBtn = document.getElementById("copyDiscordBtn");

const verseCard = document.getElementById("verseCard");
const verseBox = document.getElementById("verseBox");
const verseText = document.getElementById("verseText");
const verseRef = document.getElementById("verseRef");
const nextVerseBtn = document.getElementById("nextVerseBtn");
const verseToMainBtn = document.getElementById("verseToMainBtn");
const verseToInfoBtn = document.getElementById("verseToInfoBtn");

const tiltCard = document.getElementById("tiltCard");
const cardSpotlight = document.getElementById("cardSpotlight");
const cursorGlow = document.getElementById("cursorGlow");

const playToggle = document.getElementById("playToggle");
const playIcon = document.getElementById("playIcon");
const vinylBtn = document.getElementById("vinylBtn");
const vinylDisc = document.getElementById("vinylDisc");
const rewindBtn = document.getElementById("rewindBtn");
const forwardBtn = document.getElementById("forwardBtn");
const trackStatus = document.getElementById("trackStatus");
const equalizer = document.getElementById("equalizer");
const muteBtn = document.getElementById("muteBtn");
const volumeIcon = document.getElementById("volumeIcon");
const volumeSlider = document.getElementById("volumeSlider");

const progressTrack = document.getElementById("progressTrack");
const progressFill = document.getElementById("progressFill");
const currentTimeLabel = document.getElementById("currentTimeLabel");
const durationLabel = document.getElementById("durationLabel");

let playing = false;
let hasEntered = false;
let isMuted = false;
let volume = 0.65;
let lastVolume = 0.65;

video.volume = volume;

// ===== FORMAT TIME =====
function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

// ===== MEDIA CONTROLS =====
function updateEnterAudioUI() {
  const isPlayingAudible = !video.muted && !video.paused && video.volume > 0;
  if (enterPlayIcon) {
    enterPlayIcon.className = isPlayingAudible ? "fas fa-pause" : "fas fa-play";
  }
  if (enterTrackStatus) {
    enterTrackStatus.textContent = isPlayingAudible ? "Mora" : "Mora · Pausado";
  }
  if (hubPlayIcon) {
    hubPlayIcon.className = isPlayingAudible ? "fas fa-pause" : "fas fa-play";
  }
  if (hubTrackStatus) {
    hubTrackStatus.textContent = isPlayingAudible ? "Mora" : "Mora · Pausado";
  }
}

function updateAudioUI() {
  const effectiveMuted = isMuted || volume === 0 || video.muted;

  if (playing && !video.paused) {
    playIcon.className = "fas fa-pause";
    trackStatus.textContent = effectiveMuted ? "Mora · Silenciado" : "Mora · Reproduciendo";
    equalizer.classList.toggle("active", !effectiveMuted);
    if (vinylDisc) vinylDisc.classList.add("spinning");
  } else {
    playIcon.className = "fas fa-play";
    trackStatus.textContent = "Mora · En pausa";
    equalizer.classList.remove("active");
    if (vinylDisc) vinylDisc.classList.remove("spinning");
  }

  if (effectiveMuted) {
    volumeIcon.className = "fas fa-volume-xmark";
    if (globalMuteIcon) globalMuteIcon.className = "fas fa-volume-xmark";
  } else if (volume < 0.45) {
    volumeIcon.className = "fas fa-volume-low";
    if (globalMuteIcon) globalMuteIcon.className = "fas fa-volume-low";
  } else {
    volumeIcon.className = "fas fa-volume-high";
    if (globalMuteIcon) globalMuteIcon.className = "fas fa-volume-high";
  }

  updateEnterAudioUI();
}

function applyVolume() {
  video.volume = volume;
  video.muted = isMuted || volume === 0;
}

// Reproducir con sonido desde que entra a la web (y desbloquear al primer toque/click si el navegador lo pide)
function tryAutoplaySound() {
  video.muted = false;
  video.volume = volume;
  return video.play().then(() => {
    playing = true;
    isMuted = false;
    updateAudioUI();
    return true;
  }).catch(() => {
    return false;
  });
}

let unlockedOnGesture = false;
function unlockAudioOnFirstGesture() {
  if (unlockedOnGesture) return;
  unlockedOnGesture = true;
  tryAutoplaySound();
}

tryAutoplaySound().then((ok) => {
  if (!ok) {
    ["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
      window.addEventListener(evt, unlockAudioOnFirstGesture, { once: true, capture: true });
    });
  } else {
    unlockedOnGesture = true;
  }
});

// Reproductor de portada (sin cerrar la portada al tocar controles)
if (enterMusicDeck) {
  enterMusicDeck.addEventListener("click", (e) => e.stopPropagation());
}

function toggleEnterDeckAudio(e) {
  if (e) e.stopPropagation();
  if (video.muted || video.paused || video.volume === 0) {
    isMuted = false;
    if (volume === 0) {
      volume = lastVolume || 0.65;
      volumeSlider.value = volume;
    }
    applyVolume();
    video.play().then(() => {
      playing = true;
      updateAudioUI();
    }).catch(() => {});
  } else {
    pausePlayback();
  }
}

if (enterPlayToggle) enterPlayToggle.addEventListener("click", toggleEnterDeckAudio);
if (hubPlayToggle) hubPlayToggle.addEventListener("click", toggleEnterDeckAudio);
if (enterRewindBtn) {
  enterRewindBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    video.currentTime = Math.max(0, video.currentTime - 10);
  });
}
if (hubRewindBtn) {
  hubRewindBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    video.currentTime = Math.max(0, video.currentTime - 10);
  });
}
if (enterForwardBtn) {
  enterForwardBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!video.duration) return;
    video.currentTime = Math.min(video.duration, video.currentTime + 10);
  });
}
if (hubForwardBtn) {
  hubForwardBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!video.duration) return;
    video.currentTime = Math.min(video.duration, video.currentTime + 10);
  });
}
if (hubProgressTrack) {
  hubProgressTrack.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!video.duration) return;
    const rect = hubProgressTrack.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    video.currentTime = ratio * video.duration;
  });
}

if (enterProgressTrack) {
  enterProgressTrack.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!video.duration) return;
    const rect = enterProgressTrack.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    video.currentTime = ratio * video.duration;
  });
}

function startPlayback() {
  playing = true;
  isMuted = volume === 0;
  applyVolume();
  video.play().then(() => {
    updateAudioUI();
  }).catch(() => {
    playing = false;
    updateAudioUI();
  });
}

function pausePlayback() {
  playing = false;
  video.pause();
  updateAudioUI();
}

// ===== VERSOS BÍBLICOS =====
const BIBLE_VERSES = [
  {
    text: "De cierto os digo: Entre los que nacen de mujer no se ha levantado otro mayor que Juan el Bautista; pero el más pequeño en el reino de los cielos, mayor es que él.",
    ref: "— Mateo 11:11"
  },
  {
    text: "Si Dios es por nosotros, ¿quién contra nosotros?",
    ref: "— Romanos 8:31"
  },
  {
    text: "Todo lo puedo en Cristo que me fortalece.",
    ref: "— Filipenses 4:13"
  },
  {
    text: "Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.",
    ref: "— Josué 1:9"
  },
  {
    text: "Jehová es mi pastor; nada me faltará.",
    ref: "— Salmos 23:1"
  },
  {
    text: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré.",
    ref: "— Isaías 41:10"
  },
  {
    text: "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.",
    ref: "— Jeremías 29:11"
  },
  {
    text: "Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia. Reconócelo en todos tus caminos, y él enderezará tus veredas.",
    ref: "— Proverbios 3:5-6"
  },
  {
    text: "El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente.",
    ref: "— Salmos 91:1"
  }
];

let currentVerseIndex = 0;

function showNextVerse() {
  if (!verseBox) return;
  verseBox.classList.add("switching");
  setTimeout(() => {
    currentVerseIndex = (currentVerseIndex + 1) % BIBLE_VERSES.length;
    verseText.textContent = BIBLE_VERSES[currentVerseIndex].text;
    verseRef.textContent = BIBLE_VERSES[currentVerseIndex].ref;
    verseBox.classList.remove("switching");
  }, 220);
}

function hideAllPanels() {
  if (spatialHub) {
    spatialHub.classList.remove("entered");
    spatialHub.setAttribute("aria-hidden", "true");
  }
  if (infoScreen) {
    infoScreen.classList.remove("entered");
    infoScreen.setAttribute("aria-hidden", "true");
  }
  if (infoCtaLayer) {
    infoCtaLayer.classList.remove("entered");
    infoCtaLayer.setAttribute("aria-hidden", "true");
  }
  if (tiltCard) tiltCard.classList.remove("entered");
  if (verseCard) {
    verseCard.classList.remove("entered");
    verseCard.setAttribute("aria-hidden", "true");
  }
  if (discordCard) {
    discordCard.classList.remove("entered");
    discordCard.setAttribute("aria-hidden", "true");
  }
  if (helpCard) {
    helpCard.classList.remove("entered");
    helpCard.setAttribute("aria-hidden", "true");
  }
  if (eliteCard) {
    eliteCard.classList.remove("entered");
    eliteCard.setAttribute("aria-hidden", "true");
  }
}

function clearVisibleCards() {
  if (spatialHub) spatialHub.classList.remove("visible");
  if (infoScreen) infoScreen.classList.remove("visible");
  if (infoCtaLayer) infoCtaLayer.classList.remove("visible");
  if (tiltCard) tiltCard.classList.remove("visible");
  if (verseCard) verseCard.classList.remove("visible");
  if (discordCard) discordCard.classList.remove("visible");
  if (helpCard) helpCard.classList.remove("visible");
  if (eliteCard) eliteCard.classList.remove("visible");
}

let currentView = "enter";
const viewHistory = [];

let toastTimer = null;
function showToast(message) {
  if (!proToast) return;
  proToast.textContent = message;
  proToast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    proToast.classList.remove("show");
  }, 2200);
}

function setGlobalBackVisibility(show) {
  if (topHudBar) {
    topHudBar.classList.toggle("visible", show);
    topHudBar.setAttribute("aria-hidden", show ? "false" : "true");
  }
  if (globalBackBtn) {
    globalBackBtn.classList.toggle("visible", show);
    globalBackBtn.setAttribute("aria-hidden", show ? "false" : "true");
  }
}

// ===== LLUVIA INTERACTIVA DE BIBLIAS (SOLO EN PANTALLA VERSO) =====
let bibleInterval = null;
let bibleRaf = null;
const activeBibles = [];

function triggerBibleToVerse(startX, startY) {
  if (!bibleLayer || !verseBox) return;

  // Halo dorado/morado al abrir la Biblia
  const halo = document.createElement("div");
  halo.className = "bible-open-halo";
  halo.style.left = `${startX}px`;
  halo.style.top = `${startY}px`;
  bibleLayer.appendChild(halo);
  setTimeout(() => halo.remove(), 600);

  // Preparar siguiente versículo
  const nextIndex = (currentVerseIndex + 1) % BIBLE_VERSES.length;
  const nextVerse = BIBLE_VERSES[nextIndex];

  // Texto/orbe que sale de la Biblia y viaja hasta el cuadro de versículo
  const orb = document.createElement("div");
  orb.className = "flying-verse-orb";
  orb.innerHTML = `<i class="fas fa-book-open"></i><span>${nextVerse.ref.replace("— ", "")}</span>`;
  orb.style.left = `${startX}px`;
  orb.style.top = `${startY}px`;
  bibleLayer.appendChild(orb);

  const targetRect = verseBox.getBoundingClientRect();
  const targetX = targetRect.left + targetRect.width / 2;
  const targetY = targetRect.top + targetRect.height / 2;

  requestAnimationFrame(() => {
    orb.classList.add("launching");
    requestAnimationFrame(() => {
      orb.style.left = `${targetX}px`;
      orb.style.top = `${targetY}px`;
    });
  });

  // Al llegar al cuadro de texto, cambia el versículo con destello
  setTimeout(() => {
    orb.classList.add("arriving");
    verseBox.classList.add("switching");
    setTimeout(() => {
      currentVerseIndex = nextIndex;
      verseText.textContent = nextVerse.text;
      verseRef.textContent = nextVerse.ref;
      verseBox.classList.remove("switching");
      verseBox.classList.remove("received-glow");
      void verseBox.offsetWidth;
      verseBox.classList.add("received-glow");
    }, 180);
  }, 480);

  setTimeout(() => orb.remove(), 860);
}

function spawnFallingBible() {
  if (!bibleLayer || currentView !== "verse") return;
  if (activeBibles.length >= 12) return;

  const el = document.createElement("div");
  el.className = "falling-bible";
  el.textContent = "📖";

  // Distribuir principalmente a izquierda y derecha del panel central
  const vw = window.innerWidth;
  let startX;
  if (vw > 720) {
    const leftSide = Math.random() < 0.5;
    const panelHalf = 250;
    const center = vw / 2;
    if (leftSide) {
      startX = 28 + Math.random() * Math.max(40, center - panelHalf - 55);
    } else {
      const rightStart = center + panelHalf + 18;
      startX = rightStart + Math.random() * Math.max(40, vw - rightStart - 56);
    }
  } else {
    startX = 24 + Math.random() * Math.max(40, vw - 70);
  }

  const item = {
    el,
    x: startX,
    y: -55,
    vy: 0.95 + Math.random() * 1.05,
    swayAmp: 14 + Math.random() * 16,
    swaySpeed: 0.018 + Math.random() * 0.02,
    phase: Math.random() * Math.PI * 2
  };

  el.style.left = `${item.x}px`;
  el.style.top = `${item.y}px`;

  el.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    triggerBibleToVerse(cx, cy);

    el.remove();
    const idx = activeBibles.indexOf(item);
    if (idx !== -1) activeBibles.splice(idx, 1);
  });

  bibleLayer.appendChild(el);
  activeBibles.push(item);
}

function stepBibles() {
  if (currentView !== "verse") {
    bibleRaf = null;
    return;
  }

  for (let i = activeBibles.length - 1; i >= 0; i--) {
    const item = activeBibles[i];
    item.y += item.vy;
    item.phase += item.swaySpeed;
    const offsetX = Math.sin(item.phase) * item.swayAmp;
    const tilt = Math.cos(item.phase) * 12;

    item.el.style.top = `${item.y.toFixed(1)}px`;
    item.el.style.transform = `translateX(${offsetX.toFixed(1)}px) rotate(${tilt.toFixed(1)}deg)`;

    if (item.y > window.innerHeight + 60) {
      item.el.remove();
      activeBibles.splice(i, 1);
    }
  }

  bibleRaf = requestAnimationFrame(stepBibles);
}

function startBibleRain() {
  if (!bibleLayer) return;
  stopBibleRain();
  for (let i = 0; i < 4; i++) {
    setTimeout(spawnFallingBible, i * 280);
  }
  bibleInterval = setInterval(spawnFallingBible, 1050);
  bibleRaf = requestAnimationFrame(stepBibles);
}

function stopBibleRain() {
  if (bibleInterval) {
    clearInterval(bibleInterval);
    bibleInterval = null;
  }
  if (bibleRaf) {
    cancelAnimationFrame(bibleRaf);
    bibleRaf = null;
  }
  while (activeBibles.length > 0) {
    const item = activeBibles.pop();
    item.el.remove();
  }
  if (bibleLayer) {
    bibleLayer.innerHTML = "";
  }
}

function isMobileDevice() {
  return window.innerWidth <= 900 || /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

function getStageSize() {
  const forcedLandscape =
    document.body.classList.contains("mobile-landscape-mode") &&
    window.innerHeight > window.innerWidth &&
    window.innerWidth <= 900;
  return forcedLandscape
    ? { w: window.innerHeight, h: window.innerWidth }
    : { w: window.innerWidth, h: window.innerHeight };
}

function setMobileLandscape(enable) {
  if (enable && isMobileDevice()) {
    document.body.classList.add("mobile-landscape-mode");
    try {
      if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock("landscape").catch(() => {});
      }
    } catch (_) {}
  } else {
    document.body.classList.remove("mobile-landscape-mode");
    try {
      if (screen.orientation && screen.orientation.unlock) {
        screen.orientation.unlock();
      }
    } catch (_) {}
  }
  window.dispatchEvent(new Event("resize"));
  setTimeout(() => window.dispatchEvent(new Event("resize")), 80);
}

function showEnterScreen() {
  stopBibleRain();
  hideAllPanels();
  setGlobalBackVisibility(false);
  setMobileLandscape(false);
  setTimeout(() => {
    clearVisibleCards();
    enterScreen.classList.remove("hidden");
    hasEntered = false;
    currentView = "enter";
    viewHistory.length = 0;
  }, 240);
}

function showInfoPanel(fromBack = false) {
  stopBibleRain();
  if (!fromBack && currentView !== "info") viewHistory.push(currentView);
  currentView = "info";
  const anyOpen =
    (tiltCard && tiltCard.classList.contains("visible")) ||
    (verseCard && verseCard.classList.contains("visible")) ||
    (discordCard && discordCard.classList.contains("visible")) ||
    (helpCard && helpCard.classList.contains("visible")) ||
    (eliteCard && eliteCard.classList.contains("visible"));
  hideAllPanels();
  setGlobalBackVisibility(true);
  setTimeout(() => {
    clearVisibleCards();
    if (spatialHub) {
      spatialHub.classList.add("visible");
      spatialHub.setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => {
        spatialHub.classList.add("entered");
      });
    }
  }, anyOpen ? 240 : 0);
}

function showElitePanel(fromBack = false) {
  stopBibleRain();
  if (!fromBack && currentView !== "elite") viewHistory.push(currentView);
  currentView = "elite";
  hideAllPanels();
  setGlobalBackVisibility(true);
  setTimeout(() => {
    clearVisibleCards();
    if (eliteCard) {
      eliteCard.classList.add("visible");
      eliteCard.setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => {
        eliteCard.classList.add("entered");
      });
    }
  }, 240);
}

function showMainPanel(fromBack = false) {
  stopBibleRain();
  if (!fromBack && currentView !== "main") viewHistory.push(currentView);
  currentView = "main";
  hideAllPanels();
  setGlobalBackVisibility(true);
  setTimeout(() => {
    clearVisibleCards();
    tiltCard.classList.add("visible");
    requestAnimationFrame(() => {
      tiltCard.classList.add("entered");
    });
  }, 240);
}

function showVersePanel(fromBack = false) {
  if (!fromBack && currentView !== "verse") viewHistory.push(currentView);
  currentView = "verse";
  hideAllPanels();
  setGlobalBackVisibility(true);
  setTimeout(() => {
    clearVisibleCards();
    if (verseCard) {
      verseCard.classList.add("visible");
      verseCard.setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => {
        verseCard.classList.add("entered");
        startBibleRain();
      });
    }
  }, 240);
}

function showDiscordPanel(fromBack = false) {
  stopBibleRain();
  if (!fromBack && currentView !== "discord") viewHistory.push(currentView);
  currentView = "discord";
  hideAllPanels();
  setGlobalBackVisibility(true);
  setTimeout(() => {
    clearVisibleCards();
    if (discordCard) {
      discordCard.classList.add("visible");
      discordCard.setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => {
        discordCard.classList.add("entered");
      });
    }
  }, 240);
}

function showHelpPanel(fromBack = false) {
  stopBibleRain();
  if (!fromBack && currentView !== "help") viewHistory.push(currentView);
  currentView = "help";
  hideAllPanels();
  setGlobalBackVisibility(true);
  setTimeout(() => {
    clearVisibleCards();
    if (helpCard) {
      helpCard.classList.add("visible");
      helpCard.setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => {
        helpCard.classList.add("entered");
      });
    }
  }, 240);
}

function goBackPanel() {
  const prev = viewHistory.pop();
  if (!prev || prev === "enter") {
    showEnterScreen();
  } else if (prev === "info") {
    showInfoPanel(true);
  } else if (prev === "main") {
    showMainPanel(true);
  } else if (prev === "verse") {
    showVersePanel(true);
  } else if (prev === "discord") {
    showDiscordPanel(true);
  } else if (prev === "help") {
    showHelpPanel(true);
  } else if (prev === "elite") {
    showElitePanel(true);
  }
}

function enterExperience() {
  if (hasEntered) return;
  hasEntered = true;
  enterScreen.classList.add("hidden");
  setMobileLandscape(true);
  showInfoPanel();
  isMuted = false;
  startPlayback();
}

enterScreen.addEventListener("click", enterExperience);
enterScreen.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    enterExperience();
  }
});

if (globalBackBtn) globalBackBtn.addEventListener("click", goBackPanel);
if (globalMuteBtn) {
  globalMuteBtn.addEventListener("click", () => {
    if (isMuted || volume === 0 || video.muted) {
      isMuted = false;
      volume = lastVolume || 0.65;
      volumeSlider.value = volume;
      showToast("🔊 Audio activado");
    } else {
      lastVolume = volume;
      isMuted = true;
      volumeSlider.value = 0;
      showToast("🔇 Audio silenciado");
    }
    applyVolume();
    updateAudioUI();
  });
}
if (continueToPanelBtn) continueToPanelBtn.addEventListener("click", () => showMainPanel(false));
if (openVerseBtn) openVerseBtn.addEventListener("click", () => showVersePanel(false));
if (openDiscordInfoBtn) openDiscordInfoBtn.addEventListener("click", () => showDiscordPanel(false));
if (openHelpBtn) openHelpBtn.addEventListener("click", () => showHelpPanel(false));

function toggleEliteDrawer(forceState) {
  if (!eliteDrawer) return;
  const shouldOpen = typeof forceState === "boolean"
    ? forceState
    : !eliteDrawer.classList.contains("open");
  eliteDrawer.classList.toggle("open", shouldOpen);
  eliteDrawer.setAttribute("aria-hidden", shouldOpen ? "false" : "true");
  if (shouldOpen) {
    updateShowcase(false);
    startShowcaseAuto();
  }
}

if (openEliteBtn) openEliteBtn.addEventListener("click", () => toggleEliteDrawer());
if (closeEliteDrawerBtn) closeEliteDrawerBtn.addEventListener("click", () => toggleEliteDrawer(false));

// ===== CARRUSEL AUTOMÁTICO DE 2 CUADROS (IMÁGENES DE DISEÑOS ELITE) =====
// Cuando tengas tus imágenes, pon la ruta en `img: "./web1.webp"`, etc.
const ELITE_SLIDES = [
  { title: "PHANTOM CLOTHING · EXT", sub: "Diseños Elite", icon: "fa-store", img: "./elite1.webp" },
  { title: "PHANTOM CLOTHING · INT", sub: "Diseños Elite", icon: "fa-couch", img: "./elite2.webp" },
  { title: "SRT MOTORS · EXT", sub: "Diseños Elite", icon: "fa-car", img: "./elite3.webp" },
  { title: "SRT MOTORS · TALLER", sub: "Diseños Elite", icon: "fa-wrench", img: "./elite4.webp" },
  { title: "ROYAL AUTO IMPORT", sub: "Diseños Elite", icon: "fa-crown", img: "./elite5.webp" },
  { title: "ROYAL AUTO · VIP", sub: "Diseños Elite", icon: "fa-gem", img: "./elite6.webp" }
];

const showcaseSlotA = document.getElementById("showcaseSlotA");
const showcaseSlotB = document.getElementById("showcaseSlotB");
const showcasePrev = document.getElementById("showcasePrev");
const showcaseNext = document.getElementById("showcaseNext");
const showcaseDots = document.getElementById("showcaseDots");
const eliteBottomShowcase = document.getElementById("eliteBottomShowcase");

let showcasePage = 0;
const showcaseTotalPages = Math.ceil(ELITE_SLIDES.length / 2);
let showcaseTimer = null;

function renderShowcaseSlot(slotEl, slide) {
  if (!slotEl || !slide) return;
  if (slide.img) {
    slotEl.innerHTML = `<img src="${slide.img}" alt="${slide.title}"><div class="showcase-frame-overlay">${slide.title}</div>`;
  } else {
    slotEl.innerHTML = `<div class="showcase-placeholder"><i class="fas ${slide.icon}"></i><strong>${slide.title}</strong><span>${slide.sub}</span></div>`;
  }
}

function updateShowcase(animate = true) {
  if (!showcaseSlotA || !showcaseSlotB) return;
  const idxA = (showcasePage * 2) % ELITE_SLIDES.length;
  const idxB = (idxA + 1) % ELITE_SLIDES.length;

  const apply = () => {
    renderShowcaseSlot(showcaseSlotA, ELITE_SLIDES[idxA]);
    renderShowcaseSlot(showcaseSlotB, ELITE_SLIDES[idxB]);
    showcaseSlotA.classList.remove("fading");
    showcaseSlotB.classList.remove("fading");
  };

  if (animate) {
    showcaseSlotA.classList.add("fading");
    showcaseSlotB.classList.add("fading");
    setTimeout(apply, 210);
  } else {
    apply();
  }

  if (showcaseDots) {
    showcaseDots.innerHTML = "";
    for (let i = 0; i < showcaseTotalPages; i++) {
      const dot = document.createElement("span");
      dot.className = `showcase-dot${i === showcasePage ? " active" : ""}`;
      showcaseDots.appendChild(dot);
    }
  }
}

function nextShowcasePage() {
  showcasePage = (showcasePage + 1) % showcaseTotalPages;
  updateShowcase(true);
}

function prevShowcasePage() {
  showcasePage = (showcasePage - 1 + showcaseTotalPages) % showcaseTotalPages;
  updateShowcase(true);
}

function startShowcaseAuto() {
  clearInterval(showcaseTimer);
  showcaseTimer = setInterval(nextShowcasePage, 3800);
}

if (showcaseSlotA && showcaseSlotB) {
  updateShowcase(false);
  startShowcaseAuto();

  if (showcaseNext) {
    showcaseNext.addEventListener("click", () => {
      nextShowcasePage();
      startShowcaseAuto();
    });
  }
  if (showcasePrev) {
    showcasePrev.addEventListener("click", () => {
      prevShowcasePage();
      startShowcaseAuto();
    });
  }
  if (eliteBottomShowcase) {
    eliteBottomShowcase.addEventListener("mouseenter", () => clearInterval(showcaseTimer));
    eliteBottomShowcase.addEventListener("mouseleave", startShowcaseAuto);
  }
  showcaseSlotA.addEventListener("click", () => window.open("https://disenoselite.store/", "_blank", "noopener,noreferrer"));
  showcaseSlotB.addEventListener("click", () => window.open("https://disenoselite.store/", "_blank", "noopener,noreferrer"));
}
if (openInfoBtn) openInfoBtn.addEventListener("click", () => showInfoPanel(false));
if (openVerseFromMainBtn) openVerseFromMainBtn.addEventListener("click", () => showVersePanel(false));
if (verseToMainBtn) verseToMainBtn.addEventListener("click", () => showMainPanel(false));
if (verseToInfoBtn) verseToInfoBtn.addEventListener("click", () => showInfoPanel(false));
if (nextVerseBtn) nextVerseBtn.addEventListener("click", showNextVerse);

if (copyDiscordBtn) {
  copyDiscordBtn.addEventListener("click", () => {
    navigator.clipboard?.writeText("dzdanii_").catch(() => {});
    showToast("✓ Usuario dzdanii_ copiado");
    const span = copyDiscordBtn.querySelector("span");
    if (span) {
      span.textContent = "¡COPIADO!";
      setTimeout(() => {
        span.textContent = "COPIAR";
      }, 1800);
    }
  });
}

playToggle.addEventListener("click", () => {
  if (!playing || video.paused) {
    startPlayback();
  } else {
    pausePlayback();
  }
});

if (vinylBtn) {
  vinylBtn.addEventListener("click", () => {
    if (!playing || video.paused) {
      startPlayback();
    } else {
      pausePlayback();
    }
  });
}

if (rewindBtn) {
  rewindBtn.addEventListener("click", () => {
    video.currentTime = Math.max(0, video.currentTime - 10);
  });
}

if (forwardBtn) {
  forwardBtn.addEventListener("click", () => {
    if (!video.duration) return;
    video.currentTime = Math.min(video.duration, video.currentTime + 10);
  });
}

volumeSlider.addEventListener("input", (e) => {
  volume = parseFloat(e.target.value);
  isMuted = volume === 0;
  if (volume > 0) lastVolume = volume;
  applyVolume();
  updateAudioUI();
});

muteBtn.addEventListener("click", () => {
  if (isMuted || volume === 0 || video.muted) {
    isMuted = false;
    volume = lastVolume || 0.65;
    volumeSlider.value = volume;
  } else {
    lastVolume = volume;
    isMuted = true;
    volumeSlider.value = 0;
  }
  applyVolume();
  updateAudioUI();
});

// Barra de progreso interactiva (portada y panel principal)
video.addEventListener("loadedmetadata", () => {
  const dur = formatTime(video.duration);
  durationLabel.textContent = dur;
  if (enterDuration) enterDuration.textContent = `-${dur}`;
  if (hubDuration) hubDuration.textContent = `-${dur}`;
});

video.addEventListener("timeupdate", () => {
  if (!video.duration) return;
  const pct = (video.currentTime / video.duration) * 100;
  const cur = formatTime(video.currentTime);
  const dur = formatTime(video.duration);
  const rem = formatTime(Math.max(0, video.duration - video.currentTime));
  progressFill.style.width = `${pct}%`;
  currentTimeLabel.textContent = cur;
  durationLabel.textContent = dur;
  if (enterProgressFill) enterProgressFill.style.width = `${pct}%`;
  if (enterCurrentTime) enterCurrentTime.textContent = cur;
  if (enterDuration) enterDuration.textContent = `-${rem}`;
  if (hubProgressFill) hubProgressFill.style.width = `${pct}%`;
  if (hubCurrentTime) hubCurrentTime.textContent = cur;
  if (hubDuration) hubDuration.textContent = `-${rem}`;
});

progressTrack.addEventListener("click", (e) => {
  if (!video.duration) return;
  const rect = progressTrack.getBoundingClientRect();
  const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
  video.currentTime = ratio * video.duration;
});

updateAudioUI();

// ===== 3D TILT + SPOTLIGHT + CURSOR GLOW =====
const isFinePointer = window.matchMedia("(pointer: fine)").matches;

if (isFinePointer) {
  window.addEventListener("mousemove", (e) => {
    cursorGlow.style.opacity = "1";
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });

  window.addEventListener("mouseleave", () => {
    cursorGlow.style.opacity = "0";
  });

  tiltCard.addEventListener("mousemove", (e) => {
    const rect = tiltCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cardSpotlight.style.setProperty("--mx", `${x}px`);
    cardSpotlight.style.setProperty("--my", `${y}px`);

    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((y / rect.height) - 0.5) * -10;
    tiltCard.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  });

  tiltCard.addEventListener("mouseleave", () => {
    tiltCard.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
}

// ===== LLUVIA REALISTA CINEMATOGRÁFICA (3 CAPAS DE PROFUNDIDAD + SALPICADURAS) =====
const rainCanvas = document.getElementById("rainCanvas");
if (rainCanvas) {
  const rctx = rainCanvas.getContext("2d");
  const initRainSz = getStageSize();
  let rw = (rainCanvas.width = initRainSz.w);
  let rh = (rainCanvas.height = initRainSz.h);

  function resizeRain() {
    const sz = getStageSize();
    rw = rainCanvas.width = sz.w;
    rh = rainCanvas.height = sz.h;
  }
  window.addEventListener("resize", resizeRain);
  window.addEventListener("orientationchange", () => setTimeout(resizeRain, 120));

  const isMobileRain = window.innerWidth < 640;
  const DROP_COUNT = isMobileRain ? 130 : 260;

  const drops = Array.from({ length: DROP_COUNT }, () => {
    const depth = Math.random(); // 0 = lejos, 1 = cerca
    return {
      x: Math.random() * (rw + 180) - 40,
      y: Math.random() * rh,
      depth,
      len: 12 + depth * 28,
      vy: 10 + depth * 18,
      vx: -(1.4 + depth * 2.2),
      width: 0.55 + depth * 1.05,
      alpha: 0.1 + depth * 0.34,
      tint: Math.random() < 0.25 ? "216, 180, 254" : "215, 232, 255"
    };
  });

  const splashes = [];
  const waterRipples = [];
  let waterWaveTime = 0;

  // Barcos 3D realistas navegando por el mar nocturno en 3 niveles de profundidad
  const seaBoats = [
    { type: "sailboat",  x: 0.22, dir: 1,  speed: 11, depth: 0.30, phase: 0.4 },
    { type: "yacht",     x: 0.76, dir: -1, speed: 17, depth: 0.56, phase: 2.2 },
    { type: "speedboat", x: 0.42, dir: 1,  speed: 32, depth: 0.76, phase: 4.5 }
  ];

  function draw3DBoat(b, bx, by) {
    const sc = 0.62 + b.depth * 0.58; // Perspectiva 3D real: más pequeño lejos, más grande cerca
    const bobY = Math.sin(waterWaveTime * (1.7 + b.depth * 0.6) + b.phase) * (1.6 * sc);
    const pitch = Math.cos(waterWaveTime * (1.5 + b.depth * 0.5) + b.phase) * 0.032;

    rctx.save();
    rctx.translate(bx, by + bobY);

    // 1. Estela de espuma blanca en el agua detrás del barco
    const wakeLen = (b.type === "speedboat" ? 88 : b.type === "yacht" ? 76 : 44) * sc;
    const wg = rctx.createLinearGradient(0, 2, -b.dir * wakeLen, 2);
    wg.addColorStop(0, "rgba(224, 242, 254, 0.52)");
    wg.addColorStop(0.45, "rgba(186, 230, 253, 0.22)");
    wg.addColorStop(1, "rgba(125, 211, 252, 0)");
    rctx.fillStyle = wg;
    rctx.beginPath();
    rctx.moveTo(-b.dir * 12 * sc, 0);
    rctx.lineTo(-b.dir * wakeLen, -4.5 * sc);
    rctx.lineTo(-b.dir * wakeLen, 6.5 * sc);
    rctx.lineTo(-b.dir * 12 * sc, 4 * sc);
    rctx.closePath();
    rctx.fill();

    // 2. Reflejo líquido de las luces del barco sobre el mar oscuro
    const refW = (b.type === "yacht" ? 54 : 32) * sc;
    const refCol = b.type === "yacht" ? "253, 224, 71" : b.type === "speedboat" ? "168, 85, 247" : "186, 230, 253";
    for (let r = 0; r < 4; r++) {
      const ry = 5 + r * 3.8 * sc;
      const shift = Math.sin(waterWaveTime * 2.4 + r * 1.4 + b.phase) * 5;
      const rg = rctx.createLinearGradient(shift - refW / 2, ry, shift + refW / 2, ry);
      rg.addColorStop(0, `rgba(${refCol}, 0)`);
      rg.addColorStop(0.5, `rgba(${refCol}, ${(0.28 - r * 0.055).toFixed(3)})`);
      rg.addColorStop(1, `rgba(${refCol}, 0)`);
      rctx.fillStyle = rg;
      rctx.fillRect(shift - refW / 2, ry, refW * (1 - r * 0.14), 1.8 * sc);
    }

    rctx.rotate(pitch);
    rctx.scale(b.dir * sc, sc);

    if (b.type === "yacht") {
      // --- MEGA-YATE DE LUJO 3D ---
      // Brillo LED submarino morado/azul bajo el casco
      const led = rctx.createRadialGradient(0, 3, 2, 0, 3, 46);
      led.addColorStop(0, "rgba(168, 85, 247, 0.45)");
      led.addColorStop(0.6, "rgba(56, 189, 248, 0.18)");
      led.addColorStop(1, "rgba(56, 189, 248, 0)");
      rctx.fillStyle = led;
      rctx.fillRect(-48, -2, 96, 12);

      // Casco 3D blanco metálico + línea oscura
      const hg = rctx.createLinearGradient(0, -10, 0, 4);
      hg.addColorStop(0, "#f8fafc");
      hg.addColorStop(0.6, "#cbd5e1");
      hg.addColorStop(1, "#1e293b");
      rctx.fillStyle = hg;
      rctx.beginPath();
      rctx.moveTo(-42, 3);
      rctx.lineTo(-45, -8);
      rctx.lineTo(44, -9);
      rctx.lineTo(54, -4);
      rctx.lineTo(40, 3);
      rctx.closePath();
      rctx.fill();

      // Cubierta 1 + ventanas panorámicas iluminadas en dorado cálido
      rctx.fillStyle = "#e2e8f0";
      rctx.beginPath();
      rctx.moveTo(-34, -8);
      rctx.lineTo(-28, -18);
      rctx.lineTo(24, -18);
      rctx.lineTo(34, -8);
      rctx.closePath();
      rctx.fill();

      rctx.fillStyle = "#fef08a";
      for (let wx = -24; wx <= 16; wx += 10) {
        rctx.fillRect(wx, -15, 7, 4);
      }

      // Cubierta 2 (puente de mando) + mástil radar
      rctx.fillStyle = "#cbd5e1";
      rctx.beginPath();
      rctx.moveTo(-18, -18);
      rctx.lineTo(-12, -25);
      rctx.lineTo(14, -25);
      rctx.lineTo(20, -18);
      rctx.closePath();
      rctx.fill();
      rctx.fillStyle = "rgba(125, 211, 252, 0.85)";
      rctx.fillRect(2, -23.5, 11, 3.5);

      // Mástil radar + luz blanca superior
      rctx.strokeStyle = "#94a3b8";
      rctx.lineWidth = 1.6;
      rctx.beginPath();
      rctx.moveTo(-2, -25);
      rctx.lineTo(-6, -34);
      rctx.stroke();
      rctx.fillStyle = "#ffffff";
      rctx.beginPath();
      rctx.arc(-6, -35, 1.8, 0, Math.PI * 2);
      rctx.fill();

      // Luces de navegación (verde proa / roja popa)
      rctx.fillStyle = "#22c55e";
      rctx.beginPath();
      rctx.arc(45, -6, 1.7, 0, Math.PI * 2);
      rctx.fill();
      rctx.fillStyle = "#ef4444";
      rctx.beginPath();
      rctx.arc(-43, -6, 1.7, 0, Math.PI * 2);
      rctx.fill();
    } else if (b.type === "sailboat") {
      // --- VELERO NOCTURNO 3D BAJO LA LUNA ---
      // Casco elegante oscuro con ribete claro
      rctx.fillStyle = "#1e293b";
      rctx.beginPath();
      rctx.moveTo(-24, 2);
      rctx.lineTo(-27, -5);
      rctx.lineTo(26, -6);
      rctx.lineTo(31, -2);
      rctx.lineTo(22, 2);
      rctx.closePath();
      rctx.fill();
      rctx.fillStyle = "rgba(226, 232, 240, 0.65)";
      rctx.fillRect(-25, -5.5, 51, 1.2);

      // Mástil alto
      rctx.strokeStyle = "#cbd5e1";
      rctx.lineWidth = 1.6;
      rctx.beginPath();
      rctx.moveTo(0, -5);
      rctx.lineTo(0, -44);
      rctx.stroke();

      // Vela mayor + foque hinchados con brillo plateado lunar
      const sailG = rctx.createLinearGradient(-18, -42, 18, -8);
      sailG.addColorStop(0, "rgba(241, 245, 249, 0.92)");
      sailG.addColorStop(0.6, "rgba(148, 163, 184, 0.78)");
      sailG.addColorStop(1, "rgba(71, 85, 105, 0.75)");
      rctx.fillStyle = sailG;
      // Vela trasera
      rctx.beginPath();
      rctx.moveTo(-1, -41);
      rctx.quadraticCurveTo(-20, -24, -22, -8);
      rctx.lineTo(-1, -9);
      rctx.closePath();
      rctx.fill();
      // Vela delantera
      rctx.beginPath();
      rctx.moveTo(1.5, -39);
      rctx.quadraticCurveTo(18, -22, 25, -7);
      rctx.lineTo(1.5, -9);
      rctx.closePath();
      rctx.fill();

      // Luz de tope de mástil
      rctx.fillStyle = "#fef9c3";
      rctx.beginPath();
      rctx.arc(0, -45, 1.7, 0, Math.PI * 2);
      rctx.fill();
    } else {
      // --- LANCHA NÁUTICA BLANCA/AZUL 3D (clara forma de barco con proa alta y cubierta de madera) ---
      // Casco náutico blanco/azul marino con proa afilada
      const sg = rctx.createLinearGradient(0, -10, 0, 3);
      sg.addColorStop(0, "#f8fafc");
      sg.addColorStop(0.55, "#e2e8f0");
      sg.addColorStop(0.56, "#1d4ed8");
      sg.addColorStop(1, "#0f172a");
      rctx.fillStyle = sg;
      rctx.beginPath();
      rctx.moveTo(-26, 2.5);
      rctx.lineTo(-28, -7);
      rctx.lineTo(18, -8);
      rctx.lineTo(35, -10);
      rctx.lineTo(25, 2.5);
      rctx.closePath();
      rctx.fill();

      // Cubierta de madera teca + cabina náutica blanca con parabrisas azul
      rctx.fillStyle = "#92400e";
      rctx.fillRect(-20, -9, 36, 2);
      rctx.fillStyle = "rgba(125, 211, 252, 0.85)";
      rctx.beginPath();
      rctx.moveTo(-8, -9);
      rctx.lineTo(-2, -15.5);
      rctx.lineTo(10, -15.5);
      rctx.lineTo(15, -9);
      rctx.closePath();
      rctx.fill();

      // Antena / mástil trasero con luz de navegación blanca
      rctx.strokeStyle = "#cbd5e1";
      rctx.lineWidth = 1.2;
      rctx.beginPath();
      rctx.moveTo(-20, -9);
      rctx.lineTo(-24, -19);
      rctx.stroke();
      rctx.fillStyle = "#fef9c3";
      rctx.beginPath();
      rctx.arc(-24, -19.5, 1.5, 0, Math.PI * 2);
      rctx.fill();

      // Luces náuticas verde proa / roja popa
      rctx.fillStyle = "#22c55e";
      rctx.beginPath();
      rctx.arc(31, -8, 1.5, 0, Math.PI * 2);
      rctx.fill();
      rctx.fillStyle = "#ef4444";
      rctx.beginPath();
      rctx.arc(-26, -6, 1.5, 0, Math.PI * 2);
      rctx.fill();
    }

    rctx.restore();
  }

  // ===== MOTOR CINEMATOGRÁFICO 3D DE CALLE EN TIEMPO REAL =====
  // Tránsito real -> Choque 2 autos -> Tránsito se detiene y se desmontan curiosos ->
  // Ambulancia lenta + paramédicos rescatan -> 2 Grúas (1 por cada auto chocado) ->
  // Curiosos vuelven a sus autos y el tránsito sigue normal.
  const streetStartMs = performance.now();
  const SCENE_LOOP_SEC = 64;
  const crashSparks = [];
  const crashSmoke = [];
  let lastCrashBurstCycle = -1;
  let lastStreetFrameMs = performance.now();

  // Tránsito real de 6 autos de marcas distintas (G-Wagon, BMW M4, Porsche 911, Mustang GT, BMW Plata, SUV Negra)
  const trafficCars = [
    {
      x: 0.14, dir: 1, baseSpeed: 88, curSpeed: 88, lane: 1,
      brand: "gwagon", color: "#334155", roof: "#0f172a",
      stopSlot: 0, driverColor: "#38bdf8", hair: "#111827", hairStyle: "short", skin: "#e0ac69",
      bystanderOffset: -78, bystanderYOff: -16
    },
    {
      x: -0.06, dir: 1, baseSpeed: 82, curSpeed: 82, lane: 1,
      brand: "bmw", color: "#2563eb", roof: "#1e3a8a",
      stopSlot: 1, driverColor: "#fbbf24", hair: "#451a03", hairStyle: "fade", skin: "#f1c27d",
      bystanderOffset: -102, bystanderYOff: -14
    },
    {
      x: -0.26, dir: 1, baseSpeed: 86, curSpeed: 86, lane: 1,
      brand: "porsche", color: "#94a3b8", roof: "#334155",
      stopSlot: 2, driverColor: "#c084fc", hair: "#18181b", hairStyle: "short", skin: "#f1c27d",
      bystanderOffset: -124, bystanderYOff: -15
    },
    {
      x: 0.84, dir: -1, baseSpeed: 90, curSpeed: 90, lane: 1,
      brand: "porsche", color: "#e2e8f0", roof: "#64748b",
      stopSlot: 0, driverColor: "#f472b6", hair: "#78350f", hairStyle: "long", skin: "#f1c27d",
      bystanderOffset: 78, bystanderYOff: -16
    },
    {
      x: 1.04, dir: -1, baseSpeed: 84, curSpeed: 84, lane: 1,
      brand: "mustang", color: "#ea580c", roof: "#7c2d12",
      stopSlot: 1, driverColor: "#a3e635", hair: "#09090b", hairStyle: "short", skin: "#c68642",
      bystanderOffset: 102, bystanderYOff: -14
    },
    {
      x: 1.24, dir: -1, baseSpeed: 80, curSpeed: 80, lane: 1,
      brand: "gwagon", color: "#1e293b", roof: "#020617",
      stopSlot: 2, driverColor: "#fb7185", hair: "#451a03", hairStyle: "long", skin: "#e0ac69",
      bystanderOffset: 124, bystanderYOff: -15
    }
  ];

  function drawHeadlights(x, y, dir, colorRGB, length, spread) {
    const g = rctx.createLinearGradient(x, y, x + dir * length, y);
    g.addColorStop(0, `rgba(${colorRGB}, 0.55)`);
    g.addColorStop(0.5, `rgba(${colorRGB}, 0.18)`);
    g.addColorStop(1, `rgba(${colorRGB}, 0)`);
    rctx.beginPath();
    rctx.moveTo(x, y - 3);
    rctx.lineTo(x + dir * length, y - spread);
    rctx.lineTo(x + dir * length, y + spread);
    rctx.lineTo(x, y + 3);
    rctx.closePath();
    rctx.fillStyle = g;
    rctx.fill();
  }

  function draw3DCar(x, y, dir, bodyColor, roofColor, opts = {}) {
    const brand = opts.brand || "bmw";
    const isSUV = brand === "gwagon";
    const isSuper = brand === "lamborghini" || brand === "ferrari";
    const vs = rw < 520 ? 0.64 : rw < 840 ? 0.82 : rw > 1800 ? 1.12 : 1.0;
    const w = (opts.w || (isSUV ? 66 : isSuper ? 68 : 64)) * vs;
    const h = (opts.h || (isSUV ? 26 : isSuper ? 18 : 21)) * vs;
    const tilt = opts.tilt || 0;
    const hazard = opts.hazard || false;

    rctx.save();
    rctx.translate(x, y);
    rctx.rotate(tilt);

    // Sombra 3D suave y reflejo húmedo en el asfalto
    rctx.beginPath();
    rctx.ellipse(0, h * 0.48, w * 0.56, 6.5, 0, 0, Math.PI * 2);
    rctx.fillStyle = "rgba(0, 0, 0, 0.78)";
    rctx.fill();

    // Cono de faros LED delanteros
    if (!opts.lightsOff) {
      const beamCol = brand === "bmw" || brand === "porsche" ? "219, 234, 254" : "254, 249, 195";
      drawHeadlights(dir * (w * 0.49), 1, dir, beamCol, 92, 20);
    }

    // Voltear horizontalmente según dirección para modelar siluetas reales exactas (frente = +X)
    rctx.save();
    if (dir < 0) rctx.scale(-1, 1);

    // Gradiente metálico 3D realista para la carrocería
    const cg = rctx.createLinearGradient(0, -h * 0.85, 0, h * 0.48);
    cg.addColorStop(0, bodyColor);
    cg.addColorStop(0.55, roofColor);
    cg.addColorStop(1, "#07060c");
    rctx.fillStyle = cg;

    // Silueta real por marca
    rctx.beginPath();
    if (brand === "lamborghini") {
      // Cuña baja agresiva Lamborghini Aventador / Huracán
      rctx.moveTo(-w * 0.5, h * 0.25);
      rctx.lineTo(-w * 0.48, -h * 0.32);
      rctx.lineTo(-w * 0.22, -h * 0.72);
      rctx.lineTo(w * 0.14, -h * 0.70);
      rctx.lineTo(w * 0.49, -h * 0.12);
      rctx.lineTo(w * 0.51, h * 0.25);
      rctx.closePath();
    } else if (brand === "ferrari") {
      // Coupé aerodinámico Ferrari con curvas fluidas
      rctx.moveTo(-w * 0.5, h * 0.25);
      rctx.lineTo(-w * 0.48, -h * 0.34);
      rctx.quadraticCurveTo(-w * 0.24, -h * 0.82, w * 0.12, -h * 0.72);
      rctx.quadraticCurveTo(w * 0.36, -h * 0.34, w * 0.51, -h * 0.05);
      rctx.lineTo(w * 0.49, h * 0.26);
      rctx.closePath();
    } else if (brand === "gwagon") {
      // Mercedes G-Class cuadrada de lujo
      rctx.roundRect(-w * 0.48, -h * 0.86, w * 0.94, h * 1.12, [4, 6, 3, 3]);
    } else if (brand === "porsche") {
      // Porsche 911 techo curvo fastback icónico
      rctx.moveTo(-w * 0.5, h * 0.26);
      rctx.quadraticCurveTo(-w * 0.48, -h * 0.46, -w * 0.16, -h * 0.84);
      rctx.quadraticCurveTo(w * 0.08, -h * 0.86, w * 0.26, -h * 0.38);
      rctx.quadraticCurveTo(w * 0.46, -h * 0.30, w * 0.5, h * 0.02);
      rctx.lineTo(w * 0.48, h * 0.26);
      rctx.closePath();
    } else if (brand === "mustang") {
      // Ford Mustang GT capó largo musculoso
      rctx.moveTo(-w * 0.5, h * 0.26);
      rctx.lineTo(-w * 0.48, -h * 0.34);
      rctx.lineTo(-w * 0.24, -h * 0.82);
      rctx.lineTo(w * 0.06, -h * 0.80);
      rctx.lineTo(w * 0.24, -h * 0.38);
      rctx.lineTo(w * 0.5, -h * 0.24);
      rctx.lineTo(w * 0.5, h * 0.26);
      rctx.closePath();
    } else {
      // BMW M4 coupé deportivo
      rctx.moveTo(-w * 0.5, h * 0.26);
      rctx.lineTo(-w * 0.47, -h * 0.32);
      rctx.lineTo(-w * 0.22, -h * 0.82);
      rctx.lineTo(w * 0.10, -h * 0.80);
      rctx.lineTo(w * 0.28, -h * 0.36);
      rctx.lineTo(w * 0.5, -h * 0.16);
      rctx.lineTo(w * 0.5, h * 0.26);
      rctx.closePath();
    }
    rctx.fill();

    // Brillo especular metálico en el borde superior de la carrocería
    rctx.strokeStyle = "rgba(255, 255, 255, 0.26)";
    rctx.lineWidth = 1;
    rctx.stroke();

    // Detalles exclusivos por marca
    if (brand === "gwagon") {
      // Llanta de repuesto trasera icónica de la G-Wagon
      rctx.fillStyle = "#111827";
      rctx.fillRect(-w * 0.54, -h * 0.58, 5, h * 0.56);
      rctx.strokeStyle = "#94a3b8";
      rctx.strokeRect(-w * 0.54, -h * 0.58, 5, h * 0.56);
    } else if (brand === "lamborghini") {
      // Alerón trasero negro de fibra de carbono + toma de aire lateral
      rctx.fillStyle = "#09090b";
      rctx.fillRect(-w * 0.52, -h * 0.54, 10, 2.5);
      rctx.fillRect(-w * 0.46, -h * 0.52, 2.5, 5);
      rctx.fillStyle = "rgba(0, 0, 0, 0.65)";
      rctx.beginPath();
      rctx.moveTo(-w * 0.12, -h * 0.14);
      rctx.lineTo(-w * 0.24, -h * 0.14);
      rctx.lineTo(-w * 0.18, h * 0.10);
      rctx.closePath();
      rctx.fill();
    } else if (brand === "ferrari") {
      // Branquia lateral deportiva + difusor trasero
      rctx.fillStyle = "rgba(0, 0, 0, 0.58)";
      rctx.fillRect(-w * 0.16, -h * 0.10, 12, 3.5);
      rctx.fillStyle = "#facc15";
      rctx.fillRect(w * 0.16, -h * 0.18, 3, 2.5); // Escudito amarillo
    }

    // Ventanas polarizadas 3D con reflejo cielo + pilar central
    const winGrad = rctx.createLinearGradient(0, -h * 0.78, 0, -h * 0.28);
    winGrad.addColorStop(0, "rgba(186, 230, 253, 0.68)");
    winGrad.addColorStop(1, "rgba(15, 23, 42, 0.88)");
    rctx.fillStyle = winGrad;
    rctx.beginPath();
    if (brand === "gwagon") {
      rctx.roundRect(-w * 0.36, -h * 0.74, w * 0.66, h * 0.36, 2);
    } else if (isSuper) {
      rctx.moveTo(-w * 0.18, -h * 0.62);
      rctx.lineTo(w * 0.10, -h * 0.62);
      rctx.lineTo(w * 0.26, -h * 0.26);
      rctx.lineTo(-w * 0.20, -h * 0.26);
      rctx.closePath();
    } else {
      rctx.moveTo(-w * 0.22, -h * 0.70);
      rctx.lineTo(w * 0.08, -h * 0.70);
      rctx.lineTo(w * 0.24, -h * 0.32);
      rctx.lineTo(-w * 0.28, -h * 0.32);
      rctx.closePath();
    }
    rctx.fill();

    // Pilar central de puerta + espejo retrovisor + manija cromada
    rctx.fillStyle = "#09090b";
    rctx.fillRect(-w * 0.03, -h * 0.72, 2.2, h * 0.42);
    rctx.fillRect(w * 0.16, -h * 0.36, 3.8, 2.4); // Espejo retrovisor
    rctx.fillStyle = "rgba(226, 232, 240, 0.75)";
    rctx.fillRect(-w * 0.06, -h * 0.16, 4.5, 1.4); // Manija

    // Faldón inferior oscuro 3D
    rctx.fillStyle = "#09090b";
    rctx.fillRect(-w * 0.46, h * 0.20, w * 0.92, 3);

    // Llantas 3D realistas con rines multi-radio y pinza de freno
    const wheelR = isSUV ? 7.6 : 6.4;
    const wheelY = h * 0.28;
    const caliperCol = brand === "lamborghini" || brand === "ferrari" ? "#facc15" : "#ef4444";
    for (const wx of [-w * 0.30, w * 0.30]) {
      // Paso de rueda oscuro
      rctx.beginPath();
      rctx.arc(wx, wheelY, wheelR + 1.5, Math.PI, 0);
      rctx.fillStyle = "#050508";
      rctx.fill();

      // Neumático
      rctx.beginPath();
      rctx.arc(wx, wheelY, wheelR, 0, Math.PI * 2);
      rctx.fillStyle = "#0a0a0f";
      rctx.fill();

      // Rin metálico + pinza de freno
      rctx.beginPath();
      rctx.arc(wx, wheelY, wheelR * 0.6, 0, Math.PI * 2);
      rctx.fillStyle = brand === "gwagon" ? "#475569" : "#cbd5e1";
      rctx.fill();

      rctx.fillStyle = caliperCol;
      rctx.fillRect(wx - 1.5, wheelY - 2.6, 2.2, 2.2);

      // Centro del rin
      rctx.beginPath();
      rctx.arc(wx, wheelY, 1.5, 0, Math.PI * 2);
      rctx.fillStyle = "#0f172a";
      rctx.fill();
    }

    // Faros LED delanteros reales
    rctx.fillStyle = brand === "bmw" ? "#bae6fd" : "#fef9c3";
    rctx.fillRect(w * 0.43, -h * 0.14, 5.5, 3.2);

    // Luces traseras LED por marca (brillan fuerte al frenar)
    rctx.fillStyle = opts.braking ? "#ff1f1f" : "#ef4444";
    if (brand === "mustang") {
      // 3 barras LED clásicas del Mustang
      rctx.fillRect(-w * 0.50, -h * 0.22, 3, 5);
      rctx.fillRect(-w * 0.46, -h * 0.22, 2, 5);
    } else if (brand === "porsche") {
      rctx.fillRect(-w * 0.50, -h * 0.20, 6, 2.6);
    } else {
      rctx.fillRect(-w * 0.50, -h * 0.18, 4.5, 4);
    }

    if (opts.braking) {
      const bg = rctx.createRadialGradient(-w * 0.49, -h * 0.14, 1, -w * 0.49, -h * 0.14, 24);
      bg.addColorStop(0, "rgba(239, 68, 68, 0.85)");
      bg.addColorStop(0.5, "rgba(239, 68, 68, 0.28)");
      bg.addColorStop(1, "rgba(239, 68, 68, 0)");
      rctx.fillStyle = bg;
      rctx.beginPath();
      rctx.arc(-w * 0.49, -h * 0.14, 24, 0, Math.PI * 2);
      rctx.fill();
    }

    // Intermitentes de emergencia (cuando chocan)
    if (hazard && Math.floor(performance.now() / 260) % 2 === 0) {
      rctx.fillStyle = "rgba(251, 146, 60, 0.96)";
      rctx.beginPath();
      rctx.arc(w * 0.46, -1, 4.5, 0, Math.PI * 2);
      rctx.arc(-w * 0.47, -1, 4.5, 0, Math.PI * 2);
      rctx.fill();
    }

    rctx.restore();
    rctx.restore();
  }

  function draw3DAmbulance(x, y, dir, sirenOn) {
    const vs = rw < 520 ? 0.66 : rw < 840 ? 0.82 : rw > 1800 ? 1.12 : 1.0;
    const w = 78 * vs;
    const h = 30 * vs;
    rctx.save();
    rctx.translate(x, y);

    // Sombra 3D
    rctx.beginPath();
    rctx.ellipse(0, h * 0.48, w * 0.56, 7, 0, 0, Math.PI * 2);
    rctx.fillStyle = "rgba(0, 0, 0, 0.78)";
    rctx.fill();

    // Faros
    drawHeadlights(dir * (w * 0.48), 3, dir, "255, 255, 240", 96, 20);

    // Caja médica 3D blanca + franja roja
    const ag = rctx.createLinearGradient(0, -h * 0.75, 0, h * 0.4);
    ag.addColorStop(0, "#f8fafc");
    ag.addColorStop(0.75, "#cbd5e1");
    ag.addColorStop(1, "#475569");
    rctx.fillStyle = ag;
    rctx.beginPath();
    rctx.roundRect(-w / 2, -h * 0.65, w, h * 0.98, 6);
    rctx.fill();

    // Franja roja lateral
    rctx.fillStyle = "#dc2626";
    rctx.fillRect(-w * 0.48, -2, w * 0.96, 4.5);

    // Cruz médica roja
    rctx.fillStyle = "#ef4444";
    rctx.fillRect(-14, -h * 0.5, 4, 12);
    rctx.fillRect(-18, -h * 0.5 + 4, 12, 4);

    // Parabrisas cabina
    rctx.fillStyle = "rgba(125, 211, 252, 0.72)";
    rctx.fillRect(dir > 0 ? w * 0.24 : -w * 0.44, -h * 0.52, w * 0.2, h * 0.34);

    // Llantas
    for (const wx of [-w * 0.3, w * 0.3]) {
      rctx.beginPath();
      rctx.arc(wx, h * 0.34, 7, 0, Math.PI * 2);
      rctx.fillStyle = "#09090b";
      rctx.fill();
      rctx.beginPath();
      rctx.arc(wx, h * 0.34, 3.2, 0, Math.PI * 2);
      rctx.fillStyle = "#e2e8f0";
      rctx.fill();
    }

    // Sirena roja y azul parpadeante con reflejo en el agua y la lluvia
    if (sirenOn) {
      const redPhase = Math.floor(performance.now() / 160) % 2 === 0;
      const sx = dir > 0 ? w * 0.14 : -w * 0.14;
      const sy = -h * 0.72;
      const col = redPhase ? "239, 68, 68" : "59, 130, 246";

      rctx.fillStyle = redPhase ? "#ef4444" : "#3b82f6";
      rctx.fillRect(sx - 6, sy, 12, 4.5);

      const sg = rctx.createRadialGradient(sx, sy, 2, sx, sy, 52);
      sg.addColorStop(0, `rgba(${col}, 0.95)`);
      sg.addColorStop(0.4, `rgba(${col}, 0.38)`);
      sg.addColorStop(1, `rgba(${col}, 0)`);
      rctx.fillStyle = sg;
      rctx.beginPath();
      rctx.arc(sx, sy, 52, 0, Math.PI * 2);
      rctx.fill();

      // Reflejo de la sirena en el asfalto mojado
      const rf = rctx.createRadialGradient(sx, h * 0.65, 2, sx, h * 0.65, 58);
      rf.addColorStop(0, `rgba(${col}, 0.36)`);
      rf.addColorStop(1, `rgba(${col}, 0)`);
      rctx.fillStyle = rf;
      rctx.fillRect(sx - 58, h * 0.35, 116, 42);
    }

    rctx.restore();
  }

  function draw3DTowTruck(x, y, dir, carryingCar) {
    const vs = rw < 520 ? 0.66 : rw < 840 ? 0.82 : rw > 1800 ? 1.12 : 1.0;
    const w = 80 * vs;
    const h = 28 * vs;
    rctx.save();
    rctx.translate(x, y);

    // Sombra 3D
    rctx.beginPath();
    rctx.ellipse(0, h * 0.5, w * 0.58, 7, 0, 0, Math.PI * 2);
    rctx.fillStyle = "rgba(0, 0, 0, 0.78)";
    rctx.fill();

    drawHeadlights(dir * (w * 0.48), 2, dir, "254, 240, 138", 92, 18);

    // Plataforma trasera de la grúa
    rctx.fillStyle = "#1f2937";
    rctx.fillRect(-w * 0.52, 0, w * 0.62, 10);

    // Cabina amarilla/negra 3D
    const tg = rctx.createLinearGradient(0, -h * 0.7, 0, h * 0.35);
    tg.addColorStop(0, "#f59e0b");
    tg.addColorStop(0.8, "#b45309");
    tg.addColorStop(1, "#1c1917");
    rctx.fillStyle = tg;
    rctx.beginPath();
    rctx.roundRect(w * 0.04, -h * 0.65, w * 0.44, h * 0.98, 5);
    rctx.fill();

    // Parabrisas
    rctx.fillStyle = "rgba(186, 230, 253, 0.68)";
    rctx.fillRect(w * 0.24, -h * 0.52, w * 0.2, h * 0.36);

    // Brazo grúa / pluma metálica 3D + cable gancho
    rctx.strokeStyle = "#facc15";
    rctx.lineWidth = 4;
    rctx.beginPath();
    rctx.moveTo(-w * 0.05, 0);
    rctx.lineTo(-w * 0.56, -h * 0.72);
    rctx.stroke();

    rctx.strokeStyle = "#e2e8f0";
    rctx.lineWidth = 1.6;
    rctx.beginPath();
    rctx.moveTo(-w * 0.56, -h * 0.72);
    rctx.lineTo(-w * 0.56, carryingCar ? -2 : 8);
    rctx.stroke();

    // Baliza ámbar parpadeante en el techo
    const amberOn = Math.floor(performance.now() / 180) % 2 === 0;
    if (amberOn) {
      const bx = w * 0.22;
      const by = -h * 0.72;
      const ag = rctx.createRadialGradient(bx, by, 1, bx, by, 38);
      ag.addColorStop(0, "rgba(251, 191, 36, 0.98)");
      ag.addColorStop(0.4, "rgba(245, 158, 11, 0.4)");
      ag.addColorStop(1, "rgba(245, 158, 11, 0)");
      rctx.fillStyle = ag;
      rctx.beginPath();
      rctx.arc(bx, by, 38, 0, Math.PI * 2);
      rctx.fill();
    }

    // Llantas
    for (const wx of [-w * 0.34, w * 0.32]) {
      rctx.beginPath();
      rctx.arc(wx, h * 0.36, 7, 0, Math.PI * 2);
      rctx.fillStyle = "#09090b";
      rctx.fill();
      rctx.beginPath();
      rctx.arc(wx, h * 0.36, 3, 0, Math.PI * 2);
      rctx.fillStyle = "#fde047";
      rctx.fill();
    }

    rctx.restore();
  }

  function draw3DPoliceCar(x, y, dir, sirenOn) {
    const vs = rw < 520 ? 0.66 : rw < 840 ? 0.82 : rw > 1800 ? 1.12 : 1.0;
    const w = 68 * vs;
    const h = 22 * vs;
    rctx.save();
    rctx.translate(x, y);

    // Sombra 3D
    rctx.beginPath();
    rctx.ellipse(0, h * 0.48, w * 0.56, 6.5, 0, 0, Math.PI * 2);
    rctx.fillStyle = "rgba(0, 0, 0, 0.8)";
    rctx.fill();

    // Faros LED intensos
    drawHeadlights(dir * (w * 0.49), 1, dir, "224, 242, 254", 104, 22);

    rctx.save();
    if (dir < 0) rctx.scale(-1, 1);

    // Carrocería sedán interceptor negro + puertas blancas de patrulla
    rctx.fillStyle = "#0f172a";
    rctx.beginPath();
    rctx.moveTo(-w * 0.5, h * 0.26);
    rctx.lineTo(-w * 0.48, -h * 0.30);
    rctx.lineTo(-w * 0.22, -h * 0.80);
    rctx.lineTo(w * 0.12, -h * 0.80);
    rctx.lineTo(w * 0.28, -h * 0.34);
    rctx.lineTo(w * 0.50, -h * 0.18);
    rctx.lineTo(w * 0.50, h * 0.26);
    rctx.closePath();
    rctx.fill();

    // Puertas blancas de policía + franja azul
    rctx.fillStyle = "#f8fafc";
    rctx.fillRect(-w * 0.20, -h * 0.30, w * 0.42, h * 0.52);
    rctx.fillStyle = "#2563eb";
    rctx.fillRect(-w * 0.20, -h * 0.04, w * 0.42, 3.2);

    // Defensa delantera táctica (push bumper)
    rctx.fillStyle = "#1e293b";
    rctx.fillRect(w * 0.49, -h * 0.22, 3.5, h * 0.48);

    // Ventanas polarizadas
    rctx.fillStyle = "rgba(186, 230, 253, 0.65)";
    rctx.beginPath();
    rctx.moveTo(-w * 0.20, -h * 0.70);
    rctx.lineTo(w * 0.10, -h * 0.70);
    rctx.lineTo(w * 0.24, -h * 0.34);
    rctx.lineTo(-w * 0.26, -h * 0.34);
    rctx.closePath();
    rctx.fill();

    // Llantas interceptor
    for (const wx of [-w * 0.30, w * 0.30]) {
      rctx.beginPath();
      rctx.arc(wx, h * 0.28, 6.6, 0, Math.PI * 2);
      rctx.fillStyle = "#09090b";
      rctx.fill();
      rctx.beginPath();
      rctx.arc(wx, h * 0.28, 3.2, 0, Math.PI * 2);
      rctx.fillStyle = "#94a3b8";
      rctx.fill();
    }

    // Faros y luces traseras
    rctx.fillStyle = "#e0f2fe";
    rctx.fillRect(w * 0.44, -h * 0.14, 5, 3.5);
    rctx.fillStyle = "#ef4444";
    rctx.fillRect(-w * 0.50, -h * 0.16, 4.5, 4);

    // Barra de sirenas roja y azul en el techo con reflejo en el asfalto mojado
    if (sirenOn) {
      const redPhase = Math.floor(performance.now() / 130) % 2 === 0;
      const col = redPhase ? "239, 68, 68" : "59, 130, 246";
      const sx = -w * 0.04;
      const sy = -h * 0.88;

      rctx.fillStyle = "#ef4444";
      rctx.fillRect(sx - 6, sy, 6, 3.8);
      rctx.fillStyle = "#3b82f6";
      rctx.fillRect(sx, sy, 6, 3.8);

      const sg = rctx.createRadialGradient(sx, sy, 2, sx, sy, 54);
      sg.addColorStop(0, `rgba(${col}, 0.96)`);
      sg.addColorStop(0.4, `rgba(${col}, 0.42)`);
      sg.addColorStop(1, `rgba(${col}, 0)`);
      rctx.fillStyle = sg;
      rctx.beginPath();
      rctx.arc(sx, sy, 54, 0, Math.PI * 2);
      rctx.fill();

      // Reflejo en el asfalto mojado
      const rf = rctx.createRadialGradient(sx, h * 0.65, 2, sx, h * 0.65, 58);
      rf.addColorStop(0, `rgba(${col}, 0.38)`);
      rf.addColorStop(1, `rgba(${col}, 0)`);
      rctx.fillStyle = rf;
      rctx.fillRect(sx - 58, h * 0.3, 116, 40);
    }

    rctx.restore();
    rctx.restore();
  }

  function drawTrafficCone(x, y) {
    rctx.save();
    rctx.translate(x, y);
    rctx.fillStyle = "#0f172a";
    rctx.fillRect(-4.5, 1.5, 9, 2.2);
    rctx.fillStyle = "#f97316";
    rctx.beginPath();
    rctx.moveTo(-3.6, 1.5);
    rctx.lineTo(0, -8.5);
    rctx.lineTo(3.6, 1.5);
    rctx.closePath();
    rctx.fill();
    rctx.fillStyle = "#f8fafc";
    rctx.fillRect(-2.0, -4.2, 4.0, 1.8);
    rctx.restore();
  }

  function drawPerson(x, y, color, walkPhase, carrying, opts = {}) {
    const vs = rw < 520 ? 0.78 : rw < 840 ? 0.90 : rw > 1800 ? 1.10 : 1.0;
    const sc = (opts.scale || 1.22) * vs;
    const skin = opts.skin || "#f1c27d";
    const hairCol = opts.hair || "#18181b";
    const hairStyle = opts.hairStyle || "short";
    const pantsCol = opts.pants || "#1e293b";
    const faceDir = opts.recordingDir || opts.photoDir || opts.facing || 0;
    const swing = opts.seated ? 0 : Math.sin(walkPhase) * 3.8;
    const armSwing = opts.seated ? 0 : -Math.sin(walkPhase) * 3.2;

    rctx.save();
    rctx.translate(x, y);
    if (opts.lean) rctx.rotate(opts.lean);
    rctx.scale(sc, sc);

    // Sombra realista en el piso mojado
    if (!opts.seated) {
      rctx.beginPath();
      rctx.ellipse(0, 12.6, 5.2, 1.9, 0, 0, Math.PI * 2);
      rctx.fillStyle = "rgba(0, 0, 0, 0.62)";
      rctx.fill();
    }

    // Piernas articuladas (pantalón + tenis/pies con suela blanca)
    const lx = opts.seated ? -2.1 : -1.6 - swing;
    const ly = opts.seated ? 10.6 : 11.4;
    const rx = opts.seated ? 2.1 : 1.6 + swing;
    const ry = opts.seated ? 10.6 : 11.4;

    rctx.strokeStyle = pantsCol;
    rctx.lineWidth = 2.5;
    rctx.lineCap = "round";
    rctx.beginPath();
    if (opts.seated) {
      // Piernas flexionadas sentadas en el banco
      rctx.moveTo(-1.8, 3.2);
      rctx.lineTo(-2.3, 6.2);
      rctx.lineTo(lx, ly);
      rctx.moveTo(1.8, 3.2);
      rctx.lineTo(2.3, 6.2);
      rctx.lineTo(rx, ry);
    } else {
      rctx.moveTo(-1.5, 3.2);
      rctx.lineTo(lx, ly);
      rctx.moveTo(1.5, 3.2);
      rctx.lineTo(rx, ry);
    }
    rctx.stroke();

    // Pies / tenis deportivos con suela clara
    const footDir = faceDir >= 0 ? 1 : -1;
    for (const [fx, fy] of [[lx, ly], [rx, ry]]) {
      rctx.fillStyle = "#0f172a";
      rctx.beginPath();
      rctx.roundRect(fx - 1.5, fy - 0.8, 3.8 * footDir, 2.2, 1);
      rctx.fill();
      rctx.fillStyle = "#f8fafc";
      rctx.fillRect(fx - 1.3, fy + 1.0, 3.4 * footDir, 0.7);
    }

    // Brazo trasero balanceándose
    const phoneDir = opts.recordingDir || opts.photoDir || 0;
    if (!phoneDir && !carrying) {
      rctx.strokeStyle = color;
      rctx.lineWidth = 2.0;
      rctx.beginPath();
      rctx.moveTo(-3.2, -4.4);
      rctx.lineTo(-4.2 - armSwing * 0.5, 1.5);
      rctx.stroke();
      // Mano izquierda
      rctx.beginPath();
      rctx.arc(-4.2 - armSwing * 0.5, 2.0, 1.15, 0, Math.PI * 2);
      rctx.fillStyle = skin;
      rctx.fill();
    }

    // Torso con volumen 3D (chaqueta/camisa + cuello)
    const torsoGrad = rctx.createLinearGradient(-4, -6, 4, 4);
    torsoGrad.addColorStop(0, color);
    torsoGrad.addColorStop(1, "rgba(15, 23, 42, 0.85)");
    rctx.fillStyle = torsoGrad;
    rctx.beginPath();
    rctx.roundRect(-4.1, -6.2, 8.2, 10.2, 2.4);
    rctx.fill();

    // Franja reflectante si es paramédico
    if (opts.medic) {
      rctx.fillStyle = "#e2e8f0";
      rctx.fillRect(-3.8, -1.2, 7.6, 1.4);
    }

    // Cuello
    rctx.fillStyle = skin;
    rctx.fillRect(-1.1, -7.2, 2.2, 1.5);

    // Brazo delantero articulado + mano
    if (carrying) {
      rctx.strokeStyle = color;
      rctx.lineWidth = 2.0;
      rctx.beginPath();
      rctx.moveTo(0, -4.0);
      rctx.lineTo(carrying * 6.5, -1.5);
      rctx.stroke();
      rctx.beginPath();
      rctx.arc(carrying * 6.8, -1.4, 1.2, 0, Math.PI * 2);
      rctx.fillStyle = skin;
      rctx.fill();
    } else if (phoneDir) {
      const px = phoneDir * 7.6;
      const py = -7.2;
      // Brazo levantado sosteniendo el celular
      rctx.strokeStyle = color;
      rctx.lineWidth = 2.0;
      rctx.beginPath();
      rctx.moveTo(phoneDir * 2.8, -4.2);
      rctx.lineTo(phoneDir * 5.2, -4.0);
      rctx.lineTo(px, py + 1.4);
      rctx.stroke();
      // Mano sosteniendo el celular
      rctx.beginPath();
      rctx.arc(px, py + 1.2, 1.25, 0, Math.PI * 2);
      rctx.fillStyle = skin;
      rctx.fill();

      // Teléfono celular + pantalla brillante
      rctx.fillStyle = "#0f172a";
      rctx.fillRect(px - 1.6, py - 2.5, 3.2, 4.8);
      rctx.fillStyle = "#e0f2fe";
      rctx.fillRect(px - 1.1, py - 2.0, 2.2, 3.6);

      // Resplandor de la pantalla sobre el rostro
      const sg = rctx.createRadialGradient(px, py, 0.5, px, py, 10.5);
      sg.addColorStop(0, "rgba(186, 230, 253, 0.7)");
      sg.addColorStop(1, "rgba(56, 189, 248, 0)");
      rctx.fillStyle = sg;
      rctx.beginPath();
      rctx.arc(px, py, 10.5, 0, Math.PI * 2);
      rctx.fill();

      // Punto rojo REC parpadeante si está grabando el choque
      if (opts.recordingDir && Math.floor(performance.now() / 420) % 2 === 0) {
        rctx.fillStyle = "#ef4444";
        rctx.beginPath();
        rctx.arc(px + phoneDir * 0.4, py - 1.2, 1.0, 0, Math.PI * 2);
        rctx.fill();
      }

      // Flash blanco al tirar foto
      if (opts.photoFlash && opts.photoFlash > 0.05) {
        const fg = rctx.createRadialGradient(px + phoneDir * 2, py, 1, px + phoneDir * 2, py, 26 * opts.photoFlash);
        fg.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, opts.photoFlash * 1.1).toFixed(2)})`);
        fg.addColorStop(0.35, `rgba(224, 242, 254, ${(opts.photoFlash * 0.6).toFixed(2)})`);
        fg.addColorStop(1, "rgba(255, 255, 255, 0)");
        rctx.fillStyle = fg;
        rctx.beginPath();
        rctx.arc(px + phoneDir * 2, py, 26 * opts.photoFlash, 0, Math.PI * 2);
        rctx.fill();
      }

      // Segundo brazo relajado
      rctx.strokeStyle = color;
      rctx.lineWidth = 1.9;
      rctx.beginPath();
      rctx.moveTo(-phoneDir * 3.0, -4.4);
      rctx.lineTo(-phoneDir * 3.8, 1.4);
      rctx.stroke();
      rctx.beginPath();
      rctx.arc(-phoneDir * 3.8, 1.9, 1.1, 0, Math.PI * 2);
      rctx.fillStyle = skin;
      rctx.fill();
    } else {
      rctx.strokeStyle = color;
      rctx.lineWidth = 2.0;
      rctx.beginPath();
      rctx.moveTo(3.2, -4.4);
      rctx.lineTo(4.2 + armSwing * 0.5, 1.5);
      rctx.stroke();
      // Mano derecha
      rctx.beginPath();
      rctx.arc(4.2 + armSwing * 0.5, 2.0, 1.15, 0, Math.PI * 2);
      rctx.fillStyle = skin;
      rctx.fill();
    }

    // Cabello largo trasero (si tiene estilo largo)
    if (hairStyle === "long") {
      rctx.fillStyle = hairCol;
      rctx.beginPath();
      rctx.roundRect(-4.1, -13.2, 8.2, 9.2, 3.6);
      rctx.fill();
    }

    // Cabeza con contorno natural
    rctx.beginPath();
    rctx.arc(0, -10.2, 3.7, 0, Math.PI * 2);
    rctx.fillStyle = skin;
    rctx.fill();

    // Cabello superior detallado (corto, fade o largo con flequillo)
    rctx.fillStyle = hairCol;
    rctx.beginPath();
    if (hairStyle === "fade") {
      rctx.arc(0, -11.0, 3.6, Math.PI * 1.08, Math.PI * 1.92);
      rctx.lineTo(3.2, -11.6);
      rctx.lineTo(-3.2, -11.6);
      rctx.closePath();
    } else {
      rctx.arc(0, -10.6, 3.85, Math.PI * 0.96, Math.PI * 2.04);
      rctx.quadraticCurveTo(0, -11.6, -3.8, -10.5);
      rctx.closePath();
    }
    rctx.fill();

    // Rostro detallado: CEJAS, OJOS (blanco + pupila) y BOCA
    const gaze = faceDir * 0.7;
    // Cejas
    rctx.strokeStyle = hairCol;
    rctx.lineWidth = 0.7;
    rctx.beginPath();
    rctx.moveTo(-2.1 + gaze, -11.2);
    rctx.lineTo(-0.6 + gaze, -11.3);
    rctx.moveTo(0.6 + gaze, -11.3);
    rctx.lineTo(2.1 + gaze, -11.2);
    rctx.stroke();

    // Ojos (cerrados suavemente al besarse, o esclerótica blanca + pupila oscura)
    for (const ex of [-1.3 + gaze, 1.3 + gaze]) {
      if (opts.eyesClosed) {
        rctx.strokeStyle = "#09090b";
        rctx.lineWidth = 0.65;
        rctx.beginPath();
        rctx.arc(ex, -10.1, 0.7, 0.15, Math.PI - 0.15);
        rctx.stroke();
      } else {
        rctx.fillStyle = "#ffffff";
        rctx.beginPath();
        rctx.ellipse(ex, -10.2, 0.72, 0.56, 0, 0, Math.PI * 2);
        rctx.fill();
        rctx.fillStyle = "#09090b";
        rctx.beginPath();
        rctx.arc(ex + gaze * 0.25, -10.2, 0.38, 0, Math.PI * 2);
        rctx.fill();
      }
    }

    // Boca expresiva (asombro al grabar choque, sonrisa en parejas/paseo, o normal)
    rctx.strokeStyle = "#7c2d12";
    rctx.lineWidth = 0.65;
    if (opts.recordingDir) {
      // Boca abierta de asombro viendo el choque
      rctx.fillStyle = "#7c2d12";
      rctx.beginPath();
      rctx.ellipse(gaze, -8.3, 0.7, 0.55, 0, 0, Math.PI * 2);
      rctx.fill();
    } else if (opts.seated) {
      // Sonrisa relajada en los banquitos
      rctx.beginPath();
      rctx.arc(gaze, -8.7, 1.1, 0.2, Math.PI - 0.2);
      rctx.stroke();
    } else {
      rctx.beginPath();
      rctx.moveTo(-0.9 + gaze, -8.3);
      rctx.lineTo(0.9 + gaze, -8.3);
      rctx.stroke();
    }

    // Brazo abrazando a su pareja en el banquito
    if (opts.hugDir) {
      rctx.strokeStyle = color;
      rctx.lineWidth = 2.0;
      rctx.beginPath();
      rctx.moveTo(opts.hugDir * 2.5, -3.5);
      rctx.quadraticCurveTo(opts.hugDir * 6.5, -4.5, opts.hugDir * 8.5, -2.2);
      rctx.stroke();
    }

    // Gorra de policía + placa dorada si es oficial
    if (opts.police) {
      rctx.fillStyle = "#facc15";
      rctx.fillRect(1.2, -4.6, 1.8, 1.8); // Placa en el pecho
      rctx.fillStyle = "#1e3a8a";
      rctx.beginPath();
      rctx.roundRect(-4.0, -14.8, 8.0, 2.8, 1.2);
      rctx.fill();
      rctx.fillStyle = "#0f172a";
      rctx.fillRect(-3.6, -12.4, 7.6, 1.0); // Visera
      rctx.fillStyle = "#fde047";
      rctx.fillRect(-0.8, -14.1, 1.6, 1.2); // Escudo en gorra
    }

    // Paraguas 3D bajo la lluvia
    if (opts.umbrella) {
      rctx.strokeStyle = "#cbd5e1";
      rctx.lineWidth = 1.1;
      rctx.beginPath();
      rctx.moveTo(3.6, -2.5);
      rctx.lineTo(3.6, -21.5);
      rctx.stroke();

      const ug = rctx.createLinearGradient(3.6, -24, 3.6, -16);
      ug.addColorStop(0, opts.umbrella);
      ug.addColorStop(1, "rgba(15, 23, 42, 0.92)");
      rctx.fillStyle = ug;
      rctx.beginPath();
      rctx.arc(3.6, -16.5, 10.5, Math.PI, 0);
      rctx.closePath();
      rctx.fill();

      // Brillo húmedo sobre la cúpula del paraguas
      rctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
      rctx.lineWidth = 0.8;
      rctx.beginPath();
      rctx.arc(3.6, -16.5, 9.6, Math.PI * 1.15, Math.PI * 1.72);
      rctx.stroke();
    }

    rctx.restore();
  }

  // Peatones paseando por la acera del malecón con paraguas 3D y tirando fotos
  const sidewalkWalkers = [
    { x: 0.18, dir: 1,  speed: 19, color: "#c084fc", skin: "#e0ac69", hair: "#18181b", hairStyle: "long",  umbrella: "#9333ea", pauseT: 0, flashT: 0, photoCooldown: 3.5 },
    { x: 0.42, dir: -1, speed: 16, color: "#34d399", skin: "#f1c27d", hair: "#451a03", hairStyle: "fade",  umbrella: null,      pauseT: 0, flashT: 0, photoCooldown: 4.5 },
    { x: 0.64, dir: 1,  speed: 21, color: "#f472b6", skin: "#c68642", hair: "#09090b", hairStyle: "long",  umbrella: "#e11d48", pauseT: 0, flashT: 0, photoCooldown: 5.1 },
    { x: 0.85, dir: -1, speed: 17, color: "#60a5fa", skin: "#f1c27d", hair: "#92400e", hairStyle: "short", umbrella: "#0ea5e9", pauseT: 0, flashT: 0, photoCooldown: 6.0 },
    { x: 0.05, dir: 1,  speed: 15, color: "#fbbf24", skin: "#d2996c", hair: "#18181b", hairStyle: "fade",  umbrella: "#1e293b", pauseT: 0, flashT: 0, photoCooldown: 7.4 },
    { x: 0.52, dir: -1, speed: 18, color: "#e879f9", skin: "#f1c27d", hair: "#18181b", hairStyle: "long",  umbrella: null,      pauseT: 0, flashT: 0, photoCooldown: 3.2 }
  ];

  // Banquitos 3D en la acera con parejas sentadas
  const sidewalkBenches = [
    { xRatio: 0.11, colA: "#a855f7", hairA: "#09090b", colB: "#f472b6", hairB: "#451a03", seed: 0.4 },
    { xRatio: 0.32, colA: "#38bdf8", hairA: "#78350f", colB: "#e879f9", hairB: "#18181b", seed: 2.1 },
    { xRatio: 0.68, colA: "#22c55e", hairA: "#18181b", colB: "#fbbf24", hairB: "#92400e", seed: 4.3 },
    { xRatio: 0.82, colA: "#f97316", hairA: "#451a03", colB: "#c084fc", hairB: "#09090b", seed: 6.2 }
  ];

  function drawBench3D(bx, by) {
    rctx.save();
    rctx.translate(bx, by);

    // Sombra suave del banquito en la acera mojada
    rctx.beginPath();
    rctx.ellipse(0, 6, 20, 4, 0, 0, Math.PI * 2);
    rctx.fillStyle = "rgba(0, 0, 0, 0.58)";
    rctx.fill();

    // Patas de hierro forjado 3D
    rctx.fillStyle = "#111827";
    rctx.fillRect(-15, -6, 3, 12);
    rctx.fillRect(12, -6, 3, 12);

    // Respaldo de madera oscura con brillo húmedo
    const woodGrad = rctx.createLinearGradient(0, -11, 0, -5);
    woodGrad.addColorStop(0, "#78350f");
    woodGrad.addColorStop(1, "#451a03");
    rctx.fillStyle = woodGrad;
    rctx.fillRect(-17, -11, 34, 4);
    rctx.fillStyle = "rgba(253, 230, 138, 0.22)";
    rctx.fillRect(-17, -11, 34, 1);

    // Asiento de madera 3D
    rctx.fillStyle = "#5c2808";
    rctx.fillRect(-18, -3, 36, 4.5);
    rctx.fillStyle = "rgba(216, 180, 254, 0.2)";
    rctx.fillRect(-18, -3, 36, 1);

    // Apoyabrazos laterales
    rctx.fillStyle = "#1f2937";
    rctx.fillRect(-18, -7, 2.5, 5);
    rctx.fillRect(15.5, -7, 2.5, 5);

    rctx.restore();
  }

  function spawnCrashBurst(x, y) {
    for (let i = 0; i < 24; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2 + Math.random() * 5.5;
      crashSparks.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.5,
        life: 1
      });
    }
  }

  function spawnWaterRipple(x, y, depth) {
    if (waterRipples.length > 36) return;
    waterRipples.push({
      x,
      y,
      rx: 3 + depth * 3,
      maxRx: 26 + depth * 42,
      speed: 0.75 + depth * 0.65,
      alpha: 0.35 + depth * 0.4,
      purple: Math.random() < 0.5
    });
  }

  // Gotas pegadas al vidrio (condensación + gotas pesadas resbalando con estela húmeda)
  const GLASS_BEADS = isMobileRain ? 36 : 72;
  const staticBeads = Array.from({ length: GLASS_BEADS }, () => ({
    x: Math.random() * rw,
    y: Math.random() * rh,
    r: 1.1 + Math.random() * 2.2,
    alpha: 0.16 + Math.random() * 0.28
  }));

  const SLIDE_COUNT = isMobileRain ? 10 : 20;
  const glassDrops = Array.from({ length: SLIDE_COUNT }, () => ({
    x: Math.random() * rw,
    y: Math.random() * rh,
    r: 2.6 + Math.random() * 3.2,
    vy: 0,
    pauseTimer: Math.random() * 140,
    wobble: Math.random() * Math.PI * 2,
    trail: []
  }));

  function drawWaterBead(x, y, r, alpha) {
    // Sombra suave inferior de refracción
    rctx.beginPath();
    rctx.ellipse(x, y + r * 0.22, r * 1.04, r * 1.25, 0, 0, Math.PI * 2);
    rctx.fillStyle = `rgba(10, 6, 22, ${(alpha * 0.65).toFixed(3)})`;
    rctx.fill();

    // Cuerpo translúcido de la gota con reflejo morado/cristal
    const g = rctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r * 1.25);
    g.addColorStop(0, `rgba(255, 255, 255, ${(alpha * 0.92).toFixed(3)})`);
    g.addColorStop(0.35, `rgba(216, 180, 254, ${(alpha * 0.34).toFixed(3)})`);
    g.addColorStop(0.8, `rgba(148, 163, 184, ${(alpha * 0.16).toFixed(3)})`);
    g.addColorStop(1, `rgba(255, 255, 255, ${(alpha * 0.45).toFixed(3)})`);

    rctx.beginPath();
    rctx.ellipse(x, y, r, r * 1.28, 0, 0, Math.PI * 2);
    rctx.fillStyle = g;
    rctx.fill();

    // Destello especular brillante arriba-izquierda
    rctx.beginPath();
    rctx.arc(x - r * 0.32, y - r * 0.42, Math.max(0.6, r * 0.26), 0, Math.PI * 2);
    rctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.95, alpha * 1.6).toFixed(3)})`;
    rctx.fill();
  }

  function spawnSplash(x, y, depth) {
    if (splashes.length > 45) return;
    const count = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < count; i++) {
      splashes.push({
        x,
        y,
        vx: (Math.random() - 0.5) * (2.6 + depth * 2),
        vy: -(1.8 + Math.random() * 2.8),
        r: 0.8 + Math.random() * 1.1,
        life: 1
      });
    }
  }

  function animateRain() {
    rctx.clearRect(0, 0, rw, rh);
    rctx.lineCap = "round";
    waterWaveTime += 0.025;

    const floorY = rh < 500 ? rh * 0.80 : rh * 0.855;
    const roadH = rh - floorY;

    // -1. MAR 3D REALISTA DETRÁS DEL MALECÓN (adaptado a móvil, tablet, PC y 4K)
    const seaH = rh < 500 ? Math.max(52, rh * 0.13) : Math.max(82, rh * 0.135);
    const seaTop = floorY - seaH;

    // Profundidad marina en perspectiva 3D
    const seaGrad = rctx.createLinearGradient(0, seaTop, 0, floorY);
    seaGrad.addColorStop(0, "rgba(4, 8, 22, 0)");
    seaGrad.addColorStop(0.25, "rgba(7, 20, 46, 0.78)");
    seaGrad.addColorStop(0.7, "rgba(10, 30, 62, 0.92)");
    seaGrad.addColorStop(1, "rgba(6, 16, 36, 0.98)");
    rctx.fillStyle = seaGrad;
    rctx.fillRect(0, seaTop, rw, seaH);

    // Reflejos especulares 3D en perspectiva sobre el agua del mar (más finos lejos, más anchos cerca)
    for (let row = 0; row < 14; row++) {
      const t = row / 13; // 0 = horizonte lejos, 1 = cerca del muro
      const sy = seaTop + seaH * 0.22 + Math.pow(t, 1.45) * (seaH * 0.74);
      const segCount = 6 + Math.floor((1 - t) * 6);
      for (let s = 0; s < segCount; s++) {
        const baseX = ((s + 0.5) / segCount) * rw;
        const drift = Math.sin(waterWaveTime * (1.1 + t * 0.9) + row * 1.7 + s * 2.3) * (14 + t * 22);
        const segW = (18 + t * 68) * (0.7 + 0.3 * Math.sin(waterWaveTime + s + row));
        const segH = 1 + t * 2.2;
        const alpha = (0.06 + t * 0.22) * (0.65 + 0.35 * Math.sin(waterWaveTime * 1.8 + s * 1.9 + row));

        const g = rctx.createLinearGradient(baseX + drift - segW / 2, sy, baseX + drift + segW / 2, sy);
        const col = (row + s) % 3 === 0 ? "216, 180, 254" : "125, 211, 252";
        g.addColorStop(0, `rgba(${col}, 0)`);
        g.addColorStop(0.5, `rgba(${col}, ${alpha.toFixed(3)})`);
        g.addColorStop(1, `rgba(${col}, 0)`);
        rctx.fillStyle = g;
        rctx.fillRect(baseX + drift - segW / 2, sy, segW, segH);
      }
    }

    // Barcos 3D realistas navegando por el mar nocturno (velero lejano, mega-yate, lancha deportiva)
    for (const b of seaBoats) {
      b.x += (b.dir * b.speed * 0.016) / Math.max(420, rw);
      if (b.x > 1.14) b.x = -0.14;
      if (b.x < -0.14) b.x = 1.14;
      const by = seaTop + seaH * (0.24 + b.depth * 0.62);
      draw3DBoat(b, b.x * rw, by);
    }

    // Espuma sutil 3D rompiendo suavemente contra el muro del malecón
    const foamY = floorY - 9;
    for (let fx = 0; fx < rw; fx += 44) {
      const fAlpha = 0.14 + 0.12 * Math.sin(waterWaveTime * 2.1 + fx * 0.04);
      const fg = rctx.createRadialGradient(fx, foamY, 1, fx, foamY, 26);
      fg.addColorStop(0, `rgba(224, 242, 254, ${fAlpha.toFixed(3)})`);
      fg.addColorStop(1, "rgba(125, 211, 252, 0)");
      rctx.fillStyle = fg;
      rctx.fillRect(fx - 26, foamY - 6, 52, 10);
    }

    // Muro 3D biselado del malecón (borde superior iluminado + cara frontal oscura + sombra)
    rctx.fillStyle = "rgba(186, 230, 253, 0.28)";
    rctx.fillRect(0, floorY - 9, rw, 2);
    const wallGrad = rctx.createLinearGradient(0, floorY - 7, 0, floorY + 2);
    wallGrad.addColorStop(0, "rgba(44, 34, 68, 0.96)");
    wallGrad.addColorStop(1, "rgba(16, 12, 28, 0.98)");
    rctx.fillStyle = wallGrad;
    rctx.fillRect(0, floorY - 7, rw, 9);

    // 0. CALLE ASFALTADA MOJADA A LO LARGO (HORIZONTAL DE IZQUIERDA A DERECHA)
    // Acera superior húmeda a lo largo
    const sidewalkH = Math.max(18, roadH * 0.18);
    const swGrad = rctx.createLinearGradient(0, floorY - 12, 0, floorY + sidewalkH);
    swGrad.addColorStop(0, "rgba(10, 6, 18, 0)");
    swGrad.addColorStop(0.45, "rgba(28, 22, 42, 0.72)");
    swGrad.addColorStop(1, "rgba(38, 30, 56, 0.85)");
    rctx.fillStyle = swGrad;
    rctx.fillRect(0, floorY - 12, rw, sidewalkH + 12);

    // ===== ELEMENTOS 3D EN LA ACERA: MATITAS, FAROLES Y SEMÁFORO =====
    const baseSidewalkY = floorY + sidewalkH * 0.45;
    const windSway = Math.sin(waterWaveTime * 1.4) * 3.5;

    // Función para dibujar matitas / arbustos nocturnos 3D en la acera
    function drawBush(bx, by, scale) {
      rctx.save();
      rctx.translate(bx, by);
      // Hojas/frondas meciéndose suavemente con la lluvia
      const leaves = [
        { ang: -0.75, len: 24 * scale },
        { ang: -0.35, len: 30 * scale },
        { ang: 0.05,  len: 32 * scale },
        { ang: 0.42,  len: 28 * scale },
        { ang: 0.82,  len: 22 * scale }
      ];
      for (const lf of leaves) {
        rctx.save();
        rctx.rotate(lf.ang + windSway * 0.015);
        const lg = rctx.createLinearGradient(0, 0, 0, -lf.len);
        lg.addColorStop(0, "rgba(8, 20, 14, 0.95)");
        lg.addColorStop(0.7, "rgba(18, 52, 34, 0.92)");
        lg.addColorStop(1, "rgba(74, 222, 128, 0.32)");
        rctx.beginPath();
        rctx.moveTo(0, 0);
        rctx.quadraticCurveTo(-5 * scale, -lf.len * 0.55, 0, -lf.len);
        rctx.quadraticCurveTo(5 * scale, -lf.len * 0.55, 0, 0);
        rctx.fillStyle = lg;
        rctx.fill();
        rctx.restore();
      }
      // Base de tierra/maceta oscura 3D
      rctx.beginPath();
      rctx.ellipse(0, 2, 15 * scale, 4.5 * scale, 0, 0, Math.PI * 2);
      rctx.fillStyle = "rgba(12, 10, 20, 0.9)";
      rctx.fill();
      rctx.restore();
    }

    // Dibujar matitas a lo largo de la acera (evitando el centro)
    const bushPositions = [0.04, 0.14, 0.24, 0.76, 0.86, 0.96];
    for (let bi = 0; bi < bushPositions.length; bi++) {
      drawBush(rw * bushPositions[bi], baseSidewalkY, bi % 2 === 0 ? 1.1 : 0.88);
    }

    // Función para dibujar Farol 3D con haz de luz volumétrico parpadeando en la lluvia
    function drawStreetLamp(lx, by, dir, seed) {
      const poleH = Math.min(240, rh * 0.28);
      const topY = by - poleH;
      const armLen = 34 * dir;

      // Parpadeo eléctrico realista de farol nocturno bajo la lluvia
      const tSec = performance.now() / 1000 + seed;
      const cycle = tSec % 7.5;
      let power = 0.92 + 0.08 * Math.sin(tSec * 9.5 + seed);
      if ((cycle > 2.1 && cycle < 2.24) || (cycle > 2.34 && cycle < 2.46)) {
        power = 0.16; // Bajón rápido doble
      } else if (cycle > 5.4 && cycle < 5.75) {
        power = Math.sin(tSec * 52) > 0 ? 0.95 : 0.22; // Parpadeo eléctrico corto
      }

      // Poste metálico 3D con gradiente cilíndrico
      const pGrad = rctx.createLinearGradient(lx - 4, 0, lx + 4, 0);
      pGrad.addColorStop(0, "#110d1b");
      pGrad.addColorStop(0.45, "#473b63");
      pGrad.addColorStop(1, "#0b0812");
      rctx.fillStyle = pGrad;
      rctx.fillRect(lx - 3.5, topY, 7, poleH);

      // Pedestal 3D en la acera
      rctx.fillStyle = "#1c152b";
      rctx.fillRect(lx - 8, by - 12, 16, 14);

      // Brazo curvo superior + luminaria
      rctx.strokeStyle = "#3a3052";
      rctx.lineWidth = 4.5;
      rctx.beginPath();
      rctx.moveTo(lx, topY + 6);
      rctx.quadraticCurveTo(lx + armLen * 0.4, topY - 12, lx + armLen, topY - 4);
      rctx.stroke();

      const bulbX = lx + armLen;
      const bulbY = topY - 2;

      // Cono volumétrico de luz bajando por la lluvia (parpadea con `power`)
      const coneGrad = rctx.createLinearGradient(bulbX, bulbY, bulbX, by + 55);
      coneGrad.addColorStop(0, `rgba(253, 230, 138, ${(0.36 * power).toFixed(3)})`);
      coneGrad.addColorStop(0.35, `rgba(192, 132, 252, ${(0.15 * power).toFixed(3)})`);
      coneGrad.addColorStop(1, "rgba(168, 85, 247, 0)");
      rctx.beginPath();
      rctx.moveTo(bulbX - 6, bulbY + 2);
      rctx.lineTo(bulbX + 6, bulbY + 2);
      rctx.lineTo(bulbX + 74, by + 55);
      rctx.lineTo(bulbX - 74, by + 55);
      rctx.closePath();
      rctx.fillStyle = coneGrad;
      rctx.fill();

      // Foco brillante del farol (parpadea con `power`)
      const halo = rctx.createRadialGradient(bulbX, bulbY, 1, bulbX, bulbY, 26);
      halo.addColorStop(0, `rgba(255, 251, 235, ${Math.min(1, power).toFixed(3)})`);
      halo.addColorStop(0.35, `rgba(251, 191, 36, ${(0.58 * power).toFixed(3)})`);
      halo.addColorStop(1, "rgba(168, 85, 247, 0)");
      rctx.fillStyle = halo;
      rctx.beginPath();
      rctx.arc(bulbX, bulbY, 26, 0, Math.PI * 2);
      rctx.fill();
    }

    // Faroles 3D a izquierda y derecha (cada uno parpadea a su propio ritmo)
    drawStreetLamp(rw * 0.08, baseSidewalkY, 1, 0);
    drawStreetLamp(rw * 0.92, baseSidewalkY, -1, 3.6);

    // Semáforo 3D interactivo (ciclo real Verde -> Amarillo -> Rojo)
    const cycleSec = (performance.now() / 1000) % 10;
    const activeLight = cycleSec < 4.5 ? "green" : cycleSec < 6.2 ? "yellow" : "red";
    const tlX = rw * 0.20;
    const tlH = Math.min(205, rh * 0.24);
    const tlTop = baseSidewalkY - tlH;

    // Poste 3D del semáforo
    const tlPole = rctx.createLinearGradient(tlX - 3, 0, tlX + 3, 0);
    tlPole.addColorStop(0, "#0f0b18");
    tlPole.addColorStop(0.5, "#3f3559");
    tlPole.addColorStop(1, "#09060f");
    rctx.fillStyle = tlPole;
    rctx.fillRect(tlX - 3, tlTop, 6, tlH);

    // Caja 3D del semáforo (cara lateral + cara frontal)
    rctx.fillStyle = "#08060d";
    rctx.fillRect(tlX - 15, tlTop - 4, 24, 58);
    rctx.fillStyle = "#1a1426";
    rctx.fillRect(tlX - 11, tlTop - 4, 22, 58);
    rctx.strokeStyle = "rgba(192, 132, 252, 0.35)";
    rctx.lineWidth = 1;
    rctx.strokeRect(tlX - 11, tlTop - 4, 22, 58);

    const lights = [
      { id: "red",    y: tlTop + 8,  on: "#ef4444", glow: "239, 68, 68" },
      { id: "yellow", y: tlTop + 25, on: "#facc15", glow: "250, 204, 21" },
      { id: "green",  y: tlTop + 42, on: "#22c55e", glow: "34, 197, 94" }
    ];
    let activeGlowRGB = "34, 197, 94";
    for (const lt of lights) {
      const isOn = lt.id === activeLight;
      if (isOn) activeGlowRGB = lt.glow;
      if (isOn) {
        const lg = rctx.createRadialGradient(tlX, lt.y, 1, tlX, lt.y, 26);
        lg.addColorStop(0, `rgba(${lt.glow}, 0.95)`);
        lg.addColorStop(0.4, `rgba(${lt.glow}, 0.42)`);
        lg.addColorStop(1, `rgba(${lt.glow}, 0)`);
        rctx.fillStyle = lg;
        rctx.beginPath();
        rctx.arc(tlX, lt.y, 26, 0, Math.PI * 2);
        rctx.fill();
      }
      rctx.beginPath();
      rctx.arc(tlX, lt.y, 5.2, 0, Math.PI * 2);
      rctx.fillStyle = isOn ? lt.on : "rgba(40, 35, 52, 0.85)";
      rctx.fill();
    }

    // Bordillo horizontal luminoso (separa acera del asfalto)
    const curbY = floorY + sidewalkH;
    rctx.fillStyle = "rgba(192, 132, 252, 0.35)";
    rctx.fillRect(0, curbY - 2, rw, 2.5);
    rctx.fillStyle = "rgba(5, 3, 10, 0.85)";
    rctx.fillRect(0, curbY + 0.5, rw, 5);

    // Asfalto húmedo oscuro a lo largo de toda la pantalla
    const asphaltGrad = rctx.createLinearGradient(0, curbY + 5, 0, rh);
    asphaltGrad.addColorStop(0, "rgba(16, 13, 25, 0.92)");
    asphaltGrad.addColorStop(0.5, "rgba(20, 16, 30, 0.95)");
    asphaltGrad.addColorStop(1, "rgba(9, 7, 15, 0.98)");
    rctx.fillStyle = asphaltGrad;
    rctx.fillRect(0, curbY + 5, rw, rh - (curbY + 5));

    // Reflejo en vivo del color del semáforo sobre el asfalto mojado
    const tlRef = rctx.createRadialGradient(tlX, curbY + 42, 4, tlX, curbY + 42, 72);
    tlRef.addColorStop(0, `rgba(${activeGlowRGB}, 0.34)`);
    tlRef.addColorStop(1, `rgba(${activeGlowRGB}, 0)`);
    rctx.fillStyle = tlRef;
    rctx.fillRect(tlX - 80, curbY + 6, 160, rh - curbY);

    // ===== ESCENA EN TIEMPO REAL: TRÁNSITO, CHOQUE, CURIOSOS, AMBULANCIA Y 2 GRÚAS =====
    const nowMs = performance.now();
    const dtSec = Math.min(0.05, Math.max(0.008, (nowMs - lastStreetFrameMs) / 1000));
    lastStreetFrameMs = nowMs;

    const elapsedSec = (nowMs - streetStartMs) / 1000;
    const cycleNum = Math.floor(elapsedSec / SCENE_LOOP_SEC);
    const tScene = elapsedSec % SCENE_LOOP_SEC;
    const laneTopY = curbY + Math.max(24, (rh - curbY) * 0.38);
    const laneBotY = curbY + Math.max(48, (rh - curbY) * 0.74);
    const crashX = rw * 0.54;
    const roadBlocked = tScene >= 6.8 && tScene < 52.8;

    // 0. VIDA EN LA ACERA: BANQUITOS 3D, PAREJAS SENTADAS BESÁNDOSE Y PEATONES CAMINANDO / TIRANDO FOTOS
    const benchY = baseSidewalkY + 3;
    for (const bn of sidewalkBenches) {
      const bx = rw * bn.xRatio;
      drawBench3D(bx, benchY);

      // Ciclo romántico en cada banquito: charlan -> se inclinan y se besan con corazoncitos -> se tiran selfie
      const cycle = ((nowMs / 1000) + bn.seed * 3.1) % 14;
      let kissBlend = 0;
      if (cycle > 1.2 && cycle < 5.0) {
        if (cycle < 2.0) kissBlend = (cycle - 1.2) / 0.8;
        else if (cycle < 4.2) kissBlend = 1;
        else kissBlend = (5.0 - cycle) / 0.8;
      }
      const isKissing = kissBlend > 0.65;
      const coupleFlash = (cycle > 9.4 && cycle < 9.65) ? (1 - (cycle - 9.4) / 0.25) : 0;
      const takingSelfie = cycle > 8.6 && cycle < 10.1;

      const spread = 6.5 - kissBlend * 2.4;
      drawPerson(bx - spread, benchY - 7, bn.colA, 0, 0, {
        seated: true,
        skin: "#e0ac69",
        hair: bn.hairA,
        hairStyle: "fade",
        facing: 1,
        lean: kissBlend * 0.14,
        eyesClosed: isKissing,
        hugDir: takingSelfie ? 0 : 1,
        photoDir: takingSelfie ? 1 : 0,
        photoFlash: coupleFlash
      });
      drawPerson(bx + spread, benchY - 7, bn.colB, 0, 0, {
        seated: true,
        skin: "#f1c27d",
        hair: bn.hairB,
        hairStyle: "long",
        facing: -1,
        lean: -kissBlend * 0.14,
        eyesClosed: isKissing
      });

      // Corazoncitos sutiles flotando mientras se besan
      if (kissBlend > 0.45) {
        const hp = ((cycle - 1.5) % 1.4) / 1.4;
        const hy = benchY - 24 - hp * 16;
        const hx = bx + Math.sin(hp * Math.PI * 2 + bn.seed) * 3.5;
        const ha = Math.sin(hp * Math.PI) * kissBlend * 0.85;
        rctx.save();
        rctx.font = "9px sans-serif";
        rctx.textAlign = "center";
        rctx.fillStyle = `rgba(244, 114, 182, ${ha.toFixed(2)})`;
        rctx.fillText("♥", hx, hy);
        rctx.restore();
      }
    }

    // Peatones paseando por la acera del malecón con paraguas 3D y tirando fotos con flash
    const walkY = baseSidewalkY + 1;
    for (const wk of sidewalkWalkers) {
      if (wk.pauseT > 0) {
        wk.pauseT -= dtSec;
        wk.flashT = Math.max(0, wk.flashT - dtSec * 3.4);
      } else {
        wk.x += (wk.dir * wk.speed * dtSec) / Math.max(320, rw);
        if (wk.x > 1.06) wk.x = -0.06;
        if (wk.x < -0.06) wk.x = 1.06;

        wk.photoCooldown -= dtSec;
        if (wk.photoCooldown <= 0 && wk.x > 0.08 && wk.x < 0.92) {
          wk.pauseT = 2.6 + Math.random() * 1.4;
          wk.flashT = 1.0;
          wk.photoCooldown = 7.5 + Math.random() * 6.5;
        }
      }
      const wx = wk.x * rw;
      const isTakingPhoto = wk.pauseT > 0;
      const lookDir = roadBlocked ? (wx < crashX ? 1 : -1) : wk.dir;
      drawPerson(wx, walkY - 5, wk.color, isTakingPhoto ? 0 : nowMs * 0.008 + wk.speed, 0, {
        skin: wk.skin,
        hair: wk.hair,
        hairStyle: wk.hairStyle,
        facing: lookDir,
        umbrella: isTakingPhoto ? null : wk.umbrella,
        photoDir: isTakingPhoto ? lookDir : 0,
        photoFlash: isTakingPhoto ? wk.flashT : 0
      });
    }

    // 0B. PERSECUCIÓN A PIE POR LA ACERA (sospechoso corriendo + policía atrás en 54.5s - 63.0s)
    if (tScene >= 54.5 && tScene < 63.0) {
      const fp = (tScene - 54.5) / 8.5;
      const suspectX = -30 + fp * (rw + 120);
      const copFootX = suspectX - 52;
      const sprintPhase = nowMs * 0.022;
      drawPerson(suspectX, walkY - 4, "#111827", sprintPhase, 0, {
        skin: "#d2996c", hair: "#09090b", hairStyle: "fade", facing: 1, lean: 0.14
      });
      drawPerson(copFootX, walkY - 4, "#1e3a8a", sprintPhase + 1.2, 0, {
        police: true, skin: "#f1c27d", hair: "#18181b", facing: 1, lean: 0.14
      });
    }

    // 0C. PERSECUCIÓN POLICIAL 3D EN AUTOS A TODA VELOCIDAD (0.6s - 5.5s y 54.0s - 59.5s)
    const inCarChase1 = tScene >= 0.6 && tScene < 5.5;
    const inCarChase2 = tScene >= 54.0 && tScene < 59.5;
    if (inCarChase1 || inCarChase2) {
      const cp = inCarChase1 ? (tScene - 0.6) / 4.9 : (tScene - 54.0) / 5.5;
      const runnerX = -90 + cp * (rw + 320);
      const policeX = runnerX - 128;
      draw3DCar(runnerX, laneTopY - 2, 1, "#22c55e", "#14532d", { brand: "lamborghini" });
      draw3DPoliceCar(policeX, laneTopY - 2, 1, true);
    }

    // 0D. PATRULLA DE POLICÍA ACORDONANDO Y ESCOLTANDO EL CHOQUE (9.5s - 51.0s)
    if (tScene >= 9.5 && tScene < 51.0) {
      const pStopX = crashX + 152;
      const pY = laneTopY;
      let pCarX;
      if (tScene < 13.5) {
        const p = (tScene - 9.5) / 4.0;
        const ease = 1 - Math.pow(1 - p, 3);
        pCarX = rw + 90 - ease * (rw + 90 - pStopX);
      } else if (tScene < 47.5) {
        pCarX = pStopX;
      } else {
        const p = (tScene - 47.5) / 3.5;
        pCarX = pStopX + p * p * (rw + 130 - pStopX);
      }
      draw3DPoliceCar(pCarX, pY, -1, true);

      // Oficial de policía coloca conos naranjas reflectantes y dirige el tránsito
      if (tScene >= 13.8 && tScene < 47.2) {
        drawTrafficCone(crashX - 78, laneBotY - 12);
        drawTrafficCone(crashX + 76, laneBotY - 12);
        drawTrafficCone(crashX + 104, laneTopY + 10);
        const copX = pStopX - 44;
        const copY = pY + 4;
        drawPerson(copX, copY, "#1e3a8a", 0, 0, {
          police: true,
          skin: "#e0ac69",
          hair: "#111827",
          facing: -1
        });
      }
    }

    // 1. TRÁNSITO REAL EN TIEMPO REAL (frenan al chocar, hacen tapón y luego siguen normal)
    for (const tc of trafficCars) {
      let curPx = tc.x * rw;
      let isBraking = false;

      if (roadBlocked) {
        // Punto exacto donde frena cada auto detrás del choque (escalado para que quepa en celular y PC)
        const jamScale = rw < 520 ? 0.56 : rw < 840 ? 0.78 : 1.0;
        const stopPx = tc.dir > 0
          ? crashX - (135 + tc.stopSlot * 86) * jamScale
          : crashX + (150 + tc.stopSlot * 86) * jamScale;
        const dist = (stopPx - curPx) * tc.dir;

        if (dist > 6 && dist < rw * 0.65) {
          // Frena suave hasta detenerse en su puesto
          const desired = Math.min(tc.baseSpeed, Math.max(12, dist * 1.35));
          tc.curSpeed += (desired - tc.curSpeed) * Math.min(1, dtSec * 4.5);
          curPx += tc.dir * tc.curSpeed * dtSec;
          isBraking = dist < 110;
        } else if (dist <= 6 && dist > -42) {
          // Detenido completamente en el tapón con luces de freno encendidas
          tc.curSpeed = 0;
          isBraking = true;
        } else {
          // Si ya había pasado el punto del choque antes del impacto, sigue saliendo libre
          tc.curSpeed += (tc.baseSpeed - tc.curSpeed) * Math.min(1, dtSec * 2.5);
          curPx += tc.dir * tc.curSpeed * dtSec;
        }
      } else {
        // Tránsito libre: aceleran suave y circulan normal en doble vía
        tc.curSpeed += (tc.baseSpeed - tc.curSpeed) * Math.min(1, dtSec * 1.8);
        curPx += tc.dir * tc.curSpeed * dtSec;
      }

      if (curPx > rw + 90) curPx = -85;
      if (curPx < -90) curPx = rw + 85;
      tc.x = curPx / Math.max(320, rw);

      // En tráfico normal doble vía real (izq->der carril inferior, der->izq carril superior).
      // Al haber accidente, los de la derecha se orillan al carril inferior dejando libre el carril superior para ambulancia y grúas.
      const targetY = (tc.dir < 0 && !roadBlocked) ? laneTopY : laneBotY;
      if (typeof tc.curY !== "number") tc.curY = targetY;
      tc.curY += (targetY - tc.curY) * Math.min(1, dtSec * 3.2);
      const carY = tc.curY;
      draw3DCar(curPx, carY, tc.dir, tc.color, tc.roof, { brand: tc.brand, braking: isBraking });

      // 1B. CURIOSOS DEL TRÁNSITO: al pararse los carros, se desmontan a ver el choque y al final se montan de nuevo
      const isStoppedNearCrash = roadBlocked && tc.curSpeed < 4 && Math.abs(curPx - crashX) < rw * 0.45;
      if (isStoppedNearCrash && tScene >= 10.2 && tScene < 52.4) {
        const doorX = curPx + (tc.dir > 0 ? 4 : -4);
        const watchX = crashX + tc.bystanderOffset;
        const doorY = carY - 12;
        const watchY = laneTopY + tc.bystanderYOff;
        const walkAnim = nowMs * 0.009 + tc.stopSlot * 2.1;

        let bx = doorX;
        let by = doorY;
        let walking = false;
        let recordingDir = 0;
        let recFlash = 0;

        if (tScene < 13.8) {
          // Salen de sus carros y caminan a ver el choque
          const p = Math.min(1, (tScene - 10.2) / 3.6);
          bx = doorX + p * (watchX - doorX);
          by = doorY + p * (watchY - doorY);
          walking = true;
        } else if (tScene < 48.8) {
          // Se quedan mirando y SACAN EL CELULAR A GRABAR el choque, rescate y grúas
          bx = watchX + Math.sin(nowMs * 0.0018 + tc.stopSlot * 3) * 1.5;
          by = watchY;
          walking = false;
          recordingDir = bx < crashX ? 1 : -1;
          // Destello ocasional de foto mientras graban
          const flashCycle = ((nowMs / 1000) + tc.stopSlot * 2.7 + (tc.dir > 0 ? 0 : 1.4)) % 6.5;
          if (flashCycle < 0.22) {
            recFlash = 1 - flashCycle / 0.22;
          }
        } else {
          // Cuando las grúas se llevan los dos autos chocados, guardan el celular, regresan a sus carros y se montan
          const p = Math.min(1, (tScene - 48.8) / 3.4);
          bx = watchX + p * (doorX - watchX);
          by = watchY + p * (doorY - watchY);
          walking = true;
        }
        drawPerson(bx, by, tc.driverColor, walking ? walkAnim : 0, 0, {
          skin: tc.skin,
          hair: tc.hair,
          hairStyle: tc.hairStyle,
          facing: bx < crashX ? 1 : -1,
          recordingDir,
          photoFlash: recFlash
        });
      }
    }

    // 2. FASE CHOQUE (6.0s - 8.5s): Lamborghini morado vs Ferrari rojo chocan en el centro
    if (tScene >= 6.0 && tScene < 8.5) {
      const p = (tScene - 6.0) / 2.5;
      const carAX = -65 + p * (crashX - 28 + 65);
      const carBX = rw + 65 - p * (rw + 65 - (crashX + 30));
      draw3DCar(carAX, laneBotY, 1, "#a855f7", "#581c87", { brand: "lamborghini" });
      draw3DCar(carBX, laneBotY, -1, "#e11d48", "#881337", { brand: "ferrari" });
    }

    // Chispas justo al impactar (t = 8.5s)
    if (tScene >= 8.5 && tScene < 8.9 && lastCrashBurstCycle !== cycleNum) {
      lastCrashBurstCycle = cycleNum;
      spawnCrashBurst(crashX, laneBotY - 4);
    }

    // 3. AUTOS CHOCADOS + HUMO + AMBULANCIA LENTA + PARAMÉDICOS + 2 GRÚAS (8.5s - 49.0s)
    if (tScene >= 8.5 && tScene < 49.0) {
      // Humo subiendo de los motores mientras estén en la calle
      if (tScene < 44.5 && Math.random() < 0.22) {
        const smokeOrigin = tScene < 38.5 ? crashX - 10 : crashX + 26;
        crashSmoke.push({
          x: smokeOrigin + (Math.random() - 0.5) * 16,
          y: laneBotY - 12,
          r: 5 + Math.random() * 6,
          vy: -0.6 - Math.random() * 0.5,
          vx: (Math.random() - 0.5) * 0.45,
          life: 1
        });
      }

      // --- AUTO CHOCADO #1 (Lamborghini Morado) -> Retirado por GRÚA #1 entre 38.5s y 43.2s ---
      let car1Visible = tScene < 43.2;
      let car1X = crashX - 26;
      let car1Y = laneBotY;
      let car1Tilt = -0.11;
      if (tScene >= 38.5 && car1Visible) {
        const p1 = Math.min(1, (tScene - 38.5) / 4.7);
        const tow1X = (crashX + 36) + p1 * (rw + 180 - (crashX + 36));
        car1X = tow1X - 72;
        car1Y = laneBotY + Math.min(1, p1 * 5) * (laneTopY - laneBotY);
        car1Tilt = -0.15;
      }
      if (car1Visible) {
        draw3DCar(car1X, car1Y, 1, "#a855f7", "#581c87", { brand: "lamborghini", tilt: car1Tilt, hazard: true, lightsOff: true });
      }

      // --- AUTO CHOCADO #2 (Ferrari Rojo) -> Retirado por GRÚA #2 entre 44.5s y 49.0s ---
      let car2Visible = tScene < 49.0;
      let car2X = crashX + 32;
      let car2Y = laneBotY;
      let car2Tilt = 0.09;
      if (tScene >= 44.5 && car2Visible) {
        const p2 = Math.min(1, (tScene - 44.5) / 4.5);
        const tow2X = (crashX + 94) + p2 * (rw + 180 - (crashX + 94));
        car2X = tow2X - 72;
        car2Y = laneBotY + Math.min(1, p2 * 5) * (laneTopY - laneBotY);
        car2Tilt = -0.12;
      }
      if (car2Visible) {
        draw3DCar(car2X, car2Y, -1, "#e11d48", "#881337", { brand: "ferrari", tilt: car2Tilt, hazard: true, lightsOff: true });
      }

      // --- AMBULANCIA 3D EN TIEMPO REAL (11.5s - 33.5s, ritmo realista y pausado) ---
      if (tScene >= 11.5 && tScene < 33.5) {
        let ambX;
        const ambStopX = crashX - 96;
        if (tScene < 17.0) {
          // Llega despacio y frena suave cerca del choque (5.5s)
          const p = (tScene - 11.5) / 5.5;
          const ease = 1 - Math.pow(1 - p, 3);
          ambX = -95 + ease * (ambStopX + 95);
        } else if (tScene < 28.8) {
          // Estacionada con sirenas mientras trabajan los paramédicos (11.8s)
          ambX = ambStopX;
        } else {
          // Arranca suave y se lleva al herido al hospital (4.7s)
          const p = (tScene - 28.8) / 4.7;
          const ease = p * p;
          ambX = ambStopX + ease * (rw + 150 - ambStopX);
        }
        draw3DAmbulance(ambX, laneTopY - 2, 1, true);

        // PARAMÉDICOS ANIMADOS A VELOCIDAD REAL (17.2s - 28.5s)
        if (tScene >= 17.2 && tScene < 28.5) {
          const walkTime = nowMs * 0.0085;
          if (tScene < 20.5) {
            // Se desmontan y caminan tranquilos al auto chocado (3.3s)
            const p = (tScene - 17.2) / 3.3;
            const px1 = ambStopX + 26 + p * (crashX - 38 - (ambStopX + 26));
            const px2 = ambStopX + 12 + p * (crashX - 54 - (ambStopX + 12));
            drawPerson(px1, laneBotY - 12, "#f8fafc", walkTime, 0, { medic: true, hair: "#18181b", hairStyle: "short", facing: 1 });
            drawPerson(px2, laneBotY - 10, "#38bdf8", walkTime + 1.6, 0, { medic: true, hair: "#451a03", hairStyle: "fade", facing: 1 });
          } else if (tScene < 24.5) {
            // Atienden y sacan con cuidado al conductor herido (4.0s)
            const p = Math.min(1, (tScene - 20.5) / 3.2);
            drawPerson(crashX - 38, laneBotY - 12, "#f8fafc", 0, 1, { medic: true, hair: "#18181b", facing: 1 });
            drawPerson(crashX - 54, laneBotY - 10, "#38bdf8", 0, 1, { medic: true, hair: "#451a03", facing: 1 });
            drawPerson(crashX - 28 - p * 18, laneBotY - 11, "#e879f9", p < 1 ? walkTime * 0.55 : 0, 0, { hair: "#09090b", hairStyle: "fade", skin: "#e0ac69", facing: -1 });
          } else {
            // Lo sostienen entre los dos y lo suben despacio a la ambulancia (4.0s)
            const p = Math.min(1, (tScene - 24.5) / 4.0);
            const gx = (crashX - 46) - p * ((crashX - 46) - (ambStopX + 20));
            drawPerson(gx + 10, laneBotY - 12, "#f8fafc", walkTime, -1, { medic: true, hair: "#18181b", facing: -1 });
            drawPerson(gx, laneBotY - 11, "#e879f9", walkTime * 0.65, 0, { hair: "#09090b", hairStyle: "fade", skin: "#e0ac69", facing: -1 });
            drawPerson(gx - 10, laneBotY - 10, "#38bdf8", walkTime + 1.4, 1, { medic: true, hair: "#451a03", facing: -1 });
          }
        }
      }

      // --- GRÚA #1 (33.0s - 43.2s): Llega lento, engancha el Auto Morado y se lo lleva ---
      if (tScene >= 33.0 && tScene < 43.2) {
        let tow1X;
        const tow1Stop = crashX + 36;
        if (tScene < 37.0) {
          const p = (tScene - 33.0) / 4.0;
          const ease = 1 - Math.pow(1 - p, 3);
          tow1X = -100 + ease * (tow1Stop + 100);
        } else if (tScene < 38.5) {
          tow1X = tow1Stop; // Enganchando el primer auto
        } else {
          const p = (tScene - 38.5) / 4.7;
          tow1X = tow1Stop + p * (rw + 180 - tow1Stop);
        }
        draw3DTowTruck(tow1X, laneTopY - 2, 1, tScene >= 37.8);
      }

      // --- GRÚA #2 (38.8s - 49.0s): Llega lento, engancha el Auto Rojo y se lo lleva ---
      if (tScene >= 38.8 && tScene < 49.0) {
        let tow2X;
        const tow2Stop = crashX + 94;
        if (tScene < 43.0) {
          const p = (tScene - 38.8) / 4.2;
          const ease = 1 - Math.pow(1 - p, 3);
          tow2X = -100 + ease * (tow2Stop + 100);
        } else if (tScene < 44.5) {
          tow2X = tow2Stop; // Enganchando el segundo auto
        } else {
          const p = (tScene - 44.5) / 4.5;
          tow2X = tow2Stop + p * (rw + 180 - tow2Stop);
        }
        draw3DTowTruck(tow2X, laneTopY - 2, 1, tScene >= 43.8);
      }
    }

    // Dibujar chispas del choque
    for (let i = crashSparks.length - 1; i >= 0; i--) {
      const sp = crashSparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += 0.25;
      sp.life -= 0.04;
      if (sp.life <= 0) {
        crashSparks.splice(i, 1);
        continue;
      }
      rctx.beginPath();
      rctx.arc(sp.x, sp.y, 2.2 * sp.life, 0, Math.PI * 2);
      rctx.fillStyle = `rgba(253, 224, 71, ${sp.life.toFixed(2)})`;
      rctx.fill();
    }

    // Dibujar humo oscuro subiendo de los autos chocados
    for (let i = crashSmoke.length - 1; i >= 0; i--) {
      const sm = crashSmoke[i];
      sm.x += sm.vx;
      sm.y += sm.vy;
      sm.r += 0.22;
      sm.life -= 0.015;
      if (sm.life <= 0) {
        crashSmoke.splice(i, 1);
        continue;
      }
      rctx.beginPath();
      rctx.arc(sm.x, sm.y, sm.r, 0, Math.PI * 2);
      rctx.fillStyle = `rgba(148, 163, 184, ${(sm.life * 0.22).toFixed(3)})`;
      rctx.fill();
    }

    // Líneas discontinuas amarillas horizontales a lo largo de la calle
    const lineY = curbY + (rh - curbY) * 0.52;
    const dashW = Math.max(46, rw * 0.045);
    const dashGap = dashW * 0.9;
    const dashStep = dashW + dashGap;
    rctx.fillStyle = "rgba(253, 224, 71, 0.42)";
    for (let x = 20; x < rw; x += dashStep) {
      rctx.fillRect(x, lineY - 2.5, dashW, 5);
    }

    // Reflejos líquidos de luces neón cayendo sobre el asfalto mojado a lo largo
    const reflections = [
      { xRatio: 0.12, color: "251, 146, 60", w: 0.09, a: 0.14 },
      { xRatio: 0.30, color: "232, 121, 249", w: 0.13, a: 0.16 },
      { xRatio: 0.50, color: "168, 85, 247", w: 0.24, a: 0.22 },
      { xRatio: 0.70, color: "192, 132, 252", w: 0.13, a: 0.16 },
      { xRatio: 0.88, color: "56, 189, 248", w: 0.09, a: 0.14 }
    ];
    for (const ref of reflections) {
      for (let k = 0; k < 5; k++) {
        const t = (k + 1) / 6;
        const ry = curbY + 10 + t * (rh - curbY - 16);
        const shift = Math.sin(waterWaveTime * (1.2 + k * 0.2) + k + ref.xRatio * 10) * (10 + t * 14);
        const bw = rw * ref.w * (0.65 + t * 0.5);
        const rx = rw * ref.xRatio + shift;
        const g = rctx.createLinearGradient(rx - bw / 2, ry, rx + bw / 2, ry);
        g.addColorStop(0, `rgba(${ref.color}, 0)`);
        g.addColorStop(0.5, `rgba(${ref.color}, ${(ref.a * (0.6 + t * 0.4)).toFixed(3)})`);
        g.addColorStop(1, `rgba(${ref.color}, 0)`);
        rctx.fillStyle = g;
        rctx.fillRect(rx - bw / 2, ry, bw, 2.5 + t * 3);
      }
    }

    // Ondas concéntricas 3D en perspectiva sobre los charcos de la calle mojada
    for (let i = waterRipples.length - 1; i >= 0; i--) {
      const rp = waterRipples[i];
      rp.rx += rp.speed;
      const progress = rp.rx / rp.maxRx;
      if (progress >= 1) {
        waterRipples.splice(i, 1);
        continue;
      }
      const a = rp.alpha * (1 - progress);
      const ry = rp.rx * 0.24; // Achatado para perspectiva 3D del suelo

      rctx.beginPath();
      rctx.ellipse(rp.x, rp.y, rp.rx, ry, 0, 0, Math.PI * 2);
      rctx.strokeStyle = rp.purple
        ? `rgba(216, 180, 254, ${a.toFixed(3)})`
        : `rgba(224, 242, 254, ${a.toFixed(3)})`;
      rctx.lineWidth = 1.4 * (1 - progress * 0.5);
      rctx.stroke();

      // Segundo anillo interno sutil
      if (rp.rx > 10) {
        rctx.beginPath();
        rctx.ellipse(rp.x, rp.y, rp.rx * 0.58, ry * 0.58, 0, 0, Math.PI * 2);
        rctx.strokeStyle = `rgba(255, 255, 255, ${(a * 0.55).toFixed(3)})`;
        rctx.lineWidth = 0.9;
        rctx.stroke();
      }
    }

    for (const d of drops) {
      d.x += d.vx;
      d.y += d.vy;

      const hitY = floorY + d.depth * (rh - floorY - 6);
      if (d.y > hitY) {
        if (Math.random() < 0.24) {
          spawnWaterRipple(d.x, hitY, d.depth);
          if (d.depth > 0.55) {
            spawnSplash(d.x, hitY, d.depth);
          }
        }
        d.y = -25 - Math.random() * 90;
        d.x = Math.random() * (rw + 220) - 20;
      } else if (d.x < -40) {
        d.x = rw + 30;
      }

      const x2 = d.x + d.vx * 1.2;
      const y2 = d.y + d.len;

      const grad = rctx.createLinearGradient(d.x, d.y, x2, y2);
      grad.addColorStop(0, `rgba(${d.tint}, 0)`);
      grad.addColorStop(0.6, `rgba(${d.tint}, ${(d.alpha * 0.65).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${d.tint}, ${d.alpha.toFixed(3)})`);

      rctx.beginPath();
      rctx.moveTo(d.x, d.y);
      rctx.lineTo(x2, y2);
      rctx.strokeStyle = grad;
      rctx.lineWidth = d.width;
      rctx.stroke();
    }

    // Dibujar micro-salpicaduras en la parte inferior
    for (let i = splashes.length - 1; i >= 0; i--) {
      const s = splashes[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.22;
      s.life -= 0.06;

      if (s.life <= 0) {
        splashes.splice(i, 1);
        continue;
      }

      rctx.beginPath();
      rctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      rctx.fillStyle = `rgba(220, 232, 255, ${(s.life * 0.45).toFixed(3)})`;
      rctx.fill();
    }

    // 1. Micro-gotas de condensación fijas en el cristal
    for (const b of staticBeads) {
      drawWaterBead(b.x, b.y, b.r, b.alpha);
    }

    // 2. Gotas pesadas resbalando por el vidrio con estela húmeda
    for (const gd of glassDrops) {
      if (gd.pauseTimer > 0) {
        gd.pauseTimer -= 1;
        gd.vy = 0;
      } else {
        gd.wobble += 0.09;
        gd.vy = Math.min(gd.vy + 0.08, 2.2 + gd.r * 0.55);
        gd.y += gd.vy;
        gd.x += Math.sin(gd.wobble) * 0.45;

        // Dejar micro-gotitas de estela húmeda detrás
        if (Math.random() < 0.32) {
          gd.trail.push({
            x: gd.x + (Math.random() - 0.5) * 1.4,
            y: gd.y - gd.r * 0.9,
            r: Math.max(0.7, gd.r * (0.24 + Math.random() * 0.2)),
            life: 1
          });
        }

        // Pequeña pausa orgánica al resbalar
        if (Math.random() < 0.012) {
          gd.pauseTimer = 25 + Math.random() * 80;
        }
      }

      // Dibujar estela húmeda que se evapora suavemente
      for (let t = gd.trail.length - 1; t >= 0; t--) {
        const tr = gd.trail[t];
        tr.life -= 0.006;
        if (tr.life <= 0) {
          gd.trail.splice(t, 1);
          continue;
        }
        drawWaterBead(tr.x, tr.y, tr.r, tr.life * 0.34);
      }

      drawWaterBead(gd.x, gd.y, gd.r, 0.55);

      if (gd.y > rh + 20) {
        gd.y = -15 - Math.random() * 60;
        gd.x = Math.random() * rw;
        gd.r = 2.6 + Math.random() * 3.2;
        gd.vy = 0;
        gd.pauseTimer = 30 + Math.random() * 110;
        gd.trail.length = 0;
      }
    }

    requestAnimationFrame(animateRain);
  }

  animateRain();
}

// ===== CIELO NOCTURNO HIPERREALISTA: VÍA LÁCTEA, LUNA 3D CON MARES/CRÁTERES, NUBES VOLUMÉTRICAS Y RELÁMPAGOS LEJANOS =====
const skyCanvas = document.getElementById("skyCanvas");
if (skyCanvas) {
  const sctx = skyCanvas.getContext("2d");
  let sw = 0;
  let sh = 0;

  function resizeSky() {
    const sz = getStageSize();
    sw = skyCanvas.width = sz.w;
    sh = skyCanvas.height = sz.h;
  }
  resizeSky();
  window.addEventListener("resize", resizeSky);
  window.addEventListener("orientationchange", () => setTimeout(resizeSky, 120));

  const isMobSky = window.innerWidth < 768;

  // Pre-render de una LUNA LLENA 3D fotorealista (mares lunares, cráteres en relieve y oscurecimiento de borde)
  const moonTexSize = 256;
  const moonTex = document.createElement("canvas");
  moonTex.width = moonTexSize;
  moonTex.height = moonTexSize;
  const mctx = moonTex.getContext("2d");
  (function buildMoonTexture() {
    const cx = moonTexSize / 2;
    const cy = moonTexSize / 2;
    const R = moonTexSize * 0.46;

    mctx.save();
    mctx.beginPath();
    mctx.arc(cx, cy, R, 0, Math.PI * 2);
    mctx.clip();

    // Base lunar iluminada cálida-plateada
    const base = mctx.createRadialGradient(cx - R * 0.24, cy - R * 0.24, R * 0.08, cx, cy, R);
    base.addColorStop(0, "#ffffff");
    base.addColorStop(0.55, "#eef2f6");
    base.addColorStop(0.84, "#cbd5e1");
    base.addColorStop(1, "#64748b");
    mctx.fillStyle = base;
    mctx.fillRect(0, 0, moonTexSize, moonTexSize);

    // Mares lunares orgánicos (Oceanus Procellarum, Mare Imbrium, Mare Serenitatis, Mare Tranquillitatis)
    const maria = [
      { x: -0.30, y: -0.18, rx: 0.34, ry: 0.28, rot: -0.3, a: 0.22 },
      { x: -0.16, y: 0.14,  rx: 0.26, ry: 0.20, rot: 0.4,  a: 0.18 },
      { x: 0.22,  y: -0.22, rx: 0.28, ry: 0.22, rot: 0.25, a: 0.21 },
      { x: 0.30,  y: 0.08,  rx: 0.24, ry: 0.28, rot: -0.2, a: 0.20 },
      { x: 0.04,  y: 0.30,  rx: 0.22, ry: 0.14, rot: 0.1,  a: 0.15 },
      { x: -0.44, y: 0.12,  rx: 0.18, ry: 0.24, rot: 0.15, a: 0.17 },
      { x: 0.05,  y: -0.42, rx: 0.20, ry: 0.14, rot: -0.1, a: 0.15 }
    ];
    for (const m of maria) {
      mctx.save();
      mctx.translate(cx + m.x * R, cy + m.y * R);
      mctx.rotate(m.rot);
      const mg = mctx.createRadialGradient(0, 0, R * 0.04, 0, 0, Math.max(m.rx, m.ry) * R);
      mg.addColorStop(0, `rgba(51, 65, 85, ${m.a})`);
      mg.addColorStop(0.65, `rgba(71, 85, 105, ${(m.a * 0.55).toFixed(3)})`);
      mg.addColorStop(1, "rgba(100, 116, 139, 0)");
      mctx.scale(m.rx / Math.max(m.rx, m.ry), m.ry / Math.max(m.rx, m.ry));
      mctx.fillStyle = mg;
      mctx.beginPath();
      mctx.arc(0, 0, Math.max(m.rx, m.ry) * R, 0, Math.PI * 2);
      mctx.fill();
      mctx.restore();
    }

    // Cráteres detallados con sombra interior + borde iluminado (como Tycho y Copernicus)
    const craters = [
      { x: -0.12, y: 0.54,  r: 0.09, a: 0.26 },
      { x: -0.24, y: -0.02, r: 0.11, a: 0.22 },
      { x: 0.18,  y: 0.24,  r: 0.08, a: 0.20 },
      { x: 0.36,  y: -0.14, r: 0.07, a: 0.19 },
      { x: -0.42, y: -0.26, r: 0.08, a: 0.18 },
      { x: 0.06,  y: -0.12, r: 0.06, a: 0.16 },
      { x: -0.34, y: 0.34,  r: 0.07, a: 0.19 },
      { x: 0.28,  y: 0.42,  r: 0.06, a: 0.17 },
      { x: -0.04, y: 0.22,  r: 0.05, a: 0.15 }
    ];
    for (const c of craters) {
      const ccx = cx + c.x * R;
      const ccy = cy + c.y * R;
      const cr = c.r * R;
      // Borde iluminado
      mctx.strokeStyle = `rgba(255, 255, 255, ${(c.a * 0.9).toFixed(2)})`;
      mctx.lineWidth = 1.2;
      mctx.beginPath();
      mctx.arc(ccx + 1, ccy + 1, cr, 0, Math.PI * 2);
      mctx.stroke();
      // Depresión sombreada
      const cg = mctx.createRadialGradient(ccx - cr * 0.2, ccy - cr * 0.2, 1, ccx, ccy, cr);
      cg.addColorStop(0, `rgba(30, 41, 59, ${c.a})`);
      cg.addColorStop(1, "rgba(148, 163, 184, 0)");
      mctx.fillStyle = cg;
      mctx.beginPath();
      mctx.arc(ccx, ccy, cr, 0, Math.PI * 2);
      mctx.fill();
    }

    // Oscurecimiento esférico real del borde (limb darkening 3D)
    const limb = mctx.createRadialGradient(cx - R * 0.12, cy - R * 0.12, R * 0.62, cx, cy, R);
    limb.addColorStop(0, "rgba(15, 23, 42, 0)");
    limb.addColorStop(0.75, "rgba(15, 23, 42, 0.16)");
    limb.addColorStop(1, "rgba(10, 15, 34, 0.58)");
    mctx.fillStyle = limb;
    mctx.fillRect(0, 0, moonTexSize, moonTexSize);
    mctx.restore();
  })();

  // Estrellas realistas (240 en PC, 110 en móvil) + cúmulo de la Vía Láctea
  const STAR_COUNT = isMobSky ? 115 : 245;
  const starTints = ["255, 255, 255", "224, 242, 254", "196, 181, 253", "254, 243, 199", "186, 230, 253"];
  const stars = Array.from({ length: STAR_COUNT }, (_, i) => {
    const inMilkyWay = i < STAR_COUNT * 0.36;
    let sx = Math.random();
    let sy = Math.random() * 0.78;
    if (inMilkyWay) {
      // Banda diagonal de la Vía Láctea cruzando de abajo-izquierda a arriba-derecha
      const t = Math.random();
      sx = t;
      sy = (0.62 - t * 0.50) + (Math.random() - 0.5) * 0.22;
    }
    const isBright = i % 22 === 0;
    return {
      x: sx,
      y: Math.max(0.01, Math.min(0.80, sy)),
      r: isBright ? 1.55 + Math.random() * 0.85 : 0.45 + Math.random() * 1.1,
      baseA: isBright ? 0.82 + Math.random() * 0.18 : 0.22 + Math.random() * 0.62,
      speed: 0.6 + Math.random() * 2.4,
      phase: Math.random() * Math.PI * 2,
      tint: starTints[i % starTints.length],
      sparkle: isBright
    };
  });

  // Nubes volumétricas multicapa (compuestas de múltiples lóbulos orgánicos)
  const CLOUD_COUNT = isMobSky ? 7 : 13;
  const clouds = Array.from({ length: CLOUD_COUNT }, (_, idx) => {
    const highLayer = idx % 2 === 0;
    const puffCount = 4 + (idx % 3);
    const puffs = Array.from({ length: puffCount }, (__, p) => ({
      ox: (p - (puffCount - 1) / 2) * (42 + Math.random() * 28),
      oy: (Math.random() - 0.5) * 24,
      r: (highLayer ? 54 : 74) + Math.random() * 44
    }));
    return {
      x: Math.random(),
      y: highLayer ? 0.08 + Math.random() * 0.28 : 0.28 + Math.random() * 0.34,
      speed: highLayer ? 0.0045 + Math.random() * 0.005 : 0.0022 + Math.random() * 0.0035,
      alpha: highLayer ? 0.22 + Math.random() * 0.14 : 0.30 + Math.random() * 0.18,
      puffs
    };
  });

  // Estrellas y partículas de nube/nebulosa que forman "DZDANII_" naturalmente en el mismo cielo
  let skyNameParticles = [];
  function buildSkyNameConstellation() {
    const tmp = document.createElement("canvas");
    const tw = Math.max(360, Math.min(820, Math.round(sw * 0.56)));
    const th = Math.max(90, Math.round(tw * 0.24));
    tmp.width = tw;
    tmp.height = th;
    const tctx = tmp.getContext("2d");
    const fSize = Math.round(th * 0.62);
    tctx.font = `900 ${fSize}px 'Unbounded', sans-serif`;
    tctx.textAlign = "center";
    tctx.textBaseline = "middle";
    tctx.fillStyle = "#ffffff";
    tctx.fillText("DZDANII_", tw / 2, th / 2);

    const imgData = tctx.getImageData(0, 0, tw, th).data;
    const pts = [];
    const step = isMobSky ? 6 : 5;
    for (let y = 0; y < th; y += step) {
      for (let x = 0; x < tw; x += step) {
        if (imgData[(y * tw + x) * 4 + 3] > 140) {
          pts.push({
            rx: (x - tw / 2) / tw,
            ry: (y - th / 2) / th,
            jx: (Math.random() - 0.5) * 3.2,
            jy: (Math.random() - 0.5) * 3.2,
            r: 0.65 + Math.random() * 1.45,
            cloudR: 7 + Math.random() * 10,
            isCloud: Math.random() < 0.26,
            sparkle: Math.random() < 0.08,
            baseA: 0.35 + Math.random() * 0.62,
            speed: 0.9 + Math.random() * 2.5,
            phase: Math.random() * Math.PI * 2,
            tint: Math.random() < 0.38 ? "216, 180, 254" : Math.random() < 0.72 ? "224, 242, 254" : "255, 255, 255"
          });
        }
      }
    }
    skyNameParticles = pts;
  }
  buildSkyNameConstellation();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(buildSkyNameConstellation);
  }
  window.addEventListener("resize", buildSkyNameConstellation);

  // Estrellas fugaces + relámpagos lejanos en las nubes de tormenta
  let shootingStar = null;
  let nextShootMs = performance.now() + 3600;
  let lightning = null;
  let nextLightningMs = performance.now() + 9500;

  function animateSky() {
    const now = performance.now();
    const tSec = now / 1000;

    // 1. Cielo nocturno atmosférico realista (zenit profundo -> índigo -> bruma oceánica)
    const skyGrad = sctx.createLinearGradient(0, 0, 0, sh);
    skyGrad.addColorStop(0, "#02040e");
    skyGrad.addColorStop(0.26, "#070d24");
    skyGrad.addColorStop(0.56, "#101638");
    skyGrad.addColorStop(0.78, "#18183b");
    skyGrad.addColorStop(1, "#070b1a");
    sctx.fillStyle = skyGrad;
    sctx.fillRect(0, 0, sw, sh);

    // 1B. Banda sutil y realista de la Vía Láctea cruzando diagonalmente el cielo
    sctx.save();
    sctx.translate(sw * 0.5, sh * 0.36);
    sctx.rotate(-0.46);
    const mw = sctx.createLinearGradient(0, -sh * 0.22, 0, sh * 0.22);
    mw.addColorStop(0, "rgba(139, 92, 246, 0)");
    mw.addColorStop(0.35, "rgba(99, 102, 241, 0.07)");
    mw.addColorStop(0.5, "rgba(186, 230, 253, 0.10)");
    mw.addColorStop(0.65, "rgba(168, 85, 247, 0.07)");
    mw.addColorStop(1, "rgba(139, 92, 246, 0)");
    sctx.fillStyle = mw;
    sctx.fillRect(-sw * 0.85, -sh * 0.22, sw * 1.7, sh * 0.44);
    sctx.restore();

    // 1C. Relámpago lejano sutil dentro de las nubes de tormenta (realismo nocturno de lluvia)
    if (!lightning && now > nextLightningMs) {
      const lx = sw * (0.14 + Math.random() * 0.72);
      const ly = sh * (0.10 + Math.random() * 0.24);
      const segs = [{ x: lx, y: ly }];
      let bx = lx, by = ly;
      for (let k = 0; k < 6; k++) {
        bx += (Math.random() - 0.5) * 42;
        by += 22 + Math.random() * 26;
        segs.push({ x: bx, y: by });
      }
      lightning = { x: lx, y: ly, segs, life: 1 };
      nextLightningMs = now + 11000 + Math.random() * 12000;
    }
    if (lightning) {
      lightning.life -= 0.07;
      if (lightning.life <= 0) {
        lightning = null;
      } else {
        const flash = lightning.life > 0.6 || (lightning.life > 0.22 && lightning.life < 0.4) ? lightning.life : lightning.life * 0.25;
        const lg = sctx.createRadialGradient(lightning.x, lightning.y, 10, lightning.x, lightning.y, sw * 0.36);
        lg.addColorStop(0, `rgba(224, 242, 254, ${(flash * 0.32).toFixed(3)})`);
        lg.addColorStop(0.45, `rgba(168, 85, 247, ${(flash * 0.16).toFixed(3)})`);
        lg.addColorStop(1, "rgba(0, 0, 0, 0)");
        sctx.fillStyle = lg;
        sctx.fillRect(0, 0, sw, sh);

        sctx.save();
        sctx.strokeStyle = `rgba(240, 249, 255, ${(flash * 0.65).toFixed(3)})`;
        sctx.lineWidth = 1.4;
        sctx.beginPath();
        lightning.segs.forEach((pt, idx) => (idx === 0 ? sctx.moveTo(pt.x, pt.y) : sctx.lineTo(pt.x, pt.y)));
        sctx.stroke();
        sctx.restore();
      }
    }

    // 2. Estrellas centelleantes + destellos en cruz en las estrellas más brillantes
    for (const st of stars) {
      const a = st.baseA * (0.58 + 0.42 * Math.sin(tSec * st.speed + st.phase));
      const sx = st.x * sw;
      const sy = st.y * sh;
      sctx.beginPath();
      sctx.arc(sx, sy, st.r, 0, Math.PI * 2);
      sctx.fillStyle = `rgba(${st.tint}, ${a.toFixed(3)})`;
      sctx.fill();

      if (st.sparkle) {
        const sp = st.r * 4.5 * (0.7 + 0.3 * Math.sin(tSec * st.speed + st.phase));
        sctx.strokeStyle = `rgba(${st.tint}, ${(a * 0.45).toFixed(3)})`;
        sctx.lineWidth = 0.7;
        sctx.beginPath();
        sctx.moveTo(sx - sp, sy);
        sctx.lineTo(sx + sp, sy);
        sctx.moveTo(sx, sy - sp);
        sctx.lineTo(sx, sy + sp);
        sctx.stroke();
      }
    }

    // Estrella fugaz ocasional con estela luminosa
    if (!shootingStar && now > nextShootMs) {
      shootingStar = {
        x: sw * (0.12 + Math.random() * 0.55),
        y: sh * (0.04 + Math.random() * 0.24),
        vx: 8 + Math.random() * 5,
        vy: 2.6 + Math.random() * 2.4,
        life: 1
      };
      nextShootMs = now + 7000 + Math.random() * 8500;
    }
    if (shootingStar) {
      shootingStar.x += shootingStar.vx;
      shootingStar.y += shootingStar.vy;
      shootingStar.life -= 0.024;
      if (shootingStar.life <= 0) {
        shootingStar = null;
      } else {
        const sg = sctx.createLinearGradient(
          shootingStar.x, shootingStar.y,
          shootingStar.x - shootingStar.vx * 14, shootingStar.y - shootingStar.vy * 14
        );
        sg.addColorStop(0, `rgba(255, 255, 255, ${shootingStar.life.toFixed(2)})`);
        sg.addColorStop(0.4, `rgba(186, 230, 253, ${(shootingStar.life * 0.5).toFixed(2)})`);
        sg.addColorStop(1, "rgba(192, 132, 252, 0)");
        sctx.strokeStyle = sg;
        sctx.lineWidth = 1.8;
        sctx.beginPath();
        sctx.moveTo(shootingStar.x, shootingStar.y);
        sctx.lineTo(shootingStar.x - shootingStar.vx * 14, shootingStar.y - shootingStar.vy * 14);
        sctx.stroke();
      }
    }

    // 3. LUNA LLENA FOTOREALISTA + CORONA ATMOSFÉRICA IRIDISCENTE (adaptada a celular, tablet, PC y 4K)
    const isNarrowSky = sw < 640;
    const moonX = isNarrowSky ? sw * 0.82 : sw * 0.72;
    const moonY = isNarrowSky ? sh * 0.095 : sh * 0.145;
    const moonR = isNarrowSky
      ? Math.max(24, Math.min(40, sw * 0.085))
      : Math.max(38, Math.min(72, Math.min(sw, sh) * 0.082));

    // Halo atmosférico nocturno amplio
    const outerHalo = sctx.createRadialGradient(moonX, moonY, moonR * 0.75, moonX, moonY, moonR * 5.6);
    outerHalo.addColorStop(0, "rgba(241, 245, 249, 0.46)");
    outerHalo.addColorStop(0.22, "rgba(186, 230, 253, 0.22)");
    outerHalo.addColorStop(0.48, "rgba(168, 85, 247, 0.10)");
    outerHalo.addColorStop(0.75, "rgba(56, 189, 248, 0.04)");
    outerHalo.addColorStop(1, "rgba(0, 0, 0, 0)");
    sctx.fillStyle = outerHalo;
    sctx.beginPath();
    sctx.arc(moonX, moonY, moonR * 5.6, 0, Math.PI * 2);
    sctx.fill();

    // Corona iridiscente sutil causada por la lluvia y nubes altas alrededor de la luna
    const corona = sctx.createRadialGradient(moonX, moonY, moonR * 1.15, moonX, moonY, moonR * 2.15);
    corona.addColorStop(0, "rgba(255, 255, 255, 0)");
    corona.addColorStop(0.45, "rgba(224, 242, 254, 0.13)");
    corona.addColorStop(0.72, "rgba(216, 180, 254, 0.09)");
    corona.addColorStop(1, "rgba(0, 0, 0, 0)");
    sctx.fillStyle = corona;
    sctx.beginPath();
    sctx.arc(moonX, moonY, moonR * 2.15, 0, Math.PI * 2);
    sctx.fill();

    // Textura pre-renderizada de la Luna llena con mares y cráteres reales
    const drawR = moonR / 0.46;
    sctx.drawImage(moonTex, moonX - drawR, moonY - drawR, drawR * 2, drawR * 2);

    // 3B. "DZDANII_" FORMADO NATURALMENTE EN EL MISMO CIELO (adaptado a celular horizontal/vertical, tablet, PC y 4K)
    if (skyNameParticles.length > 0) {
      const centerX = sw * 0.50;
      const centerY = isNarrowSky ? sh * 0.175 : sh < 460 ? sh * 0.21 : sh < 580 ? sh * 0.25 : sh * 0.345;
      const spanW = isNarrowSky
        ? Math.max(220, Math.min(340, sw * 0.82))
        : sh < 460
          ? Math.max(220, Math.min(360, sw * 0.40))
          : Math.max(280, Math.min(760, sw * 0.48));
      const spanH = spanW * 0.24;

      // 1) Suave velo nebuloso de nubes luminosas dibujando la silueta en el cielo
      for (const p of skyNameParticles) {
        if (!p.isCloud) continue;
        const px = centerX + p.rx * spanW + p.jx + Math.sin(tSec * 0.35 + p.phase) * 2.4;
        const py = centerY + p.ry * spanH + p.jy + Math.cos(tSec * 0.28 + p.phase) * 1.4;
        const ca = 0.055 + 0.03 * Math.sin(tSec * 0.9 + p.phase);
        const cg = sctx.createRadialGradient(px, py, 1, px, py, p.cloudR * 1.7);
        cg.addColorStop(0, `rgba(${p.tint}, ${ca.toFixed(3)})`);
        cg.addColorStop(1, "rgba(139, 92, 246, 0)");
        sctx.fillStyle = cg;
        sctx.beginPath();
        sctx.arc(px, py, p.cloudR * 1.7, 0, Math.PI * 2);
        sctx.fill();
      }

      // 2) Estrellas reales centelleando que delinean DZDANII_ como una constelación en el firmamento
      for (const p of skyNameParticles) {
        const px = centerX + p.rx * spanW + p.jx;
        const py = centerY + p.ry * spanH + p.jy;
        const a = p.baseA * (0.52 + 0.48 * Math.sin(tSec * p.speed + p.phase));
        sctx.beginPath();
        sctx.arc(px, py, p.r, 0, Math.PI * 2);
        sctx.fillStyle = `rgba(${p.tint}, ${a.toFixed(3)})`;
        sctx.fill();

        if (p.sparkle) {
          const sp = p.r * 3.8 * (0.7 + 0.3 * Math.sin(tSec * p.speed + p.phase));
          sctx.strokeStyle = `rgba(${p.tint}, ${(a * 0.45).toFixed(3)})`;
          sctx.lineWidth = 0.65;
          sctx.beginPath();
          sctx.moveTo(px - sp, py);
          sctx.lineTo(px + sp, py);
          sctx.moveTo(px, py - sp);
          sctx.lineTo(px, py + sp);
          sctx.stroke();
        }
      }
    }

    // 4. Nubes volumétricas multicapa con borde plateado iluminado por la luna ("silver lining")
    for (const cl of clouds) {
      cl.x += cl.speed * 0.016;
      if (cl.x > 1.28) cl.x = -0.28;
      const baseX = cl.x * sw;
      const baseY = cl.y * sh;

      // Cercanía a la luna para iluminar el borde de la nube en plateado/azul
      const distMoon = Math.hypot(baseX - moonX, baseY - moonY);
      const moonLight = Math.max(0, 1 - distMoon / (moonR * 5.2));

      for (const pf of cl.puffs) {
        const px = baseX + pf.ox;
        const py = baseY + pf.oy;
        const pr = pf.r;
        const cg = sctx.createRadialGradient(px, py - pr * 0.15, pr * 0.08, px, py, pr);
        const rimR = Math.round(24 + moonLight * 150);
        const rimG = Math.round(32 + moonLight * 165);
        const rimB = Math.round(58 + moonLight * 175);
        cg.addColorStop(0, `rgba(${rimR}, ${rimG}, ${rimB}, ${(cl.alpha * (0.85 + moonLight * 0.45)).toFixed(3)})`);
        cg.addColorStop(0.55, `rgba(13, 19, 40, ${(cl.alpha * 0.72).toFixed(3)})`);
        cg.addColorStop(1, "rgba(8, 12, 28, 0)");

        sctx.save();
        sctx.scale(1.65, 0.62);
        sctx.fillStyle = cg;
        sctx.beginPath();
        sctx.arc(px / 1.65, py / 0.62, pr, 0, Math.PI * 2);
        sctx.fill();
        sctx.restore();
      }
    }

    // 5. Bruma atmosférica sutil sobre el horizonte del mar
    const horizGrad = sctx.createLinearGradient(0, sh * 0.64, 0, sh * 0.88);
    horizGrad.addColorStop(0, "rgba(15, 23, 42, 0)");
    horizGrad.addColorStop(0.55, "rgba(49, 46, 129, 0.14)");
    horizGrad.addColorStop(1, "rgba(12, 20, 46, 0.28)");
    sctx.fillStyle = horizGrad;
    sctx.fillRect(0, sh * 0.64, sw, sh * 0.24);

    requestAnimationFrame(animateSky);
  }

  animateSky();
}

// ===== CONTADOR DE VISITANTES ÚNICOS GLOBAL EN TIEMPO REAL (countapi + CORS *) =====
(function initVisitCounter() {
  const numEl = document.getElementById("visitCountNum");
  if (!numEl) return;

  const COUNTER_KEY = "dzdanii-hub-unique-v1";
  const STORAGE_KEY = "dzdanii_hub_visits_v3";
  const COUNTED_KEY = "dzdanii_hub_unique_counted_v3";
  const API_BASE = "https://countapi.mileshilliard.com/api/v1";

  function animateNumber(target) {
    const start = Math.max(0, target - Math.min(20, target));
    const duration = 600;
    const t0 = performance.now();
    function step(now) {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(start + (target - start) * eased);
      numEl.textContent = val.toLocaleString("es-ES");
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  let alreadyCounted = false;
  let cachedCount = 0;
  try {
    alreadyCounted = localStorage.getItem(COUNTED_KEY) === "1";
    const saved = parseInt(localStorage.getItem(STORAGE_KEY) || "0", 10);
    if (Number.isFinite(saved) && saved > 0) cachedCount = saved;
  } catch (_) {}

  if (cachedCount > 0) {
    numEl.textContent = cachedCount.toLocaleString("es-ES");
  }

  async function syncGlobalVisits() {
    const mode = alreadyCounted ? "get" : "hit";
    try {
      let res = await fetch(`${API_BASE}/${mode}/${COUNTER_KEY}`, { method: "GET", cache: "no-store" });
      if (!res.ok && mode === "get") {
        res = await fetch(`${API_BASE}/hit/${COUNTER_KEY}`, { method: "GET", cache: "no-store" });
      }
      if (!res.ok) throw new Error("Counter API error");
      const data = await res.json();
      const val = Number(data && data.value);
      if (Number.isFinite(val) && val > 0) {
        cachedCount = val;
        try {
          localStorage.setItem(COUNTED_KEY, "1");
          localStorage.setItem(STORAGE_KEY, String(val));
        } catch (_) {}
        animateNumber(val);
        return;
      }
    } catch (_) {}

    // Respaldo si no hay internet
    const fallback = cachedCount > 0 ? cachedCount : 1;
    numEl.textContent = fallback.toLocaleString("es-ES");
  }

  syncGlobalVisits();

  // Actualizar el total global en vivo cada 15s (si otras personas entran al link, sube en tu pantalla sin recargar)
  setInterval(async () => {
    try {
      const res = await fetch(`${API_BASE}/get/${COUNTER_KEY}`, { method: "GET", cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const val = Number(data && data.value);
      if (Number.isFinite(val) && val > cachedCount) {
        cachedCount = val;
        try {
          localStorage.setItem(STORAGE_KEY, String(val));
        } catch (_) {}
        animateNumber(val);
      }
    } catch (_) {}
  }, 15000);
})();
