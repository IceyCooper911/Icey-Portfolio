import { motion } from 'motion/react';
import { Sparkles, Calendar, Award, Star } from 'lucide-react';
import { PERSONAL_INFO, AVATAR_IMAGE } from '../data';

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-brand-cyan mb-2">
            01 / Narrative
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
            Creative <span className="italic font-normal text-transparent bg-clip-text bg-linear-to-r from-brand-pink to-white">Identity</span>
          </h2>
          <div className="w-12 h-[2px] bg-linear-to-r from-brand-cyan to-brand-pink mt-4" />
        </div>

        {/* Split Layout Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Frame Encased Avatar Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="relative group cursor-none"
            >
              {/* Outer decorative neon cyber frame borders */}
              <div className="absolute -inset-4 rounded-[2rem] bg-linear-to-tr from-brand-purple via-brand-pink to-brand-cyan opacity-25 blur-xl group-hover:opacity-45 transition-opacity duration-700" />
              
              <div className="relative rounded-[2rem] overflow-hidden p-2 glass-panel border border-white/10 shadow-[0_30px_100px_rgba(45,0,168,0.3)]">
                {/* Floating Corner Glyphs for technical minimalism approach */}
                <div className="absolute top-4 left-4 z-20 text-brand-cyan opacity-40">
                  <Star className="w-4 h-4" />
                </div>
                <div className="absolute bottom-4 right-4 z-20 text-brand-pink opacity-40">
                  <Sparkles className="w-4 h-4 animate-pulse" />
                </div>

                {/* Main image with aspect-square styling */}
                <div className="relative w-full max-w-sm aspect-square overflow-hidden rounded-[1.75rem]">
                  <img
                    src={AVATAR_IMAGE}
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Neon screen lens overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-brand-deep/80 via-transparent to-transparent opacity-60 pointer-events-none" />
                  <div className="absolute inset-0 bg-brand-cyan/10 mix-blend-color opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                </div>
              </div>

              {/* Float branding badge */}
              <div className="absolute -bottom-6 -right-4 glass-panel border border-white/10 px-5 py-3 rounded-2xl flex items-center gap-2 shadow-lg max-w-[180px]">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-ping" />
                <span className="font-mono text-[9px] tracking-wider uppercase text-gray-300">
                  ESTD. India
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Identity Copywriting Content */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col gap-5"
            >
              {/* Tag / Moniker */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-white/5 w-fit">
                <span className="font-mono text-[10px] tracking-widest text-brand-cyan uppercase">
                  Designer Moniker: {PERSONAL_INFO.alias}
                </span>
              </div>

              {/* Title Role Description */}
              <h3 className="text-2xl sm:text-3xl font-serif text-white tracking-tight mt-1 leading-snug">
                Modern minimalism meets <br />
                <span className="italic text-brand-cyan">bold creative clarity.</span>
              </h3>

              {/* Paragraphs */}
              <p className="text-gray-400 text-sm sm:text-base tracking-wide leading-relaxed">
                {PERSONAL_INFO.aboutDetailed}
              </p>

              {/* Creative philosophy callout */}
              <div className="border-l-2 border-brand-pink pl-4 py-1.5 my-2">
                <p className="font-serif italic text-gray-300 text-sm sm:text-base leading-relaxed tracking-wide">
                  "{PERSONAL_INFO.creativePhilosophy}"
                </p>
              </div>

              {/* Editorial facts grid */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="p-4 rounded-2xl glass-panel border border-white/5 flex items-center gap-3">
                  <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand-indigo/20 text-brand-cyan border border-brand-cyan/20">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono tracking-widest text-gray-500 uppercase">EXPERIENCE</span>
                    <span className="text-xs font-semibold text-white tracking-wide">2+ Years Active</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl glass-panel border border-white/5 flex items-center gap-3">
                  <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand-pink/20 text-brand-pink border border-brand-pink/20">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono tracking-widest text-gray-500 uppercase">ESTEEM</span>
                    <span className="text-xs font-semibold text-white tracking-wide">Creative Designer</span>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
