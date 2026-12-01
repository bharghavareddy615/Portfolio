import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { FEATURED_PROJECTS } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';
import { TiltCard } from '../ui/TiltCard';

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          badge="Featured Projects"
          title="Selected Engineering Work"
          subtitle="Interactive 3D cards showcasing AI, software systems, optimization, and embedded hardware projects."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <TiltCard className="h-full p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-mono font-medium bg-emerald-500/12 text-emerald-700 dark:bg-cyan-400/12 dark:text-cyan-300 border border-emerald-500/20 dark:border-cyan-400/25">
                      <FolderGit2 className="h-3.5 w-3.5" />
                      {project.category}
                    </span>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="p-2 rounded-lg text-slate-600 hover:text-emerald-600 hover:bg-emerald-500/10 dark:text-slate-300 dark:hover:text-cyan-300 dark:hover:bg-cyan-400/10 transition-colors"
                      >
                        <GithubIcon className="h-4 w-4" />
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="p-2 rounded-lg text-slate-600 hover:text-emerald-600 hover:bg-emerald-500/10 dark:text-slate-300 dark:hover:text-cyan-300 dark:hover:bg-cyan-400/10 transition-colors"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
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
                      className="rounded-lg px-2.5 py-1 text-xs font-mono font-medium bg-slate-100/90 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/70"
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
