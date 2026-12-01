import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface LightLaptopSceneProps {
  reducedMotion: boolean;
}

const CODE_LINES = [
  { text: 'class BharghavaReddy:', color: '#34d399' },
  { text: '  uni = "Amrita Vishwa Vidyapeetham"', color: '#60a5fa' },
  { text: '  cgpa = 9.16', color: '#fbbf24' },
  { text: '  focus = ["AI", "SWE", "Systems"]', color: '#34d399' },
  { text: '', color: '#94a3b8' },
  { text: 'def build_future(vision):', color: '#60a5fa' },
  { text: '  model = train_yolo("civicsense")', color: '#fbbf24' },
  { text: '  return optimize(model, vision)', color: '#34d399' },
];

const TECH_ORBIT_ITEMS = [
  { label: 'Python', color: '#3b82f6', accent: '#60a5fa' },
  { label: 'AI / ML', color: '#10b981', accent: '#34d399' },
  { label: 'Java', color: '#f59e0b', accent: '#fbbf24' },
  { label: 'SQL', color: '#06b6d4', accent: '#22d3ee' },
  { label: 'Git', color: '#10b981', accent: '#6ee7b7' },
  { label: 'Arduino', color: '#3b82f6', accent: '#93c5fd' },
];

function createTechBadgeTexture(label: string, color: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 256, 96);

    // Rounded pill background
    ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(8, 12, 240, 72, 36);
    ctx.fill();
    ctx.stroke();

    // Accent dot
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(44, 48, 12, 0, Math.PI * 2);
    ctx.fill();

    // Label text
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 28px Inter, system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 70, 50);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const LightLaptopScene: React.FC<LightLaptopSceneProps> = ({ reducedMotion }) => {
  const laptopGroupRef = useRef<THREE.Group>(null);
  const orbitGroupRef = useRef<THREE.Group>(null);
  const keycapsRef = useRef<THREE.InstancedMesh>(null);
  const { camera } = useThree();

  // Animated code screen canvas + texture
  const { screenCanvas, screenTexture } = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 400;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    return { screenCanvas: canvas, screenTexture: texture };
  }, []);

  // Tech badge textures
  const badgeTextures = useMemo(
    () => TECH_ORBIT_ITEMS.map((item) => createTechBadgeTexture(item.label, item.color, item.accent)),
    []
  );

  // Soft elliptical drop shadow texture (Design 3 style)
  const shadowTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
      grad.addColorStop(0, 'rgba(15, 23, 42, 0.22)');
      grad.addColorStop(0.55, 'rgba(16, 185, 129, 0.08)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);
    }
    return new THREE.CanvasTexture(canvas);
  }, []);

  useEffect(() => {
    return () => {
      screenTexture.dispose();
      shadowTexture.dispose();
      badgeTextures.forEach((t) => t.dispose());
    };
  }, [screenTexture, shadowTexture, badgeTextures]);

  // Populate 3D instanced keycaps on the keyboard deck
  useEffect(() => {
    if (!keycapsRef.current) return;
    const dummy = new THREE.Object3D();
    const rows = 4;
    const cols = 13;
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c - (cols - 1) / 2) * 0.175;
        const z = (r - (rows - 1) / 2) * 0.16 - 0.16;
        dummy.position.set(x, 0.055, z);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        keycapsRef.current.setMatrixAt(idx++, dummy.matrix);
      }
    }
    keycapsRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  const lastDrawRef = useRef(0);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Cursor-responsive camera movement
    const targetX = reducedMotion ? 0.35 : state.pointer.x * 0.65 + 0.35;
    const targetY = reducedMotion ? 0.65 : state.pointer.y * 0.4 + 0.65;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    camera.lookAt(0, 0.15, 0);

    // Floating laptop animation
    if (laptopGroupRef.current && !reducedMotion) {
      laptopGroupRef.current.position.y = Math.sin(t * 1.4) * 0.1 + 0.08;
      laptopGroupRef.current.rotation.y = -0.32 + Math.sin(t * 0.6) * 0.06;
      laptopGroupRef.current.rotation.z = Math.cos(t * 0.8) * 0.02;
    }

    // Orbiting 3D tech badges
    if (orbitGroupRef.current && !reducedMotion) {
      orbitGroupRef.current.children.forEach((child, i) => {
        const angle = (i / TECH_ORBIT_ITEMS.length) * Math.PI * 2 + t * 0.38;
        const rx = 2.55;
        const rz = 1.65;
        child.position.set(
          Math.cos(angle) * rx,
          Math.sin(angle) * 0.42 + Math.sin(t * 1.5 + i) * 0.06,
          Math.sin(angle) * rz
        );
        child.lookAt(camera.position);
      });
    }

    // Throttled animated code rendering onto the 3D screen (~15 fps)
    if (t - lastDrawRef.current > 0.065) {
      lastDrawRef.current = t;
      const ctx = screenCanvas.getContext('2d');
      if (ctx) {
        // Dark navy editor background (Design 3 screen)
        ctx.fillStyle = '#162238';
        ctx.fillRect(0, 0, 640, 400);

        // Top window bar
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 0, 640, 34);
        ['#ef4444', '#fbbf24', '#34d399'].forEach((dotColor, idx) => {
          ctx.fillStyle = dotColor;
          ctx.beginPath();
          ctx.arc(24 + idx * 22, 17, 6, 0, Math.PI * 2);
          ctx.fill();
        });

        // Code lines with typing reveal loop
        const cycle = reducedMotion ? 1 : (t * 0.35) % 1.4;
        const totalChars = CODE_LINES.reduce((acc, l) => acc + l.text.length, 0);
        const visibleChars = reducedMotion ? totalChars : Math.floor(Math.min(1, cycle) * totalChars);

        let remaining = visibleChars;
        ctx.font = '600 20px "JetBrains Mono", monospace';
        CODE_LINES.forEach((line, idx) => {
          const y = 76 + idx * 36;
          // Line number
          ctx.fillStyle = '#475569';
          ctx.fillText(String(idx + 1).padStart(2, '0'), 20, y);

          if (remaining > 0) {
            const slice = line.text.slice(0, remaining);
            ctx.fillStyle = line.color;
            ctx.fillText(slice, 64, y);

            // Blinking cursor at active line end
            if (remaining <= line.text.length && Math.floor(t * 2.5) % 2 === 0) {
              const textW = ctx.measureText(slice).width;
              ctx.fillStyle = '#34d399';
              ctx.fillRect(68 + textW, y - 16, 10, 22);
            }
            remaining -= line.text.length;
          }
        });

        // Design 3 stylized accent bars on lower right
        ctx.fillStyle = 'rgba(52, 211, 153, 0.25)';
        ctx.fillRect(460, 340, 140, 10);
        ctx.fillStyle = 'rgba(96, 165, 250, 0.3)';
        ctx.fillRect(490, 358, 110, 8);

        screenTexture.needsUpdate = true;
      }
    }
  });

  return (
    <group>
      {/* Studio Lighting for Light Mode */}
      <ambientLight intensity={1.15} color="#f8fafc" />
      <directionalLight position={[4, 6, 5]} intensity={1.35} color="#ffffff" />
      <directionalLight position={[-4, 3, -3]} intensity={0.65} color="#a7f3d0" />
      <pointLight position={[0, 1.5, 2]} intensity={0.6} color="#60a5fa" />

      {/* Main Floating Laptop Group */}
      <group ref={laptopGroupRef} rotation={[0.14, -0.32, 0]} position={[0, 0.08, 0]}>
        {/* Laptop Base Chassis */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.6, 0.09, 1.75]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.55} roughness={0.28} />
        </mesh>

        {/* Keyboard Deck Recess */}
        <mesh position={[0, 0.046, -0.15]}>
          <boxGeometry args={[2.32, 0.01, 0.88]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.35} roughness={0.45} />
        </mesh>

        {/* 52 Instanced 3D Keycaps */}
        <instancedMesh ref={keycapsRef} args={[undefined, undefined, 52]}>
          <boxGeometry args={[0.14, 0.025, 0.12]} />
          <meshStandardMaterial color="#334155" metalness={0.2} roughness={0.5} />
        </instancedMesh>

        {/* Trackpad */}
        <mesh position={[0, 0.048, 0.52]}>
          <boxGeometry args={[0.85, 0.008, 0.48]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.65} roughness={0.2} />
        </mesh>

        {/* Hinge */}
        <mesh position={[0, 0.06, -0.86]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.04, 0.04, 2.2, 16]} />
          <meshStandardMaterial color="#64748b" metalness={0.7} roughness={0.25} />
        </mesh>

        {/* Display Lid Group (opened ~108 degrees) */}
        <group position={[0, 0.06, -0.86]} rotation={[-0.3, 0, 0]}>
          {/* Outer Aluminum Lid */}
          <mesh position={[0, 0.88, 0]}>
            <boxGeometry args={[2.6, 1.74, 0.06]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.28} />
          </mesh>

          {/* Dark Screen Bezel */}
          <mesh position={[0, 0.88, 0.032]}>
            <planeGeometry args={[2.46, 1.6]} />
            <meshStandardMaterial color="#0f172a" roughness={0.35} />
          </mesh>

          {/* Animated Code Screen */}
          <mesh position={[0, 0.88, 0.036]}>
            <planeGeometry args={[2.34, 1.48]} />
            <meshBasicMaterial map={screenTexture} toneMapped={false} />
          </mesh>
        </group>

        {/* Signature Design 3 Mint-Emerald Orbital Ring */}
        <mesh rotation={[Math.PI / 2.35, 0.35, 0.22]} position={[0, 0.45, 0]}>
          <torusGeometry args={[2.35, 0.026, 16, 96]} />
          <meshStandardMaterial
            color="#34d399"
            emissive="#10b981"
            emissiveIntensity={0.45}
            metalness={0.3}
            roughness={0.25}
          />
        </mesh>
      </group>

      {/* Orbiting 3D Tech Icons & Badges */}
      <group ref={orbitGroupRef} position={[0, 0.42, 0]} rotation={[0.15, 0, -0.15]}>
        {TECH_ORBIT_ITEMS.map((item, idx) => (
          <group
            key={item.label}
            position={[
              Math.cos((idx / TECH_ORBIT_ITEMS.length) * Math.PI * 2) * 2.55,
              Math.sin((idx / TECH_ORBIT_ITEMS.length) * Math.PI * 2) * 0.42,
              Math.sin((idx / TECH_ORBIT_ITEMS.length) * Math.PI * 2) * 1.65,
            ]}
          >
            {/* 3D Floating Gem behind badge */}
            <mesh position={[0, 0.24, 0]}>
              <octahedronGeometry args={[0.14, 0]} />
              <meshStandardMaterial
                color={item.color}
                emissive={item.accent}
                emissiveIntensity={0.35}
                metalness={0.4}
                roughness={0.2}
              />
            </mesh>
            {/* Crisp WebGL Tech Badge */}
            <mesh position={[0, -0.05, 0]}>
              <planeGeometry args={[0.85, 0.32]} />
              <meshBasicMaterial map={badgeTextures[idx]} transparent />
            </mesh>
          </group>
        ))}
      </group>

      {/* Soft Elliptical Shadow beneath Laptop (Design 3) */}
      <mesh position={[0, -1.22, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.45, 0.85, 1]}>
        <planeGeometry args={[3.2, 3.2]} />
        <meshBasicMaterial map={shadowTexture} transparent depthWrite={false} />
      </mesh>
    </group>
  );
};
