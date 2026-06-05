/* =============================================
   MEMORIES PAGE — memories.js
   ============================================= */

// ─────────────────────────────────────────────
// MEMORIES LOADER (runs immediately on script load)
// ─────────────────────────────────────────────
(function () {
  var loader = document.getElementById('memLoader');
  if (!loader) return;

  // If coming from index.html transition loader, skip the memories loader entirely
  if (new URLSearchParams(window.location.search).get('noloader') === '1') {
    loader.style.display = 'none';
    if (loader.parentNode) loader.parentNode.removeChild(loader);
    return;
  }

  var bar = document.getElementById('mlBar');
  var pct = document.getElementById('mlPercent');
  var petals = document.getElementById('mlPetals');

  // Spawn falling petals
  var PETAL_EMOJIS = ['🌸', '🌷', '🌺', '🌼', '💮', '🌸', '🌹', '🌸'];
  for (var i = 0; i < 26; i++) {
    var p = document.createElement('span');
    p.className = 'ml-petal';
    p.textContent = PETAL_EMOJIS[i % PETAL_EMOJIS.length];
    var dur = 4 + Math.random() * 5;
    p.style.cssText =
      'left:' + (Math.random() * 100) + '%;' +
      'font-size:' + (0.75 + Math.random() * 1.4) + 'rem;' +
      'animation-duration:' + dur + 's;' +
      'animation-delay:-' + (Math.random() * dur) + 's;';
    petals.appendChild(p);
  }

  var progress = 0;
  var rampDone = false;

  // Ramp up to 85% while page loads
  var ramp = setInterval(function () {
    if (rampDone) { clearInterval(ramp); return; }
    progress = Math.min(progress + 1, 85);
    setProgress(progress);
    if (progress >= 85) clearInterval(ramp);
  }, 26);

  // On full load: sprint to 100% then hide
  window.addEventListener('load', function () {
    rampDone = true;
    clearInterval(ramp);
    var p2 = progress;
    var finish = setInterval(function () {
      p2 = Math.min(p2 + 2, 100);
      setProgress(p2);
      if (p2 >= 100) {
        clearInterval(finish);
        setTimeout(function () {
          loader.style.opacity = '0';
          setTimeout(function () {
            if (loader.parentNode) loader.parentNode.removeChild(loader);
          }, 700);
        }, 500);
      }
    }, 18);
  });

  function setProgress(p) {
    if (bar) bar.style.width = p + '%';
    if (pct) pct.textContent = Math.round(p) + '%';
  }
})();


// ─────────────────────────────────────────────
// PHOTO DATA
// Add your photos here. src can be a path to a
// local image file (e.g. "photo1.jpg") or leave
// src empty to show the placeholder.
// ─────────────────────────────────────────────
// ─────────────────────────────────────────────
// SONG DATA
// Add your 5 songs here. src is the file name.
// ─────────────────────────────────────────────
const SONGS = [
  { src: "last.mp3", title: "Last Night On Earth" },
  { src: "selfless.mp3", title: "Selfless" },
  { src: "KucariKamu.mp3", title: "Kucari Kamu" },
  { src: "MariBercerita.mp3", title: "Mari Bercerita" },
];
let currentSongIndex = 0;

let musicPlaying = false;
const MEMORIES = [
  {
    src: "photo6.jpg",
    caption: "Our First Date 🌸",
    date: "Pertama kali kita bertemu",
    sticker: "🎀",
    stickerPos: "top-right",
    rotate: -4,
  },
  {
    src: "photo2.jpg",
    caption: "Blok M date 💗",
    date: "Mamam Bakmie Khas Jaksel",
    sticker: "🌸",
    stickerPos: "top-left",
    rotate: 3,
  },
  {
    src: "photo3.jpg",
    caption: "New Year Date",
    date: "Main PS dan Main Kembang Api",
    sticker: "🌷",
    stickerPos: "bottom-right",
    rotate: -2,
  },
  {
    src: "photo4.jpg",
    caption: "Our first photobooth! 💕",
    date: "photobooth pertama kitaa",
    sticker: "🎀",
    stickerPos: "top-right",
    rotate: 5,
  },
  {
    src: "photo5.jpg",
    caption: "Bouquet Date",
    date: "Lily is sooo prettyyy like you",
    sticker: "💐",
    stickerPos: "top-left",
    rotate: -3,
  },
  {
    src: "tes.jpg",
    caption: "Foto yang kamu suka 💖",
    date: "Kamu suka foto ini",
    sticker: "🌸",
    stickerPos: "bottom-left",
    rotate: 2,
  },
];

// Sticker sets for scrapbook decorations
const STICKERS_BY_POS = {
  "top-right": { top: "-16px", right: "-14px", bottom: "auto", left: "auto" },
  "top-left": { top: "-16px", left: "-14px", bottom: "auto", right: "auto" },
  "bottom-right": { bottom: "30px", right: "-14px", top: "auto", left: "auto" },
  "bottom-left": { bottom: "30px", left: "-14px", top: "auto", right: "auto" },
};

