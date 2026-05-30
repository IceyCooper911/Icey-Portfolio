import { Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Footer() {
  const handleScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="w-full py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#050212]">
      {/* Decorative gradient light orb under the line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70vw] h-[100px] bg-radial from-brand-pink/5 to-transparent blur-2xl" />

      <div className="max-w-6xl mx-auto flex flex-col items-center">
        
        {/* Thin glowing divider line */}
        <div className="w-full h-[1px] bg-linear-to-r from-transparent via-brand-cyan/25 to-transparent mb-12" />

        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          
          {/* Left copyright and brand */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleScroll('#home')}>
              <Sparkles className="w-3.5 h-3.5 text-brand-cyan" />
              <span className="font-serif italic font-semibold text-sm tracking-wider text-white">
                {PERSONAL_INFO.alias}
              </span>
            </div>
            <p className="text-[10px] sm:text-xs font-mono tracking-widest text-gray-500 mt-2">
              © 2026 {PERSONAL_INFO.name}. Coded with Vibe Aesthetics. All rights reserved.
            </p>
          </div>

          {/* Right inline links */}
          <div className="flex flex-wrap justify-center gap-6">
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((sectionName) => (
              <button
                key={sectionName}
                onClick={() => handleScroll(`#${sectionName.toLowerCase()}`)}
                className="text-[10px] font-mono tracking-widest text-gray-400 hover:text-brand-cyan transition-colors duration-300 uppercase cursor-pointer"
              >
                {sectionName}
              </button>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
}
