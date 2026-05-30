import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Hero() {
  const handleScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen relative flex flex-col justify-center items-center py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Absolute centerpiece layout */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center justify-between min-h-[70vh] text-center">
        {/* Empty layout spacing for absolute minimal balance */}
        <div className="flex-1" />

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative px-6 py-12 sm:px-12 sm:py-20 rounded-[2.5rem] glass-panel border border-white/5 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.65)] hover:border-brand-indigo/20 transition-all duration-700 max-w-4xl"
        >
          {/* Subtle Ambient Light Corner Accents */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-radial from-brand-pink/5 to-transparent blur-2xl" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-radial from-brand-cyan/5 to-transparent blur-2xl" />

          {/* Designer Branding Label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] uppercase text-brand-cyan uppercase">
              {PERSONAL_INFO.role}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-pink animate-pulse" />
          </motion.div>

          {/* Large Editorial Serif Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-5xl sm:text-7xl lg:text-8xl font-serif text-white tracking-tight leading-[1.05]"
          >
            Creative <span className="italic font-normal text-transparent bg-clip-text bg-linear-to-r from-brand-pink via-brand-cyan to-white select-none">Portfolio</span>
          </motion.h1>

          {/* Description Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9 }}
            className="text-gray-400 text-sm sm:text-base md:text-lg max-w-xl mx-auto mt-6 tracking-wide leading-relaxed font-sans"
          >
            {PERSONAL_INFO.aboutShort}
          </motion.p>

          {/* Two Premium Call-To-Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
          >
            <button
              onClick={() => handleScroll('#projects')}
              className="w-full sm:w-auto px-8 py-3.5 bg-linear-to-r from-brand-indigo to-brand-purple hover:from-brand-cyan hover:to-brand-indigo text-white text-xs font-mono uppercase tracking-widest font-semibold rounded-full shadow-[0_0_25px_rgba(75,29,255,0.4)] hover:shadow-[0_0_35px_rgba(0,229,255,0.4)] hover:scale-[1.02] transform transition-all duration-500 flex items-center justify-center gap-2"
            >
              View My Work
              <ArrowUpRight className="w-4 h-4 text-white" />
            </button>
            <button
              onClick={() => handleScroll('#contact')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white/5 hover:bg-white/10 text-white text-xs font-mono uppercase tracking-widest font-semibold rounded-full border border-white/10 hover:border-brand-pink/30 hover:shadow-[0_0_20px_rgba(255,77,255,0.15)] hover:scale-[1.02] transform transition-all duration-500 flex items-center justify-center gap-2"
            >
              Contact Me
            </button>
          </motion.div>
        </motion.div>

        <div className="flex-1" />

        {/* Cinematic Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="flex flex-col items-center gap-2 cursor-pointer group mb-4"
          onClick={() => handleScroll('#about')}
        >
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-gray-400 group-hover:text-brand-cyan transition-colors duration-300">
            Scroll Narrative
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="w-8 h-8 rounded-full flex items-center justify-center glass-panel border border-white/5 group-hover:border-brand-cyan/20 transition-colors duration-300 shadow-[0_0_10px_rgba(0,229,255,0.05)]"
          >
            <ArrowDown className="w-3.5 h-3.5 text-brand-cyan" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
