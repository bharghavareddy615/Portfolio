import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, Terminal } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const FloatingNavbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pt-[env(safe-area-inset-top)] pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto max-w-5xl rounded-2xl glass-panel pointer-events-auto transition-all duration-300 ${
          scrolled ? 'py-2.5 px-4 sm:px-5' : 'py-3 px-4 sm:px-6'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 font-display font-bold text-slate-900 dark:text-white tracking-tight group"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:bg-cyan-400/15 dark:text-cyan-300 border border-emerald-500/25 dark:border-cyan-400/30 transition-transform group-hover:scale-105">
              <Terminal className="h-4 w-4" />
            </span>
            <span className="text-sm sm:text-base">
              Bharghava<span className="text-emerald-600 dark:text-cyan-400">.dev</span>
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-emerald-700 hover:bg-emerald-500/10 dark:text-slate-300 dark:hover:text-cyan-300 dark:hover:bg-cyan-400/10 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium border border-emerald-500/25 bg-white/80 text-slate-800 hover:bg-emerald-50 dark:border-cyan-400/30 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:bg-slate-800/80 transition-all cursor-pointer shadow-sm"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'light' ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.22 }}
                    className="flex items-center gap-1.5 text-emerald-600"
                  >
                    <Sun className="h-4 w-4" />
                    <span className="hidden sm:inline text-slate-700">Light</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.22 }}
                    className="flex items-center gap-1.5 text-violet-400"
                  >
                    <Moon className="h-4 w-4" />
                    <span className="hidden sm:inline text-slate-200">Dark AI</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="md:hidden overflow-hidden"
            >
              <ul className="pt-3 pb-1 flex flex-col gap-1 border-t border-slate-200/60 dark:border-slate-700/50 mt-3">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-emerald-500/10 hover:text-emerald-700 dark:text-slate-200 dark:hover:bg-cyan-400/10 dark:hover:text-cyan-300 transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};
