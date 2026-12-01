import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';
import { CERTIFICATION_PLACEHOLDERS } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeading } from '../ui/SectionHeading';

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          badge="Certifications"
          title="Credentials & Learning"
          subtitle="Editable placeholders for verified technical certifications and coursework."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATION_PLACEHOLDERS.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <GlassCard className="h-full border-dashed">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/12 text-blue-600 dark:bg-violet-500/15 dark:text-violet-300">
                    <BadgeCheck className="h-5 w-5" />
                  </div>
                  <span className="rounded-full px-2.5 py-0.5 text-[11px] font-mono bg-amber-500/12 text-amber-700 dark:bg-violet-500/15 dark:text-violet-300 border border-amber-500/25 dark:border-violet-400/25">
                    Editable Placeholder
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                  {cert.organization} • {cert.period}
                </p>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400">
                  {cert.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
