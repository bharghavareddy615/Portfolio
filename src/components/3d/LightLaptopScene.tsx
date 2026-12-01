import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface LightLaptopSceneProps {
  reducedMotion: boolean;
}

const CODE_LINES = [
  { text: 'class BharghavaReddy:', color: '#34d399' },
  { text: '  uni = "Amrita Vishwa Vidyapeetham"', color: '#93c5fd' },
  { text: '  cgpa = 9.16', color: '#fcd34d' },
  { text: '  focus = ["AI", "SWE", "Systems"]', color: '#6ee7b7' },
  { text: '', color: '#94a3b8' },
  { text: 'def build_ai_system(data):', color: '#60a5fa' },
  { text: '  model = YOLO("civicsense.pt")', color: '#fbbf24' },
  { text: '  return model.predict(data)', color: '#34d399' },
];

type TechLogoId = 'python' | 'java' | 'ai' | 'git';

const TECH_TILES: { id: TechLogoId; label: string; glow: string }[] = [
  { id: 'python', label: 'Python', glow: '#3b82f6' },
  { id: 'ai', label: 'AI / ML', glow: '#10b981' },
  { id: 'java', label: 'Java', glow: '#f97316' },
  { id: 'git', label: 'Git', glow: '#ef4444' },
];

function createGlassTileTexture(id: TechLogoId, label: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, 256, 256);

    // Frosted glass card surface
    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.beginPath();
    ctx.roundRect(14, 14, 228, 228, 44);
    ctx.fill();

    // Thin white specular border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.98)';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Draw recognizable vector logo in center-top
    ctx.save();
    ctx.translate(128, 102);

    if (id === 'python') {
      // Top blue snake half
      ctx.fillStyle = '#3776AB';
      ctx.beginPath();
      ctx.roundRect(-42, -46, 56, 36, 16);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(-14, -28, 28, 44, 10);
      ctx.fill();
      // Bottom gold snake half
      ctx.fillStyle = '#FFD43B';
      ctx.beginPath();
      ctx.roundRect(-14, 10, 56, 36, 16);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(-14, -14, 28, 44, 10);
      ctx.fill();
      // Eyes
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-26, -34, 4.5, 0, Math.PI * 2);
      ctx.arc(26, 34, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === 'java') {
      // Cup body
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-28, -4);
      ctx.lineTo(-22, 28);
      ctx.quadraticCurveTo(0, 38, 22, 28);
      ctx.lineTo(28, -4);
      ctx.closePath();
      ctx.stroke();
      // Cup handle
      ctx.beginPath();
      ctx.arc(30, 12, 10, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
      // Saucer
      ctx.beginPath();
      ctx.ellipse(0, 42, 34, 7, 0, 0, Math.PI * 2);
      ctx.stroke();
      // Orange steam waves
      ctx.strokeStyle = '#EA580C';
      ctx.lineWidth = 6;
      [-12, 6].forEach((sx) => {
        ctx.beginPath();
        ctx.moveTo(sx, -14);
        ctx.quadraticCurveTo(sx - 8, -28, sx + 4, -42);
        ctx.stroke();
      });
    } else if (id === 'ai') {
      // Neural spark & connected nodes
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 5;
      const pts: [number, number][] = [
        [0, -38],
        [36, -12],
        [24, 32],
        [-24, 32],
        [-36, -12],
      ];
      pts.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(x, y);
        ctx.stroke();
      });
      ctx.fillStyle = '#3B82F6';
      pts.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = '#10B981';
      ctx.beginPath();
      ctx.arc(0, 0, 13, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === 'git') {
      // Git branch icon
      ctx.fillStyle = '#F05032';
      ctx.strokeStyle = '#F05032';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-22, -32);
      ctx.lineTo(-22, 34);
      ctx.moveTo(-22, -8);
      ctx.quadraticCurveTo(18, -8, 22, 16);
      ctx.stroke();
      [
        [-22, -32],
        [-22, 26],
        [22, 18],
      ].forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    ctx.restore();

    // Crisp label at bottom
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 30px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 128, 200);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

