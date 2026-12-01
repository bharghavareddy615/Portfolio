import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { MagneticButton } from '../ui/MagneticButton';
import { SectionHeading } from '../ui/SectionHeading';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          badge="Contact"
          title="Get In Touch"
          subtitle="Open to AI Engineering and Software Engineering opportunities, collaborations, and internships."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Social & Direct Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            <GlassCard className="h-full flex flex-col justify-between">
              <div className="space-y-5">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Connect with me
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Feel free to reach out via GitHub or update the email and LinkedIn placeholders
                  in <code className="font-mono text-xs">src/data/portfolioData.ts</code>.
                </p>

                <div className="space-y-3 pt-2">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/60 hover:border-emerald-500 dark:hover:border-cyan-400 transition-colors"
                  >
                    <GithubIcon className="h-5 w-5 text-emerald-600 dark:text-cyan-400" />
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">GitHub</p>
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                        github.com/bharghavareddy615
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/60 hover:border-emerald-500 dark:hover:border-cyan-400 transition-colors"
                  >
                    <Mail className="h-5 w-5 text-emerald-600 dark:text-cyan-400" />
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Email (Placeholder)</p>
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                        {PERSONAL_INFO.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/60 hover:border-emerald-500 dark:hover:border-cyan-400 transition-colors"
                  >
                    <LinkedinIcon className="h-5 w-5 text-emerald-600 dark:text-cyan-400" />
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">LinkedIn (Placeholder)</p>
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                        Update LinkedIn Profile URL
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <GlassCard>
              {submitted ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="h-12 w-12 mx-auto text-emerald-500 dark:text-cyan-400" />
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Message Ready (Demo Form)
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                    Thank you for reaching out! Connect this form to Formspree, EmailJS, or a
                    serverless endpoint for live email delivery.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 text-sm font-medium text-emerald-600 dark:text-cyan-400 hover:underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Recruiter / Collaborator"
                        className="w-full rounded-xl px-4 py-2.5 text-sm bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:focus:ring-cyan-400"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl px-4 py-2.5 text-sm bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:focus:ring-cyan-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Let's discuss AI Engineering or Software Engineering opportunities..."
                      className="w-full rounded-xl px-4 py-2.5 text-sm bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:focus:ring-cyan-400 resize-none"
                    />
                  </div>
                  <MagneticButton
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 dark:bg-gradient-to-r dark:from-cyan-500 dark:to-violet-600 shadow-md"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </MagneticButton>
                </form>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
