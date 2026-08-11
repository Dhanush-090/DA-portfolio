import { motion } from 'framer-motion';
import { Brain, Users, Lightbulb, Rocket } from 'lucide-react';

const highlights = [
  {
    icon: Brain,
    label: 'Problem Solver',
    sub: 'DSA • Algorithms • Analytical Thinking',
    color: '#0ea5e9',
  },
  {
    icon: Users,
    label: 'Team Leader',
    sub: 'Collaboration • Communication • Project Coordination',
    color: '#8b5cf6',
  },
  {
    icon: Lightbulb,
    label: 'Research & Innovation',
    sub: 'AI/ML • Quantum ML • Smart City Solutions',
    color: '#06b6d4',
  },
  {
    icon: Rocket,
    label: 'Hackathon Builder',
    sub: 'Rapid Prototyping • Teamwork • Problem Solving',
    color: '#f59e0b',
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-mono text-sm mb-3 tracking-widest uppercase">
            — About Me
          </p>
          <h2 className="section-title gradient-text">Who I Am</h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 items-start">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-3 space-y-6"
          >
            <div className="glass rounded-2xl p-8">
              <p className="text-slate-300 leading-relaxed text-lg mb-4">
                I'm a{' '}
                <span className="text-primary font-semibold">
                  Computer Science student
                </span>{' '}
                with a genuine interest in{' '}
                <span className="text-secondary font-semibold">
                  AI/ML and software development
                </span>
                . I like figuring out how things work by building them — whether
                that's a machine learning model, a web application, or a
                quick prototype for a hackathon.
              </p>
              <p className="text-slate-400 leading-relaxed">
                My experience spans{' '}
                <span className="text-accent">
                  open-source contributions, hackathons, and side projects
                </span>{' '}
                that explore practical applications of AI and full-stack
                development. I'm particularly drawn to problems where software
                can make everyday tasks easier or more accessible.
              </p>
            </div>

            <div className="glass rounded-2xl p-8">
              <p className="text-slate-400 leading-relaxed">
                Outside of coursework, I spend time exploring{' '}
                <span className="text-primary font-medium">
                  AI/ML research
                </span>
                , working through data structures and algorithms, and
                contributing to open-source projects through{' '}
                <span className="text-secondary font-medium">GSSoC</span>.
                I enjoy working in teams and learning from the process of
                shipping real projects — even when things don't go perfectly
                the first time.
              </p>
            </div>
          </motion.div>

          {/* Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-2 grid grid-cols-2 gap-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
                className="glass rounded-2xl p-6 text-center hover-glow cursor-default group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${item.color}15` }}
                >
                  <item.icon size={24} style={{ color: item.color }} />
                </div>
                <p className="text-sm font-semibold text-slate-300 mb-1">
                  {item.label}
                </p>
                <p className="text-xs text-slate-500 leading-snug">{item.sub}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
