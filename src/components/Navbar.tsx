import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 px-4 sm:px-8 ${
          scrolled ? 'top-2 sm:top-4' : 'top-0'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo / Personal Brand */}
          <a
            href="#home"
            onClick={(e) => handleClick(e, '#home')}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="relative w-9 h-9 flex items-center justify-center rounded-full overflow-hidden border border-white/10 group-hover:border-brand-cyan/40 transition-colors duration-500">
              <img
                src={PERSONAL_INFO.avatar || "https://i.ibb.co/3mHv7cTf/image.png"}
                alt="Icey Golem Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-serif italic font-semibold text-lg tracking-wider text-white group-hover:neon-glow-cyan transition-all duration-500">
              {PERSONAL_INFO.alias}
            </span>
          </a>

          {/* Desktop Navigation Link Menu (Floating Pill Architecture) */}
          <nav className="hidden md:flex items-center gap-1 p-1.5 rounded-full glass-panel border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleClick(e, item.href)}
                  className={`relative px-6 py-2 rounded-full text-xs font-mono font-medium tracking-widest uppercase transition-all duration-300 ${
                    isActive
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activePill"
                      className="absolute inset-0 bg-linear-to-r from-brand-indigo/30 to-brand-purple/40 border border-brand-cyan/30 rounded-full -z-10 shadow-[0_0_15px_rgba(0,229,255,0.15)]"
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Action Call to Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={(e) => handleClick(e, '#contact')}
              className="relative px-6 py-2.5 rounded-full text-xs font-mono tracking-widest uppercase font-medium glass-panel border border-white/10 text-white overflow-hidden group block transition-all duration-500 hover:border-brand-pink/50 hover:shadow-[0_0_20px_rgba(255,77,255,0.25)]"
            >
              <span className="relative z-10">Inquire Brief</span>
              <div className="absolute inset-0 bg-linear-to-r from-brand-pink/20 to-brand-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full glass-panel border border-white/10 text-gray-300 hover:text-white transition-colors duration-300"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer with Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 md:hidden flex flex-col justify-center items-center bg-[#050212]/95 backdrop-blur-xl px-6"
          >
            {/* Ambient Background decoration inside drawer */}
            <div className="absolute top-[20%] left-[10%] w-[80vw] h-[80vw] bg-radial from-brand-indigo/10 to-transparent blur-3xl rounded-full" />
            <div className="absolute bottom-[20%] right-[10%] w-[70vw] h-[70vw] bg-radial from-brand-pink/10 to-transparent blur-3xl rounded-full" />

            <nav className="relative z-10 flex flex-col items-center gap-8">
              {navItems.map((item, idx) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <motion.a
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleClick(e, item.href)}
                    className="group flex flex-col items-center"
                  >
                    <span className="font-mono text-xs tracking-widest text-brand-cyan opacity-40 group-hover:opacity-100 transition-opacity duration-300">
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-serif italic text-3xl sm:text-4xl mt-1 tracking-wider ${
                        isActive
                          ? 'text-brand-cyan neon-glow-cyan'
                          : 'text-gray-400 hover:text-white transition-colors duration-300'
                      }`}
                    >
                      {item.label}
                    </span>
                  </motion.a>
                );
              })}
              
              <motion.a
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.05 }}
                href="#contact"
                onClick={(e) => handleClick(e, '#contact')}
                className="mt-8 px-8 py-3 rounded-full text-xs font-mono font-medium tracking-widest uppercase border border-white/20 hover:border-brand-pink text-white hover:shadow-[0_0_20px_rgba(255,77,255,0.2)] transition-all duration-300"
              >
                Inquire Brief
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
