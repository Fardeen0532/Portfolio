import { motion } from 'framer-motion';
import { useState } from 'react';

const projects = [
  {
    title: 'Diamond Price Prediction',
    subtitle: 'Machine Learning · Regression',
    year: '2026',
    description:
      'Developed an ML regression model to predict diamond prices using historical datasets. Performed data cleaning, feature engineering, and evaluated performance using MAE and RMSE metrics.',
    stack: ['Python', 'Pandas', 'Scikit-learn', 'NumPy', 'Matplotlib'],
    color: 'violet',
    icon: '💎',
    link: '#',
    featured: true,
  },
  {
    title: 'Full-Stack Expense Tracker',
    subtitle: 'React · Node.js · MySQL',
    year: '2025',
    description:
      'Built a full-stack expense tracking app with React frontend and Express/Node.js backend. Implemented CRUD operations, SQL queries, and REST API architecture.',
    stack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL'],
    color: 'cyan',
    icon: '💰',
    link: '#',
    featured: true,
  },
  {
    title: 'Online Job Portal',
    subtitle: 'Frontend Internship Project',
    year: '2025',
    description:
      'Developed during internship at DOS Infosys. Built with React.js and Tailwind CSS, integrating RESTful APIs via Axios with Git version control.',
    stack: ['React.js', 'Tailwind CSS', 'Axios', 'Git', 'Postman'],
    color: 'violet',
    icon: '🚀',
    link: '#',
    featured: false,
  },
  {
    title: 'PDF Document Processor',
    subtitle: 'Python Automation',
    year: '2025',
    description:
      'Python script to process, split, and filter PDF documents using pypdf and ReportLab. Handled custom layouts, page filtering, and formatted reports.',
    stack: ['Python', 'ReportLab', 'pypdf'],
    color: 'cyan',
    icon: '📄',
    link: '#',
    featured: false,
  },
];

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={`relative glass glow-border rounded-2xl p-7 group cursor-pointer overflow-hidden ${
        project.featured ? 'lg:col-span-1' : ''
      }`}
    >
      {/* Hover glow bg */}
      <motion.div
        animate={{ opacity: hovered ? 0.08 : 0 }}
        transition={{ duration: 0.3 }}
        className={`absolute inset-0 rounded-2xl ${
          project.color === 'violet'
            ? 'bg-violet-400'
            : 'bg-cyan-400'
        }`}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{project.icon}</span>
            <div>
              <div className="flex items-center gap-2 mb-1">
                {project.featured && (
                  <span className={`px-2 py-0.5 rounded-full text-xs font-display tracking-widest ${
                    project.color === 'violet'
                      ? 'bg-violet-900/50 text-violet-300 border border-violet-500/30'
                      : 'bg-cyan-900/50 text-cyan-300 border border-cyan-500/30'
                  }`}>
                    FEATURED
                  </span>
                )}
              </div>
              <h3 className="text-light font-semibold text-lg">{project.title}</h3>
            </div>
          </div>
          <span className="font-display text-xs text-muted">{project.year}</span>
        </div>

        <p className={`font-display text-xs tracking-widest mb-3 ${
          project.color === 'violet' ? 'text-violet-400' : 'text-cyan-400'
        }`}>
          {project.subtitle}
        </p>

        <p className="text-light/60 text-sm leading-relaxed mb-5">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.stack.map((s) => (
            <span
              key={s}
              className={`px-2 py-1 rounded text-xs font-display border ${
                project.color === 'violet'
                  ? 'bg-violet-900/20 border-violet-500/20 text-violet-300'
                  : 'bg-cyan-900/20 border-cyan-500/20 text-cyan-300'
              }`}
            >
              {s}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 text-muted group-hover:text-light transition-colors">
          <span className="font-display text-xs tracking-widest">VIEW PROJECT</span>
          <motion.span animate={{ x: hovered ? 4 : 0 }} transition={{ duration: 0.2 }}>→</motion.span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="orb w-96 h-96 bg-violet-600/10 top-20 right-0 animate-pulse2" />
      <div className="orb w-64 h-64 bg-cyan-500/10 bottom-20 left-0 animate-pulse2" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <p className="font-display text-xs tracking-widest text-violet-400 mb-3">04 — WORK</p>
          <h2 className="font-accent text-6xl md:text-7xl text-light">SELECTED</h2>
          <h2 className="font-accent text-6xl md:text-7xl gradient-text">PROJECTS</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
