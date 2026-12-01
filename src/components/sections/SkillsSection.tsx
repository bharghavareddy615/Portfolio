import React from 'react';
import { motion } from 'framer-motion';
import { Code, Cpu, Layers } from 'lucide-react';
import { SKILL_GROUPS } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeading } from '../ui/SectionHeading';

const GROUP_ICONS = [Code, Layers, Cpu];

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          badge="Technical Skills"
          title="Core Technologies & Tools"
          subtitle="Languages, machine learning, computer science fundamentals, and hardware tools."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[idx % GROUP_ICONS.length];
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <GlassCard className="h-full hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:bg-violet-500/15 dark:text-violet-300 border border-emerald-500/20 dark:border-violet-400/25">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white">
                      {group.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-xl px-3.5 py-2 text-sm font-medium bg-white/80 text-slate-800 border border-emerald-500/20 shadow-sm dark:bg-slate-900/70 dark:text-slate-100 dark:border-cyan-400/25 hover:border-emerald-500 dark:hover:border-cyan-400 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
