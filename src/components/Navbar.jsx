import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
          scrolled ? 'bg-[#f5f0e8] shadow-md h-16' : 'bg-transparent h-24'
        }`}
      >
        <div className="max-w-7xl mx-auto px-8 h-full flex items-center justify-between">
          {/* Left — Logo */}
          <div className="flex items-center">
            <img
              src="/media/logo.png"
              alt="Sukh Photography"
              className={`w-auto object-contain transition-all duration-500 mix-blend-multiply ${
                scrolled ? 'h-12' : 'h-44'
              }`}
            />
          </div>

          {/* Right — Links */}
          <ul className="hidden md:flex items-center gap-10">
            <li>
              <a
                href="#home"
                className="relative text-xs font-black tracking-widest uppercase text-stone-900 group transition-all duration-300"
              >
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-amber-500 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="relative text-xs font-black tracking-widest uppercase text-stone-900 group transition-all duration-300"
              >
                About
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-amber-500 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
            <li>
              <a
                href="#work"
                className="relative text-xs font-black tracking-widest uppercase text-stone-900 group transition-all duration-300"
              >
                Work
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-amber-500 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="relative text-xs font-black tracking-widest uppercase text-stone-900 border-2 border-stone-900 rounded-full px-5 py-1.5 transition-all duration-300 hover:bg-stone-900 hover:text-white"
              >
                Contact Us
              </a>
            </li>
          </ul>

          {/* Hamburger — mobile */}
          <button
            className="md:hidden z-50 flex flex-col justify-center items-center w-9 h-9 gap-[5px] focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block h-[2px] w-6 bg-stone-900 transition-all duration-300 origin-center ${
                menuOpen ? 'rotate-45 translate-y-[7px]' : ''
              }`}
            />
            <span
              className={`block h-[2px] w-6 bg-stone-900 transition-all duration-300 ${
                menuOpen ? 'opacity-0 scale-x-0' : ''
              }`}
            />
            <span
              className={`block h-[2px] w-6 bg-stone-900 transition-all duration-300 origin-center ${
                menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
              }`}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out
            ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
            ${scrolled ? 'bg-[#f5f0e8]' : 'bg-white/90 backdrop-blur-sm'}`}
        >
          <ul className="flex flex-col items-center py-6 gap-6">
            {[
              { label: 'Home', href: '#home' },
              { label: 'About', href: '#about' },
              { label: 'Work', href: '#work' },
              { label: 'Contact Us', href: '#contact' },
            ].map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={`text-xs font-black tracking-widest uppercase text-stone-900 hover:text-amber-500 transition-colors duration-200
                    ${label === 'Contact Us' ? 'border-2 border-stone-900 rounded-full px-5 py-1.5 hover:bg-stone-900 hover:text-white' : ''}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Spacer — only when scrolled */}
      {scrolled && <div className="h-16" />}
    </>
  );
};

export default Navbar;