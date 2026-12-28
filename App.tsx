import { useRef, useState } from "react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Confetti, type ConfettiRef } from "@/components/ui/confetti";
import { Particles } from "@/components/ui/particles";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { ShineBorder } from "@/components/ui/shine-border";
import { SparklesText } from "@/components/ui/sparkles-text";
import { TextAnimate } from "@/components/ui/text-animate";
import "./styles.css";

// ===== عدّل من هنا =====
const PASSWORD = "1111";
const NAME = "(name)";
const PHOTOS = ["Our Beginning", "Sweetest Moments", "Unforgettable Days", "Always Together", "Forever & Always"];
const CARD = [
  "My love! I hope this year brings you all the happiness and magic you deserve.",
  "I'm so grateful to have you in my life, and I hope we make a million more beautiful memories together.",
  "No matter what this year brings, I always want you by my side. I love you endlessly.",
  "Here's to us and to many more years together.",
];
const GOLD = ["#c59b48", "#f5ebd6", "#b81d2a"];

function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim() === PASSWORD) {
      setLeaving(true);
      setTimeout(onUnlock, 700);
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 450);
    }
  };

  return (
    <section id="lock-screen" className={leaving ? "unlocked" : ""}>
      <div className="top-banner">
        <h2>New Year</h2>
        <div className="bear-icon">🧸</div>
      </div>
      <form className="password-section" onSubmit={submit}>
        <h1>Happy New Year</h1>
        <p className="password-subtitle">Type the password to open it</p>
        <input className={`input-pill ${shake ? "shake" : ""}`} placeholder="password" autoComplete="off"
          value={value} onChange={(e) => setValue(e.target.value)} />
        <ShimmerButton type="submit" background="#580c14" shimmerColor="#f5ebd6" className="mx-auto px-12">
          open
        </ShimmerButton>
        <div className="error-msg" role="alert" style={{ opacity: error ? 1 : 0 }}>
          Wrong password, {NAME}! Try again ❤️
        </div>
      </form>
      <div className="tree-container">
        <svg viewBox="0 0 220 240">
          <rect x="96" y="195" width="28" height="32" rx="4" fill="#4a2e1b" />
          <polygon points="110,25 55,95 165,95" fill="#1b4328" />
          <polygon points="110,60 40,145 180,145" fill="#153820" />
          <polygon points="110,100 25,198 195,198" fill="#0f2b18" />
          {[[110,30,8,"#b81d2a"],[95,75,5,"#d4af37"],[128,82,5,"#b81d2a"],[80,125,6,"#b81d2a"],[112,118,5,"#f5ebd6"],[142,130,6,"#d4af37"],[65,175,6,"#d4af37"],[98,168,6,"#b81d2a"],[130,180,5,"#f5ebd6"],[158,172,6,"#b81d2a"]].map(([x, y, r, f]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r as number} fill={f as string} />
          ))}
        </svg>
      </div>
    </section>
  );
}

function Player() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const toggle = () => {
    const a = audio.current!;
    if (a.paused) a.play().catch(() => setPlaying(false));
    else a.pause();
  };
  return (
    <div className="music-section">
      <h2 className="script-heading">Play</h2>
      <button className="vinyl-wrapper" onClick={toggle} aria-label="Play or pause music">
        <div className={`vinyl-disc ${playing ? "playing" : ""}`}>
          <div className="vinyl-label">
            <span>For {NAME}</span>
            <div className="play-icon">{playing ? "❚❚" : "▶"}</div>
          </div>
        </div>
      </button>
      <p className="music-hint">{playing ? "Playing our song..." : "Tap the record to play"}</p>
      <audio ref={audio} src="/c1.mp3" loop onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    </div>
  );
}

function Secret() {
  const [open, setOpen] = useState(false);
  const confetti = useRef<ConfettiRef>(null);
  const reveal = () => {
    setOpen(true);
    confetti.current?.fire({ particleCount: 140, spread: 90, colors: GOLD, origin: { y: 0.7 } });
  };
  return (
    <div className="secret-section">
      <Confetti ref={confetti} manualstart className="pointer-events-none fixed inset-0 z-50 size-full" />
      <h2 className="script-heading">My secret message</h2>
      <button className="gift-container" onClick={reveal}>
        <div className="gift-box-art">
          <svg viewBox="0 0 200 200">
            <rect x="30" y="75" width="140" height="110" rx="8" fill="#82151e" stroke="#f5ebd6" strokeWidth="4" />
            <rect x="22" y="55" width="156" height="26" rx="6" fill="#991924" stroke="#f5ebd6" strokeWidth="4" />
            <rect x="90" y="55" width="20" height="130" fill="#d4af37" />
            <path d="M100 55C70 20 45 42 82 55C45 65 65 80 100 58C135 80 155 65 118 55C155 42 130 20 100 55Z" fill="#b81d2a" stroke="#f5ebd6" strokeWidth="2" />
          </svg>
        </div>
        <p className="tap-hint">{open ? "OPENED ❤️" : "TAP TO OPEN"}</p>
      </button>
      {open && (
        <div className="secret-letter revealed" ref={(el) => el?.scrollIntoView({ behavior: "smooth", block: "nearest" })}>
          <ShineBorder shineColor={GOLD} borderWidth={2} />
          <div className="wax-seal">♥</div>
          <TextAnimate animation="blurInUp" by="word" as="p">
            {`"If I could choose one person to have in every lifetime, it would always be you, ${NAME}."`}
          </TextAnimate>
          <TextAnimate animation="blurInUp" by="word" as="p" delay={1}>
            You're my favorite part of every year, and my wish for every year to come.
          </TextAnimate>
          <div className="signature">Forever Yours ❤️</div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  if (!unlocked) return <LockScreen onUnlock={() => setUnlocked(true)} />;
  return (
    <main id="main-content">
      <Particles className="pointer-events-none fixed inset-0 z-40" quantity={90} size={1.2} color="#ffffff" />
      <div className="stack">
        <div className="lace-card-wrapper">
          <ShineBorder shineColor={GOLD} borderWidth={3} />
          <div className="lace-inner-border">
            <svg className="card-bow" viewBox="0 0 160 90">
              <path d="M80 42C45 5 15 28 55 48C25 65 45 82 80 52C115 82 135 65 105 48C145 28 115 5 80 42Z" fill="#85121c" />
              <path d="M68 50L45 85L62 82L76 54ZM92 50L115 85L98 82L84 54Z" fill="#6b0d15" />
              <ellipse cx="80" cy="46" rx="11" ry="9" fill="#a81926" />
            </svg>
            <h2>Happy New Year, {NAME}</h2>
            {CARD.map((text) => <p key={text}>{text}</p>)}
          </div>
        </div>
        <Player />
        <div className="gallery-section">
          {PHOTOS.map((caption, i) => (
            <BlurFade key={caption} inView className="memory-item">
              <SparklesText className="sparkle memory-caption" sparklesCount={5}>{caption}</SparklesText>
              <div className="star-frame">
                <div className="photo-box"><img src={`/photo${i + 1}.jpg`} alt={caption} /></div>
              </div>
            </BlurFade>
          ))}
        </div>
        <Secret />
      </div>
    </main>
  );
}
