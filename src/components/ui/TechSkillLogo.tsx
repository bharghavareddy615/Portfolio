import React from 'react';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Network,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { GithubIcon } from './BrandIcons';

export const TechSkillLogo: React.FC<{ skill: string }> = ({ skill }) => {
  switch (skill) {
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="11" height="8" rx="3" fill="#3776AB" />
          <rect x="10" y="13" width="11" height="8" rx="3" fill="#FFD43B" />
          <circle cx="6.5" cy="6" r="1" fill="#fff" />
          <circle cx="17.5" cy="18" r="1" fill="#0f172a" />
        </svg>
      );
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M6 12h9v4a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4v-4Z" fill="#2563EB" />
          <path d="M15 13h2a2 2 0 0 1 0 4h-2" fill="none" stroke="#2563EB" strokeWidth="1.8" />
          <path d="M9 9c0-2 2-2 2-4M13 9c0-2 2-2 2-4" fill="none" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'Machine Learning':
      return <BrainCircuit className="h-4 w-4 shrink-0 text-emerald-600" />;
    case 'Data Structures and Algorithms':
      return <Code2 className="h-4 w-4 shrink-0 text-blue-600" />;
    case 'Git':
      return <GitBranch className="h-4 w-4 shrink-0 text-orange-600" />;
    case 'GitHub':
      return <GithubIcon className="h-4 w-4 shrink-0 text-slate-800 dark:text-slate-100" />;
    case 'SQL':
      return <Database className="h-4 w-4 shrink-0 text-cyan-600" />;
    case 'Computer Networks':
      return <Network className="h-4 w-4 shrink-0 text-indigo-600" />;
    case 'Arduino':
      return <Cpu className="h-4 w-4 shrink-0 text-teal-600" />;
    case 'Streamlit':
      return <Sparkles className="h-4 w-4 shrink-0 text-rose-500" />;
    default:
      return <Terminal className="h-4 w-4 shrink-0 text-emerald-600" />;
  }
};
