import React from 'react';
import { motion } from 'framer-motion';
import { Car, ExternalLink, Lightbulb, Plane, ScanEye } from 'lucide-react';
import { FEATURED_PROJECTS } from '../../data/portfolioData';
import { GithubIcon } from '../ui/BrandIcons';
import { SectionHeading } from '../ui/SectionHeading';
import { TiltCard } from '../ui/TiltCard';

const ProjectVisualBanner: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'civicsense-ai':
      return (
        <div className="relative h-36 w-full rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50/70 to-sky-50 dark:from-cyan-950/50 dark:via-slate-900 dark:to-emerald-950/40 border border-white/80 dark:border-cyan-400/20 flex items-center justify-center">
          <svg viewBox="0 0 280 110" className="h-full w-full opacity-90" aria-hidden="true">
            <rect x="65" y="18" width="150" height="74" rx="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 4" className="text-emerald-500/60 dark:text-cyan-400/60" />
            <path d="M75 30 L75 20 L85 20 M205 30 L205 20 L195 20 M75 80 L75 90 L85 90 M205 80 L205 90 L195 90" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-emerald-600 dark:text-cyan-400" />
          </svg>
          <div className="absolute flex items-center gap-2.5 rounded-2xl px-4 py-2.5 glass-panel">
            <ScanEye className="h-5 w-5 text-emerald-600 dark:text-cyan-400" />
            <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-100">
              YOLO Detection
            </span>
          </div>
        </div>
      );
    case 'nexflight':
      return (
        <div className="relative h-36 w-full rounded-2xl overflow-hidden bg-gradient-to-br from-sky-50 via-indigo-50/60 to-emerald-50/70 dark:from-indigo-950/50 dark:via-slate-900 dark:to-cyan-950/40 border border-white/80 dark:border-cyan-400/20 flex items-center justify-center">
          <svg viewBox="0 0 280 110" className="h-full w-full opacity-90" aria-hidden="true">
            <path d="M35 82 Q140 12 245 78" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" className="text-sky-500/70 dark:text-violet-400/70" />
            <circle cx="35" cy="82" r="5" className="fill-emerald-500 dark:fill-cyan-400" />
            <circle cx="245" cy="78" r="5" className="fill-sky-600 dark:fill-violet-400" />
          </svg>
          <div className="absolute flex items-center gap-2.5 rounded-2xl px-4 py-2.5 glass-panel">
            <Plane className="h-5 w-5 text-sky-600 dark:text-violet-400" />
            <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-100">
              Flight Routing &amp; SQLite
            </span>
          </div>
        </div>
      );
    case 'ev-charging-intelligence':
      return (
        <div className="relative h-36 w-full rounded-2xl overflow-hidden bg-gradient-to-br from-teal-50 via-emerald-50/70 to-cyan-50 dark:from-emerald-950/40 dark:via-slate-900 dark:to-cyan-950/50 border border-white/80 dark:border-cyan-400/20 flex items-center justify-center">
          <svg viewBox="0 0 280 110" className="h-full w-full opacity-90" aria-hidden="true">
            <path d="M10 75 Q55 30 95 62 T180 48 T270 58" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-emerald-500/70 dark:text-cyan-400/70" />
            <path d="M10 86 Q65 48 115 72 T205 60 T270 70" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-sky-500/50 dark:text-violet-400/50" />
          </svg>
          <div className="absolute flex items-center gap-2.5 rounded-2xl px-4 py-2.5 glass-panel">
            <Car className="h-5 w-5 text-emerald-600 dark:text-cyan-400" />
            <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-100">
              Demand Forecasting
            </span>
          </div>
        </div>
      );
    default:
      return (
        <div className="relative h-36 w-full rounded-2xl overflow-hidden bg-gradient-to-br from-amber-50/80 via-emerald-50/60 to-sky-50 dark:from-violet-950/40 dark:via-slate-900 dark:to-amber-950/30 border border-white/80 dark:border-cyan-400/20 flex items-center justify-center">
          <svg viewBox="0 0 280 110" className="h-full w-full opacity-90" aria-hidden="true">
            <polygon points="140,22 75,98 205,98" className="fill-amber-400/18 dark:fill-cyan-400/12" />
            <circle cx="140" cy="24" r="7" className="fill-amber-500/75 dark:fill-cyan-300/80" />
          </svg>
          <div className="absolute flex items-center gap-2.5 rounded-2xl px-4 py-2.5 glass-panel">
            <Lightbulb className="h-5 w-5 text-amber-600 dark:text-cyan-300" />
            <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-100">
              Arduino Uno R3
            </span>
          </div>
        </div>
      );
  }
};

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          badge="Featured Projects"
          title="Selected Engineering Work"
          subtitle="Interactive 3D cards highlighting practical AI, software architecture, optimization, and embedded systems."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <TiltCard className="h-full p-6 sm:p-7 rounded-3xl flex flex-col justify-between">
                <div>
                  <ProjectVisualBanner id={project.id} />

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="rounded-full px-3 py-1 text-xs font-mono font-medium neu-surface text-emerald-700 dark:text-cyan-300">
                      {project.category}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="p-2 rounded-xl neu-surface text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-cyan-300 transition-colors"
                      >
                        <GithubIcon className="h-4 w-4" />
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="p-2 rounded-xl neu-surface text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-cyan-300 transition-colors"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-700/60 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="neu-surface rounded-xl px-3 py-1 text-xs font-mono font-medium text-slate-700 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
