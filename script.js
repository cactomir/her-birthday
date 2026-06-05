/* =============================================
   BIRTHDAY SURPRISE — script.js
   ⬇️  Ganti PASSWORD dengan tanggal lahir pacar
   Format DDMMYY, contoh: "230501" = 23 Mei 2001
   ============================================= */

// ─────────────────────────────────────────────
// PAGE LOADER (runs immediately on script load)
// ─────────────────────────────────────────────
(function () {
  var loader = document.getElementById('pageLoader');
  if (!loader) return;

  // Skip loader when navigating back from memories (no waiting needed)
  if (new URLSearchParams(window.location.search).get('noloader') === '1') {
    loader.style.display = 'none';
    if (loader.parentNode) loader.parentNode.removeChild(loader);
    return;
  }

  var bar = document.getElementById('plBar');
  var pct = document.getElementById('plPercent');
  var hearts = document.getElementById('plHearts');

  // Spawn floating hearts background
  var HEART_EMOJIS = ['💗', '💕', '🌸', '💖', '💓', '🌷', '✨'];
  if (hearts) {
    for (var i = 0; i < 18; i++) {
      var h = document.createElement('span');
      h.className = 'pl-heart';
      h.textContent = HEART_EMOJIS[i % HEART_EMOJIS.length];
      var dur = 5 + Math.random() * 5;
      h.style.cssText =
        'left:' + (Math.random() * 100) + '%;' +
        'font-size:' + (0.7 + Math.random() * 1.1) + 'rem;' +
        'animation-duration:' + dur + 's;' +
        'animation-delay:-' + (Math.random() * dur) + 's;';
      hearts.appendChild(h);
    }
  }

  // Minimum 3 seconds display time
  var MIN_DURATION = 3000;
  var startTime = Date.now();
  var progress = 0;
  var windowLoaded = false;

  // Ramp to 85% over ~4.25s (so 85% at ~4.25s, then sprint to 100%)
  var ramp = setInterval(function () {
    progress = Math.min(progress + 1, 85);
    setProgress(progress);
    if (progress >= 85) clearInterval(ramp);
  }, 50); // 85 steps * 50ms = 4250ms

  window.addEventListener('load', function () {
    windowLoaded = true;
    tryFinish();
  });

  // Also try finishing after 5s in case load fires late
  setTimeout(tryFinish, MIN_DURATION);

  function tryFinish() {
    if (!windowLoaded) return;
    var elapsed = Date.now() - startTime;
    var remaining = Math.max(0, MIN_DURATION - elapsed);
    setTimeout(function () {
      clearInterval(ramp);
      var p2 = progress;
      var finish = setInterval(function () {
        p2 = Math.min(p2 + 3, 100);
        setProgress(p2);
        if (p2 >= 100) {
          clearInterval(finish);
          setTimeout(function () {
            loader.style.opacity = '0';
            setTimeout(function () {
              if (loader.parentNode) loader.parentNode.removeChild(loader);
            }, 500);
          }, 300);
        }
      }, 15);
    }, remaining);
  }

  function setProgress(p) {
    if (bar) bar.style.width = p + '%';
    if (pct) pct.textContent = Math.round(p) + '%';
  }
})();

const PASSWORD = "060606";


let currentInput = "";
let musicPlaying = false;
let noButtonMoved = 0;
let currentPage = "page1"; // track current page for back button

// ─────────────────────────────────────────────
//  INIT
// ─────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  createFloatingHearts();
  initMusicState();
  const no = document.getElementById("btnNo");
  no.style.position = "relative";
  no.style.top = "auto";
  no.style.left = "auto";

  // If coming back from memories page, jump straight to page3 (no letter)
  if (new URLSearchParams(window.location.search).get("openPage3") === "1") {
    document.getElementById("page1").style.display = "none";
    document.getElementById("page1").classList.add("page-hidden");
    const p3 = document.getElementById("page3");
    p3.classList.remove("page-hidden");
    p3.style.display = "";
    currentPage = "page3";
    spawnP3Deco();
    updateBackBtn();
    history.replaceState(null, "", window.location.pathname);
    // Letter was already opened before — reveal camera immediately
    letterOpenedOnce = true;
    setTimeout(() => revealCamera(), 400);
  }
});

// ─────────────────────────────────────────────
//  FLOATING HEARTS
// ─────────────────────────────────────────────
const HEARTS = ["💗", "💕", "🌸", "💖", "💓", "🌷", "✨", "💫", "🩷"];

