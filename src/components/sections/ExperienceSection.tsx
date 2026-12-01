import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Sparkles } from 'lucide-react';
import { EXPERIENCE_PLACEHOLDERS } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeading } from '../ui/SectionHeading';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          badge="Experience & Achievements"
          title="Milestones & Journey"
          subtitle="Structured placeholders ready for verified internships, research, and achievements."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIENCE_PLACEHOLDERS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <GlassCard className="h-full border-dashed">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:bg-cyan-400/12 dark:text-cyan-300">
                    {idx === 0 ? <Briefcase className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
                  </div>
                  <span className="rounded-full px-2.5 py-0.5 text-[11px] font-mono bg-amber-500/12 text-amber-700 dark:bg-violet-500/15 dark:text-violet-300 border border-amber-500/25 dark:border-violet-400/25">
                    Editable Placeholder
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-emerald-600 dark:text-cyan-400">
                  {item.organization} • {item.period}
                </p>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
