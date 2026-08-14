import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Brain, Globe, Mic, Car, ShoppingCart, Cloud } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: 'Voice PDF Reader',
    description:
      'An accessibility-focused Progressive Web App that enables users to read PDFs hands-free using text-to-speech and voice commands. Includes auto-scroll, PDF navigation, authentication, bookshelf management, and dark/focus modes.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'PDF.js', 'PWA', 'Web Speech API'],
    github: 'https://github.com/Dhanush-090/Voice-pdf-reader.git',
    demo: 'https://voice-pdf-reader.onrender.com',
    gradient: 'from-yellow-500/20 to-amber-600/20',
    iconColor: '#f5c518',
    Icon: Mic,
    category: 'AI / Accessibility',
    achievement: null,
  },
  {
    title: 'Emergency Corridor Optimization',
    description:
      'A smart-city traffic optimization system combining classical machine learning and hybrid quantum machine learning for congestion prediction, dynamic route optimization using A*, and emergency vehicle corridor simulation using SUMO.',
    tech: ['Python', 'Scikit-learn', 'PennyLane', 'A* Algorithm', 'SUMO'],
    github: 'https://github.com/Dhanush-090',
    demo: null,
    gradient: 'from-amber-500/20 to-yellow-700/20',
    iconColor: '#d4a017',
    Icon: Car,
    category: 'AI/ML · Research',
    achievement: null,
  },
  {
    title: 'SwiftCart',
    description:
      'A smart retail application developed using React, Node.js, and MongoDB, focused on improving the retail shopping experience through a responsive, user-friendly web platform.',
    tech: ['React', 'Tailwind CSS', 'JavaScript', 'APIs/JSON Data'],
    github: 'https://github.com/Dhanush444455555/SwiftCart.git',
    demo: 'https://swiftcart-frontend-hazel.vercel.app/',
    gradient: 'from-yellow-400/20 to-amber-500/20',
    iconColor: '#fbbf24',
    Icon: ShoppingCart,
    category: 'Full Stack',
    achievement: '🏆 3rd Place — Inno-Hack',
  },
  {
    title: 'CloudShare',
    description:
      'A cloud-based file sharing platform enabling authenticated users to upload, store, and manage files using Firebase services. Features clean UI, secure authentication, and reliable cloud storage.',
    tech: ['React', 'Tailwind CSS', 'JavaScript', 'Firebase'],
    github: 'https://github.com/dhanushananda/cloudshare',
    demo: 'https://fancy-squirrel-e261a2.netlify.app/',
    gradient: 'from-yellow-600/20 to-amber-800/20',
    iconColor: '#c8910a',
    Icon: Cloud,
    category: 'Full Stack',
    achievement: null,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute bottom-0 left-0 w-64 h-64 md:w-[500px] md:h-[500px] rounded-full bg-primary/3 blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-mono text-sm mb-3 tracking-widest uppercase">
            — Portfolio
          </p>
          <h2 className="section-title gradient-text">Featured Projects</h2>
          <p className="section-subtitle">
            A selection of projects that showcase my interest in building practical, intelligent solutions.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {projects.map((project, i) => {
              const { Icon } = project;
              return (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="project-card group"
                >
                  {/* Card Top Gradient */}
                  <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />

                  <div className="p-6">
                    {/* Icon & Category */}
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                        style={{ background: `${project.iconColor}15` }}
                      >
                        <Icon size={22} style={{ color: project.iconColor }} />
                      </div>
                      <span className="text-xs font-mono text-slate-500 px-3 py-1 rounded-full bg-white/5">
                        {project.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>

                    {/* Achievement Badge */}
                    {project.achievement && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-3"
                        style={{ background: 'rgba(245,158,11,0.12)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.25)' }}>
                        {project.achievement}
                      </div>
                    )}

                    {/* Description */}
                    <p className="text-slate-400 text-sm leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 text-slate-400 border border-white/5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-slate-300 text-sm font-medium hover:bg-white/10 hover:text-white transition-all duration-300 no-underline"
                      >
                        <FaGithub size={16} />
                        GitHub
                      </a>
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-all duration-300 no-underline"
                        >
                          <ExternalLink size={16} />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