function createFloatingHearts() {
  const bg = document.getElementById("heartsBg");
  for (let i = 0; i < 24; i++) {
    const el = document.createElement("span");
    el.className = "float-heart";
    el.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
    const dur = 7 + Math.random() * 9;
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      font-size: ${0.9 + Math.random() * 1.1}rem;
      animation-duration: ${dur}s;
      animation-delay: -${Math.random() * dur}s;
    `;
    bg.appendChild(el);
  }
}

// ─────────────────────────────────────────────
//  MUSIC
// ─────────────────────────────────────────────
const SONGS = [
  { src: "last.mp3", title: "Last Night On Earth" },
  { src: "selfless.mp3", title: "Selfless" },
  { src: "KucariKamu.mp3", title: "Kucari Kamu" },
  { src: "MariBercerita.mp3", title: "Mari Bercerita" },

];
let currentSongIndex = 0;

function changeVolume(value) {
  const audio = document.getElementById("bgMusic");
  if (audio) {
    audio.volume = value;
    localStorage.setItem("musicVolume", value);
  }
}

function buildSongList() {
  const list = document.getElementById("songList");
  if (!list) return;
  list.innerHTML = "";
  SONGS.forEach((song, i) => {
    const btn = document.createElement("button");
    btn.className = "song-item" + (i === currentSongIndex ? " active" : "");
    btn.onclick = () => selectSong(i);

    const icon = document.createElement("span");
    icon.className = "song-icon";
    icon.textContent = i === currentSongIndex ? "💿" : "🎵";

    const name = document.createElement("span");
    name.className = "song-name";
    name.textContent = song.title;

    btn.appendChild(icon);
    btn.appendChild(name);
    list.appendChild(btn);
  });
}

function toggleMusicDropdown() {
  const menu = document.getElementById("musicMenu");
  if (menu.classList.contains("open")) {
    menu.classList.remove("open");
  } else {
    buildSongList();
    updateMusicUI();
    menu.classList.add("open");
  }
}

// Close dropdown if clicked outside
document.addEventListener("click", (e) => {
  const container = document.getElementById("musicDropdownContainer");
  const menu = document.getElementById("musicMenu");
  if (container && menu && menu.classList.contains("open") && !container.contains(e.target)) {
    menu.classList.remove("open");
  }
});

function selectSong(index) {
  currentSongIndex = index;
  localStorage.setItem("musicIndex", index);
  const audio = document.getElementById("bgMusic");

  audio.src = SONGS[index].src;

  buildSongList(); // re-render list to show active state

  // Always try to play when user selects a song
  audio.play().then(() => {
    musicPlaying = true;
    localStorage.setItem("musicPlaying", "true");
    updateMusicUI();
  }).catch(() => { });
}

function updateMusicUI() {
  const container = document.getElementById("musicDropdownContainer");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const npTitle = document.getElementById("npTitle");

  if (!container || !playPauseBtn || !npTitle) return;

  if (musicPlaying) {
    container.classList.remove("music-paused");
    playPauseBtn.textContent = "⏸️";
  } else {
    container.classList.add("music-paused");
    playPauseBtn.textContent = "▶️";
  }
  npTitle.textContent = SONGS[currentSongIndex].title;
}

function toggleMusicPlay() {
  const audio = document.getElementById("bgMusic");
  if (musicPlaying) {
    audio.pause();
    musicPlaying = false;
    localStorage.setItem("musicPlaying", "false");
  } else {
    audio.play().catch(() => { });
    musicPlaying = true;
    localStorage.setItem("musicPlaying", "true");
  }
  updateMusicUI();
  localStorage.setItem("musicTime", audio.currentTime);
}

// ─────────────────────────────────────────────
//  KEYPAD
// ─────────────────────────────────────────────
function pressKey(digit) {
  if (currentInput.length >= 6) return;
  currentInput += digit;
  updateDots();
  const dot = document.getElementById("dot" + (currentInput.length - 1));
  dot.style.transform = "scale(1.3)";
  setTimeout(() => dot.style.transform = "", 200);
  if (currentInput.length === 6) setTimeout(checkPassword, 300);
}

function clearKey() {
  if (!currentInput.length) return;
  currentInput = currentInput.slice(0, -1);
  updateDots();
  hideError();
}

function updateDots() {
  for (let i = 0; i < 6; i++) {
    const d = document.getElementById("dot" + i);
    if (i < currentInput.length) {
      d.classList.add("filled"); d.classList.remove("error");
    } else {
      d.classList.remove("filled", "error");
    }
  }
}

// ─────────────────────────────────────────────
//  PASSWORD CHECK
// ─────────────────────────────────────────────
function checkPassword() {
  if (currentInput === PASSWORD) {
    for (let i = 0; i < 6; i++) {
      const d = document.getElementById("dot" + i);
      d.style.background = "linear-gradient(135deg,#A8E6CF,#7EC8A4)";
      d.style.borderColor = "#5AAD8A";
    }
    setTimeout(() => {
      showTransitionLoader('p1p2', 2000, () => instantSwitch("page1", "page2"));
    }, 700);
  } else {
    for (let i = 0; i < 6; i++) document.getElementById("dot" + i).classList.add("error");
    showError();
    setTimeout(() => { currentInput = ""; updateDots(); hideError(); }, 1500);
  }
}

function showError() { document.getElementById("errorMsg").classList.add("show"); }
function hideError() { document.getElementById("errorMsg").classList.remove("show"); }

// Reset password dots back to blank white state
function resetPassword() {
  currentInput = "";
  hideError();
  for (let i = 0; i < 6; i++) {
    const d = document.getElementById("dot" + i);
    d.classList.remove("filled", "error");
    // Clear any inline styles set during correct/wrong password
    d.style.background = "";
    d.style.borderColor = "";
    d.style.transform = "";
  }
}

// ─────────────────────────────────────────────
//  TRANSITION LOADER (between pages)
// ─────────────────────────────────────────────
const TR_CONFIGS = {
  p1p2: {
    icon: '💌', title: 'Sebentar lagi...', sub: 'ada sesuatu yang spesial buat kamu 🥰',
    petals: ['💗', '💕', '✨', '🌸', '💖', '💌']
  },
  p2p3: {
    icon: '🎉', title: 'Yay!! Siap ya~', sub: 'buka dengan hati yang senang 🌸',
    petals: ['🎉', '✨', '🌟', '💖', '🎈', '🌸']
  },
  p3mem: {
    icon: '📷', title: 'Our Memories', sub: 'mengumpulkan semua kenangan indah kita...',
    petals: ['🌸', '🌷', '🌺', '🌼', '💞', '🌸', '🌹']
  }
};

let _trPetalsSeeded = false;

function showTransitionLoader(configKey, durationMs, onDone) {
  const loader = document.getElementById('trLoader');
  const bar = document.getElementById('trBar');
  const pct = document.getElementById('trPercent');
  const icon = document.getElementById('trIcon');
  const title = document.getElementById('trTitle');
  const sub = document.getElementById('trSub');
  const petalsEl = document.getElementById('trPetals');
  if (!loader) { onDone && onDone(); return; }

  const cfg = TR_CONFIGS[configKey];
  if (cfg) {
    icon.textContent = cfg.icon;
    title.textContent = cfg.title;
    sub.textContent = cfg.sub;
  }

  // Spawn petals (only once)
  if (!_trPetalsSeeded && petalsEl) {
    _trPetalsSeeded = true;
    const emojis = cfg ? cfg.petals : ['🌸', '💗'];
    for (let i = 0; i < 24; i++) {
      const p = document.createElement('span');
      p.className = 'tr-petal';
      p.textContent = emojis[i % emojis.length];
      const dur = 4 + Math.random() * 5;
      p.style.cssText =
        `left:${Math.random() * 100}%;` +
        `font-size:${0.75 + Math.random() * 1.4}rem;` +
        `animation-duration:${dur}s;` +
        `animation-delay:-${Math.random() * dur}s;`;
      petalsEl.appendChild(p);
    }
  }

  // Reset bar
  bar.style.transition = 'none';
  bar.style.width = '0%';
  pct.textContent = '0%';

  // Show loader
  loader.style.display = 'flex';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => loader.classList.add('tr-visible'));
  });

  // Animate progress over durationMs
  const STEPS = 200;
  const stepMs = durationMs / STEPS;
  let step = 0;
  bar.style.transition = '';
  const timer = setInterval(() => {
    step++;
    const p = Math.min(Math.round((step / STEPS) * 100), 100);
    bar.style.width = p + '%';
    pct.textContent = p + '%';
    if (step >= STEPS) {
      clearInterval(timer);
      onDone && onDone();
      if (configKey !== 'p3mem') {
        loader.style.display = 'none';
        loader.classList.remove('tr-visible');
      }
    }
  }, stepMs);
}

// ─────────────────────────────────────────────
//  PAGE TRANSITIONS
// ─────────────────────────────────────────────
function transitionTo(fromId, toId) {
  const overlay = document.getElementById("transitionOverlay");
  overlay.classList.add("active");

  setTimeout(() => {
    document.getElementById(fromId).style.display = "none";
    document.getElementById(fromId).classList.add("page-hidden");

    const to = document.getElementById(toId);
    to.style.display = "";
    to.classList.remove("page-hidden");
    to.classList.add("page-enter");

    if (toId === "page3") spawnP3Deco();

    currentPage = toId;
    updateBackBtn();

    setTimeout(() => overlay.classList.remove("active"), 200);
    setTimeout(() => to.classList.remove("page-enter"), 900);
  }, 400);
}

// Instant page switch — no overlay animation needed when tr-loader covers the screen
function instantSwitch(fromId, toId) {
  document.getElementById(fromId).style.display = "none";
  document.getElementById(fromId).classList.add("page-hidden");
  const to = document.getElementById(toId);
  to.style.display = "";
  to.classList.remove("page-hidden");
  if (toId === "page3") spawnP3Deco();
  currentPage = toId;
  updateBackBtn();
}

// Show/hide back button based on current page
function updateBackBtn() {
  const btn = document.getElementById("backBtn");
  if (currentPage === "page1") {
    // No back on page 1
    btn.style.display = "none";
  } else {
    btn.style.display = "flex";
    // Re-trigger pop animation
    btn.style.animation = "none";
    btn.offsetHeight; // reflow
    btn.style.animation = "";
  }
}

// Called by the back button
function goBack() {
  if (currentPage === "page2") {
    resetPassword();            // ← bersihkan dots hijau sebelum balik
    transitionTo("page2", "page1");
  }
  else if (currentPage === "page3") transitionTo("page3", "page2");
}

// ─────────────────────────────────────────────
//  PAGE 2 → PAGE 3 (yess button)
// ─────────────────────────────────────────────
function goToSurprise() {
  const btn = document.getElementById("btnYes");
  btn.style.transform = "scale(0.95)";
  btn.innerHTML = "<span>yayy!! 🎉</span>";
  setTimeout(() => {
    showTransitionLoader('p2p3', 2000, () => instantSwitch("page2", "page3"));
  }, 600);
}

// ─────────────────────────────────────────────
//  NO BUTTON — flies away
// ─────────────────────────────────────────────
function noButtonFly(e) {
  const btn = document.getElementById("btnNo");
  noButtonMoved++;
  const vw = window.innerWidth, vh = window.innerHeight;
  let nx, ny;
  for (let i = 0; i < 10; i++) {
    nx = Math.random() * (vw - 130);
    ny = Math.random() * (vh - 70);
    if (Math.hypot(nx - (e.clientX || vw / 2), ny - (e.clientY || vh / 2)) > 150) break;
  }
  btn.style.cssText = `position:fixed;left:${nx}px;top:${ny}px;z-index:50;transition:all 0.35s cubic-bezier(0.34,1.56,0.64,1);`;
  if (noButtonMoved === 3) btn.innerHTML = "<span>jangan dong 🥺</span>";
  else if (noButtonMoved === 5) btn.innerHTML = "<span>huss!! 🙅‍♀️</span>";
  else if (noButtonMoved >= 7) btn.innerHTML = "<span>gabisa 🚫</span>";
}

// ─────────────────────────────────────────────
//  PAGE 3 — SCATTER DECORATIONS
// ─────────────────────────────────────────────
const P3_DECO = ["🎀", "🌸", "✨", "🌷", "💗", "⭐", "💫", "🎀", "🌸", "💗", "🎀", "✨", "🌷"];

function spawnP3Deco() {
  const layer = document.getElementById("p3Deco");
  if (layer.children.length > 0) return;
  P3_DECO.forEach(emoji => {
    const el = document.createElement("span");
    el.className = "p3-deco";
    el.textContent = emoji;
    const dur = 4 + Math.random() * 4;
    const del = Math.random() * 2;
    el.style.cssText = `
      top:${5 + Math.random() * 88}%;
      left:${3 + Math.random() * 93}%;
      font-size:${0.9 + Math.random() * 0.7}rem;
      animation-duration:${dur}s;
      animation-delay:${del}s;
    `;
    layer.appendChild(el);
  });
}

// ─────────────────────────────────────────────
//  ENVELOPE → LETTER MODAL
// ─────────────────────────────────────────────
let letterOpenedOnce = false;

function revealCamera() {
  const wrap = document.getElementById("lastGiftWrap");
  if (wrap && !wrap.classList.contains("camera-revealed")) {
    // Small delay so the reveal feels like a surprise after the letter
    setTimeout(() => wrap.classList.add("camera-revealed"), 600);
  }
}

function openLetter() {
  const btn = document.getElementById("envelopeBtn");
  btn.classList.add("shake");
  setTimeout(() => btn.classList.remove("shake"), 500);
  setTimeout(() => {
    document.getElementById("modalBackdrop").classList.add("open");
    document.getElementById("letterModal").classList.add("open");
    // Sembunyikan back & music button saat modal terbuka
    document.getElementById("backBtn").style.display = "none";
    document.getElementById("musicBtn").style.opacity = "0";
    document.getElementById("musicBtn").style.pointerEvents = "none";

    // Reveal camera button on first ever letter open
    if (!letterOpenedOnce) {
      letterOpenedOnce = true;
      revealCamera();
    }
  }, 220);
}

function closeLetter() {
  document.getElementById("modalBackdrop").classList.remove("open");
  document.getElementById("letterModal").classList.remove("open");
  // Tampilkan kembali back & music button
  document.getElementById("backBtn").style.display = "flex";
  document.getElementById("musicBtn").style.opacity = "";
  document.getElementById("musicBtn").style.pointerEvents = "";
}

document.addEventListener("keydown", e => { if (e.key === "Escape") closeLetter(); });
document.addEventListener("contextmenu", e => e.preventDefault());

// ─────────────────────────────────────────────
//  NAVIGATE TO MEMORIES PAGE (Camera / Last Gift)
// ─────────────────────────────────────────────
function goToMemories() {
  const btn = document.getElementById("lastGiftBtn");
  const audio = document.getElementById("bgMusic");
  if (audio) localStorage.setItem("musicTime", audio.currentTime);
  if (btn) {
    btn.style.transform = "scale(0.9)";
    btn.style.opacity = "0.7";
  }
  showTransitionLoader('p3mem', 10000, () => {
    window.location.href = "memories.html?from=letter&noloader=1";
  });
}

function initMusicState() {
  const savedMusicState = localStorage.getItem("musicPlaying");
  const savedMusicTime = localStorage.getItem("musicTime");
  const savedSongIndex = localStorage.getItem("musicIndex");
  const audio = document.getElementById("bgMusic");

  if (savedSongIndex !== null && SONGS[savedSongIndex]) {
    currentSongIndex = parseInt(savedSongIndex);
    audio.src = SONGS[currentSongIndex].src;
  } else {
    audio.src = SONGS[currentSongIndex].src;
  }

  const savedVolume = localStorage.getItem("musicVolume");
  const volumeSlider = document.getElementById("volumeSlider");
  if (savedVolume !== null) {
    audio.volume = parseFloat(savedVolume);
    if (volumeSlider) volumeSlider.value = savedVolume;
  } else {
    audio.volume = 1;
    if (volumeSlider) volumeSlider.value = 1;
  }

  // Restore playback time if saved
  if (savedMusicTime) {
    if (audio.readyState >= 1) {
      audio.currentTime = parseFloat(savedMusicTime);
    } else {
      audio.addEventListener("loadedmetadata", () => {
        audio.currentTime = parseFloat(savedMusicTime);
      }, { once: true });
    }
  }

  // Save current playback time periodically and on pause
  audio.addEventListener("timeupdate", () => {
    if (!audio.paused) {
      localStorage.setItem("musicTime", audio.currentTime);
    }
  });
  audio.addEventListener("pause", () => {
    localStorage.setItem("musicTime", audio.currentTime);
  });

  if (savedMusicState === "true") {
    audio.play().then(() => {
      musicPlaying = true;
      updateMusicUI();
    }).catch(() => {
      // Autoplay blocked, keep paused but listening
      musicPlaying = false;
      updateMusicUI();
    });
  } else {
    musicPlaying = false;
    updateMusicUI();
  }

  // Helper to start music after user interaction if it was supposed to play
  const tryStartMusicOnInteraction = () => {
    if (localStorage.getItem("musicPlaying") === "true" && !musicPlaying) {
      const freshTime = localStorage.getItem("musicTime");
      if (freshTime) {
        audio.currentTime = parseFloat(freshTime);
      }
      audio.play().then(() => {
        musicPlaying = true;
        updateMusicUI();
        // Remove listeners
        document.removeEventListener("click", tryStartMusicOnInteraction);
        document.removeEventListener("keydown", tryStartMusicOnInteraction);
      }).catch(() => { });
    }
  };
  document.addEventListener("click", tryStartMusicOnInteraction);
  document.addEventListener("keydown", tryStartMusicOnInteraction);
}
