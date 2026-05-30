import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Tv, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  // Support ESC, Left, Right keys
  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const prevIndex = (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[prevIndex]);
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextIndex = (currentIndex + 1) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIndex]);
  };

  return (
    <section
      id="projects"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-20 flex flex-col items-center text-center">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-brand-cyan mb-2">
            03 / Showcase
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
            Featured <span className="italic font-normal text-transparent bg-clip-text bg-linear-to-r from-brand-pink to-white">Works</span>
          </h2>
          <div className="w-12 h-[2px] bg-linear-to-r from-brand-cyan to-brand-pink mt-4" />
        </div>

        {/* Bento/Staggered Project Grid Layout with extra spacious vertical gaps */}
        <div className="space-y-24 sm:space-y-36">
          {PROJECTS.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.9, cubicBezier: [0.16, 1, 0.3, 1] }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center`}
              >
                {/* Visual Thumbnail Column - Left/Right Alternating */}
                <div
                  className={`lg:col-span-7 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <motion.div
                    onClick={() => setSelectedProject(project)}
                    className="group block relative rounded-[2.5rem] overflow-hidden p-[2px] glass-panel border border-white/5 shadow-[0_30px_80px_rgba(0,0,0,0.5)] cursor-pointer select-none"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        setSelectedProject(project);
                      }
                    }}
                  >
                    {/* Glowing outer backdrop border for high-end feel */}
                    <div className="absolute -inset-[2px] rounded-[2.5rem] bg-linear-to-tr from-brand-indigo/30 via-brand-pink/20 to-brand-cyan/30 opacity-40 group-hover:opacity-100 blur-sm transition-opacity duration-700 pointer-events-none" />

                    {(() => {
                      const isCenteredWithBackdrop = 
                        project.image === "https://i.ibb.co/shfBSXm/image.png" || 
                        project.image === "https://i.ibb.co/MDqD7HyM/image.png" ||
                        project.image === "https://i.ibb.co/CKj4HG3n/image.png";
                      return (
                        <div className={`relative rounded-[2.4rem] overflow-hidden aspect-4/3 sm:aspect-16/10 ${
                          isCenteredWithBackdrop ? 'flex items-center justify-center bg-[#050212]/60' : ''
                        }`}>
                          {isCenteredWithBackdrop ? (
                            <>
                              {/* Stretched and blurred background backdrop */}
                              <img
                                src={project.image}
                                alt=""
                                className="absolute inset-0 w-full h-full object-cover blur-3xl opacity-35 scale-110 pointer-events-none"
                                referrerPolicy="no-referrer"
                              />
                              {/* Main centered image */}
                              <img
                                src={project.image}
                                alt={project.title}
                                className="relative z-10 max-w-full max-h-full h-full object-contain p-4 sm:p-8 group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
                                referrerPolicy="no-referrer"
                              />
                            </>
                          ) : (
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-1000 ease-out"
                              referrerPolicy="no-referrer"
                            />
                          )}
                          {/* Gradient overlay on mouse cover */}
                          <div className="absolute inset-0 bg-linear-to-t from-[#050212]/90 via-[#050212]/30 to-transparent group-hover:opacity-80 transition-opacity duration-700 pointer-events-none" />
                          
                          {/* Interactive Float Corner Label indicator */}
                          <div className="absolute top-6 right-6 z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                            <div className="px-4 py-2 rounded-full glass-panel border border-brand-cyan/30 flex items-center gap-2 text-[10px] font-mono tracking-widest uppercase text-brand-cyan">
                              <span>EXPLORE BRIEF</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </motion.div>
                </div>

                {/* Literary Description Column - Dynamic alignment */}
                <div
                  className={`lg:col-span-5 flex flex-col gap-5 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  {/* Category Pill Tag */}
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
                    <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-brand-cyan font-semibold">
                      {project.category}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-2xl sm:text-3.5xl font-serif text-white tracking-tight leading-tight">
                    {project.title}
                  </h3>

                  {/* Clean Description */}
                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed tracking-wide">
                    {project.description}
                  </p>

                  {/* Subtitle Tags mapping */}
                  <div className="flex flex-wrap gap-2 my-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono tracking-wider text-gray-500 px-3 py-1 rounded-full border border-white/5 bg-white/[0.02]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Portfolio Case Lightbox CTA Button */}
                  <motion.button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2.5 px-6 py-3 w-fit rounded-full text-xs font-mono font-medium tracking-widest uppercase border border-white/10 text-white hover:text-brand-cyan hover:border-brand-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.15)] transition-all duration-500 group-hover:scale-105 cursor-pointer text-left"
                  >
                    <span>Inspect Case Brief</span>
                    <Tv className="w-4 h-4 text-gray-400 group-hover:text-brand-cyan" />
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Immersive Case brief inspect Lightbox/Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050212]/92 backdrop-blur-xl p-4 sm:p-6 md:p-10 lg:p-16 overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            {/* Blurry colorful texture background backdrop */}
            <img
              src={selectedProject.image}
              alt=""
              className="absolute inset-0 w-full h-full object-cover blur-3xl opacity-15 scale-105 pointer-events-none select-none"
              referrerPolicy="no-referrer"
            />

            {/* Futuristic Tech Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

            {/* Main Lightbox Box Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 25 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-5xl rounded-[2.5rem] glass-panel border border-white/10 overflow-hidden bg-[#0c0724]/85 shadow-[0_50px_100px_rgba(0,0,0,0.85)] z-10 flex flex-col lg:flex-row max-h-[92vh] lg:max-h-[82vh] text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image viewer stage */}
              <div className="flex-1 min-h-[35vh] lg:min-h-0 bg-[#050212]/30 relative flex items-center justify-center p-4 sm:p-6 lg:p-10 border-b lg:border-b-0 lg:border-r border-white/5">
                {/* Visual subtle glow layer inside stage */}
                <div className="absolute inset-x-8 inset-y-16 rounded-[2rem] bg-linear-to-tr from-brand-indigo/20 to-brand-cyan/20 blur-2xl opacity-30 pointer-events-none" />

                <motion.img
                  key={selectedProject.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="max-w-full max-h-[40vh] lg:max-h-[58vh] object-contain rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.7)] relative z-10 border border-white/5"
                  referrerPolicy="no-referrer"
                />

                {/* Micro tech indicators */}
                <div className="absolute bottom-4 left-4 z-20 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#050212]/80 backdrop-blur-md border border-white/5 text-[9px] font-mono tracking-widest text-brand-cyan uppercase">
                  <Eye className="w-3 h-3 text-brand-cyan" />
                  <span>HQ Interactive Case Preview</span>
                </div>

                {/* Direct switching handlers */}
                <div className="absolute inset-x-4 flex items-center justify-between z-20 pointer-events-none">
                  <button
                    onClick={handlePrev}
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-[#050212]/70 hover:bg-brand-indigo backdrop-blur-md border border-white/10 hover:border-brand-cyan text-white/80 hover:text-white transition-all duration-300 pointer-events-auto shadow-lg"
                    aria-label="Previous Project Case"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-[#050212]/70 hover:bg-brand-indigo backdrop-blur-md border border-white/10 hover:border-brand-pink text-white/80 hover:text-white transition-all duration-300 pointer-events-auto shadow-lg"
                    aria-label="Next Project Case"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Informative Portfolio specs side details */}
              <div className="w-full lg:w-[380px] p-6 sm:p-8 lg:p-10 flex flex-col justify-between overflow-y-auto max-h-[50vh] lg:max-h-none border-t lg:border-t-0 border-white/5 bg-[#08041a]/45">
                <div className="flex flex-col gap-6">
                  {/* Category Header */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
                      <span className="font-mono text-[9px] tracking-widest uppercase text-brand-cyan font-bold">
                        {selectedProject.category}
                      </span>
                    </div>
                    <span className="font-mono text-[9px] tracking-widest text-gray-500 font-medium">
                      {PROJECTS.findIndex((p) => p.id === selectedProject.id) + 1} / {PROJECTS.length}
                    </span>
                  </div>

                  {/* Title of active mock */}
                  <h3 className="text-xl sm:text-2xl font-serif text-white tracking-tight leading-snug">
                    {selectedProject.title}
                  </h3>

                  {/* Neon Divider line */}
                  <div className="w-full h-[1px] bg-linear-to-r from-brand-cyan/25 to-transparent" />

                  {/* Description case notes */}
                  <div className="flex flex-col gap-2.5">
                    <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase">
                      CASE BRIEF SUMMARY
                    </span>
                    <p className="text-gray-300 text-xs leading-relaxed tracking-wide font-sans">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Skill tagging highlights */}
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-mono tracking-wider text-brand-cyan/80 px-2.5 py-0.5 rounded-full border border-brand-cyan/15 bg-brand-cyan/[0.02]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Technical Spec specs card */}
                  <div className="p-4 rounded-xl bg-[#050212]/70 border border-white/5 flex flex-col gap-2 mt-2">
                    <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase">
                      COLLECTED SPEC FILE
                    </span>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-[9px] font-mono text-gray-400">
                      <div>
                        <span className="text-gray-600 block">CREATIVE</span>
                        <span className="text-white">Tanmay Rajpoot</span>
                      </div>
                      <div>
                        <span className="text-gray-600 block">MONIKER</span>
                        <span className="text-brand-pink font-semibold">ICEY GOLEM</span>
                      </div>
                      <div>
                        <span className="text-gray-600 block">RELEASE</span>
                        <span className="text-white">Active Case</span>
                      </div>
                      <div>
                        <span className="text-gray-600 block">INTERFACE</span>
                        <span className="text-brand-cyan flex items-center gap-1">
                          <span className="w-1 h-1 rounded-full bg-brand-cyan animate-pulse" />
                          Immersive
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Close handle button */}
                <div className="mt-8 lg:mt-10">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="w-full py-3 bg-linear-to-r from-brand-indigo to-brand-purple hover:from-brand-cyan hover:to-brand-indigo text-white text-[10px] font-mono uppercase tracking-[0.2em] font-semibold rounded-xl hover:shadow-[0_0_25px_rgba(0,229,255,0.2)] transition-all duration-300 cursor-pointer"
                  >
                    Close Brief
                  </button>
                </div>
              </div>

              {/* Floating absolute button close */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-40 p-2 rounded-full border border-white/5 bg-[#050212]/80 text-gray-500 hover:text-white hover:border-white/15 transition-all duration-200 cursor-pointer"
                aria-label="Close Case Dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
