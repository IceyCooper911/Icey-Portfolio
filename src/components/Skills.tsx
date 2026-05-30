import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Sparkles, Compass } from 'lucide-react';
import { SKILLS } from '../data';

// Dynamically reference components by string name helper
const iconMapping: { [key: string]: React.ElementType } = {
  BookOpen: BookOpen,
  Sparkles: Sparkles,
  Compass: Compass,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-brand-pink mb-2">
            02 / Expertise
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
            Curated <span className="italic font-normal text-transparent bg-clip-text bg-linear-to-r from-brand-cyan to-white">Specialties</span>
          </h2>
          <div className="w-12 h-[2px] bg-linear-to-r from-brand-pink to-brand-cyan mt-4" />
        </div>

        {/* 3-column Skill Grid explicitly restricted */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKILLS.map((skill, index) => {
            const IconComponent = iconMapping[skill.iconName] || Compass;
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative rounded-3xl p-8 glass-panel border border-white/5 overflow-hidden transition-all duration-500 hover:border-brand-pink/30 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(45,0,168,0.2)]"
              >
                {/* Embedded soft radial accent glow inside each card */}
                <div
                  className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{ backgroundColor: skill.accentColor }}
                />

                {/* Grid Dot Background pattern for technical texture */}
                <div className="absolute inset-x-0 bottom-0 top-[60%] bg-[radial-gradient(#1e1345_1px,transparent_1px)] bg-[size:16px_16px] opacity-10 group-hover:opacity-20 transition-opacity duration-500" />

                {/* Icon Circle */}
                <div
                  className="w-14 h-14 flex items-center justify-center rounded-2xl mb-8 glass-panel border border-white/10 group-hover:border-white/30 transition-all duration-500"
                  style={{ boxShadow: `0px 4px 20px rgba(0,0,0,0.2)` }}
                >
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="text-white group-hover:scale-110 transition-transform duration-500"
                  >
                    <IconComponent className="w-6 h-6 text-brand-cyan group-hover:text-brand-pink transition-colors duration-500" />
                  </motion.div>
                </div>

                {/* Card Title */}
                <h3 className="text-xl font-serif text-white tracking-wide mb-4 transition-colors duration-300">
                  {skill.title}
                </h3>

                {/* Short Skill Description */}
                <p className="text-gray-400 text-sm leading-relaxed tracking-wide min-h-[80px]">
                  {skill.description}
                </p>

                {/* Glow border highlighting decoration */}
                <div className="absolute bottom-0 left-[10%] right-[10%] h-[1px] bg-linear-to-r from-transparent via-brand-cyan/20 to-transparent group-hover:via-brand-cyan/70 transition-all duration-700" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
