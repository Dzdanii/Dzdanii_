// ===== ELEMENTS =====
const video = document.getElementById("bgMusic");
const enterScreen = document.getElementById("enterScreen");
const enterAudioBtn = document.getElementById("enterAudioBtn");
const enterAudioIcon = document.getElementById("enterAudioIcon");
const enterAudioText = document.getElementById("enterAudioText");
const globalBackBtn = document.getElementById("globalBackBtn");
const spiderLayer = document.getElementById("spiderLayer");
const bibleLayer = document.getElementById("bibleLayer");

const infoScreen = document.getElementById("infoScreen");
const infoCtaLayer = document.getElementById("infoCtaLayer");
const continueToPanelBtn = document.getElementById("continueToPanelBtn");
const openVerseBtn = document.getElementById("openVerseBtn");
const openInfoBtn = document.getElementById("openInfoBtn");
const openVerseFromMainBtn = document.getElementById("openVerseFromMainBtn");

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
  if (!enterAudioBtn) return;
  if (!video.muted && !video.paused && video.volume > 0) {
    enterAudioIcon.className = "fas fa-volume-high";
    enterAudioText.textContent = "Música activa";
  } else {
    enterAudioIcon.className = "fas fa-volume-xmark";
    enterAudioText.textContent = "Activar música";
  }
}

function updateAudioUI() {
  const effectiveMuted = isMuted || volume === 0 || video.muted;

  if (playing && !video.paused) {
    playIcon.className = "fas fa-pause";
    trackStatus.textContent = effectiveMuted ? "MIDNVGHT · Silenciado" : "MIDNVGHT · Reproduciendo";
    equalizer.classList.toggle("active", !effectiveMuted);
    if (vinylDisc) vinylDisc.classList.add("spinning");
  } else {
    playIcon.className = "fas fa-play";
    trackStatus.textContent = "MIDNVGHT · En pausa";
    equalizer.classList.remove("active");
    if (vinylDisc) vinylDisc.classList.remove("spinning");
  }

  if (effectiveMuted) {
    volumeIcon.className = "fas fa-volume-xmark";
  } else if (volume < 0.45) {
    volumeIcon.className = "fas fa-volume-low";
  } else {
    volumeIcon.className = "fas fa-volume-high";
  }

  updateEnterAudioUI();
}

function applyVolume() {
  video.volume = volume;
  video.muted = isMuted || volume === 0;
}

// Intentar reproducir con sonido desde la pantalla principal (si el navegador lo permite)
video.muted = false;
video.play().then(() => {
  playing = true;
  isMuted = false;
  updateAudioUI();
}).catch(() => {
  // Si el navegador bloquea autoplay con sonido, arranca en silencio hasta el primer click
  video.muted = true;
  isMuted = true;
  video.play().then(() => {
    playing = true;
    updateAudioUI();
  }).catch(() => {});
});

// Botón de música en la pantalla principal (sin cerrar la portada)
if (enterAudioBtn) {
  enterAudioBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (video.muted || video.paused) {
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
      isMuted = true;
      video.muted = true;
      updateAudioUI();
    }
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
  infoScreen.classList.remove("entered");
  infoScreen.setAttribute("aria-hidden", "true");
  if (infoCtaLayer) {
    infoCtaLayer.classList.remove("entered");
    infoCtaLayer.setAttribute("aria-hidden", "true");
  }
  tiltCard.classList.remove("entered");
  if (verseCard) {
    verseCard.classList.remove("entered");
    verseCard.setAttribute("aria-hidden", "true");
  }
}

let currentView = "enter";
const viewHistory = [];

function setGlobalBackVisibility(show) {
  if (!globalBackBtn) return;
  globalBackBtn.classList.toggle("visible", show);
  globalBackBtn.setAttribute("aria-hidden", show ? "false" : "true");
}

// ===== MINI-JUEGO ARAÑAS Y TELARAÑAS (SOLO EN PANTALLA INFO) =====
let spiderInterval = null;
let spiderRaf = null;
const activeFalling = [];

