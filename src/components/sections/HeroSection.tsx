import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles, GraduationCap } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { HeroCanvas } from '../3d/HeroCanvas';
import { MagneticButton } from '../ui/MagneticButton';
import { useTheme } from '../../context/ThemeContext';

export const HeroSection: React.FC = () => {
  const { theme } = useTheme();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column: Intro & CTAs */}
        <div className="lg:col-span-6 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium glass-panel text-emerald-700 dark:text-cyan-300"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {theme === 'light' ? 'Professional 3D Workspace' : 'Futuristic AI Neural Mode'}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <p className="text-sm font-mono uppercase tracking-widest text-emerald-600 dark:text-cyan-400 mb-2">
              Hello, I&apos;m
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
              {PERSONAL_INFO.name}
            </h1>
            <p className="mt-4 text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-200">
              Aspiring{' '}
              <span className="text-emerald-600 dark:text-cyan-400 font-semibold">
                AI Engineer
              </span>{' '}
              &amp;{' '}
              <span className="text-blue-600 dark:text-violet-400 font-semibold">
                Software Engineer
              </span>
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl"
          >
            B.Tech student at{' '}
            <span className="font-semibold text-slate-800 dark:text-white">
              {PERSONAL_INFO.university}
            </span>{' '}
            with a{' '}
            <span className="font-mono font-semibold text-emerald-600 dark:text-cyan-300">
              {PERSONAL_INFO.cgpa} CGPA
            </span>
            , building intelligent systems across computer vision, machine learning, algorithms, and
            embedded hardware.
          </motion.p>

          {/* Quick Academic Pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium glass-panel text-slate-700 dark:text-slate-200">
              <GraduationCap className="h-4 w-4 text-emerald-600 dark:text-cyan-400" />
              Amrita Vishwa Vidyapeetham • CGPA {PERSONAL_INFO.cgpa}
            </span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <MagneticButton
              href="#projects"
              className="px-6 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 dark:bg-gradient-to-r dark:from-cyan-500 dark:to-violet-600 dark:hover:opacity-95 shadow-lg shadow-emerald-600/20 dark:shadow-cyan-500/20"
            >
              <span>View Featured Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 text-sm font-semibold glass-panel text-slate-800 dark:text-slate-100 hover:bg-white/90 dark:hover:bg-slate-800/80"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Column: Real Interactive 3D Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="lg:col-span-6"
        >
          <HeroCanvas />
        </motion.div>
      </div>
    </section>
  );
};
