import React, { useEffect, useRef, useState } from 'react';

const useCountUp = (target, duration = 1800, started = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);

  return count;
};

const StatItem = ({ value, label, suffix, delay, started }) => {
  const count = useCountUp(value, 1800, started);

  return (
    <div
      className="flex flex-col items-center lg:items-start"
      style={{
        opacity: started ? 1 : 0,
        transform: started ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      <span
        className="font-bold"
        style={{
          fontSize: '2rem',
          color: '#b48c3c',
          fontFamily: 'Georgia, serif',
          lineHeight: 1,
        }}
      >
        {count}{suffix}
      </span>
      <span
        className="mt-1 text-xs tracking-widest uppercase"
        style={{ color: 'rgba(245,240,232,0.5)' }}
      >
        {label}
      </span>
    </div>
  );
};

const AboutSection = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        if (rect.top < window.innerHeight) setVisible(true);
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { value: 500, suffix: '+', label: 'Sessions Shot',     delay: 0.5  },
    { value: 8,   suffix: '+', label: 'Years Experience',  delay: 0.65 },
    { value: 200, suffix: '+', label: 'Happy Clients',     delay: 0.8  },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2c2c2c 40%, #1a1208 70%, #0d0d0d 100%)',
      }}
    >
      {/* Ambient glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 20% 50%, rgba(180,140,60,0.07) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(255,255,255,0.03) 0%, transparent 50%),
            radial-gradient(ellipse at 60% 80%, rgba(180,140,60,0.05) 0%, transparent 50%)
          `,
        }}
      />

      {/* Decorative aperture rings */}
      <div
        className="absolute top-[-60px] right-[-60px] w-64 h-64 rounded-full pointer-events-none opacity-10"
        style={{ border: '2px solid #b48c3c', boxShadow: '0 0 0 20px rgba(180,140,60,0.04), 0 0 0 40px rgba(180,140,60,0.02)' }}
      />
      <div
        className="absolute bottom-[-40px] left-[-40px] w-48 h-48 rounded-full pointer-events-none opacity-10"
        style={{ border: '1px solid #b48c3c' }}
      />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 py-20 lg:py-28">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* LEFT — Logo */}
          <div
            className="flex-shrink-0 flex flex-col items-center lg:items-start"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(-60px)',
              transition: 'opacity 0.9s cubic-bezier(0.4,0,0.2,1) 0.1s, transform 0.9s cubic-bezier(0.4,0,0.2,1) 0.1s',
            }}
          >
            <div
              className="relative p-1 rounded-full"
              style={{ background: 'linear-gradient(135deg, rgba(180,140,60,0.6), rgba(180,140,60,0.1), rgba(180,140,60,0.4))' }}
            >
              <div
                className="rounded-full flex items-center justify-center"
                style={{ width: '220px', height: '220px', background: 'rgba(255,255,255,0.04)' }}
              >
                <img
                  src="/media/logo.png"
                  alt="Sukh Photography Logo"
                  style={{ width: '175px', height: '175px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }}
                />
              </div>
            </div>
            <span
              className="mt-5 text-center lg:text-left text-xs tracking-[0.3em] uppercase"
              style={{ color: '#b48c3c' }}
            >
              — Sukh Photography —
            </span>
          </div>

          {/* RIGHT — Text */}
          <div
            className="flex-1 text-center lg:text-left"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(60px)',
              transition: 'opacity 0.9s cubic-bezier(0.4,0,0.2,1) 0.25s, transform 0.9s cubic-bezier(0.4,0,0.2,1) 0.25s',
            }}
          >
            <span
              className="inline-block mb-4 text-xs tracking-[0.4em] uppercase font-semibold"
              style={{ color: '#b48c3c' }}
            >
              About Us
            </span>

            <div
              className="mb-6 mx-auto lg:mx-0"
              style={{ width: '48px', height: '1px', background: 'linear-gradient(90deg, #b48c3c, transparent)' }}
            />

            <h2
              className="mb-6 font-bold leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: '#f5f0e8', fontFamily: 'Georgia, serif' }}
            >
              Capturing Moments,{' '}
              <span style={{ color: '#b48c3c' }}>Crafting Stories</span>
            </h2>

            <p
              className="mb-5 leading-relaxed"
              style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)', color: 'rgba(245,240,232,0.75)', maxWidth: '540px' }}
            >
              We are passionate visual storytellers based in Punjab, dedicated to
              freezing life's most precious moments in time. Every click of the
              shutter is an opportunity to preserve what truly matters — love,
              laughter, and the beauty found in everyday life.
            </p>

            <p
              className="mb-8 leading-relaxed"
              style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)', color: 'rgba(245,240,232,0.6)', maxWidth: '540px' }}
            >
              From intimate portraits to grand landscapes, weddings to corporate
              events — we approach every project with the same dedication to
              light, composition, and authentic emotion. Our lens is our voice,
              and every frame tells a story worth remembering.
            </p>

            {/* Animated Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 mb-10">
              {stats.map((stat) => (
                <StatItem key={stat.label} {...stat} started={visible} />
              ))}
            </div>

            {/* CTA */}
            <a
              href="#work"
              className="inline-block px-8 py-3 text-sm font-semibold tracking-widest uppercase transition-all duration-300"
              style={{ border: '1px solid #b48c3c', color: '#b48c3c', borderRadius: '2px', letterSpacing: '0.2em', textDecoration: 'none' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#b48c3c'; e.currentTarget.style.color = '#1a1a1a'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#b48c3c'; }}
            >
              View Our Work
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;