const TAPE_COLORS = [
  "rgba(255,200,220,0.55)",
  "rgba(255,220,240,0.50)",
  "rgba(255,235,245,0.60)",
  "rgba(252,207,232,0.55)",
];

// ─────────────────────────────────────────────
// INIT
// ─────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  createHeartParticles();
  createSparkles();
  buildCarousel();
  buildScrapbook();
  initScrollFadeIn();
  initMusicState();
});

// ─────────────────────────────────────────────
// FLOATING HEART PARTICLES
// ─────────────────────────────────────────────
const HEART_EMOJIS = ["💗", "💕", "🌸", "💖", "💓", "🌷", "✨", "💫", "🩷", "❤️"];

function createHeartParticles() {
  const bg = document.getElementById("memHeartsBg");
  for (let i = 0; i < 28; i++) {
    const el = document.createElement("span");
    el.className = "mem-heart-particle";
    el.textContent = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];
    const dur = 8 + Math.random() * 10;
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      font-size: ${0.7 + Math.random() * 1.0}rem;
      animation-duration: ${dur}s;
      animation-delay: -${Math.random() * dur}s;
      filter: blur(${Math.random() > 0.7 ? 0.4 : 0}px);
    `;
    bg.appendChild(el);
  }
}

// ─────────────────────────────────────────────
// SPARKLE DOTS
// ─────────────────────────────────────────────
function createSparkles() {
  const overlay = document.getElementById("sparkleOverlay");
  for (let i = 0; i < 20; i++) {
    const el = document.createElement("div");
    el.className = "sparkle-dot";
    const dur = 2.5 + Math.random() * 3;
    el.style.cssText = `
      left:   ${Math.random() * 100}%;
      top:    ${Math.random() * 100}%;
      width:  ${3 + Math.random() * 4}px;
      height: ${3 + Math.random() * 4}px;
      animation-duration: ${dur}s;
      animation-delay: -${Math.random() * dur}s;
    `;
    overlay.appendChild(el);
  }
}

// ─────────────────────────────────────────────
// BUILD CAROUSEL
// ─────────────────────────────────────────────
function buildCarousel() {
  const track = document.getElementById("carouselTrack");
  // Build 2 sets for seamless infinite loop
  const items = [...MEMORIES, ...MEMORIES];
  items.forEach((mem, i) => {
    track.appendChild(createCarouselCard(mem, i));
  });
}

function createCarouselCard(mem, index) {
  const card = document.createElement("div");
  card.className = "car-card";

  const rot = (index % 2 === 0) ? -2.5 : 2;
  card.style.transform = `rotate(${rot}deg)`;

  // Photo wrap
  const wrap = document.createElement("div");
  wrap.className = "car-photo-wrap";

  if (mem.src) {
    const img = document.createElement("img");
    img.src = mem.src;
    img.alt = mem.caption;
    img.className = "car-photo";
    img.onerror = function () {
      this.style.display = "none";
      ph.style.display = "flex";
    };
    wrap.appendChild(img);
  }

  const ph = document.createElement("div");
  ph.className = "car-ph";
  ph.style.display = mem.src ? "none" : "flex";
  const phIcon = document.createElement("span");
  phIcon.className = "car-ph-icon";
  phIcon.textContent = "📷";
  const phText = document.createElement("span");
  phText.style.cssText = "font-size:0.68rem;color:var(--m-text-light);";
  phText.textContent = "Taruh foto kamu";
  ph.appendChild(phIcon);
  ph.appendChild(phText);
  wrap.appendChild(ph);
  card.appendChild(wrap);

  // Default caption (always visible)
  const captionDefault = document.createElement("div");
  captionDefault.className = "car-caption-default";
  captionDefault.textContent = mem.caption;
  card.appendChild(captionDefault);

  // Hover caption wrap
  const capWrap = document.createElement("div");
  capWrap.className = "car-caption-wrap";
  const cap = document.createElement("div");
  cap.className = "car-caption";
  cap.textContent = mem.caption;
  const dateEl = document.createElement("div");
  dateEl.className = "car-date";
  dateEl.textContent = mem.date;
  capWrap.appendChild(cap);
  capWrap.appendChild(dateEl);
  card.appendChild(capWrap);

  // Sticker
  if (mem.sticker) {
    const sticker = document.createElement("span");
    sticker.textContent = mem.sticker;
    sticker.style.cssText = `
      position: absolute;
      font-size: 1.3rem;
      top: -14px;
      right: -10px;
      animation: stickerWiggle 3s ease-in-out infinite;
      pointer-events: none;
      z-index: 4;
    `;
    card.appendChild(sticker);
  }

  return card;
}

// ─────────────────────────────────────────────
// BUILD SCRAPBOOK
// ─────────────────────────────────────────────
function buildScrapbook() {
  const grid = document.getElementById("scrapbookGrid");

  MEMORIES.forEach((mem, i) => {
    const item = document.createElement("div");
    item.className = "sb-item fade-in-on-scroll";

    // Rotation variety
    const rotations = [-5, 3, -2, 6, -4, 2, -6, 4];
    const rot = rotations[i % rotations.length];
    item.style.transform = `rotate(${rot}deg)`;

    // Polaroid frame
    const polaroid = document.createElement("div");
    polaroid.className = "sb-polaroid";

    // Tape strip
    const tape = document.createElement("div");
    tape.className = "sb-tape sb-tape-top";
    const tapeRot = (Math.random() - 0.5) * 6;
    tape.style.cssText = `
      background: ${TAPE_COLORS[i % TAPE_COLORS.length]};
      transform: translateX(-50%) rotate(${tapeRot}deg);
    `;
    polaroid.appendChild(tape);

    // Photo
    const photoWrap = document.createElement("div");
    photoWrap.className = "sb-photo-wrap";

    const ph = document.createElement("div");
    ph.className = "sb-ph";
    ph.style.display = "none"; // hidden by default; shown on error or no-src

    if (mem.src) {
      const img = document.createElement("img");
      img.src = mem.src;
      img.alt = mem.caption;
      img.className = "sb-photo";
      img.style.zIndex = "1"; // sits above the ph gradient
      img.onerror = function () {
        this.style.display = "none";
        ph.style.display = "flex";
      };
      photoWrap.appendChild(img);
    } else {
      ph.style.display = "flex"; // no src — show gradient bg
    }
    photoWrap.appendChild(ph);
    polaroid.appendChild(photoWrap);

    // Note area
    const note = document.createElement("div");
    note.className = "sb-note";
    const cap = document.createElement("div");
    cap.className = "sb-caption";
    cap.textContent = mem.caption;
    const dateNote = document.createElement("div");
    dateNote.className = "sb-date-note";
    dateNote.textContent = mem.date;
    note.appendChild(cap);
    note.appendChild(dateNote);
    polaroid.appendChild(note);

    // Sticker
    if (mem.sticker) {
      const sticker = document.createElement("span");
      sticker.className = "sb-sticker";
      sticker.textContent = mem.sticker;
      const pos = STICKERS_BY_POS[mem.stickerPos] || STICKERS_BY_POS["top-right"];
      Object.assign(sticker.style, pos);
      sticker.style.animationDelay = `${(i * 0.4)}s`;
      polaroid.appendChild(sticker);
    }

    // Second sticker — doodle
    const doodles = ["🎀", "🌸", "💗", "🌷", "✨", "💕", "🎀", "🌸"];
    const doodle = document.createElement("span");
    doodle.className = "sb-sticker";
    doodle.textContent = doodles[(i + 3) % doodles.length];
    doodle.style.cssText = `
      bottom: 34px;
      left: -14px;
      font-size: 1.1rem;
      animation-delay: ${1 + i * 0.3}s;
    `;
    polaroid.appendChild(doodle);

    item.appendChild(polaroid);
    item.addEventListener("click", () => openLightbox(mem));
    grid.appendChild(item);
  });
}

// ─────────────────────────────────────────────
// LIGHTBOX
// ─────────────────────────────────────────────
function openLightbox(mem) {
  const backdrop = document.getElementById("lightboxBackdrop");
  const modal = document.getElementById("lightboxModal");
  const photo = document.getElementById("lightboxPhoto");
  const ph = document.getElementById("lightboxPh");
  const caption = document.getElementById("lightboxCaption");
  const date = document.getElementById("lightboxDate");

  caption.textContent = mem.caption;
  date.textContent = mem.date;

  if (mem.src) {
    photo.src = mem.src;
    photo.alt = mem.caption;
    photo.style.display = "block";
    ph.style.display = "none";
    photo.onerror = function () {
      this.style.display = "none";
      ph.style.display = "flex";
    };
  } else {
    photo.style.display = "none";
    ph.style.display = "flex";
  }

  backdrop.classList.add("open");
  modal.classList.add("open");

  // Prevent scroll
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  document.getElementById("lightboxBackdrop").classList.remove("open");
  document.getElementById("lightboxModal").classList.remove("open");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeLightbox();
});

// ─────────────────────────────────────────────
// SCROLL FADE-IN (Intersection Observer)
// ─────────────────────────────────────────────
function initScrollFadeIn() {
  const targets = document.querySelectorAll(".fade-in-on-scroll");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, i * 80);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => io.observe(el));

  // Also fade in section titles
  const labels = document.querySelectorAll(".section-label, .section-sub");
  const labelIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        labelIO.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  labels.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s cubic-bezier(0.34,1.56,0.64,1)";
    labelIO.observe(el);
  });
}

// ─────────────────────────────────────────────
// BACK BUTTON — return to page3 (no letter)
// ─────────────────────────────────────────────
function goBack() {
  const audio = document.getElementById("bgMusic");
  if (audio) {
    localStorage.setItem("musicTime", audio.currentTime);
  }
  window.location.href = "index.html?openPage3=1&noloader=1";
}

// ─────────────────────────────────────────────
//  MUSIC
// ─────────────────────────────────────────────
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
// MUSIC DROPDOWN MENU
// ─────────────────────────────────────────────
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
