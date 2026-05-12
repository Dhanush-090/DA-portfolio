import { motion } from 'framer-motion';
import { GitCommit, Star, GitPullRequest, Flame } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const stats = [
  { label: 'Repositories', value: '30+', icon: FaGithub, color: '#0ea5e9' },
  { label: 'Contributions', value: '200+', icon: GitCommit, color: '#8b5cf6' },
  { label: 'Stars Earned', value: '10+', icon: Star, color: '#f59e0b' },
  { label: 'Pull Requests', value: '15+', icon: GitPullRequest, color: '#10b981' },
];

// Generate contribution graph data (simulated)
const generateContributions = () => {
  const weeks = 20;
  const days = 7;
  const data = [];
  for (let w = 0; w < weeks; w++) {
    const week = [];
    for (let d = 0; d < days; d++) {
      const rand = Math.random();
      let level = 0;
      if (rand > 0.3) level = 1;
      if (rand > 0.55) level = 2;
      if (rand > 0.75) level = 3;
      if (rand > 0.9) level = 4;
      week.push(level);
    }
    data.push(week);
  }
  return data;
};

const contributions = generateContributions();
const levelColors = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];

export default function GitHubStats() {
  return (
    <section className="section-padding relative">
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
            — Open Source
          </p>
          <h2 className="section-title gradient-text">GitHub Activity</h2>
          <p className="section-subtitle">
            Committed to consistent growth through daily coding and open-source contributions.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="glass rounded-2xl p-6 text-center hover-glow group"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${stat.color}15` }}
              >
                <stat.icon size={20} style={{ color: stat.color }} />
              </div>
              <p className="text-2xl font-black text-slate-100 mb-1">{stat.value}</p>
              <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Contribution Graph */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="glass rounded-2xl p-6 md:p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <Flame size={20} className="text-orange-400" />
            <h3 className="text-lg font-bold text-slate-200">Contribution Graph</h3>
          </div>

          {/* Graph */}
          <div className="overflow-x-auto pb-2">
            <div className="flex gap-[3px] min-w-fit mx-auto justify-center">
              {contributions.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {week.map((level, di) => (
                    <motion.div
                      key={`${wi}-${di}`}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: wi * 0.02 + di * 0.01,
                        duration: 0.2,
                      }}
                      className="w-[14px] h-[14px] rounded-[3px] transition-all duration-200 hover:ring-1 hover:ring-white/30"
                      style={{ background: levelColors[level] }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-end gap-2 mt-4">
            <span className="text-xs text-slate-500">Less</span>
            {levelColors.map((color, i) => (
              <div
                key={i}
                className="w-[12px] h-[12px] rounded-[2px]"
                style={{ background: color }}
              />
            ))}
            <span className="text-xs text-slate-500">More</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