export const LightLaptopScene: React.FC<LightLaptopSceneProps> = ({ reducedMotion }) => {
  const rootGroupRef = useRef<THREE.Group>(null);
  const laptopGroupRef = useRef<THREE.Group>(null);
  const orbitGroupRef = useRef<THREE.Group>(null);
  const keycapsRef = useRef<THREE.InstancedMesh>(null);
  const { camera } = useThree();

  const { screenCanvas, screenTexture } = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 400;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    return { screenCanvas: canvas, screenTexture: texture };
  }, []);

  const tileTextures = useMemo(
    () => TECH_TILES.map((item) => createGlassTileTexture(item.id, item.label)),
    []
  );

  useEffect(() => {
    return () => {
      screenTexture.dispose();
      tileTextures.forEach((t) => t.dispose());
    };
  }, [screenTexture, tileTextures]);

  // 52 realistic low-profile keycaps
  useEffect(() => {
    if (!keycapsRef.current) return;
    const dummy = new THREE.Object3D();
    const rows = 4;
    const cols = 13;
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c - (cols - 1) / 2) * 0.162;
        const z = (r - (rows - 1) / 2) * 0.145 - 0.16;
        dummy.position.set(x, 0.036, z);
        dummy.updateMatrix();
        keycapsRef.current.setMatrixAt(idx++, dummy.matrix);
      }
    }
    keycapsRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  const lastDrawRef = useRef(0);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Smooth cursor-responsive parallax on root group (compatible with OrbitControls)
    if (rootGroupRef.current && !reducedMotion) {
      rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.y,
        state.pointer.x * 0.22,
        0.06
      );
      rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.x,
        -state.pointer.y * 0.14,
        0.06
      );
    }

    // Smooth floating laptop animation
    if (laptopGroupRef.current && !reducedMotion) {
      laptopGroupRef.current.position.y = Math.sin(t * 1.3) * 0.08 + 0.04;
      laptopGroupRef.current.rotation.y = -0.26 + Math.sin(t * 0.55) * 0.05;
      laptopGroupRef.current.rotation.z = Math.cos(t * 0.7) * 0.015;
    }

    // Orbiting 3D glass tiles (kept well within canvas bounds)
    if (orbitGroupRef.current && !reducedMotion) {
      orbitGroupRef.current.children.forEach((child, i) => {
        const angle = (i / TECH_TILES.length) * Math.PI * 2 + t * 0.34;
        const rx = 2.05;
        const rz = 1.38;
        child.position.set(
          Math.cos(angle) * rx,
          Math.sin(angle) * 0.34 + Math.sin(t * 1.4 + i) * 0.05,
          Math.sin(angle) * rz
        );
        child.lookAt(camera.position);
      });
    }

    // Throttled animated code rendering onto the 3D screen
    if (t - lastDrawRef.current > 0.07) {
      lastDrawRef.current = t;
      const ctx = screenCanvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, 640, 400);

        // macOS-style window header
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 0, 640, 32);
        ['#f87171', '#fbbf24', '#34d399'].forEach((dotColor, idx) => {
          ctx.fillStyle = dotColor;
          ctx.beginPath();
          ctx.arc(22 + idx * 20, 16, 5.5, 0, Math.PI * 2);
          ctx.fill();
        });

        const cycle = reducedMotion ? 1 : (t * 0.35) % 1.45;
        const totalChars = CODE_LINES.reduce((acc, l) => acc + l.text.length, 0);
        const visibleChars = reducedMotion ? totalChars : Math.floor(Math.min(1, cycle) * totalChars);

        let remaining = visibleChars;
        ctx.font = '600 19px "JetBrains Mono", monospace';
        CODE_LINES.forEach((line, idx) => {
          const y = 74 + idx * 36;
          ctx.fillStyle = '#475569';
          ctx.fillText(String(idx + 1).padStart(2, '0'), 18, y);

          if (remaining > 0) {
            const slice = line.text.slice(0, remaining);
            ctx.fillStyle = line.color;
            ctx.fillText(slice, 60, y);

            if (remaining <= line.text.length && Math.floor(t * 2.5) % 2 === 0) {
              const textW = ctx.measureText(slice).width;
              ctx.fillStyle = '#34d399';
              ctx.fillRect(64 + textW, y - 15, 9, 20);
            }
            remaining -= line.text.length;
          }
        });

        screenTexture.needsUpdate = true;
      }
    }
  });

  return (
    <group ref={rootGroupRef}>
      {/* Procedural Studio Reflections (zero external HDRI fetch) */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[0, 5, 2]} scale={[8, 4, 1]} rotation={[Math.PI / 2, 0, 0]} />
        <Lightformer form="rect" intensity={1.4} color="#d1fae5" position={[-5, 2, 3]} scale={[5, 4, 1]} rotation={[0, Math.PI / 3, 0]} />
        <Lightformer form="rect" intensity={1.4} color="#dbeafe" position={[5, 2, 3]} scale={[5, 4, 1]} rotation={[0, -Math.PI / 3, 0]} />
      </Environment>

      {/* Soft Studio Lighting */}
      <ambientLight intensity={0.75} color="#f8fafc" />
      <directionalLight position={[4, 6, 5]} intensity={1.3} color="#ffffff" />
      <directionalLight position={[-4, 3, -2]} intensity={0.6} color="#a7f3d0" />
      <pointLight position={[2, 1.5, 3]} intensity={0.5} color="#93c5fd" />

      {/* Main Larger Premium Metallic Laptop */}
      <group ref={laptopGroupRef} rotation={[0.12, -0.26, 0]} position={[0, 0.04, 0]} scale={1.04}>
        {/* Unibody Rounded Aluminum Base */}
        <RoundedBox args={[2.46, 0.068, 1.66]} radius={0.028} smoothness={4} position={[0, 0, 0]}>
          <meshStandardMaterial color="#dce4ec" metalness={0.82} roughness={0.22} />
        </RoundedBox>

        {/* Recessed Keyboard Well */}
        <RoundedBox args={[2.18, 0.012, 0.78]} radius={0.005} smoothness={2} position={[0, 0.032, -0.16]}>
          <meshStandardMaterial color="#334155" metalness={0.35} roughness={0.55} />
        </RoundedBox>

        {/* 52 Low-Profile Keycaps */}
        <instancedMesh ref={keycapsRef} args={[undefined, undefined, 52]}>
          <boxGeometry args={[0.132, 0.018, 0.112]} />
          <meshStandardMaterial color="#0f172a" metalness={0.15} roughness={0.48} />
        </instancedMesh>

        {/* Wide Glass Trackpad */}
        <RoundedBox args={[0.88, 0.006, 0.48]} radius={0.003} smoothness={2} position={[0, 0.034, 0.48]}>
          <meshStandardMaterial color="#cbd5e1" metalness={0.55} roughness={0.14} />
        </RoundedBox>

        {/* Slim Hinge */}
        <mesh position={[0, 0.042, -0.81]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.026, 0.026, 2.1, 16]} />
          <meshStandardMaterial color="#64748b" metalness={0.75} roughness={0.25} />
        </mesh>

        {/* Display Lid Group */}
        <group position={[0, 0.042, -0.81]} rotation={[-0.28, 0, 0]}>
          {/* Outer Aluminum Lid */}
          <RoundedBox args={[2.46, 1.62, 0.038]} radius={0.018} smoothness={4} position={[0, 0.82, 0]}>
            <meshStandardMaterial color="#cfd9e3" metalness={0.82} roughness={0.22} />
          </RoundedBox>

          {/* Ultra-Thin Dark Glass Bezel */}
          <mesh position={[0, 0.82, 0.02]}>
            <planeGeometry args={[2.38, 1.54]} />
            <meshStandardMaterial color="#090e1a" metalness={0.4} roughness={0.15} />
          </mesh>

          {/* Animated Code Display */}
          <mesh position={[0, 0.82, 0.022]}>
            <planeGeometry args={[2.3, 1.44]} />
            <meshBasicMaterial map={screenTexture} toneMapped={false} />
          </mesh>
        </group>

        {/* Thin, Elegant Translucent Mint & Blue Orbital Rings */}
        <mesh rotation={[Math.PI / 2.35, 0.32, 0.2]} position={[0, 0.42, 0]}>
          <torusGeometry args={[2.08, 0.011, 16, 110]} />
          <meshStandardMaterial
            color="#34d399"
            emissive="#10b981"
            emissiveIntensity={0.45}
            transparent
            opacity={0.58}
            roughness={0.2}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.6, -0.28, -0.15]} position={[0, 0.44, 0]}>
          <torusGeometry args={[2.22, 0.007, 16, 110]} />
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#3b82f6"
            emissiveIntensity={0.35}
            transparent
            opacity={0.38}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Floating 3D Glass Tech Tiles (Python, AI, Java, Git) */}
      <group ref={orbitGroupRef} position={[0, 0.36, 0]} rotation={[0.12, 0, -0.12]}>
        {TECH_TILES.map((item, idx) => {
          const angle = (idx / TECH_TILES.length) * Math.PI * 2;
          return (
            <group
              key={item.id}
              position={[
                Math.cos(angle) * 1.98,
                Math.sin(angle) * 0.32,
                Math.sin(angle) * 1.32,
              ]}
            >
              {/* Frosted 3D Glass Tile Backing */}
              <RoundedBox args={[0.56, 0.56, 0.045]} radius={0.07} smoothness={3}>
                <meshStandardMaterial
                  color="#ffffff"
                  emissive={item.glow}
                  emissiveIntensity={0.08}
                  metalness={0.1}
                  roughness={0.18}
                  transparent
                  opacity={0.82}
                />
              </RoundedBox>
              {/* Recognizable Logo Face */}
              <mesh position={[0, 0, 0.025]}>
                <planeGeometry args={[0.52, 0.52]} />
                <meshBasicMaterial map={tileTextures[idx]} transparent />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Soft Realistic Contact Shadow */}
      <ContactShadows
        position={[0, -1.05, 0]}
        opacity={0.34}
        scale={5.2}
        blur={2.5}
        far={2.6}
        color="#0f172a"
      />
    </group>
  );
};
