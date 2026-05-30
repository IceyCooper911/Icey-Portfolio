import { motion } from 'motion/react';

export default function BackgroundGlow() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#050212]">
      {/* Soft overlay grain and grid */}
      <div className="absolute inset-0 ambient-grain mix-blend-screen opacity-100" />
      <div className="absolute inset-0 noise-overlay" />
      
      {/* Background grid structure */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#140f2f_1px,transparent_1px),linear-gradient(to_bottom,#140f2f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35" />

      {/* Floating neon shapes/orbs with distinct offsets */}
      <motion.div
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -100, 50, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-[10%] -left-[10%] w-[60vw] h-[60vw] rounded-full bg-radial from-brand-purple to-transparent blur-[120px] opacity-40 mix-blend-screen"
      />

      <motion.div
        animate={{
          x: [0, -90, 60, 0],
          y: [0, 80, -70, 0],
          scale: [1, 1.15, 0.85, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[5%] right-[-10%] w-[55vw] h-[55vw] rounded-full bg-radial from-brand-indigo to-transparent blur-[130px] opacity-35 mix-blend-screen"
      />

      <motion.div
        animate={{
          x: [0, 60, -80, 0],
          y: [0, 80, -90, 0],
          scale: [0.9, 1.3, 1.0, 0.9],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[30%] left-[25%] w-[45vw] h-[45vw] rounded-full bg-radial from-[#aa00ff] to-transparent blur-[140px] opacity-20 mix-blend-screen"
      />

      <motion.div
        animate={{
          x: [0, -70, 70, 0],
          y: [0, -50, 60, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-[10%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-radial from-brand-cyan to-transparent blur-[110px] opacity-20 mix-blend-screen"
      />
    </div>
  );
}
