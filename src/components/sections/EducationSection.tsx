import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, useInView, useMotionValueEvent, useScroll } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { EDUCATION_LIST } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';

const EducationScene3D = React.lazy(() =>
  import('../3d/EducationScene3D').then((m) => ({ default: m.EducationScene3D }))
);

const AnimatedPercentage: React.FC<{
  target: number;
  decimals: number;
  reducedMotion: boolean;
}> = ({ target, decimals, reducedMotion }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState<string>(reducedMotion ? target.toFixed(decimals) : '0');

  useEffect(() => {
    if (!inView || reducedMotion) return;
    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplay((target * eased).toFixed(decimals));
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, decimals, reducedMotion]);

  return (
    <span ref={ref} className="font-mono font-bold">
      {display}%
    </span>
  );
};

export const EducationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { theme } = useTheme();
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, (latest - 0.15) / 0.65));
    setScrollProgress(clamped);
    if (clamped < 0.36) {
      setActiveIndex(0);
    } else if (clamped < 0.7) {
      setActiveIndex(1);
    } else {
      setActiveIndex(2);
    }
  });

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background 3D Canvas on Desktop (wider camera framing so no 3D object clips) */}
      {webglSupported && (
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-0 mx-auto max-w-7xl z-0"
        >
          <Suspense fallback={null}>
            <Canvas
              dpr={[1, 1.75]}
              camera={{ position: [0, 0.25, 7.1], fov: 38 }}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            >
              <EducationScene3D
                scrollProgress={scrollProgress}
                activeIndex={activeIndex}
                theme={theme}
                reducedMotion={reducedMotion}
              />
            </Canvas>
          </Suspense>
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          {/* Left Column: Heading + 3D Books Stage Space */}
          <div className="lg:col-span-4 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold neu-surface text-emerald-700 dark:text-cyan-300">
                <GraduationCap className="h-3.5 w-3.5" />
                My Academic Journey
              </span>

              <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Education
              </h2>

              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm">
                My learning journey from school to B.Tech, building a strong academic and technical
                foundation.
              </p>
            </motion.div>

            {/* Compact 3D Canvas for Mobile/Tablet */}
            {webglSupported && (
              <div className="lg:hidden h-64 w-full rounded-3xl glass-panel overflow-hidden">
                <Suspense fallback={null}>
                  <Canvas
                    dpr={[1, 1.5]}
                    camera={{ position: [-1.35, 0.15, 4.9], fov: 42 }}
                    gl={{ antialias: true, alpha: true }}
                  >
                    <EducationScene3D
                      scrollProgress={scrollProgress}
                      activeIndex={activeIndex}
                      theme={theme}
                      reducedMotion={reducedMotion}
                    />
                  </Canvas>
                </Suspense>
              </div>
            )}

            {/* Desktop spacer where 3D Books + Floating Graduation Cap sit */}
            <div className="hidden lg:block h-80" aria-hidden="true" />
          </div>

          {/* Right Column: Floating Glass Institution Cards with Blended Enlarged Campus Images */}
          <div className="lg:col-span-8 space-y-6">
            {EDUCATION_LIST.map((edu, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 cursor-pointer"
                >
                  {/* Date Pill + Glowing Node Indicator */}
                  <div className="sm:w-44 shrink-0 flex items-center gap-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300 ${
                        isActive
                          ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25 dark:bg-cyan-500 dark:text-slate-950 dark:shadow-cyan-500/25'
                          : 'glass-panel text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <Calendar className="h-3 w-3 shrink-0" />
                      <span>{edu.period}</span>
                    </span>
                    <span
                      className={`hidden sm:inline-block h-2.5 w-2.5 rounded-full transition-transform duration-300 ${
                        isActive
                          ? 'scale-125 bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.9)] dark:bg-cyan-300 dark:shadow-[0_0_12px_rgba(34,211,238,0.9)]'
                          : 'bg-emerald-400/60 dark:bg-cyan-400/40'
                      }`}
                    />
                  </div>

                  {/* Floating Glass Card with Seamless Blended Campus Image */}
                  <div
                    style={{
                      transform: reducedMotion
                        ? undefined
                        : isActive
                          ? 'perspective(1200px) rotateY(-1.2deg) scale(1.018)'
                          : 'perspective(1200px) rotateY(0deg) scale(1)',
                    }}
                    className={`relative flex-1 overflow-hidden rounded-3xl border transition-all duration-500 backdrop-blur-2xl ${
                      isActive
                        ? 'bg-white/78 dark:bg-slate-900/72 border-emerald-400/65 dark:border-cyan-400/60 shadow-[0_24px_54px_-14px_rgba(16,185,129,0.22)] dark:shadow-[0_24px_54px_-14px_rgba(34,211,238,0.24)]'
                        : 'bg-white/62 dark:bg-slate-900/58 border-white/85 dark:border-slate-700/50 shadow-lg opacity-95 hover:opacity-100'
                    }`}
                  >
                    {/* Enlarged Right-Side Campus Photo Blended Seamlessly via Soft Gradients */}
                    <div
                      aria-hidden="true"
                      className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-64 xl:w-72 overflow-hidden"
                    >
                      <img
                        src={edu.campusImage}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-700"
                        style={{ transform: isActive ? 'scale(1.04)' : 'scale(1)' }}
                      />
                      {/* Soft Horizontal & Edge Gradient Blend */}
                      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/75 to-transparent dark:from-slate-900 dark:via-slate-900/75 dark:to-transparent" />
                      <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-white/25 dark:from-slate-900/40 dark:to-slate-900/25" />
                    </div>

                    {/* Foreground Card Content */}
                    <div className="relative z-10 flex items-center gap-4 p-4 sm:p-5 md:pr-56 xl:pr-64">
                      {/* Verified Institution Logo */}
                      <div className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-2xl bg-white/95 p-1.5 shadow-sm border border-white flex items-center justify-center overflow-hidden">
                        <img
                          src={edu.logo}
                          alt={`${edu.institution} logo`}
                          className="h-full w-full object-contain rounded-xl"
                        />
                      </div>

                      {/* Institution Details */}
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                          {edu.institution}
                        </h3>

                        <p className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                          <GraduationCap className="h-4 w-4 shrink-0 text-emerald-600 dark:text-cyan-400" />
                          <span>{edu.degree}</span>
                        </p>

                        {edu.location && (
                          <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600/80 dark:text-cyan-400/80" />
                            <span>{edu.location}</span>
                          </p>
                        )}

                        <div className="pt-1 flex flex-wrap items-center gap-2">
                          {edu.status && (
                            <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold bg-emerald-500/14 text-emerald-700 border border-emerald-500/25 dark:bg-cyan-400/15 dark:text-cyan-300 dark:border-cyan-400/30">
                              <Sparkles className="h-3 w-3" />
                              {edu.status}
                            </span>
                          )}

                          {edu.percentage !== undefined && (
                            <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold bg-emerald-500/14 text-emerald-700 border border-emerald-500/25 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-400/30">
                              <Award className="h-3 w-3" />
                              <span>Percentage:</span>
                              <AnimatedPercentage
                                target={edu.percentage}
                                decimals={edu.percentageDecimals ?? 1}
                                reducedMotion={reducedMotion}
                              />
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
