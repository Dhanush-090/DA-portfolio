import { motion } from 'framer-motion';
import {
  SiPython, SiCplusplus,
  SiNumpy, SiPandas, SiScikitlearn, SiC,
  SiReact, SiNodedotjs, SiExpress, SiTailwindcss,
  SiMongodb, SiFirebase,
  SiGit, SiGithub, SiDocker, SiVite, SiJupyter,
  SiJavascript,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { Brain, BarChart3, Globe, Wrench, Code2 } from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: Code2,
    color: '#f5c518',
    skills: [
      { name: 'Python', icon: SiPython },
      { name: 'Java', icon: FaJava },
      { name: 'C++', icon: SiCplusplus },
      { name: 'C', icon: SiC },
      { name: 'JavaScript', icon: SiJavascript },
    ],
  },
  {
    title: 'AI / ML',
    icon: Brain,
    color: '#d4a017',
    skills: [
      { name: 'Scikit-learn', icon: SiScikitlearn },
      { name: 'Pandas', icon: SiPandas },
      { name: 'NumPy', icon: SiNumpy },
      { name: 'Matplotlib', icon: BarChart3 },
    ],
  },
  {
    title: 'Web Development',
    icon: Globe,
    color: '#fbbf24',
    skills: [
      { name: 'React', icon: SiReact },
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express', icon: SiExpress },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    title: 'Databases & Cloud',
    icon: BarChart3,
    color: '#e6a800',
    skills: [
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Firebase', icon: SiFirebase },
    ],
  },
  {
    title: 'Tools',
    icon: Wrench,
    color: '#c8910a',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Docker', icon: SiDocker },
      { name: 'Vite', icon: SiVite },
      { name: 'Jupyter', icon: SiJupyter },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-64 h-64 md:w-[400px] md:h-[400px] rounded-full bg-secondary/3 blur-[150px] pointer-events-none" />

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
            — Tech Stack
          </p>
          <h2 className="section-title gradient-text">Skills &amp; Technologies</h2>
          <p className="section-subtitle">
            A constantly evolving toolkit spanning AI/ML, full-stack development, and beyond.
          </p>
        </motion.div>

        {/* Skill Categories — 2-col on sm+, 3-col on lg for 5 cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: catIdx * 0.12, duration: 0.5 }}
              className="skill-card group"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${category.color}15` }}
                >
                  <category.icon size={20} style={{ color: category.color }} />
                </div>
                <h3 className="text-lg font-bold text-slate-200">
                  {category.title}
                </h3>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 gap-3">
                {category.skills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIdx * 0.1 + i * 0.05, duration: 0.3 }}
                    className="flex items-center gap-2.5 p-2.5 rounded-lg hover:bg-white/5 transition-all duration-300 group/skill"
                  >
                    <skill.icon
                      size={18}
                      className="text-slate-500 group-hover/skill:text-slate-300 transition-colors"
                      style={{ minWidth: 18 }}
                    />
                    <span className="text-sm text-slate-400 group-hover/skill:text-slate-200 transition-colors font-medium">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
