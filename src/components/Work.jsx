import React, { useEffect, useRef, useState } from 'react';

const Work = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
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
        className="absolute top-[-60px] right-[-60px] w-64 h-64 rounded-full pointer-events-none"
        style={{
          border: '2px solid #b48c3c',
          boxShadow: '0 0 0 20px rgba(180,140,60,0.04), 0 0 0 40px rgba(180,140,60,0.02)',
          opacity: visible ? 0.15 : 0,
          transform: visible ? 'scale(1) rotate(0deg)' : 'scale(0.8) rotate(-15deg)',
          transition: 'opacity 1.2s ease 0.6s, transform 1.2s ease 0.6s',
        }}
      />
      <div
        className="absolute bottom-[-40px] left-[-40px] w-48 h-48 rounded-full pointer-events-none"
        style={{
          border: '1px solid #b48c3c',
          opacity: visible ? 0.1 : 0,
          transform: visible ? 'scale(1) rotate(0deg)' : 'scale(0.8) rotate(15deg)',
          transition: 'opacity 1.2s ease 0.8s, transform 1.2s ease 0.8s',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6">

        {/* Label */}
        <span
          className="inline-block mb-4 text-xs tracking-[0.4em] uppercase font-semibold"
          style={{
            color: '#b48c3c',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0px)' : 'translateY(20px)',
            transition: 'opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s',
            display: 'inline-block',
          }}
        >
          Our Work
        </span>

        {/* Divider line */}
        <div
          className="mb-6 mx-auto"
          style={{
            height: '1px',
            background: 'linear-gradient(90deg, transparent, #b48c3c, transparent)',
            width: visible ? '48px' : '0px',
            opacity: visible ? 1 : 0,
            transition: 'width 0.8s ease 0.3s, opacity 0.8s ease 0.3s',
          }}
        />

        {/* Heading */}
        <h2
          className="font-bold leading-tight mb-4"
          style={{
            fontSize: 'clamp(1.8rem, 4vw, 3rem)',
            color: '#f5f0e8',
            fontFamily: 'Georgia, serif',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0px)' : 'translateY(30px)',
            transition: 'opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s',
          }}
        >
          Something Beautiful{' '}
          <span
            style={{
              color: '#b48c3c',
              opacity: visible ? 1 : 0,
              display: 'inline-block',
              transform: visible ? 'translateY(0px)' : 'translateY(15px)',
              transition: 'opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s',
            }}
          >
            Is Coming
          </span>
        </h2>

        {/* Subtitle */}
        <span
          className="text-sm sm:text-base md:text-lg tracking-widest uppercase font-semibold"
          style={{
            color: 'rgba(245,240,232,0.5)',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0px)' : 'translateY(20px)',
            transition: 'opacity 0.8s ease 0.75s, transform 0.8s ease 0.75s',
            display: 'inline-block',
          }}
        >
          We Are Adding Soon
        </span>

        {/* Animated gold dots */}
        <div
          style={{
            marginTop: '36px',
            display: 'flex',
            justifyContent: 'center',
            gap: '10px',
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.8s ease 1s',
          }}
        >
          {[0, 0.2, 0.4].map((delay, i) => (
            <span
              key={i}
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: '#b48c3c',
                display: 'inline-block',
                animation: visible ? `work-dot-pulse 1.6s ease-in-out ${delay}s infinite` : 'none',
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes work-dot-pulse {
          0%, 80%, 100% { opacity: 0.2; transform: scale(0.7); }
          40% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </section>
  );
};

export default Work;