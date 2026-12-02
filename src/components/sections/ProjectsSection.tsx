import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FileText } from 'lucide-react';
import { FEATURED_PROJECTS } from '../../data/portfolioData';
import { GithubIcon } from '../ui/BrandIcons';
import { SectionHeading } from '../ui/SectionHeading';
import { TiltCard } from '../ui/TiltCard';

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          badge="Featured Projects"
          title="Selected Engineering Work"
          subtitle="Click any project card to explore its repository on GitHub. Cover visuals are conceptual representations."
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
              <TiltCard className="h-full rounded-3xl transition-all duration-300 hover:border-emerald-400/60 dark:hover:border-cyan-400/55">
                <div
                  role="link"
                  tabIndex={0}
                  onClick={() => window.open(project.githubUrl, '_blank', 'noopener,noreferrer')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
                    }
                  }}
                  aria-label={`Open ${project.title} on GitHub`}
                  className="group flex h-full cursor-pointer flex-col justify-between p-5 sm:p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:focus-visible:ring-cyan-400 rounded-3xl"
                >
                  <div>
                    {/* Consistent 16:9 Cover Image with Smooth Zoom */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/80 dark:border-cyan-400/20 bg-slate-100 dark:bg-slate-900 shadow-sm">
                      <img
                        src={project.coverImage}
                        alt={
                          project.isConceptualCover
                            ? `${project.title} conceptual cover`
                            : `${project.title} hardware prototype`
                        }
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-80 dark:from-slate-950/55"
                      />
                      {project.isConceptualCover && (
                        <span className="absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-mono font-medium bg-white/85 text-slate-800 backdrop-blur-md border border-white/90 dark:bg-slate-950/75 dark:text-slate-200 dark:border-cyan-400/30">
                          Conceptual Cover
                        </span>
                      )}
                    </div>

                    {/* Category & Repo Indicator */}
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <span className="rounded-full px-3 py-1 text-xs font-mono font-medium neu-surface text-emerald-700 dark:text-cyan-300">
                        {project.category}
                      </span>
                      {!project.hasDirectRepo && (
                        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          GitHub Profile
                        </span>
                      )}
                    </div>

                    {/* Title & Description */}
                    <h3 className="mt-3.5 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack & Visible View on GitHub CTA */}
                  <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-700/60 space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="neu-surface rounded-xl px-3 py-1 text-xs font-mono font-medium text-slate-700 dark:text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 dark:bg-gradient-to-r dark:from-cyan-500 dark:to-violet-600 shadow-sm transition-all"
                      >
                        <GithubIcon className="h-4 w-4" />
                        <span>View on GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>

                      {project.presentationUrl && (
                        <a
                          href={project.presentationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="neu-surface inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-emerald-700 dark:text-slate-200 dark:hover:text-cyan-300 transition-all"
                        >
                          <FileText className="h-4 w-4" />
                          <span>View Presentation</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
