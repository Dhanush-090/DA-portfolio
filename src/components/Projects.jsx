import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Brain, Globe, Wrench } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const categories = ['All', 'AI/ML', 'Web'];

const projects = [
  {
    title: 'Swiftcart',
    description:
      'A modern e-commerce platform delivering a smooth and interactive online shopping experience',
    tech: ['React', 'Tailwind CSS', 'JavaScript', 'APIs/JSON Data'],
    category: 'Web',
    github: 'https://github.com/Dhanush444455555/SwiftCart.git',
    demo: 'https://swiftcart-frontend-hazel.vercel.app/',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    iconColor: '#0ea5e9',
  },
  {
    title: 'Cloudshare',
    description:
      'A modern cloud-inspired file management platform focused on seamless file organization, accessibility, and intuitive user experience.',
    tech: ['React', 'Tailwind CSS', 'JavaScript', 'HTML/CSS'],
    category: 'Web',
    github: 'https://github.com/dhanushananda/cloudshare',
    demo: 'https://fancy-squirrel-e261a2.netlify.app/',
    gradient: 'from-purple-500/20 to-pink-500/20',
    iconColor: '#8b5cf6',
  },
  {
    title: 'AI Agriculture Assistant',
    description:
      'Precision agriculture platform leveraging computer vision and ML to detect crop diseases, predict yields, and optimize farming practices.',
    tech: ['Python', 'OpenCV', 'Scikit-learn', 'FastAPI'],
    category: 'AI/ML',
    github: 'https://github.com/dhanushananda',
    demo: '#',
    gradient: 'from-green-500/20 to-emerald-500/20',
    iconColor: '#10b981',
  },
  {
    title: 'Voice PDF Reader',
    description:
      'A Progressive Web App that enables users to upload PDFs, listen to content using text-to-speech, navigate with voice commands, auto-scroll pages, and manage documents through a personalized bookshelf.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB', 'PDF.js', 'PWA'],
    category: 'AI/Accessibility',
    github: 'https://github.com/Dhanush-090/Voice-pdf-reader.git',
    demo: 'https://voice-pdf-reader.onrender.com',
    gradient: 'from-rose-500/20 to-red-500/20',
    iconColor: '#ef4444',
  },
];

const getCategoryIcon = (cat) => {
  switch (cat) {
    case 'AI/ML': return Brain;
    case 'Web': return Globe;
    default: return Brain;
  }
};

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-primary/3 blur-[150px] pointer-events-none" />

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
            A selection of projects that showcase my passion for building intelligent, impactful solutions.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex justify-center gap-2 mb-12 flex-wrap"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer border-none ${activeFilter === cat
                ? 'bg-primary/15 text-primary border border-primary/30'
                : 'bg-white/3 text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              style={activeFilter === cat ? { border: '1px solid rgba(14,165,233,0.3)' } : {}}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => {
              const CategoryIcon = getCategoryIcon(project.category);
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
                        <CategoryIcon size={22} style={{ color: project.iconColor }} />
                      </div>
                      <span className="text-xs font-mono text-slate-500 px-3 py-1 rounded-full bg-white/5">
                        {project.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>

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
                        Code
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-all duration-300 no-underline"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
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
