import React from 'react';
import { ArrowUp } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { PERSONAL_INFO } from '../../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="py-10 px-4 sm:px-6 lg:px-8 border-t border-slate-200/70 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-400">
        <p>
          © {CURRENT_YEAR} {PERSONAL_INFO.name}. Built with React, Three.js &amp; Tailwind CSS.
        </p>

        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-cyan-400 transition-colors"
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 glass-panel hover:text-emerald-600 dark:hover:text-cyan-400 transition-colors"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
