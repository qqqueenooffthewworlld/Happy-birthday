const screens = [
  "intro",
  "world",
  "tvScreen",
  "cakeScreen",
  "letterScreen",
  "secretScreen"
];

function showScreen(screenId) {
  screens.forEach(id => {
    document.getElementById(id).classList.add("hidden");
  });

  document.getElementById(screenId).classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startWorld() {
  showScreen("world");
  createStars();
}

// Create the stars
function createStars() {
  const starContainer = document.getElementById("stars");

  if (starContainer.children.length > 0) return;

  for (let i = 0; i < 100; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 4 + "s";
    star.style.animationDuration = (2 + Math.random() * 3) + "s";
    starContainer.appendChild(star);
  }
}

function openLetter() {
  showScreen("letterScreen");
}

// Birthday wish
function blowCandles() {
  const cake = document.getElementById("bigCake");
  const button = document.getElementById("blowButton");
  const message = document.getElementById("wishMessage");

  if (cake.classList.contains("blown")) return;

  cake.classList.add("blown");
  button.textContent = "WISH SENT ✦";
  message.textContent =
    "May this year bring you everything your heart wishes for. ♡";

  createWishStars();
}

// Falling stars after blowing the candles
function createWishStars() {
  for (let i = 0; i < 25; i++) {
    const star = document.createElement("span");

    star.textContent = Math.random() > 0.5 ? "✦" : "♡";
    star.style.position = "fixed";
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = "-20px";
    star.style.color =
      Math.random() > 0.5 ? "#f3a9ca" : "#b8c8ec";
    star.style.fontSize = (12 + Math.random() * 18) + "px";
    star.style.pointerEvents = "none";
    star.style.zIndex = "20";
    star.style.transition =
      "transform 3s linear, opacity 3s linear";

    document.body.appendChild(star);

    setTimeout(() => {
      star.style.transform =
        `translateY(${window.innerHeight + 50}px) rotate(360deg)`;
      star.style.opacity = "0";
    }, 50);

    setTimeout(() => star.remove(), 3200);
  }
}

// DREAMY ORIGINAL BACKGROUND MUSIC
let audioContext;
let masterGain;
let musicPlaying = false;
let musicTimer = null;
let musicStep = 0;

const melody = [
  261.63, 329.63, 392.00, 329.63,
  293.66, 349.23, 440.00, 349.23,
  261.63, 329.63, 392.00, 493.88,
  440.00, 392.00, 329.63, 293.66
];

function setupAudio() {
  if (audioContext) return;

  audioContext = new (
    window.AudioContext || window.webkitAudioContext
  )();

  masterGain = audioContext.createGain();
  masterGain.gain.value = 0.0001;
  masterGain.connect(audioContext.destination);
}

function playNote(
  frequency,
  startTime,
  duration,
  volume = 0.08,
  type = "sine"
) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(
    volume,
    startTime + 0.25
  );
  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    startTime + duration
  );

  oscillator.connect(gain);
  gain.connect(masterGain);

  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.1);
}

function playMusicStep() {
  if (!musicPlaying || !audioContext) return;

  const now = audioContext.currentTime;
  const note = melody[musicStep % melody.length];

  // Main dreamy melody
  playNote(note, now, 2.8, 0.055, "sine");

  // Soft harmony
  playNote(note * 1.5, now + 0.2, 2.3, 0.018, "triangle");

  // Low ambient layer
  if (musicStep % 4 === 0) {
    playNote(note / 2, now, 3.5, 0.025, "sine");
  }

  musicStep++;

  musicTimer = setTimeout(playMusicStep, 1800);
}

async function toggleMusic() {
  const button = document.getElementById("musicButton");

  setupAudio();

  if (audioContext.state === "suspended") {
    await audioContext.resume();
  }

  if (!musicPlaying) {
    musicPlaying = true;

    masterGain.gain.cancelScheduledValues(
      audioContext.currentTime
    );

    masterGain.gain.setTargetAtTime(
      0.65,
      audioContext.currentTime,
      1.5
    );

    button.textContent = "♫ PAUSE MUSIC";
    playMusicStep();

  } else {
    musicPlaying = false;
    clearTimeout(musicTimer);

    masterGain.gain.cancelScheduledValues(
      audioContext.currentTime
    );

    masterGain.gain.setTargetAtTime(
      0.0001,
      audioContext.currentTime,
      0.5
    );

    button.textContent = "♫ PLAY MUSIC";
  }
}

// Initial screen
showScreen("intro");