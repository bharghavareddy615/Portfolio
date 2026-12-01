import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useTheme } from '../../context/ThemeContext';
import { useIsTouchDevice } from '../../hooks/useIsTouchDevice';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';

const LightLaptopScene = React.lazy(() =>
  import('./LightLaptopScene').then((m) => ({ default: m.LightLaptopScene }))
);
const DarkNeuralScene = React.lazy(() =>
  import('./DarkNeuralScene').then((m) => ({ default: m.DarkNeuralScene }))
);

const WebGLFallback: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => (
  <div className="h-full w-full flex flex-col items-center justify-center rounded-3xl glass-panel p-8 text-center">
    <div
      className={`h-24 w-24 rounded-full mb-4 flex items-center justify-center ${
        theme === 'light'
          ? 'bg-emerald-500/15 text-emerald-600 border border-emerald-500/30'
          : 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/30'
      }`}
    >
      <span className="font-mono text-2xl font-bold">3D</span>
    </div>
    <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
      Interactive 3D Scene ({theme === 'light' ? 'Developer Workstation' : 'Neural Network Globe'})
    </p>
    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-xs">
      WebGL is unavailable on this device or browser. All portfolio sections remain fully accessible.
    </p>
  </div>
);

export const HeroCanvas: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { theme } = useTheme();
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const isTouch = useIsTouchDevice();

  if (!webglSupported) {
    return <WebGLFallback theme={theme} />;
  }

  return (
    <div
      style={{ touchAction: isTouch ? 'pan-y' : 'none' }}
      className={`relative w-full rounded-3xl overflow-hidden ${className || 'h-[300px] sm:h-[420px] lg:h-[500px]'}`}
    >
      <Suspense
        fallback={
          <div className="h-full w-full flex items-center justify-center glass-panel rounded-3xl">
            <div className="h-10 w-10 rounded-full border-2 border-emerald-500 dark:border-cyan-400 border-t-transparent animate-spin" />
          </div>
        }
      >
        <Canvas
          dpr={isTouch ? [1, 1.5] : [1, 2]}
          camera={{ position: [0.15, 0.45, isTouch ? 5.5 : 5.2], fov: 39 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ touchAction: isTouch ? 'pan-y' : 'none' }}
        >
          {theme === 'light' ? (
            <LightLaptopScene reducedMotion={reducedMotion} />
          ) : (
            <DarkNeuralScene reducedMotion={reducedMotion} />
          )}
          {!isTouch && (
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              rotateSpeed={0.65}
              dampingFactor={0.06}
              minPolarAngle={Math.PI / 3.4}
              maxPolarAngle={Math.PI / 1.95}
            />
          )}
        </Canvas>
      </Suspense>

      {/* Subtle Interactive Hint */}
      <div className="pointer-events-none absolute bottom-3 right-3 rounded-full px-3.5 py-1.5 text-[11px] font-medium glass-panel text-slate-600 dark:text-slate-300">
        {isTouch ? 'Live 3D Scene' : 'Drag to rotate • Move cursor'}
      </div>
    </div>
  );
};
