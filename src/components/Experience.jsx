import { motion } from 'framer-motion';

const experiences = [
  {
    role: 'Backend Developer Intern',
    company: 'Sofyrus Technologies',
    period: '2025',
    type: 'INTERNSHIP',
    color: 'violet',
    bullets: [
      'Designed backend services using Node.js & Express.js for scalable web apps',
      'Managed and optimized PostgreSQL & MySQL databases for structured data',
      'Built RESTful APIs for processing, validating, and serving data',
      'Improved backend performance via query optimization and server-side logic',
    ],
    stack: ['Node.js', 'Express.js', 'PostgreSQL', 'MySQL', 'REST APIs'],
  },
];

const education = [
  {
    degree: 'MCA in Artificial Intelligence',
    institution: 'Gautam Buddha University, Greater Noida',
    period: '2024 – 2026',
    note: 'Student ID: 245PCA012 | Supervisor: Dr. Neeta Singh',
  },
  {
    degree: 'Bachelor of Computer Application',
    institution: 'Jamia Hamdard University, New Delhi',
    period: '2021 – 2024',
    note: '',
  },
];

const certs = [
  { name: 'English Complete Python Bootcamp', issuer: 'Code with Harry', date: 'Feb 2026' },
  { name: 'Ultimate Job Ready Data Science Course', issuer: 'Code with Harry', date: 'Feb 2026' },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      <div className="orb w-80 h-80 bg-violet-600/10 bottom-0 left-0 animate-pulse2" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <p className="font-display text-xs tracking-widest text-cyan-400 mb-3">03 — TIMELINE</p>
          <h2 className="font-accent text-6xl md:text-7xl text-light">EXPERIENCE &</h2>
          <h2 className="font-accent text-6xl md:text-7xl gradient-text">EDUCATION</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Work */}
          <div>
            <p className="font-display text-xs tracking-widest text-muted mb-8">WORK EXPERIENCE</p>
            <div className="relative pl-6">
              <div className="timeline-line" />
              {experiences.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                  className="relative mb-10"
                >
                  <div className="absolute -left-7 top-1 w-3 h-3 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 shadow-lg shadow-violet-500/50" />
                  <div className="glass glow-border rounded-2xl p-6">
                    <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                      <div>
                        <h3 className="text-light font-semibold text-lg">{exp.role}</h3>
                        <p className="text-violet-400 font-display text-xs tracking-widest">{exp.company}</p>
                      </div>
                      <div className="text-right">
                        <span className="inline-block px-2 py-1 rounded-full bg-violet-900/40 border border-violet-500/30 text-violet-300 font-display text-xs">
                          {exp.type}
                        </span>
                        <p className="text-muted text-xs mt-1 font-display">{exp.period}</p>
                      </div>
                    </div>
                    <ul className="space-y-2 mb-4">
                      {exp.bullets.map((b, bi) => (
                        <li key={bi} className="flex gap-2 text-light/60 text-sm">
                          <span className="text-cyan-400 mt-0.5 flex-shrink-0">→</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {exp.stack.map((s) => (
                        <span key={s} className="px-2 py-1 rounded bg-cyan-900/20 border border-cyan-500/20 text-cyan-300 text-xs font-display">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Certs */}
            <p className="font-display text-xs tracking-widest text-muted mt-10 mb-6">CERTIFICATIONS</p>
            <div className="space-y-3">
              {certs.map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="glass rounded-xl p-4 flex items-center justify-between gap-4 border border-border hover:border-violet-500/30 transition-colors"
                >
                  <div>
                    <p className="text-light/80 text-sm">{cert.name}</p>
                    <p className="text-muted text-xs">{cert.issuer}</p>
                  </div>
                  <span className="text-violet-400 font-display text-xs whitespace-nowrap">{cert.date}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <p className="font-display text-xs tracking-widest text-muted mb-8">EDUCATION</p>
            <div className="relative pl-6 space-y-8">
              <div className="timeline-line" />
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.15 }}
                  className="relative"
                >
                  <div className="absolute -left-7 top-1 w-3 h-3 rounded-full bg-gradient-to-br from-cyan-500 to-violet-400 shadow-lg shadow-cyan-500/40" />
                  <div className="glass glow-border rounded-2xl p-6">
                    <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                      <h3 className="text-light font-semibold">{edu.degree}</h3>
                      <span className="text-cyan-400 font-display text-xs">{edu.period}</span>
                    </div>
                    <p className="text-muted text-sm mb-2">{edu.institution}</p>
                    {edu.note && <p className="text-violet-400/60 text-xs font-display">{edu.note}</p>}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-12 glass glow-border rounded-2xl p-6 grid grid-cols-3 gap-4 text-center"
            >
              {[
                { num: '2+', label: 'Internships' },
                { num: '5+', label: 'Projects' },
                { num: '2', label: 'Certs' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-accent text-4xl gradient-text">{s.num}</p>
                  <p className="text-muted font-display text-xs tracking-widest mt-1">{s.label.toUpperCase()}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
