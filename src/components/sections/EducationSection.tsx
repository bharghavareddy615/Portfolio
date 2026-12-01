import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeading } from '../ui/SectionHeading';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          badge="Education"
          title="Academic Foundation"
          subtitle="Building strong computer science and AI fundamentals."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard className="p-7 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:bg-cyan-400/15 dark:text-cyan-300 border border-emerald-500/25 dark:border-cyan-400/30">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    {PERSONAL_INFO.university}
                  </h3>
                  <p className="mt-1 text-base font-medium text-slate-700 dark:text-slate-300">
                    Bachelor of Technology (B.Tech)
                  </p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Focus: {PERSONAL_INFO.careerFocus}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-start md:self-center rounded-2xl px-5 py-3 bg-emerald-500/10 border border-emerald-500/25 dark:bg-cyan-400/10 dark:border-cyan-400/30">
                <Award className="h-5 w-5 text-emerald-600 dark:text-cyan-300" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Current CGPA
                  </p>
                  <p className="text-xl font-mono font-bold text-emerald-700 dark:text-cyan-300">
                    {PERSONAL_INFO.cgpa}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200/70 dark:border-slate-700/60 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">
                <BookOpen className="h-3.5 w-3.5" /> Key Areas:
              </span>
              {[
                'Data Structures & Algorithms',
                'Machine Learning',
                'Computer Networks',
                'Database Management (SQL)',
                'Object-Oriented Programming',
              ].map((course) => (
                <span
                  key={course}
                  className="rounded-lg px-3 py-1 text-xs font-medium bg-slate-100/90 text-slate-700 dark:bg-slate-800/80 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/70"
                >
                  {course}
                </span>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};