function spawnBloodSplatter(x, y) {
  if (!spiderLayer) return;
  const wrap = document.createElement("div");
  wrap.className = "blood-splat";
  wrap.style.left = `${x}px`;
  wrap.style.top = `${y}px`;

  const core = document.createElement("div");
  core.className = "blood-core";
  wrap.appendChild(core);

  for (let i = 0; i < 12; i++) {
    const drop = document.createElement("span");
    drop.className = "blood-drop";
    const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.45;
    const dist = 26 + Math.random() * 52;
    const size = 4 + Math.random() * 7;
    drop.style.width = `${size}px`;
    drop.style.height = `${size}px`;
    drop.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    drop.style.setProperty("--dy", `${Math.sin(angle) * dist + 14}px`);
    wrap.appendChild(drop);
  }

  spiderLayer.appendChild(wrap);
  setTimeout(() => wrap.remove(), 1200);
}

function spawnWebExplosion(x, y) {
  if (!spiderLayer) return;
  const wrap = document.createElement("div");
  wrap.className = "web-boom";
  wrap.style.left = `${x}px`;
  wrap.style.top = `${y}px`;

  const flash = document.createElement("div");
  flash.className = "boom-flash";
  wrap.appendChild(flash);

  const ring = document.createElement("div");
  ring.className = "boom-ring";
  wrap.appendChild(ring);

  for (let i = 0; i < 14; i++) {
    const shard = document.createElement("span");
    shard.className = "boom-shard";
    const deg = (360 / 14) * i + (Math.random() - 0.5) * 18;
    const dist = 48 + Math.random() * 56;
    shard.style.setProperty("--rot", `${deg}deg`);
    shard.style.setProperty("--dist", `${dist}px`);
    wrap.appendChild(shard);
  }

  spiderLayer.appendChild(wrap);
  setTimeout(() => wrap.remove(), 700);
}

function spawnDevilFireBurst(x, y) {
  if (!spiderLayer) return;
  const wrap = document.createElement("div");
  wrap.className = "devil-fire";
  wrap.style.left = `${x}px`;
  wrap.style.top = `${y}px`;

  const ring = document.createElement("div");
  ring.className = "fire-ring";
  wrap.appendChild(ring);

  const core = document.createElement("div");
  core.className = "fire-core";
  core.textContent = "🔥";
  wrap.appendChild(core);

  for (let i = 0; i < 14; i++) {
    const ember = document.createElement("span");
    ember.className = "fire-ember";
    const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.4;
    const dist = 34 + Math.random() * 60;
    const size = 5 + Math.random() * 6;
    ember.style.width = `${size}px`;
    ember.style.height = `${size}px`;
    ember.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    ember.style.setProperty("--dy", `${Math.sin(angle) * dist - 18}px`);
    wrap.appendChild(ember);
  }

  spiderLayer.appendChild(wrap);
  setTimeout(() => wrap.remove(), 780);
}

function spawnFallingEntity() {
  if (!spiderLayer || (currentView !== "info" && currentView !== "main")) return;
  if (activeFalling.length >= 16) return;

  let kind;
  if (currentView === "main") {
    const r = Math.random();
    kind = r < 0.36 ? "devil" : r < 0.68 ? "spider" : "web";
  } else {
    kind = Math.random() < 0.54 ? "spider" : "web";
  }

  const el = document.createElement("div");
  el.className = `falling-entity ${kind}`;
  el.textContent = kind === "devil" ? "😈" : kind === "spider" ? "🕷️" : "🕸️";

  const vw = window.innerWidth;
  let startX;
  if (currentView === "info") {
    const minX = vw > 760 ? 415 : 24;
    const maxX = Math.max(minX + 40, vw - 46);
    startX = minX + Math.random() * (maxX - minX);
  } else {
    // En el panel principal: a ambos lados de la tarjeta central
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
  }

  const item = {
    el,
    kind,
    x: startX,
    y: -50,
    vy: kind === "devil" ? 1.2 + Math.random() * 1.15 : kind === "spider" ? 1.15 + Math.random() * 1.25 : 0.85 + Math.random() * 0.95,
    swayAmp: kind === "web" ? 20 + Math.random() * 20 : 14 + Math.random() * 16,
    swaySpeed: 0.02 + Math.random() * 0.025,
    phase: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 2.2,
    rot: Math.random() * 360
  };

  el.style.left = `${item.x}px`;
  el.style.top = `${item.y}px`;

  el.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    if (item.kind === "spider") {
      spawnBloodSplatter(cx, cy);
    } else if (item.kind === "devil") {
      spawnDevilFireBurst(cx, cy);
    } else {
      spawnWebExplosion(cx, cy);
    }

    el.remove();
    const idx = activeFalling.indexOf(item);
    if (idx !== -1) activeFalling.splice(idx, 1);
  });

  spiderLayer.appendChild(el);
  activeFalling.push(item);
}

