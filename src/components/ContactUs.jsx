import React, { useState, useEffect, useRef } from 'react';

const SERVICES = [
  { value: '', label: 'Select a Service' },
  { value: 'Pre Marriage Shoot', label: 'Pre Marriage Shoot' },
  { value: 'Marriage Photography', label: 'Marriage Photography' },
  { value: 'Birthday Photography', label: 'Birthday Photography' },
  { value: 'Drone Shoot', label: 'Drone Shoot' },
  { value: 'Event Photography', label: 'Event Photography' },
  { value: 'Corporate Event', label: 'Corporate Event' },
  { value: 'Podcast Photography', label: 'Podcast Photography' },
];

const PHONE = '919877053690';

const ContactUs = () => {
  const [selected, setSelected] = useState('');
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleWhatsApp = () => {
    const message = selected
      ? `Thank you for contacting Sukh Photography ! Please let us know how we can help you.\n\nI'm interested in your *${selected}* service. Could you please share more details?`
      : `Thank you for contacting Sukh Photography ! Please let us know how we can help you.\n\nI'm interested in your photography services. Could you please share more details?`;
    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const fadeUp = (delay) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0px)' : 'translateY(32px)',
    transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
  });

  return (
    <section
      id="contact"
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

      {/* Decorative rings */}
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
          transform: visible ? 'scale(1)' : 'scale(0.8)',
          transition: 'opacity 1.2s ease 0.8s, transform 1.2s ease 0.8s',
        }}
      />

      {/* Card */}
      <div
        className="relative z-10 w-full max-w-md mx-auto px-6"
        style={fadeUp(0.1)}
      >
        <div
          className="rounded-2xl p-8 sm:p-10"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(180,140,60,0.18)',
            backdropFilter: 'blur(12px)',
          }}
        >
          {/* Label */}
          <div style={fadeUp(0.15)} className="text-center mb-2">
            <span
              className="inline-block text-xs tracking-[0.4em] uppercase font-semibold"
              style={{ color: '#b48c3c' }}
            >
              Get In Touch
            </span>
          </div>

          {/* Divider */}
          <div
            className="mx-auto mb-6"
            style={{
              height: '1px',
              background: 'linear-gradient(90deg, transparent, #b48c3c, transparent)',
              width: visible ? '48px' : '0px',
              opacity: visible ? 1 : 0,
              transition: 'width 0.8s ease 0.3s, opacity 0.8s ease 0.3s',
            }}
          />

          {/* Heading */}
          <div style={fadeUp(0.3)} className="text-center mb-2">
            <h2
              className="font-bold leading-tight"
              style={{
                fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
                color: '#f5f0e8',
                fontFamily: 'Georgia, serif',
              }}
            >
              Let's Create{' '}
              <span style={{ color: '#b48c3c' }}>Together</span>
            </h2>
          </div>

          {/* Subtitle */}
          <div style={fadeUp(0.4)} className="text-center mb-8">
            <p
              className="text-sm tracking-wide"
              style={{ color: 'rgba(245,240,232,0.45)' }}
            >
              Choose a service and connect with us on WhatsApp instantly.
            </p>
          </div>

          {/* Auto reply note */}
          <div style={fadeUp(0.45)} className="mb-5">
            <div
              className="flex items-start gap-3 px-4 py-3 rounded-xl"
              style={{
                background: 'rgba(37,211,102,0.06)',
                border: '1px solid rgba(37,211,102,0.15)',
              }}
            >
              <span
                className="mt-1 shrink-0 w-2 h-2 rounded-full"
                style={{ background: '#25D366' }}
              />
              <p className="text-xs leading-relaxed" style={{ color: 'rgba(245,240,232,0.55)' }}>
                Thank you for contacting{' '}
                <span style={{ color: '#b48c3c' }}>Sukh Photography !</span>{' '}
                Please let us know how we can help you.
              </p>
            </div>
          </div>

          {/* Dropdown */}
          <div style={fadeUp(0.5)} className="mb-5">
            <label
              className="block text-xs tracking-widest uppercase mb-2 font-semibold"
              style={{ color: 'rgba(180,140,60,0.8)' }}
            >
              Service
            </label>
            <div className="relative">
              <select
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                className="w-full appearance-none rounded-lg px-4 py-3 text-sm outline-none cursor-pointer"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(180,140,60,0.25)',
                  color: selected ? '#f5f0e8' : 'rgba(245,240,232,0.4)',
                  transition: 'border-color 0.3s ease',
                }}
                onFocus={(e) => e.target.style.borderColor = 'rgba(180,140,60,0.7)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(180,140,60,0.25)'}
              >
                {SERVICES.map((s) => (
                  <option
                    key={s.value}
                    value={s.value}
                    style={{ background: '#1a1a1a', color: '#f5f0e8' }}
                  >
                    {s.label}
                  </option>
                ))}
              </select>
              <div
                className="absolute right-3 top-1/2 pointer-events-none"
                style={{ transform: 'translateY(-50%)' }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 5l4 4 4-4" stroke="#b48c3c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>

          {/* Selected service pill */}
          {selected && (
            <div style={{ ...fadeUp(0.0), opacity: 1 }} className="mb-5">
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-lg"
                style={{
                  background: 'rgba(180,140,60,0.08)',
                  border: '1px solid rgba(180,140,60,0.2)',
                }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <circle cx="6" cy="6" r="5" stroke="#b48c3c" strokeWidth="1.2" />
                  <path d="M4 6l1.5 1.5L8 4.5" stroke="#b48c3c" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-xs" style={{ color: '#b48c3c' }}>{selected}</span>
              </div>
            </div>
          )}

          {/* WhatsApp Button */}
          <div style={fadeUp(0.6)}>
            <button
              onClick={handleWhatsApp}
              className="w-full flex items-center justify-center gap-3 rounded-xl py-4 font-semibold text-sm tracking-wide uppercase"
              style={{
                background: 'linear-gradient(135deg, #25D366 0%, #1ebe5d 100%)',
                color: '#ffffff',
                border: 'none',
                cursor: 'pointer',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                boxShadow: '0 4px 24px rgba(37,211,102,0.18)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(37,211,102,0.32)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0px)';
                e.currentTarget.style.boxShadow = '0 4px 24px rgba(37,211,102,0.18)';
              }}
            >
              <svg width="22" height="22" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.347.613 4.64 1.773 6.667L2.667 29.333l6.88-1.746A13.268 13.268 0 0016.004 29.333C23.36 29.333 29.333 23.36 29.333 16S23.36 2.667 16.004 2.667z"
                  fill="#ffffff"
                  fillOpacity="0.15"
                />
                <path
                  d="M16.004 4C9.376 4 4 9.376 4 16.004a11.96 11.96 0 001.76 6.24L4 28l5.907-1.733A11.973 11.973 0 0016.004 28C22.628 28 28 22.624 28 16.004 28 9.376 22.628 4 16.004 4zm6.24 16.853c-.267.747-1.547 1.44-2.133 1.493-.56.053-1.067.267-3.6-.747-3.04-1.227-4.987-4.32-5.147-4.52-.16-.213-1.28-1.707-1.28-3.253s.8-2.293 1.093-2.613c.267-.293.587-.373.773-.373.213 0 .4 0 .56.013.187.013.427-.053.667.507.267.587.88 2.133.96 2.293.08.16.133.347.027.56-.107.213-.16.347-.32.533-.16.187-.32.427-.48.573-.16.16-.32.333-.133.64.187.32.84 1.387 1.813 2.24 1.253 1.12 2.293 1.44 2.613 1.6.32.16.507.133.693-.08.187-.213.8-.933 1.013-1.253.213-.32.427-.267.72-.16.293.107 1.867.88 2.187 1.04.32.16.533.24.613.373.08.16.08.88-.187 1.627z"
                  fill="#ffffff"
                />
              </svg>
              Chat on WhatsApp
            </button>
          </div>

          {/* Phone number */}
          <div style={fadeUp(0.75)} className="mt-5 text-center">
            <a
              href={`tel:+91${PHONE.slice(2)}`}
              className="text-xs tracking-widest"
              style={{ color: 'rgba(180,140,60,0.55)', textDecoration: 'none', letterSpacing: '0.15em' }}
            >
              +91 98770 53690
            </a>
          </div>
        </div>
      </div>

      <style>{`
        select option { background: #1a1a1a !important; }
      `}</style>
    </section>
  );
};

export default ContactUs;