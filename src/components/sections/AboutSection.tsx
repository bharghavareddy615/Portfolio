import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { DeveloperAvatar } from '../ui/DeveloperAvatar';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeading } from '../ui/SectionHeading';

const HIGHLIGHTS = [
  {
    icon: BrainCircuit,
    title: 'AI Engineering',
    description: 'Applying machine learning and computer vision models like YOLO to real-world problems.',
  },
  {
    icon: Code2,
    title: 'Software Engineering',
    description: 'Designing structured applications with Python, Java, SQL, and Data Structures & Algorithms.',
  },
  {
    icon: Cpu,
    title: 'Embedded & Systems',
    description: 'Bridging software logic with physical hardware using Arduino Uno R3 and networking fundamentals.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          badge="About Me"
          title="Engineering Intelligent & Reliable Systems"
          subtitle="Combining academic rigor with practical AI, software, and hardware engineering."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <GlassCard className="h-full p-7 sm:p-8 rounded-3xl flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <DeveloperAvatar className="h-20 w-20" />
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {PERSONAL_INFO.shortName}
                    </h3>
                    <p className="text-sm text-emerald-600 dark:text-cyan-400 font-medium">
                      B.Tech • {PERSONAL_INFO.university}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>

                <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {PERSONAL_INFO.bio}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/70 dark:border-slate-700/60 grid grid-cols-3 gap-4">
                <div className="neu-surface rounded-2xl p-3.5">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Degree
                  </p>
                  <p className="mt-1 font-display font-bold text-slate-900 dark:text-white">
                    B.Tech
                  </p>
                </div>
                <div className="neu-surface rounded-2xl p-3.5">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    CGPA
                  </p>
                  <p className="mt-1 font-mono font-bold text-emerald-600 dark:text-cyan-400">
                    {PERSONAL_INFO.cgpa}
                  </p>
                </div>
                <div className="neu-surface rounded-2xl p-3.5">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Focus
                  </p>
                  <p className="mt-1 font-display font-bold text-slate-900 dark:text-white">
                    AI &amp; SWE
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <GlassCard className="p-5 rounded-2xl flex items-start gap-4 hover:-translate-y-1">
                    <div className="neu-surface flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-emerald-600 dark:text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
