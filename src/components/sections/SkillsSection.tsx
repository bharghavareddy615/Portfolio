import React from 'react';
import { motion } from 'framer-motion';
import { Code, Cpu, Layers } from 'lucide-react';
import { SKILL_GROUPS } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeading } from '../ui/SectionHeading';
import { TechSkillLogo } from '../ui/TechSkillLogo';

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
                <GlassCard className="h-full rounded-3xl hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="neu-surface flex h-11 w-11 items-center justify-center rounded-2xl text-emerald-600 dark:text-cyan-300">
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
                        className="neu-surface inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium text-slate-800 dark:text-slate-100 hover:scale-[1.02] transition-transform"
                      >
                        <TechSkillLogo skill={skill} />
                        <span>{skill}</span>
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
