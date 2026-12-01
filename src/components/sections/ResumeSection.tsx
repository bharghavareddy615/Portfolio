import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { MagneticButton } from '../ui/MagneticButton';
import { SectionHeading } from '../ui/SectionHeading';

export const ResumeSection: React.FC = () => {
  return (
    <section id="resume" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          badge="Resume"
          title="Curriculum Vitae"
          subtitle="View or download my latest resume."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard className="p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:bg-cyan-400/15 dark:text-cyan-300 border border-emerald-500/25 dark:border-cyan-400/30">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {PERSONAL_INFO.name} — Resume
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  B.Tech • Amrita Vishwa Vidyapeetham • CGPA {PERSONAL_INFO.cgpa} • AI &amp; Software Engineering
                </p>
              </div>
            </div>

            <MagneticButton
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 dark:bg-gradient-to-r dark:from-cyan-500 dark:to-violet-600 shadow-md"
            >
              <ExternalLink className="h-4 w-4" />
              <span>View Resume</span>
            </MagneticButton>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};
