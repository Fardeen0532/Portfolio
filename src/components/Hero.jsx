import { motion } from 'framer-motion';
import { Suspense, lazy } from 'react';

const ThreeSphere = lazy(() => import('./ThreeSphere'));

const socials = [
  { label: 'GitHub', href: 'https://github.com', icon: 'GH' },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'LI' },
  { label: 'Email', href: 'mailto:fardeenkhan0532@gmail.com', icon: 'EM' },
];

export default function Hero() {
  return (
    <section id="about" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Orbs */}
      <div className="orb w-96 h-96 bg-violet-600/20 top-20 -left-20 animate-pulse2" />
      <div className="orb w-80 h-80 bg-cyan-500/15 bottom-20 right-10 animate-pulse2" style={{ animationDelay: '1.5s' }} />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center pt-24 w-full">
        {/* Left */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 font-display text-xs tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              AVAILABLE FOR WORK
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-accent text-7xl md:text-8xl lg:text-9xl leading-none text-light mb-2"
          >
            FARDEEN
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-accent text-7xl md:text-8xl lg:text-9xl leading-none gradient-text mb-6"
          >
            KHAN
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-muted font-display text-xs tracking-widest mb-4"
          >
            — MCA-AI · FULL-STACK DEV · DATA SCIENTIST
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-light/70 max-w-md mb-10 leading-relaxed"
          >
            MCA (AI) student at Gautam Buddha University. Building intelligent systems 
            and full-stack applications. Passionate about ML, clean code, and turning 
            data into decisions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-display text-xs tracking-widest hover:scale-105 transition-transform shadow-lg shadow-violet-500/30"
            >
              VIEW PROJECTS →
            </button>
            <a
              href="mailto:fardeenkhan0532@gmail.com"
              className="px-6 py-3 rounded-full glass border border-violet-500/30 text-violet-300 font-display text-xs tracking-widest hover:border-violet-400 transition-all"
            >
              GET IN TOUCH
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex gap-4"
          >
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="flex items-center gap-2 text-muted hover:text-violet-400 font-display text-xs tracking-widest transition-colors group"
              >
                <span className="w-8 h-8 rounded-lg glass border border-border group-hover:border-violet-500/50 flex items-center justify-center text-xs transition-all">
                  {s.icon}
                </span>
                {s.label}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right: 3D Sphere */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="relative h-[500px] lg:h-[600px]"
        >
          <Suspense fallback={
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-32 h-32 rounded-full border border-violet-500/30 animate-pulse" />
            </div>
          }>
            <ThreeSphere />
          </Suspense>

          {/* Floating badges */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-12 left-8 glass border border-violet-500/30 px-3 py-2 rounded-xl text-xs font-display"
          >
            <span className="text-violet-300">⚡ React.js</span>
          </motion.div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-24 left-4 glass border border-cyan-500/30 px-3 py-2 rounded-xl text-xs font-display"
          >
            <span className="text-cyan-300">🤖 Machine Learning</span>
          </motion.div>
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute top-32 right-4 glass border border-violet-500/30 px-3 py-2 rounded-xl text-xs font-display"
          >
            <span className="text-violet-300">🐍 Python</span>
          </motion.div>
          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
            className="absolute bottom-16 right-8 glass border border-cyan-500/30 px-3 py-2 rounded-xl text-xs font-display"
          >
            <span className="text-cyan-300">🛢️ PostgreSQL</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-muted font-display text-xs tracking-widest">SCROLL</span>
        <div className="w-px h-12 bg-gradient-to-b from-violet-500 to-transparent" />
      </motion.div>
    </section>
  );
}
