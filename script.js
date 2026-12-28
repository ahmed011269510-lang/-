// ================= CONFIGURATION =================
const CORRECT_PASSWORD = "1111";

const lockScreen = document.getElementById("lock-screen");
const mainContent = document.getElementById("main-content");
const passwordInput = document.getElementById("password-input");
const unlockBtn = document.getElementById("unlock-btn");
const errorMsg = document.getElementById("error-msg");

// Unlock Logic
function checkPassword() {
  const entered = passwordInput.value.trim();
  if (entered === CORRECT_PASSWORD) {
    lockScreen.classList.add("unlocked");
    setTimeout(() => {
      lockScreen.style.display = "none";
      mainContent.classList.add("visible");
      startSnow();
    }, 700);
  } else {
    passwordInput.classList.add("shake");
    errorMsg.style.opacity = "1";
    setTimeout(() => {
      passwordInput.classList.remove("shake");
    }, 450);
  }
}

unlockBtn.addEventListener("click", checkPassword);
passwordInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") checkPassword();
});

// ================= VINYL MUSIC PLAYER =================
const vinylPlayer = document.getElementById("vinyl-player");
const vinylDisc = document.getElementById("vinyl-disc");
const playStatus = document.getElementById("play-status");
const musicHint = document.getElementById("music-hint");
const bgMusic = document.getElementById("bg-music");

let audioCtx = null;
let chimeInterval = null;
let isPlaying = false;

function playMusicBoxNotes() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  const notes = [523.25, 659.25, 783.99, 1046.50, 783.99, 659.25];
  let idx = 0;

  chimeInterval = setInterval(() => {
    if (!isPlaying) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(notes[idx % notes.length], audioCtx.currentTime);

    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 1.2);
    idx++;
  }, 650);
}

vinylPlayer.addEventListener("click", () => {
  isPlaying = !isPlaying;
  if (isPlaying) {
    vinylDisc.classList.add("playing");
    playStatus.textContent = "❚❚";
    musicHint.textContent = "Playing our song...";
    bgMusic.play().catch(() => {
      playMusicBoxNotes();
    });
  } else {
    vinylDisc.classList.remove("playing");
    playStatus.textContent = "▶";
    musicHint.textContent = "Paused";
    bgMusic.pause();
    clearInterval(chimeInterval);
  }
});

// ================= SECRET GIFT BOX =================
const giftBox = document.getElementById("gift-box");
const secretLetter = document.getElementById("secret-letter");
const tapHint = document.getElementById("tap-hint");

giftBox.addEventListener("click", () => {
  secretLetter.classList.add("revealed");
  tapHint.textContent = "OPENED ❤️";
  secretLetter.scrollIntoView({ behavior: "smooth", block: "center" });
});

// ================= EFFECTS (Magic UI style) =================
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const colors = ["#c59b48", "#f5ebd6", "#b81d2a"];
const rand = (min, max) => Math.random() * (max - min) + min;

function makeCanvas(z) {
  const c = document.createElement("canvas");
  c.className = "fx";
  c.style.zIndex = z;
  c.width = innerWidth;
  c.height = innerHeight;
  document.body.appendChild(c);
  return c;
}

// Particles
function startSnow() {
  if (calm) return;
  const c = makeCanvas(40), ctx = c.getContext("2d");
  const dots = Array.from({ length: 80 }, () => ({
    x: rand(0, c.width), y: rand(0, c.height), r: rand(0.6, 2), v: rand(0.2, 0.7), d: rand(-0.2, 0.2)
  }));
  addEventListener("resize", () => { c.width = innerWidth; c.height = innerHeight; });
  (function draw() {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "rgba(255,255,255,.7)";
    dots.forEach((p) => {
      p.y = (p.y + p.v) % c.height;
      p.x = (p.x + p.d + c.width) % c.width;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 7);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  })();
}

// Confetti
function confetti() {
  if (calm) return;
  const c = makeCanvas(60), ctx = c.getContext("2d");
  const bits = Array.from({ length: 140 }, (_, i) => ({
    x: c.width / 2, y: c.height * 0.7, vx: rand(-7, 7), vy: rand(-15, -4), color: colors[i % 3]
  }));
  let frame = 0;
  (function draw() {
    ctx.clearRect(0, 0, c.width, c.height);
    bits.forEach((b) => {
      b.vy += 0.3;
      b.vx *= 0.98;
      b.x += b.vx;
      b.y += b.vy;
      ctx.fillStyle = b.color;
      ctx.fillRect(b.x, b.y, 7, 4);
    });
    if (++frame < 150) requestAnimationFrame(draw);
    else c.remove();
  })();
}

// Text animate + confetti on first gift open
giftBox.addEventListener("click", () => {
  confetti();
  let i = 0;
  secretLetter.querySelectorAll("p").forEach((p) => {
    p.innerHTML = p.textContent.trim().split(/\s+/)
      .map((w) => `<span class="word" style="animation-delay:${i++ * 0.09}s">${w}</span>`)
      .join(" ");
  });
}, { once: true });

// Sparkles
document.querySelectorAll(".memory-caption").forEach((title) => {
  for (let i = 0; i < 4; i++) {
    const s = document.createElement("span");
    s.className = "sparkle";
    s.textContent = "✦";
    s.style.cssText = `left:${rand(0, 100)}%;top:${rand(-10, 80)}%;animation-delay:${rand(0, 2)}s`;
    title.appendChild(s);
  }
});

// Blur fade on scroll
if (!calm && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".memory-item").forEach((el) => {
    el.classList.add("blur-fade");
    io.observe(el);
  });
}
