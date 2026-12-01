# Beemireddy Venkata Bharghava Reddy — 3D Portfolio

Interactive 3D personal portfolio built with **React**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, and **Framer Motion**.

## Features

- **Light Mode (Design 3)**: Soft white/mint palette, frosted glass cards, floating navbar, and a real WebGL 3D laptop with instanced keycaps, trackpad, animated code screen (`CanvasTexture`), mint orbital ring, and orbiting 3D technology badges.
- **Dark Mode (Design 4)**: Deep navy/cyan/violet futuristic AI theme with a real WebGL 3D neural network globe (Fibonacci-distributed nodes, cyan/violet edges, animated signal pulses, tilted violet orbital ring, and glowing holographic base).
- **Interactive UX**: Cursor-responsive 3D camera parallax, 3D tilt project cards, magnetic buttons, `prefers-reduced-motion` support, and WebGL fallback.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Lint

```bash
npm run lint
npm run build
```

## Customizing Content

Edit `src/data/portfolioData.ts` to update:
- Email, LinkedIn, and Resume PDF path (`public/resume.pdf`)
- Experience & Achievements placeholders
- Certifications placeholders
- Project live demo URLs

## Deployment (GitHub + Vercel)

1. Push this repository to GitHub (`git init`, `git add .`, `git commit -m "Initial 3D portfolio"`, `git push`).
2. Import the repository in [Vercel](https://vercel.com) — `vercel.json` is preconfigured for Vite (`npm run build` -> `dist`).