function stepSpiders() {
  if (currentView !== "info" && currentView !== "main") {
    spiderRaf = null;
    return;
  }

  for (let i = activeFalling.length - 1; i >= 0; i--) {
    const item = activeFalling[i];
    item.y += item.vy;
    item.phase += item.swaySpeed;
    const offsetX = Math.sin(item.phase) * item.swayAmp;

    if (item.kind === "web") {
      item.rot += item.spin;
      item.el.style.transform = `translateX(${offsetX.toFixed(1)}px) rotate(${item.rot.toFixed(1)}deg)`;
    } else {
      const tilt = Math.cos(item.phase) * 12;
      item.el.style.transform = `translateX(${offsetX.toFixed(1)}px) rotate(${tilt.toFixed(1)}deg)`;
    }

    item.el.style.top = `${item.y.toFixed(1)}px`;

    if (item.y > window.innerHeight + 60) {
      item.el.remove();
      activeFalling.splice(i, 1);
    }
  }

  spiderRaf = requestAnimationFrame(stepSpiders);
}

function startSpiderRain() {
  if (!spiderLayer) return;
  stopSpiderRain();
  for (let i = 0; i < 4; i++) {
    setTimeout(spawnFallingEntity, i * 260);
  }
  spiderInterval = setInterval(spawnFallingEntity, 950);
  spiderRaf = requestAnimationFrame(stepSpiders);
}

