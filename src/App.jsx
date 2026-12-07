import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import memoryOne from "./images/memory-1.svg";
import memoryTwo from "./images/memory-2.svg";
import memoryThree from "./images/memory-3.svg";

const memories = [
  { label: "The chaos", image: memoryOne, caption: "Somehow, every normal plan with you becomes a whole story." },
  { label: "The smile", image: memoryTwo, caption: "Your smile is dangerously distracting. Just putting that out there." },
  { label: "The plot twist", image: memoryThree, caption: "Didn't expect you to become one of my favourite people. Yet here we are." },
];

const compliments = [
  "Your smile should honestly come with a warning label.",
  "You're equal parts adorable and trouble. Impressive combination.",
  "If being effortlessly pretty was a competition, you'd be banned for making it unfair.",
  "I was going to play it cool, but then you happened.",
];

function FloatingHearts() {
  return (
    <div className="floating-hearts" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => (
        <span key={i} style={{ "--i": i }}>{i % 3 === 0 ? "✦" : "♡"}</span>
      ))}
    </div>
  );
}

function App() {
  const [opened, setOpened] = useState(false);
  const [secretOpen, setSecretOpen] = useState(false);
  useEffect(() => {
    if (!secretOpen) return;
    const close = (event) => { if (event.key === "Escape") setSecretOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [secretOpen]);
  const [activeMemory, setActiveMemory] = useState(0);
  const [compliment, setCompliment] = useState(0);
  const [letterOpen, setLetterOpen] = useState(false);
  const [showFinal, setShowFinal] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [heartBursts, setHeartBursts] = useState([]);
  const burstId = useRef(0);
  const burstTimers = useRef(new Set());

  useEffect(() => () => {
    burstTimers.current.forEach(window.clearTimeout);
    burstTimers.current.clear();
  }, []);

  useEffect(() => {
    if (!confetti) return;
    const timeout = window.setTimeout(() => setConfetti(false), 2200);
    return () => window.clearTimeout(timeout);
  }, [confetti]);

  const launchHearts = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    // Keyboard activation has no pointer coordinates; use the button center.
    const x = event.detail === 0 ? rect.left + rect.width / 2 : event.clientX;
    const y = event.detail === 0 ? rect.top + rect.height / 2 : event.clientY;
    const id = ++burstId.current;
    const particles = Array.from({ length: 34 }, () => ({
      spread: (Math.random() - 0.5) * Math.min(window.innerWidth * 0.9, 700),
      peak: Math.max(0, y - (20 + Math.random() * Math.min(100, window.innerHeight * 0.15))),
      drift: (Math.random() - 0.5) * 120,
      size: 12 + Math.random() * 17,
      delay: Math.random() * 0.3,
      duration: 3.4 + Math.random() * 0.7,
    }));
    setHeartBursts(bursts => [...bursts, { id, x, y, particles }]);
    const timer = window.setTimeout(() => {
      setHeartBursts(bursts => bursts.filter(burst => burst.id !== id));
      burstTimers.current.delete(timer);
    }, 4500);
    burstTimers.current.add(timer);
  };

  const celebrate = (event) => {
    launchHearts(event);
    setOpened(true);
  };

  return (
    <main className="site-shell">
      <FloatingHearts />
      {confetti && <div className="confetti-layer" aria-hidden="true">{Array.from({ length: 42 }, (_, i) => <i key={i} style={{ "--i": i }} />)}</div>}
      <div className="heart-particle-layer" aria-hidden="true">
        {heartBursts.map(burst => burst.particles.map((particle, i) => (
          <span className="heart-particle" key={`${burst.id}-${i}`} style={{
            left: burst.x, top: burst.y, "--spread": `${particle.spread}px`,
            "--peak": `${-particle.peak}px`, "--fall": `${window.innerHeight - burst.y + 40}px`,
            "--drift": `${particle.drift}px`, "--size": `${particle.size}px`,
            "--delay": `${particle.delay}s`, "--duration": `${particle.duration}s`,
          }}><span>♥</span></span>
        )))}
      </div>

      <nav className="topbar">
        <a className="wordmark" href="#home">for<span> you</span><b>✦</b></a>
        <span className="topbar-note">A very important birthday transmission</span>
        <a className="nav-link" href="#the-note">A little note <span>↗</span></a>
      </nav>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> TODAY IS YOUR DAY</div>
          <p className="tiny-kicker">To the girl who makes ordinary days less ordinary</p>
          <h1>Happy Birthday,<br /><em>pretty trouble.</em></h1>
          <p className="hero-description">
            A whole website, just for you. Because a basic “happy birthday” text
            felt a little too basic for someone this <strong>unreasonably special.</strong>
          </p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={celebrate}>Open your surprise <span>↗</span></button>
            <a className="text-link" href="#little-things">Explore the evidence <span>↓</span></a>
          </div>
          <div className="hero-footnote"><span>✳</span> Made with questionable levels of affection.</div>
        </div>

        <div className="hero-art" aria-label="Decorative birthday card">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="spark spark-a">✦</div><div className="spark spark-b">✧</div><div className="spark spark-c">✳</div>
          <div className="birthday-card">
            <div className="card-topline"><span>THE BIRTHDAY EDITION</span><span>№ 001</span></div>
            <div className="card-center">
              <div className="sunburst">✳</div>
              <p>ONE OF ONE</p>
              <div className="card-title">Born to<br /><i>be iconic.</i></div>
              <div className="card-subtitle">A limited edition human.<br />Absolutely no replacements.</div>
            </div>
            <div className="card-bottom"><span>HAPPY YOU DAY</span><span>♡</span></div>
          </div>
          <div className="sticker sticker-left">certified<br />heart thief <b>♥</b></div>
          <div className="sticker sticker-right">100%<br />main character</div>
          <div className="art-caption">FIG. 01 — THE BIRTHDAY GIRL</div>
        </div>
        <div className="scroll-cue"><span /> SCROLL FOR THE GOOD STUFF</div>
      </section>

      <section className="ticker" aria-label="Birthday wishes">
        <div className="ticker-track">
          {Array.from({ length: 4 }, (_, i) => <span key={i}>MORE CAKE <b>✦</b> MORE LAUGHTER <b>✦</b> MORE YOU <b>✦</b> ZERO BAD DAYS <b>✦</b></span>)}
        </div>
      </section>

      <section className="intro-section section-wrap" id="little-things">
        <div className="section-index">01 / THE OFFICIAL STATEMENT</div>
        <div className="intro-grid">
          <h2>Let's get one<br />thing <em>straight.</em></h2>
          <div className="intro-text">
            <p>You're funny, you're lovely, you have excellent taste (clearly, look at your friends), and you make being around you ridiculously easy.</p>
            <p>So today, the universe gets to celebrate the fact that you exist. And I get to be slightly annoying about how amazing you are.</p>
            <span className="handwritten">You're welcome, birthday girl. x</span>
          </div>
        </div>
      </section>

      <section className="memories-section section-wrap">
        <div className="section-index">02 / A FEW REASONS</div>
        <div className="section-heading">
          <h2>Exhibit A:<br /><em>the effect you have.</em></h2>
          <p>Swipe through the highly scientific findings.<br />Peer reviewed by: me.</p>
        </div>
        <div className="memory-layout">
          <div className="memory-tabs">
            {memories.map((memory, i) => (
              <button key={memory.label} className={activeMemory === i ? "memory-tab active" : "memory-tab"} onClick={() => setActiveMemory(i)}>
                <span>0{i + 1}</span>{memory.label}<b>↗</b>
              </button>
            ))}
          </div>
          <div className="memory-card">
            <div className="memory-photo">
              <img className="memory-image" src={memories[activeMemory].image} alt={`${memories[activeMemory].label} memory placeholder`} />
              <span className="photo-tag">A MOMENT WORTH KEEPING</span>
            </div>
            <div className="memory-caption"><span>THE CASE FOR YOU</span><p>{memories[activeMemory].caption}</p></div>
          </div>
        </div>
        <p className="photo-hint">Psst… replace the photo placeholder with your favourite pictures when you're ready.</p>
      </section>

      <section className="compliment-section">
        <div className="compliment-inner section-wrap">
          <div className="section-index">03 / RANDOM FACT</div>
          <div className="compliment-content">
            <div className="quote-mark">“</div>
            <p className="compliment-label">A COMPLIMENT, BECAUSE I CAN</p>
            <h2>{compliments[compliment]}</h2>
            <button className="button button-outline" onClick={() => setCompliment((compliment + 1) % compliments.length)}>Another one? <span>↻</span></button>
            <div className="compliment-count">COMPLIMENT {String(compliment + 1).padStart(2, "0")} / 0{compliments.length}</div>
          </div>
        </div>
      </section>

      <section className="letter-section section-wrap" id="the-note">
        <div className="section-index">04 / NOT A LOVE LETTER (OR IS IT?)</div>
        <div className="letter-grid">
          <div>
            <h2>Okay, jokes<br />aside for <em>a sec.</em></h2>
            <p className="letter-lead">There's something I actually want you to know.</p>
          </div>
          <div className="envelope-wrap">
            <button className={letterOpen ? "envelope opened" : "envelope"} onClick={() => setLetterOpen(!letterOpen)} aria-expanded={letterOpen}>
              <span className="envelope-flap" />
              <span className="envelope-heart">♥</span>
              <span className="envelope-label">{letterOpen ? "A NOTE FOR YOU" : "OPEN WHEN READY"}</span>
            </button>
            {letterOpen && <div className="letter-paper">
              <span className="letter-date">TO MY FAVOURITE HUMAN,</span>
              <p>I hope this year brings you the kind of happiness that stays, the kind of laughter that makes your stomach hurt, and the kind of people who remind you how loved you are.</p>
              <p>Keep being your bold, brilliant, slightly chaotic self. The world is genuinely more fun with you in it.</p>
              <p>And if you ever need someone to hype you up, annoy you, or remind you that you're ridiculously pretty… well, you know where to find me. 😉</p>
              <span className="letter-signoff">With a suspicious amount of affection, <b>your favourite distraction ♡</b></span>
            </div>}
            <p className="envelope-hint">{letterOpen ? "Tap the envelope again to tuck the note away." : "There's a little something inside. Go on."}</p>
          </div>
        </div>
      </section>

      <section className="final-section">
        <div className="final-glow" />
        <div className="final-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> ONE LAST THING</div>
          <h2>Make a wish,<br /><em>gorgeous.</em></h2>
          <p>May your cake be sweet, your pictures come out perfect,<br />and your DMs be full of people who know your worth.</p>
          {!showFinal ? (
            <button className="button button-primary final-button" onClick={() => { setShowFinal(true); setConfetti(true); }}>I made a wish ✨</button>
          ) : (
            <div className="final-reveal">
              <span>♡</span>
              <h3>Wish granted. Obviously.</h3>
              <p>Happy Birthday, you absolute heart-stealer.</p>
              <small>Now go be everyone's favourite notification.</small>
              <button className="button secret-trigger" onClick={() => setSecretOpen(true)}>Wait… there's one more thing ♡</button>
            </div>
          )}
          <div className="final-stars">✦　✧　♡　✧　✦</div>
        </div>
      </section>

      {secretOpen && <div className="secret-screen" role="dialog" aria-modal="true" aria-labelledby="secret-title" onClick={() => setSecretOpen(false)}>
        <div className="secret-content" onClick={event => event.stopPropagation()}>
          <button autoFocus className="secret-close" aria-label="Close secret message" onClick={() => setSecretOpen(false)}>×</button>
          <div className="secret-heart" aria-hidden="true">♡</div>
          <p className="secret-kicker">JUST BETWEEN US · 01:01</p>
          <h2 id="secret-title">Okay, birthday girl…<br />can I tell you something?</h2>
          <p className="secret-confession">You're dangerously close to becoming my <em>favourite person.</em></p>
          <p className="secret-aside">Don't let it go to your head, gorgeous. 😉</p>
          <button className="button button-primary" onClick={(event) => { launchHearts(event); setSecretOpen(false); }}>I'll take that compliment ♡</button>
        </div>
      </div>}
      <footer className="footer">
        <span>MADE FOR ONE VERY SPECIAL HUMAN</span>
        <span>WITH ✦ AND A LITTLE TOO MUCH RIZZ</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}

export default App;
