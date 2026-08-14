import { motion } from 'framer-motion';
import { GraduationCap, Users, Award } from 'lucide-react';

export default function EducationLeadership() {
  return (
    <section id="education-leadership" className="section-padding relative">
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
            — Background
          </p>
          <h2 className="section-title gradient-text">Education &amp; Leadership</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Card 1: Education */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass rounded-2xl p-8 hover-glow transition-all duration-300 group"
          >
            <div className="flex items-center gap-4 mb-6">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                style={{ background: '#f5c51815' }}
              >
                <GraduationCap size={24} className="text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-slate-100">Education</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-bold text-slate-200">Siddaganga Institute of Technology (SIT)</h4>
                <p className="text-primary font-medium mt-1">Bachelor of Engineering (B.E.)</p>
                <p className="text-slate-400 mt-1">Artificial Intelligence &amp; Machine Learning (AIML)</p>
              </div>
              <div className="pt-4 border-t border-white/5">
                <span 
                  className="text-sm font-mono px-3 py-1 rounded-full"
                  style={{ background: '#d4a01715', color: '#d4a017' }}
                >
                  CGPA: 9.38 / 10
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Leadership & Community */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass rounded-2xl p-8 hover-glow transition-all duration-300 group"
          >
            <div className="flex items-center gap-4 mb-6">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                style={{ background: '#d4a01715' }}
              >
                <Users size={24} className="text-secondary" />
              </div>
              <h3 className="text-2xl font-bold text-slate-100">Leadership &amp; Community</h3>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#f5c51815' }}>
                    <Award size={16} className="text-primary" />
                  </div>
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-200">HackWithIndia Community Ambassador</h4>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#f5c51815' }}>
                    <Award size={16} className="text-primary" />
                  </div>
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-200">GSSoC'26 Open Source Contributor</h4>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
