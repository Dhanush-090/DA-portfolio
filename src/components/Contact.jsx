import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaTwitter } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append('access_key', 'd452b5f9-7d65-4235-89c9-138fba3549a3');
    data.append('subject', 'New Portfolio Contact Message');
    data.append('from_name', formData.name);
    data.append('email', formData.email);
    data.append('message', formData.message);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });

        setTimeout(() => {
          setSubmitted(false);
        }, 4000);
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      alert('Unable to send message. Please try again.');
    }
  };

  const socials = [
    { icon: FaGithub, href: 'https://github.com/Dhanush-090', label: 'GitHub', color: '#e2e8f0' },
    { icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/dhanush-ananda-31452432b/', label: 'LinkedIn', color: '#0077b5' },
    { icon: FaTwitter, href: 'https://twitter.com/dhanupru7', label: 'Twitter/X', color: '#1da1f2' },
    { icon: Mail, href: 'mailto:dhanushananda745@gmail.com', label: 'Email', color: '#0ea5e9' },
  ];

  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/3 blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-[300px] h-[300px] rounded-full bg-secondary/3 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-mono text-sm mb-3 tracking-widest uppercase">
            — Let's Connect
          </p>
          <h2 className="section-title gradient-text">Get In Touch</h2>
          <p className="section-subtitle">
            Have a project idea, opportunity, or just want to say hello? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="md:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="form-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  className="form-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  required
                  rows={5}
                  className="form-input resize-none"
                />
              </div>
              <button
                type="submit"
                className="btn-primary w-full justify-center"
                disabled={submitted}
              >
                {submitted ? (
                  <>✓ Message Sent!</>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Contact Info & Socials */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="md:col-span-2 space-y-6"
          >
            {/* Info Card */}
            <div className="glass rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Mail size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="text-sm text-slate-300 font-medium">dhanushananda745@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <MapPin size={18} className="text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Location</p>
                  <p className="text-sm text-slate-300 font-medium">India</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="glass rounded-2xl p-6">
              <p className="text-sm font-semibold text-slate-400 mb-4">
                Connect with me
              </p>
              <div className="grid grid-cols-2 gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-3 rounded-xl hover:bg-white/5 transition-all duration-300 group no-underline"
                  >
                    <s.icon
                      size={18}
                      className="text-slate-500 group-hover:scale-110 transition-transform duration-300"
                      style={{ color: undefined }}
                    />
                    <span className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors font-medium">
                      {s.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="glass rounded-2xl p-6 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm font-semibold text-slate-300">
                  Available for opportunities
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Open to internships, collaborations, and freelance projects
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}



