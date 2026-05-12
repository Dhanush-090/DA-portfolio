import { motion } from 'framer-motion';
import { Award, Code2, GraduationCap, GitBranch, Trophy, Medal, Star, Zap } from 'lucide-react';

/* ───── Left Column: Experience ───── */
const experiences = [
  {
    title: 'Open Source Contributor',
    org: "GSSoC'26 — GirlScript Summer of Code",
    description:
      'Contributing to impactful open-source projects, collaborating with a global developer community, and improving codebases through meaningful pull requests.',
    icon: GitBranch,
    color: '#0ea5e9',
    period: '2026',
  },
  {
    title: 'Hackathon Participant',
    org: 'Multiple National & Regional Hackathons',
    description:
      'Building innovative solutions under pressure, pitching ideas to judges, and collaborating with teams to create functional prototypes within tight deadlines.',
    icon: Code2,
    color: '#8b5cf6',
    period: '2025 – Present',
  },
  {
    title: 'Python for Data Science Certification',
    org: 'Professional Certification',
    description:
      'Completed comprehensive coursework covering Python programming, data manipulation, statistical analysis, and machine learning fundamentals.',
    icon: GraduationCap,
    color: '#06b6d4',
    period: '2025',
  },
  {
    title: 'Active GitHub Learner',
    org: 'Self-Driven Development',
    description:
      'Consistently building and shipping projects on GitHub, learning new technologies, and maintaining a strong contribution streak through daily coding practice.',
    icon: Award,
    color: '#f59e0b',
    period: 'Ongoing',
  },
];

/* ───── Right Column: Achievements ───── */
const achievements = [
  {
    title: '3rd Place — Inno-Hack',
    org: 'Sri Siddhartha Institute of Technology, Tumkur',
    description:
      'Secured 3rd place in Inno-Hack, a 24-hour national level hackathon, for building SwiftCart — a modern e-commerce platform with seamless shopping experience.',
    icon: Trophy,
    color: '#f59e0b',
    period: '2025',
  },
  {
    title: 'Top 10 Finalist — CodeStorm',
    org: 'State-Level Coding Competition',
    description:
      'Competed against 200+ teams and secured a top-10 finish by solving complex algorithmic challenges and building a real-time AI-based solution within 6 hours.',
    icon: Medal,
    color: '#8b5cf6',
    period: '2025',
  },
  {
    title: 'Best Innovation Award',
    org: 'College Tech Fest — TechVista',
    description:
      'Won the Best Innovation award for presenting an AI-powered rural health assistant that leverages NLP to provide accessible healthcare guidance.',
    icon: Star,
    color: '#0ea5e9',
    period: '2024',
  },
  {
    title: '5-Star Python Badge',
    org: 'HackerRank',
    description:
      'Achieved a 5-star rating in Python on HackerRank by solving 100+ challenges spanning data structures, algorithms, and problem-solving fundamentals.',
    icon: Zap,
    color: '#06b6d4',
    period: '2024',
  },
];

/* ───── Timeline Column Component ───── */
function TimelineColumn({ items, side }) {
  return (
    <div className="relative">
      {/* Vertical Line */}
      <div className="absolute left-[15px] top-2 bottom-2 w-[2px] timeline-line opacity-30" />

      {items.map((item, i) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, x: side === 'left' ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: i * 0.15, duration: 0.5 }}
          className="relative flex items-start gap-5 mb-10 last:mb-0"
        >
          {/* Timeline Dot */}
          <div className="relative z-10 flex-shrink-0">
            <div
              className="w-[32px] h-[32px] rounded-full border-[3px] border-dark-900 flex items-center justify-center shadow-lg"
              style={{ background: `${item.color}25`, borderColor: item.color }}
            >
              <item.icon size={14} style={{ color: item.color }} />
            </div>
          </div>

          {/* Content Card */}
          <div className="flex-1 min-w-0">
            <div className="glass rounded-xl p-5 hover-glow transition-all duration-300 hover:translate-y-[-2px]">
              {/* Period Badge */}
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-xs font-mono px-3 py-1 rounded-full"
                  style={{ background: `${item.color}12`, color: item.color }}
                >
                  {item.period}
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-100 mb-1 leading-snug">
                {item.title}
              </h3>
              <p className="text-xs text-primary font-medium mb-2">
                {item.org}
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ───── Main Component ───── */
export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-secondary/3 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full bg-primary/3 blur-[120px] pointer-events-none" />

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
            — Journey
          </p>
          <h2 className="section-title gradient-text">Experience & Achievements</h2>
          <p className="section-subtitle">
            Milestones, certifications, and experiences that have shaped my journey as a developer.
          </p>
        </motion.div>

        {/* Two-Column Layout */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-14">
          {/* Left: Experience */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Code2 size={20} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-100">Experience</h3>
              <div className="flex-1 h-px bg-gradient-to-r from-primary/30 to-transparent ml-2" />
            </motion.div>
            <TimelineColumn items={experiences} side="left" />
          </div>

          {/* Right: Achievements */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <Trophy size={20} className="text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-slate-100">Achievements</h3>
              <div className="flex-1 h-px bg-gradient-to-r from-secondary/30 to-transparent ml-2" />
            </motion.div>
            <TimelineColumn items={achievements} side="right" />
          </div>
        </div>
      </div>
    </section>
  );
}
