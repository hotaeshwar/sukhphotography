import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';

const SplashScreen = ({ onDone }) => {
  const [fadeOut, setFadeOut] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 5000;
    const start = Date.now();

    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(Math.round(pct));
      if (pct < 100) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    const timer1 = setTimeout(() => setFadeOut(true), 5000);
    const timer2 = setTimeout(() => onDone(), 5800);
    return () => { clearTimeout(timer1); clearTimeout(timer2); };
  }, [onDone]);

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2c2c2c 40%, #1a1208 70%, #0d0d0d 100%)',
        opacity: fadeOut ? 0 : 1,
        transition: 'opacity 0.8s ease-in-out',
        pointerEvents: fadeOut ? 'none' : 'all',
      }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse at 50% 50%, rgba(180,140,60,0.12) 0%, transparent 70%)`,
        }}
      />

      {/* Decorative rings */}
      <div
        className="absolute w-80 h-80 rounded-full pointer-events-none"
        style={{
          border: '1px solid rgba(180,140,60,0.2)',
          animation: 'ping-slow 2s ease-out infinite',
        }}
      />
      <div
        className="absolute w-96 h-96 rounded-full pointer-events-none"
        style={{ border: '1px solid rgba(180,140,60,0.08)' }}
      />

      {/* Logo + Loader */}
      <div
        className="relative z-10 flex flex-col items-center"
        style={{
          opacity: fadeOut ? 0 : 1,
          transform: fadeOut ? 'scale(0.95)' : 'scale(1)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}
      >
        <img
          src="/media/logo.png"
          alt="Sukh Photography"
          className="mix-blend-luminosity"
          style={{ width: '280px', height: '280px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }}
        />
        <span
          className="mt-4 text-xs tracking-[0.5em] uppercase"
          style={{ color: '#b48c3c' }}
        >
          — Sukh Photography —
        </span>

        {/* Progress bar */}
        <div
          style={{
            marginTop: '32px',
            width: '220px',
            height: '1.5px',
            background: 'rgba(180,140,60,0.15)',
            borderRadius: '2px',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0, top: 0, height: '100%',
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #b48c3c, #e8c872)',
              borderRadius: '2px',
              transition: 'width 0.1s linear',
            }}
          >
            <div style={{ animation: 'shimmer 1.2s ease-in-out infinite' }} className="splash-shimmer" />
          </div>
        </div>

        {/* Dots + percentage */}
        <div style={{ marginTop: '14px', width: '220px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
            {[0, 0.2, 0.4].map((delay, i) => (
              <span
                key={i}
                style={{
                  width: '5px', height: '5px', borderRadius: '50%',
                  background: '#b48c3c', display: 'inline-block',
                  animation: `dot-pulse 1.4s ease-in-out ${delay}s infinite`,
                }}
              />
            ))}
          </div>
          <span style={{ color: 'rgba(180,140,60,0.7)', fontSize: '11px', letterSpacing: '0.08em', fontFamily: 'monospace' }}>
            {progress}%
          </span>
        </div>
      </div>

      <style>{`
        @keyframes ping-slow {
          0% { transform: scale(0.8); opacity: 0.6; }
          100% { transform: scale(1.3); opacity: 0; }
        }
        @keyframes shimmer {
          0% { left: -60%; }
          100% { left: 110%; }
        }
        @keyframes dot-pulse {
          0%, 80%, 100% { opacity: 0.2; transform: scale(0.7); }
          40% { opacity: 1; transform: scale(1); }
        }
        .splash-shimmer {
          position: absolute;
          top: 0;
          width: 60px;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
        }
      `}</style>
    </div>
  );
};

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div>
      {showSplash && <SplashScreen onDone={() => setShowSplash(false)} />}

      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="work">
        <Work />
      </section>

      <section id="contact">
        <ContactUs />
      </section>

      <Footer />
    </div>
  );
}

export default App;