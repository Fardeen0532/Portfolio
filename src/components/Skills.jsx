import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, Suspense, lazy } from 'react';

const FloatingCubes = lazy(() => import('./FloatingCubes'));

const skillGroups = [
  {
    category: 'Languages',
    color: 'violet',
    items: [
      { name: 'Python', level: 85 },
      { name: 'JavaScript', level: 78 },
      { name: 'SQL', level: 80 },
      { name: 'C / C++', level: 65 },
    ],
  },
  {
    category: 'Data Science & ML',
    color: 'cyan',
    items: [
      { name: 'Scikit-learn', level: 80 },
      { name: 'Pandas / NumPy', level: 85 },
      { name: 'Matplotlib', level: 78 },
      { name: 'Feature Engineering', level: 75 },
    ],
  },
  {
    category: 'Frontend',
    color: 'violet',
    items: [
      { name: 'React.js', level: 82 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'HTML / CSS', level: 90 },
      { name: 'Framer Motion', level: 70 },
    ],
  },
  {
    category: 'Backend & DB',
    color: 'cyan',
    items: [
      { name: 'Node.js / Express', level: 75 },
      { name: 'PostgreSQL', level: 78 },
      { name: 'MySQL', level: 80 },
      { name: 'REST APIs', level: 82 },
    ],
  },
];

const tools = ['Git', 'GitHub', 'VS Code', 'Postman', 'MongoDB', 'Linux'];

function SkillBar({ name, level, color, inView }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between mb-1.5">
        <span className="text-light/80 text-sm">{name}</span>
        <span className={`font-display text-xs ${color === 'cyan' ? 'text-cyan-400' : 'text-violet-400'}`}>{level}%</span>
      </div>
      <div className="h-px bg-border rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: inView ? `${level}%` : 0 }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
          className={`h-full rounded-full ${color === 'cyan'
            ? 'bg-gradient-to-r from-cyan-600 to-cyan-300'
            : 'bg-gradient-to-r from-violet-600 to-violet-300'}`}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      <div className="orb w-96 h-96 bg-cyan-500/10 top-0 right-0 animate-pulse2" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 flex items-end justify-between"
        >
          <div>
            <p className="font-display text-xs tracking-widest text-violet-400 mb-3">02 — ARSENAL</p>
            <h2 className="font-accent text-6xl md:text-7xl text-light">SKILLS &</h2>
            <h2 className="font-accent text-6xl md:text-7xl gradient-text">TOOLS</h2>
          </div>
          <div className="hidden lg:block h-px flex-1 bg-gradient-to-r from-transparent via-violet-500/30 to-transparent ml-12 mb-6" />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-10 items-start">
          {/* Skill Cards */}
          <div ref={ref} className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {skillGroups.map((group, gi) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: gi * 0.1 }}
                className="glass rounded-2xl p-6 glow-border"
              >
                <h3 className={`font-display text-xs tracking-widest mb-6 ${group.color === 'cyan' ? 'text-cyan-400' : 'text-violet-400'}`}>
                  {group.category.toUpperCase()}
                </h3>
                {group.items.map((item) => (
                  <SkillBar key={item.name} {...item} color={group.color} inView={inView} />
                ))}
              </motion.div>
            ))}
          </div>

          {/* 3D Cubes + Tools */}
          <div className="space-y-6">
            <div className="h-72 rounded-2xl overflow-hidden glass glow-border">
              <Suspense fallback={<div className="w-full h-full bg-card animate-pulse" />}>
                <FloatingCubes />
              </Suspense>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="glass rounded-2xl p-6 glow-border"
            >
              <h3 className="font-display text-xs tracking-widest text-violet-400 mb-4">TOOLS & PLATFORMS</h3>
              <div className="flex flex-wrap gap-2">
                {tools.map((t) => (
                  <span key={t} className="px-3 py-1.5 rounded-full bg-violet-900/30 border border-violet-500/20 text-violet-300 text-xs font-display tracking-wide">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
