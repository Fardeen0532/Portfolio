import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('fardeenkhan0532@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative py-40 overflow-hidden">
      <div className="orb w-96 h-96 bg-violet-600/15 top-10 left-1/2 -translate-x-1/2 animate-pulse2" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-display text-xs tracking-widest text-violet-400 mb-6">05 — CONTACT</p>
          <h2 className="font-accent text-6xl md:text-8xl text-light mb-4">LET'S BUILD</h2>
          <h2 className="font-accent text-6xl md:text-8xl gradient-text mb-10">SOMETHING</h2>
          <p className="text-muted max-w-md mx-auto leading-relaxed mb-16">
            Open to internships, freelance work, and collaborations. 
            Whether it's ML, full-stack dev, or an interesting idea — let's talk.
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass glow-border rounded-3xl p-8 mb-10 max-w-lg mx-auto"
          >
            <p className="text-muted font-display text-xs tracking-widest mb-3">REACH OUT AT</p>
            <button
              onClick={copyEmail}
              className="text-light text-xl font-semibold hover:text-violet-300 transition-colors group flex items-center gap-3 mx-auto"
            >
              fardeenkhan0532@gmail.com
              <span className="text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity text-sm">
                {copied ? '✓ Copied!' : 'Copy'}
              </span>
            </button>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: 'GitHub', href: 'https://github.com', icon: '⚡' },
              { label: 'LinkedIn', href: 'https://linkedin.com', icon: '💼' },
              { label: 'Portfolio', href: '#', icon: '🌐' },
            ].map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass glow-border px-6 py-3 rounded-full flex items-center gap-2 text-light hover:border-violet-400 transition-all hover:scale-105 font-display text-xs tracking-widest"
              >
                {link.icon} {link.label}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="text-center mt-24 border-t border-border pt-8 px-6"
      >
        <p className="text-muted font-display text-xs tracking-widest">
          FARDEEN KHAN © 2026 · BUILT WITH REACT + TAILWIND + THREE.JS
        </p>
      </motion.div>
    </section>
  );
}
