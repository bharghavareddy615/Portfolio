import React from 'react';

export const DeveloperAvatar: React.FC<{ className?: string }> = ({ className = 'h-20 w-20' }) => (
  <div className={`relative shrink-0 ${className}`}>
    {/* Soft 3D Glow Halo */}
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-400/30 via-teal-300/20 to-blue-400/30 dark:from-cyan-400/35 dark:via-violet-500/25 dark:to-blue-500/30 blur-md" />
    <svg
      viewBox="0 0 120 120"
      className="relative h-full w-full rounded-2xl border border-white/90 dark:border-cyan-400/35 bg-gradient-to-br from-emerald-50 via-white to-sky-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-950 shadow-md"
      aria-label="3D styled developer avatar"
    >
      <defs>
        <linearGradient id="hoodieGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fcd5b5" />
          <stop offset="100%" stopColor="#eeb38a" />
        </linearGradient>
        <linearGradient id="hairGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Shoulders / Hoodie */}
      <path d="M22 118 C22 88, 38 78, 60 78 C82 78, 98 88, 98 118 Z" fill="url(#hoodieGrad)" />
      {/* Hoodie Collar */}
      <path d="M44 80 Q60 94 76 80" fill="none" stroke="#ffffff" strokeWidth="3" strokeOpacity="0.6" />

      {/* Neck */}
      <rect x="52" y="66" width="16" height="16" rx="6" fill="#e5a97f" />

      {/* Head */}
      <rect x="38" y="26" width="44" height="46" rx="20" fill="url(#skinGrad)" />

      {/* Hair */}
      <path
        d="M36 44 C36 22, 84 20, 84 44 C80 34, 68 30, 60 32 C48 30, 40 36, 36 44 Z"
        fill="url(#hairGrad)"
      />

      {/* Glasses */}
      <rect x="43" y="44" width="14" height="10" rx="3" fill="#ffffff" fillOpacity="0.35" stroke="#0f172a" strokeWidth="2.2" />
      <rect x="63" y="44" width="14" height="10" rx="3" fill="#ffffff" fillOpacity="0.35" stroke="#0f172a" strokeWidth="2.2" />
      <line x1="57" y1="49" x2="63" y2="49" stroke="#0f172a" strokeWidth="2.2" />

      {/* Eyes */}
      <circle cx="50" cy="49" r="2" fill="#0f172a" />
      <circle cx="70" cy="49" r="2" fill="#0f172a" />

      {/* Smile */}
      <path d="M53 60 Q60 65 67 60" fill="none" stroke="#9a5b3c" strokeWidth="2.2" strokeLinecap="round" />

      {/* Floating Mini AI Spark Badge */}
      <circle cx="96" cy="24" r="10" fill="#ffffff" stroke="#a7f3d0" strokeWidth="2" />
      <path d="M96 18 L98 22 L102 24 L98 26 L96 30 L94 26 L90 24 L94 22 Z" fill="#10b981" />
    </svg>
  </div>
);
