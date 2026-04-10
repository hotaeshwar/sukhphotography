import React, { useEffect, useRef, useState } from 'react';

const Footer = () => {
  const [visible, setVisible] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const footerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const fadeUp = (delay) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0px)' : 'translateY(28px)',
    transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
  });

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ];

  const services = [
    'Pre Marriage Shoot',
    'Marriage Photography',
    'Birthday Photography',
    'Drone Shoot',
    'Event Photography',
    'Corporate Event',
    'Podcast Photography',
  ];

  return (
    <>
      <footer
        ref={footerRef}
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0d0d0d 0%, #1a1208 40%, #2c2c2c 80%, #1a1a1a 100%)',
        }}
      >
        {/* Ambient glows */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              radial-gradient(ellipse at 15% 40%, rgba(180,140,60,0.06) 0%, transparent 55%),
              radial-gradient(ellipse at 85% 60%, rgba(180,140,60,0.04) 0%, transparent 50%)
            `,
          }}
        />

        {/* Top gold divider */}
        <div
          className="w-full h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #b48c3c, rgba(180,140,60,0.3), transparent)' }}
        />

        {/* Decorative rings */}
        <div
          className="absolute bottom-[-80px] right-[-80px] w-72 h-72 rounded-full pointer-events-none"
          style={{
            border: '1px solid rgba(180,140,60,0.08)',
            opacity: visible ? 1 : 0,
            transition: 'opacity 1.2s ease 0.5s',
          }}
        />
        <div
          className="absolute top-[-40px] left-[-40px] w-48 h-48 rounded-full pointer-events-none"
          style={{
            border: '1px solid rgba(180,140,60,0.06)',
            opacity: visible ? 1 : 0,
            transition: 'opacity 1.2s ease 0.7s',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 pt-16 pb-10">
          {/* Top grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-14">
            {/* Brand col */}
            <div className="sm:col-span-2 lg:col-span-1" style={fadeUp(0.1)}>
              <img
                src="/media/logo.png"
                alt="Sukh Photography"
                className="mb-4 mix-blend-luminosity w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 object-contain opacity-90"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
              <p
                className="text-xs tracking-[0.35em] uppercase mb-3 font-semibold"
                style={{ color: '#b48c3c' }}
              >
                Sukh Photography
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'rgba(245,240,232,0.4)', maxWidth: '200px' }}
              >
                Capturing timeless moments with an artistic eye and a golden touch.
              </p>

              {/* Social icons */}
              <div className="flex items-center gap-3 mt-6">
                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-full transition-all duration-300"
                  style={{
                    width: '38px', height: '38px',
                    border: '1px solid rgba(180,140,60,0.25)',
                    background: 'rgba(180,140,60,0.05)',
                    color: 'rgba(245,240,232,0.6)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#b48c3c';
                    e.currentTarget.style.background = 'rgba(180,140,60,0.12)';
                    e.currentTarget.style.color = '#b48c3c';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(180,140,60,0.25)';
                    e.currentTarget.style.background = 'rgba(180,140,60,0.05)';
                    e.currentTarget.style.color = 'rgba(245,240,232,0.6)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                  </svg>
                </a>

                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-full transition-all duration-300"
                  style={{
                    width: '38px', height: '38px',
                    border: '1px solid rgba(180,140,60,0.25)',
                    background: 'rgba(180,140,60,0.05)',
                    color: 'rgba(245,240,232,0.6)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#b48c3c';
                    e.currentTarget.style.background = 'rgba(180,140,60,0.12)';
                    e.currentTarget.style.color = '#b48c3c';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(180,140,60,0.25)';
                    e.currentTarget.style.background = 'rgba(180,140,60,0.05)';
                    e.currentTarget.style.color = 'rgba(245,240,232,0.6)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Navigation col */}
            <div style={fadeUp(0.2)}>
              <h4
                className="text-xs tracking-[0.35em] uppercase font-semibold mb-6"
                style={{ color: '#b48c3c' }}
              >
                Navigate
              </h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm flex items-center gap-2 transition-all duration-300"
                      style={{ color: 'rgba(245,240,232,0.45)', textDecoration: 'none' }}
                      onMouseEnter={(e) => e.currentTarget.style.color = '#b48c3c'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(245,240,232,0.45)'}
                    >
                      <span
                        style={{
                          display: 'inline-block',
                          width: '16px', height: '1px',
                          background: '#b48c3c',
                          opacity: 0.5,
                        }}
                      />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services col */}
            <div style={fadeUp(0.3)}>
              <h4
                className="text-xs tracking-[0.35em] uppercase font-semibold mb-6"
                style={{ color: '#b48c3c' }}
              >
                Services
              </h4>
              <ul className="space-y-3">
                {services.map((s) => (
                  <li key={s}>
                    <a
                      href="#contact"
                      className="text-sm transition-all duration-300"
                      style={{ color: 'rgba(245,240,232,0.45)', textDecoration: 'none' }}
                      onMouseEnter={(e) => e.currentTarget.style.color = '#b48c3c'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(245,240,232,0.45)'}
                    >
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact col */}
            <div style={fadeUp(0.4)}>
              <h4
                className="text-xs tracking-[0.35em] uppercase font-semibold mb-6"
                style={{ color: '#b48c3c' }}
              >
                Contact
              </h4>
              <div className="space-y-4">
                {/* Phone */}
                <a
                  href="tel:+919877053690"
                  className="flex items-start gap-3"
                  style={{ textDecoration: 'none' }}
                >
                  <svg className="mt-0.5 shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b48c3c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .82h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  <span
                    className="text-sm transition-colors duration-300"
                    style={{ color: 'rgba(245,240,232,0.45)' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#b48c3c'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(245,240,232,0.45)'}
                  >
                    +91 98770 53690
                  </span>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/919877053690"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3"
                  style={{ textDecoration: 'none' }}
                >
                  <svg className="mt-0.5 shrink-0" width="14" height="14" viewBox="0 0 32 32" fill="none">
                    <path d="M16.004 4C9.376 4 4 9.376 4 16.004a11.96 11.96 0 001.76 6.24L4 28l5.907-1.733A11.973 11.973 0 0016.004 28C22.628 28 28 22.624 28 16.004 28 9.376 22.628 4 16.004 4zm6.24 16.853c-.267.747-1.547 1.44-2.133 1.493-.56.053-1.067.267-3.6-.747-3.04-1.227-4.987-4.32-5.147-4.52-.16-.213-1.28-1.707-1.28-3.253s.8-2.293 1.093-2.613c.267-.293.587-.373.773-.373.213 0 .4 0 .56.013.187.013.427-.053.667.507.267.587.88 2.133.96 2.293.08.16.133.347.027.56-.107.213-.16.347-.32.533-.16.187-.32.427-.48.573-.16.16-.32.333-.133.64.187.32.84 1.387 1.813 2.24 1.253 1.12 2.293 1.44 2.613 1.6.32.16.507.133.693-.08.187-.213.8-.933 1.013-1.253.213-.32.427-.267.72-.16.293.107 1.867.88 2.187 1.04.32.16.533.24.613.373.08.16.08.88-.187 1.627z" fill="#b48c3c"/>
                  </svg>
                  <span
                    className="text-sm transition-colors duration-300"
                    style={{ color: 'rgba(245,240,232,0.45)' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#b48c3c'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(245,240,232,0.45)'}
                  >
                    WhatsApp Us
                  </span>
                </a>

                {/* Office Address */}
                <div className="flex items-start gap-3">
                  <svg className="mt-0.5 shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b48c3c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <div>
                    <p
                      className="text-xs tracking-widest uppercase mb-1.5"
                      style={{ color: 'rgba(180,140,60,0.55)' }}
                    >
                      Office
                    </p>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: 'rgba(245,240,232,0.4)' }}
                    >
                      246 Devaji Plaza,<br />
                      Upper Floor, Zirakpur,<br />
                      Punjab, India
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Gold divider */}
          <div
            className="w-full h-px mb-8"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(180,140,60,0.3), transparent)',
              opacity: visible ? 1 : 0,
              transition: 'opacity 1s ease 0.6s',
            }}
          />

          {/* Bottom bar */}
          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-4"
            style={fadeUp(0.55)}
          >
            <p className="text-xs text-center sm:text-left" style={{ color: 'rgba(245,240,232,0.25)', letterSpacing: '0.05em' }}>
              © {new Date().getFullYear()} Sukh Photography. All rights reserved.
            </p>
            <p className="text-xs" style={{ color: 'rgba(245,240,232,0.18)', letterSpacing: '0.04em' }}>
              Crafted with ♥ for every moment
            </p>
          </div>
        </div>
      </footer>

      {/* Back to top button */}
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        className="fixed bottom-8 right-6 z-50 flex items-center justify-center rounded-full transition-all duration-500"
        style={{
          width: '44px', height: '44px',
          background: 'linear-gradient(135deg, #b48c3c, #e8c872)',
          boxShadow: '0 4px 20px rgba(180,140,60,0.35)',
          opacity: showTop ? 1 : 0,
          transform: showTop ? 'translateY(0px) scale(1)' : 'translateY(16px) scale(0.85)',
          pointerEvents: showTop ? 'all' : 'none',
          border: 'none',
          cursor: 'pointer',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = '0 6px 28px rgba(180,140,60,0.55)';
          e.currentTarget.style.transform = 'translateY(-2px) scale(1.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(180,140,60,0.35)';
          e.currentTarget.style.transform = 'translateY(0px) scale(1)';
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </button>
    </>
  );
};

export default Footer;