function stopSpiderRain() {
  if (spiderInterval) {
    clearInterval(spiderInterval);
    spiderInterval = null;
  }
  if (spiderRaf) {
    cancelAnimationFrame(spiderRaf);
    spiderRaf = null;
  }
  while (activeFalling.length > 0) {
    const item = activeFalling.pop();
    item.el.remove();
  }
  if (spiderLayer) {
    spiderLayer.innerHTML = "";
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

function showEnterScreen() {
  stopSpiderRain();
  stopBibleRain();
  hideAllPanels();
  setGlobalBackVisibility(false);
  setTimeout(() => {
    infoScreen.classList.remove("visible");
    if (infoCtaLayer) infoCtaLayer.classList.remove("visible");
    tiltCard.classList.remove("visible");
    if (verseCard) verseCard.classList.remove("visible");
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
    tiltCard.classList.contains("visible") ||
    (verseCard && verseCard.classList.contains("visible"));
  hideAllPanels();
  setGlobalBackVisibility(true);
  setTimeout(() => {
    tiltCard.classList.remove("visible");
    if (verseCard) verseCard.classList.remove("visible");
    infoScreen.classList.add("visible");
    infoScreen.setAttribute("aria-hidden", "false");
    if (infoCtaLayer) {
      infoCtaLayer.classList.add("visible");
      infoCtaLayer.setAttribute("aria-hidden", "false");
    }
    requestAnimationFrame(() => {
      infoScreen.classList.add("entered");
      if (infoCtaLayer) infoCtaLayer.classList.add("entered");
      startSpiderRain();
    });
  }, anyOpen ? 240 : 0);
}

function showMainPanel(fromBack = false) {
  stopSpiderRain();
  stopBibleRain();
  if (!fromBack && currentView !== "main") viewHistory.push(currentView);
  currentView = "main";
  hideAllPanels();
  setGlobalBackVisibility(true);
  setTimeout(() => {
    infoScreen.classList.remove("visible");
    if (infoCtaLayer) infoCtaLayer.classList.remove("visible");
    if (verseCard) verseCard.classList.remove("visible");
    tiltCard.classList.add("visible");
    requestAnimationFrame(() => {
      tiltCard.classList.add("entered");
      startSpiderRain();
    });
  }, 240);
}

function showVersePanel(fromBack = false) {
  stopSpiderRain();
  if (!fromBack && currentView !== "verse") viewHistory.push(currentView);
  currentView = "verse";
  hideAllPanels();
  setGlobalBackVisibility(true);
  setTimeout(() => {
    infoScreen.classList.remove("visible");
    if (infoCtaLayer) infoCtaLayer.classList.remove("visible");
    tiltCard.classList.remove("visible");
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
  }
}

function enterExperience() {
  if (hasEntered) return;
  hasEntered = true;
  enterScreen.classList.add("hidden");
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
if (continueToPanelBtn) continueToPanelBtn.addEventListener("click", () => showMainPanel(false));
if (openVerseBtn) openVerseBtn.addEventListener("click", () => showVersePanel(false));
if (openInfoBtn) openInfoBtn.addEventListener("click", () => showInfoPanel(false));
if (openVerseFromMainBtn) openVerseFromMainBtn.addEventListener("click", () => showVersePanel(false));
if (verseToMainBtn) verseToMainBtn.addEventListener("click", () => showMainPanel(false));
if (verseToInfoBtn) verseToInfoBtn.addEventListener("click", () => showInfoPanel(false));
if (nextVerseBtn) nextVerseBtn.addEventListener("click", showNextVerse);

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

// Barra de progreso interactiva
video.addEventListener("loadedmetadata", () => {
  durationLabel.textContent = formatTime(video.duration);
});

video.addEventListener("timeupdate", () => {
  if (!video.duration) return;
  const pct = (video.currentTime / video.duration) * 100;
  progressFill.style.width = `${pct}%`;
  currentTimeLabel.textContent = formatTime(video.currentTime);
  durationLabel.textContent = formatTime(video.duration);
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

// ===== ATMOSPHERIC PARTICLES / SNOW =====
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let w = (canvas.width = window.innerWidth);
let h = (canvas.height = window.innerHeight);

const mouse = { x: -9999, y: -9999 };
window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener("resize", () => {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
});

const COUNT = 85;
const particles = Array.from({ length: COUNT }, () => ({
  x: Math.random() * w,
  y: Math.random() * h,
  r: Math.random() * 2 + 0.6,
  vy: Math.random() * 0.9 + 0.35,
  vx: (Math.random() - 0.5) * 0.35,
  alpha: Math.random() * 0.55 + 0.2,
  phase: Math.random() * Math.PI * 2
}));

function animateParticles() {
  ctx.clearRect(0, 0, w, h);

  for (const p of particles) {
    p.phase += 0.015;
    p.y += p.vy;
    p.x += p.vx + Math.sin(p.phase) * 0.28;

    const dx = p.x - mouse.x;
    const dy = p.y - mouse.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 110 && dist > 0) {
      const force = (110 - dist) / 110;
      p.x += (dx / dist) * force * 1.6;
      p.y += (dy / dist) * force * 1.6;
    }

    if (p.y > h + 6) {
      p.y = -6;
      p.x = Math.random() * w;
    }
    if (p.x > w + 6) p.x = -6;
    if (p.x < -6) p.x = w + 6;

    const twinkle = p.alpha * (0.75 + 0.25 * Math.sin(p.phase * 2));
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(220, 238, 255, ${twinkle.toFixed(3)})`;
    ctx.fill();
  }

  requestAnimationFrame(animateParticles);
}

animateParticles();

// ===== LLUVIA REALISTA EN VIVO (PENTHOUSE NEÓN) =====
const rainCanvas = document.getElementById("rainCanvas");
if (rainCanvas) {
  const rctx = rainCanvas.getContext("2d");
  let rw = (rainCanvas.width = window.innerWidth);
  let rh = (rainCanvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    rw = rainCanvas.width = window.innerWidth;
    rh = rainCanvas.height = window.innerHeight;
  });

  const DROP_COUNT = window.innerWidth < 600 ? 95 : 175;
  const drops = Array.from({ length: DROP_COUNT }, () => {
    const depth = Math.random();
    return {
      x: Math.random() * rw,
      y: Math.random() * rh,
      len: 14 + depth * 22,
      vy: 11 + depth * 13,
      vx: -1.6 - depth * 1.4,
      alpha: 0.14 + depth * 0.28,
      width: 0.7 + depth * 0.9,
      tint: Math.random() < 0.35 ? "216, 180, 254" : "200, 230, 255"
    };
  });

  function animateRain() {
    rctx.clearRect(0, 0, rw, rh);
    rctx.lineCap = "round";

    for (const d of drops) {
      d.x += d.vx;
      d.y += d.vy;

      if (d.y > rh + 24 || d.x < -24) {
        d.y = -20 - Math.random() * 60;
        d.x = Math.random() * (rw + 120);
      }

      rctx.beginPath();
      rctx.moveTo(d.x, d.y);
      rctx.lineTo(d.x + d.vx * 1.35, d.y + d.len);
      rctx.strokeStyle = `rgba(${d.tint}, ${d.alpha.toFixed(2)})`;
      rctx.lineWidth = d.width;
      rctx.stroke();
    }

    requestAnimationFrame(animateRain);
  }

  animateRain();
}
