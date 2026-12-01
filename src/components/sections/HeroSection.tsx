import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileText, GraduationCap } from 'lucide-react';
import { ALL_SKILLS, FEATURED_PROJECTS, PERSONAL_INFO } from '../../data/portfolioData';
import { HeroCanvas } from '../3d/HeroCanvas';
import { GithubIcon } from '../ui/BrandIcons';
import { MagneticButton } from '../ui/MagneticButton';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Swiss Editorial Intro (5 Columns) */}
        <div className="lg:col-span-5 space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold neu-surface text-emerald-700 dark:text-cyan-300">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Amrita Vishwa Vidyapeetham</span>
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
          >
            <h1 className="text-[30px] sm:text-5xl xl:text-[54px] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              {PERSONAL_INFO.name}
            </h1>
            <p className="mt-4 text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-200">
              Aspiring{' '}
              <span className="text-emerald-600 dark:text-cyan-400 font-semibold">
                AI Engineer
              </span>{' '}
              &amp;{' '}
              <span className="text-sky-600 dark:text-violet-400 font-semibold">
                Software Engineer
              </span>
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg"
          >
            B.Tech student crafting intelligent systems across computer vision, machine learning,
            algorithms, and software development with a focus on clarity and engineering rigor.
          </motion.p>

          {/* Claymorphic & Frosted Glass CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              href="#projects"
              className="clay-btn px-6 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 dark:bg-gradient-to-r dark:from-cyan-500 dark:to-violet-600"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 text-sm font-semibold glass-panel text-slate-800 dark:text-slate-100"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </MagneticButton>

            <MagneticButton
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 text-sm font-semibold glass-panel text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-cyan-300"
            >
              <FileText className="h-4 w-4" />
              <span>Resume</span>
            </MagneticButton>
          </motion.div>

          {/* Subtle Neumorphic Quick Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-2 max-w-md"
          >
            <div className="neu-surface rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3">
              <p className="text-lg sm:text-2xl font-mono font-bold text-emerald-600 dark:text-cyan-400">
                {PERSONAL_INFO.cgpa}
              </p>
              <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-slate-400">
                B.Tech CGPA
              </p>
            </div>
            <div className="neu-surface rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3">
              <p className="text-lg sm:text-2xl font-mono font-bold text-slate-900 dark:text-white">
                {FEATURED_PROJECTS.length}
              </p>
              <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Projects
              </p>
            </div>
            <div className="neu-surface rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3">
              <p className="text-lg sm:text-2xl font-mono font-bold text-slate-900 dark:text-white">
                {ALL_SKILLS.length}
              </p>
              <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Core Skills
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right: Larger Interactive 3D Stage (7 Columns) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <div className="glass-panel rounded-[2rem] p-1.5 sm:p-3">
            <HeroCanvas className="h-[300px] sm:h-[440px] lg:h-[520px]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
