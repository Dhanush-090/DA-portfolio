import { motion } from 'framer-motion';
import { Code2, Brain, Lightbulb, Rocket } from 'lucide-react';

const highlights = [
  { icon: Brain, label: 'AI/ML Engineer', color: '#0ea5e9' },
  { icon: Code2, label: 'Full Stack Developer', color: '#8b5cf6' },
  { icon: Lightbulb, label: 'Problem Solver', color: '#06b6d4' },
  { icon: Rocket, label: 'Innovation Driven', color: '#f59e0b' },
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
                I'm a passionate <span className="text-primary font-semibold">AI/ML and Software Engineering</span> student
                driven by curiosity and a relentless desire to build technology that makes a real impact. I specialize in
                crafting intelligent solutions — from <span className="text-secondary font-semibold">machine learning models</span> to
                full-stack applications — that solve real-world problems.
              </p>
              <p className="text-slate-400 leading-relaxed">
                My journey spans hackathons, open-source contributions, and building scalable applications. I'm deeply
                interested in <span className="text-accent">artificial intelligence, data science, and startup innovation</span>.
                I believe in learning by doing — every project I undertake is a step toward creating impactful technology
                products that can reach and transform millions of lives.
              </p>
            </div>

            <div className="glass rounded-2xl p-8">
              <p className="text-slate-400 leading-relaxed">
                When I'm not coding, you'll find me exploring cutting-edge AI research papers, participating in hackathons,
                contributing to open-source projects, or ideating on the next big startup idea. I'm on a mission to bridge
                the gap between <span className="text-primary font-medium">advanced AI research</span> and
                <span className="text-secondary font-medium"> practical, user-facing products</span>.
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
                <p className="text-sm font-semibold text-slate-300">{item.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
