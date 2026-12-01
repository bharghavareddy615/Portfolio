import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Network } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { DeveloperAvatar } from '../ui/DeveloperAvatar';
import { SectionHeading } from '../ui/SectionHeading';
import { TiltCard } from '../ui/TiltCard';

const HIGHLIGHTS = [
  {
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    description:
      'Applying machine learning and computer vision models like YOLO to build intelligent, real-world applications.',
  },
  {
    icon: Code2,
    title: 'Software Engineering',
    description:
      'Designing structured applications with Python, Java, SQL, and Data Structures & Algorithms.',
  },
  {
    icon: Network,
    title: 'Computer Networks',
    description:
      'Understanding networking fundamentals, routing, switching, and core network protocols for reliable systems.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          badge="About Me"
          title="Engineering Intelligent & Reliable Systems"
          subtitle="Combining AI, Data Science, and software fundamentals with practical engineering."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <TiltCard className="h-full p-7 sm:p-8 rounded-3xl flex flex-col justify-between hover:border-emerald-400/50 dark:hover:border-cyan-400/45 transition-colors">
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

              <div className="mt-8 pt-6 border-t border-slate-200/70 dark:border-slate-700/60 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="neu-surface rounded-2xl p-4">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Degree
                  </p>
                  <p className="mt-1 font-display font-bold text-slate-900 dark:text-white">
                    B.Tech • Artificial Intelligence and Data Science
                  </p>
                </div>
                <div className="neu-surface rounded-2xl p-4">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Focus
                  </p>
                  <p className="mt-1 font-display font-bold text-emerald-600 dark:text-cyan-400">
                    AI, ML &amp; SDE
                  </p>
                </div>
              </div>
            </TiltCard>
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
                  <TiltCard className="group p-5 rounded-2xl flex items-start gap-4 hover:-translate-y-1 hover:border-emerald-400/55 dark:hover:border-cyan-400/50 transition-all duration-300">
                    <div className="neu-surface flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-emerald-600 dark:text-cyan-300 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-cyan-300 transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
