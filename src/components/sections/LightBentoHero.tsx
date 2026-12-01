import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BrainCircuit,
  Car,
  FileText,
  GraduationCap,
  Lightbulb,
  Mail,
  Plane,
  ScanEye,
  Sparkles,
} from 'lucide-react';
import { ALL_SKILLS, FEATURED_PROJECTS, PERSONAL_INFO } from '../../data/portfolioData';
import { HeroCanvas } from '../3d/HeroCanvas';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { DeveloperAvatar } from '../ui/DeveloperAvatar';
import { GlassCard } from '../ui/GlassCard';
import { MagneticButton } from '../ui/MagneticButton';
import { TechSkillLogo } from '../ui/TechSkillLogo';
import { TiltCard } from '../ui/TiltCard';

const PROJECT_ICONS: Record<string, React.ElementType> = {
  'civicsense-ai': ScanEye,
  nexflight: Plane,
  'ev-charging-intelligence': Car,
  'smart-street-light': Lightbulb,
};

export const LightBentoHero: React.FC = () => {
  return (
    <section id="hero" className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1380px] space-y-4">
        {/* ROW 1: Compact 3-Column Bento Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left Column: Intro & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4"
          >
            <GlassCard className="h-full p-5 sm:p-6 flex flex-col justify-between rounded-3xl">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold bg-emerald-500/12 text-emerald-700 border border-emerald-500/20 dark:bg-cyan-400/12 dark:text-cyan-300 dark:border-cyan-400/25">
                  <Sparkles className="h-3 w-3" />
                  B.Tech • Amrita Vishwa Vidyapeetham
                </span>

                <h1 className="mt-3 text-2xl sm:text-[28px] xl:text-[31px] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                  {PERSONAL_INFO.name}
                </h1>

                <p className="mt-2 text-sm sm:text-base font-medium text-slate-700 dark:text-slate-200">
                  Aspiring{' '}
                  <span className="text-emerald-600 dark:text-cyan-400 font-semibold">
                    AI Engineer
                  </span>{' '}
                  &amp;{' '}
                  <span className="text-blue-600 dark:text-violet-400 font-semibold">
                    Software Engineer
                  </span>
                </p>

                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Building intelligent systems across computer vision, machine learning, algorithms,
                  and embedded hardware with a{' '}
                  <span className="font-mono font-semibold text-emerald-700 dark:text-cyan-300">
                    {PERSONAL_INFO.cgpa} CGPA
                  </span>
                  .
                </p>
              </div>

              <div className="mt-4 pt-3 flex flex-wrap items-center gap-2.5">
                <MagneticButton
                  href="#projects"
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 dark:bg-gradient-to-r dark:from-cyan-500 dark:to-violet-600 dark:hover:opacity-95 shadow-md shadow-emerald-600/20 dark:shadow-cyan-500/20"
                >
                  <span>Featured Projects</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>

                <MagneticButton
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 text-xs sm:text-sm font-semibold glass-panel text-slate-800 dark:text-slate-100 hover:bg-white/95 dark:hover:bg-slate-800/80"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </MagneticButton>

                <MagneticButton
                  href="#resume"
                  className="px-3.5 py-2 text-xs sm:text-sm font-semibold glass-panel text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-cyan-300"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Resume</span>
                </MagneticButton>
              </div>
            </GlassCard>
          </motion.div>

          {/* Center Column: Interactive 3D Scene (Laptop in Light / Neural Globe in Dark) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl h-full flex items-center justify-center p-1 overflow-hidden">
              <HeroCanvas className="h-[290px] sm:h-[320px] xl:h-[345px]" />
            </div>
          </motion.div>

          {/* Right Column: Frosted Glass About Me Card with 3D Developer Avatar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            id="about"
            className="lg:col-span-3"
          >
            <GlassCard className="h-full p-5 sm:p-6 flex flex-col justify-between rounded-3xl">
              <div>
                <div className="flex items-center gap-3.5">
                  <DeveloperAvatar className="h-16 w-16" />
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-cyan-400">
                      About Me
                    </span>
                    <h2 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                      {PERSONAL_INFO.shortName}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">AI &amp; SWE Focus</p>
                  </div>
                </div>

                <p className="mt-3 text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  Passionate about turning ML research, clean data structures, and embedded
                  engineering into reliable real-world software.
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-700/60 flex flex-wrap gap-1.5">
                {['Computer Vision', 'DSA & SQL', 'Embedded IoT'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg px-2.5 py-1 text-[11px] font-medium bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 dark:bg-cyan-400/10 dark:text-cyan-300 dark:border-cyan-400/25"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* ROW 2: Academic/Project Stats + Technical Skills + Let's Connect */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Compact Statistics Cards */}
          <div className="lg:col-span-3 grid grid-cols-3 gap-2.5">
            <GlassCard className="p-3.5 rounded-2xl flex flex-col justify-center">
              <div className="flex items-center gap-1.5 text-emerald-600 dark:text-cyan-400">
                <GraduationCap className="h-4 w-4" />
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  CGPA
                </span>
              </div>
              <p className="mt-1 text-xl xl:text-2xl font-mono font-bold text-slate-900 dark:text-white">
                {PERSONAL_INFO.cgpa}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">Amrita Univ.</p>
            </GlassCard>

            <GlassCard className="p-3.5 rounded-2xl flex flex-col justify-center">
              <div className="flex items-center gap-1.5 text-blue-600 dark:text-violet-400">
                <BrainCircuit className="h-4 w-4" />
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Projects
                </span>
              </div>
              <p className="mt-1 text-xl xl:text-2xl font-mono font-bold text-slate-900 dark:text-white">
                {FEATURED_PROJECTS.length}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">Featured</p>
            </GlassCard>

            <GlassCard className="p-3.5 rounded-2xl flex flex-col justify-center">
              <div className="flex items-center gap-1.5 text-teal-600 dark:text-cyan-300">
                <Sparkles className="h-4 w-4" />
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Skills
                </span>
              </div>
              <p className="mt-1 text-xl xl:text-2xl font-mono font-bold text-slate-900 dark:text-white">
                {ALL_SKILLS.length}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">Core Stack</p>
            </GlassCard>
          </div>

          {/* Technical Skills Panel with Technology Logos */}
          <div id="skills" className="lg:col-span-6">
            <GlassCard className="h-full p-4 rounded-2xl flex flex-col justify-center">
              <div className="flex items-center justify-between mb-2.5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Technical Skills
                </h2>
                <span className="text-[11px] font-mono text-emerald-700 dark:text-cyan-300">
                  AI • SWE • Embedded
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ALL_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium bg-white/85 text-slate-800 border border-white shadow-xs hover:border-emerald-300 dark:bg-slate-900/75 dark:text-slate-100 dark:border-cyan-400/20 dark:hover:border-cyan-400/60 transition-colors"
                  >
                    <TechSkillLogo skill={skill} />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Prominent Let's Connect Card */}
          <div className="lg:col-span-3">
            <GlassCard className="h-full p-4 rounded-2xl flex flex-col justify-between bg-gradient-to-br from-white/80 via-emerald-50/50 to-sky-50/60 dark:from-slate-900/80 dark:via-cyan-950/35 dark:to-violet-950/40">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                    Let&apos;s Connect
                  </h2>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    Open to AI &amp; SWE roles
                  </p>
                </div>
                <a
                  href="#contact"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-white hover:bg-emerald-500 dark:bg-gradient-to-r dark:from-cyan-500 dark:to-violet-600 transition-colors shadow-sm"
                  aria-label="Go to contact form"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-2.5 flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl py-1.5 px-2.5 text-xs font-medium bg-white/85 text-slate-800 border border-white hover:border-emerald-300 dark:bg-slate-900/75 dark:text-slate-100 dark:border-cyan-400/20 dark:hover:border-cyan-400/60 transition-colors"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center justify-center rounded-xl p-1.5 bg-white/85 text-slate-700 border border-white hover:border-emerald-300 dark:bg-slate-900/75 dark:text-slate-200 dark:border-cyan-400/20 dark:hover:border-cyan-400/60 transition-colors"
                  aria-label="Email"
                >
                  <Mail className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl p-1.5 bg-white/85 text-slate-700 border border-white hover:border-emerald-300 dark:bg-slate-900/75 dark:text-slate-200 dark:border-cyan-400/20 dark:hover:border-cyan-400/60 transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* ROW 3: Four Featured Project Cards (Visible in First Desktop Viewport) */}
        <div id="projects" className="pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {FEATURED_PROJECTS.map((project, idx) => {
              const Icon = PROJECT_ICONS[project.id] || BrainCircuit;
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.16 + idx * 0.05 }}
                >
                  <TiltCard className="h-full p-4 rounded-2xl flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 border border-emerald-500/20 dark:bg-cyan-400/12 dark:text-cyan-300 dark:border-cyan-400/25">
                          <Icon className="h-4 w-4" />
                        </span>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} on GitHub`}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-600 hover:bg-emerald-500/10 dark:text-slate-400 dark:hover:text-cyan-300 dark:hover:bg-cyan-400/10 transition-colors"
                        >
                          <GithubIcon className="h-4 w-4" />
                        </a>
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-200/60 dark:border-slate-700/60 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md px-2 py-0.5 text-[10px] font-mono font-medium bg-white/80 text-slate-700 border border-slate-200/70 dark:bg-slate-900/75 dark:text-slate-200 dark:border-slate-700/70"
                        >
                          {tech}
                        </span>
                      ))}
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
