import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const topics = [
  'AI / Machine Learning',
  'Quantum Machine Learning',
  'Full-Stack Development',
  'Data Structures & Algorithms',
  'AI Research',
];

const colors = ['#f5c518', '#d4a017', '#fbbf24', '#e6a800', '#c8910a'];

export default function CurrentlyExploring() {
  return (
    <section className="py-12 relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-6 md:p-8"
        >
          <div className="flex items-center gap-2.5 mb-5">
            <Sparkles size={18} className="text-primary" />
            <span className="text-sm font-semibold text-slate-300 tracking-wide">
              Currently Exploring
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            {topics.map((topic, i) => (
              <motion.span
                key={topic}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.3 }}
                className="px-4 py-2 rounded-full text-sm font-medium border"
                style={{
                  background: `${colors[i % colors.length]}10`,
                  color: colors[i % colors.length],
                  borderColor: `${colors[i % colors.length]}30`,
                }}
              >
                {topic}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
