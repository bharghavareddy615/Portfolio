import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface EducationScene3DProps {
  scrollProgress: number;
  activeIndex: number;
  theme: 'light' | 'dark';
  reducedMotion: boolean;
}

function createBookSpineTexture(label: string, bg: string, textColor: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 256, 64);

    // Subtle embossed gold/silver accent lines on spine ends
    ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.fillRect(14, 8, 6, 48);
    ctx.fillRect(236, 8, 6, 48);

    ctx.fillStyle = textColor;
    ctx.font = '700 22px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 128, 33);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPageEdgeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f6f3ea';
    ctx.fillRect(0, 0, 64, 128);
    ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
    for (let y = 4; y < 128; y += 6) {
      ctx.fillRect(0, y, 64, 1.5);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface RealisticBookProps {
  position: [number, number, number];
  rotationY: number;
  width: number;
  depth: number;
  height: number;
  coverColor: string;
  spineTexture: THREE.CanvasTexture;
  pageTexture: THREE.CanvasTexture;
}

const RealisticBook: React.FC<RealisticBookProps> = ({
  position,
  rotationY,
  width,
  depth,
  height,
  coverColor,
  spineTexture,
  pageTexture,
}) => {
  const coverThickness = 0.032;
  const pageHeight = height - coverThickness * 2;

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Bottom Hardcover */}
      <RoundedBox
        args={[width, coverThickness, depth]}
        radius={0.014}
        smoothness={3}
        position={[0, -height / 2 + coverThickness / 2, 0]}
      >
        <meshStandardMaterial color={coverColor} roughness={0.28} metalness={0.24} />
      </RoundedBox>

      {/* Top Hardcover */}
      <RoundedBox
        args={[width, coverThickness, depth]}
        radius={0.014}
        smoothness={3}
        position={[0, height / 2 - coverThickness / 2, 0]}
      >
        <meshStandardMaterial color={coverColor} roughness={0.28} metalness={0.24} />
      </RoundedBox>

      {/* Detailed Cream White Pages Block */}
      <RoundedBox
        args={[width - 0.06, pageHeight, depth - 0.05]}
        radius={0.01}
        smoothness={2}
        position={[0.015, 0, -0.015]}
      >
        <meshStandardMaterial map={pageTexture} roughness={0.75} metalness={0.03} />
      </RoundedBox>

      {/* Curved Front Spine */}
      <mesh position={[0, 0, depth / 2 - 0.01]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[height / 2, height / 2, width, 16, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color={coverColor} roughness={0.26} metalness={0.26} />
      </mesh>

      {/* Spine Label */}
      <mesh position={[0, 0, depth / 2 + height / 2 - 0.008]}>
        <planeGeometry args={[width * 0.84, height * 0.68]} />
        <meshBasicMaterial map={spineTexture} />
      </mesh>
    </group>
  );
};

export const EducationScene3D: React.FC<EducationScene3DProps> = ({
  scrollProgress,
  activeIndex,
  theme,
  reducedMotion,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const capRef = useRef<THREE.Group>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const { camera } = useThree();

  const isDark = theme === 'dark';

  const spineTextures = useMemo(
    () => [
      createBookSpineTexture('B.Tech', isDark ? '#0891b2' : '#10b981', '#ffffff'),
      createBookSpineTexture('Intermediate', isDark ? '#334155' : '#e2e8f0', isDark ? '#e2e8f0' : '#0f172a'),
      createBookSpineTexture('Schooling', isDark ? '#4c1d95' : '#f5d08a', isDark ? '#e9d5ff' : '#1e293b'),
    ],
    [isDark]
  );

  const pageTexture = useMemo(() => createPageEdgeTexture(), []);

  // Curved 3D Emerald/Cyan Glass Timeline Ribbon clearly sweeping around & behind cards
  const ribbonGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.6, 1.55, -0.95),
      new THREE.Vector3(2.45, 1.48, -1.55),
      new THREE.Vector3(3.45, 0.7, -1.1),
      new THREE.Vector3(0.15, 0.08, -0.95),
      new THREE.Vector3(3.2, -0.58, -1.45),
      new THREE.Vector3(2.1, -1.32, -1.05),
      new THREE.Vector3(-0.35, -1.46, -0.7),
    ]);
    return new THREE.TubeGeometry(curve, 120, 0.088, 18, false);
  }, []);

  useEffect(() => {
    return () => {
      ribbonGeometry.dispose();
      pageTexture.dispose();
      spineTextures.forEach((t) => t.dispose());
    };
  }, [ribbonGeometry, pageTexture, spineTextures]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Smooth scroll-driven 3D camera movement along the timeline
    const targetCamY = reducedMotion ? 0.05 : 0.45 - scrollProgress * 0.9;
    const targetCamX = reducedMotion ? 0.0 : -0.1 + Math.sin(scrollProgress * Math.PI) * 0.35;
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.06);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.06);
    camera.lookAt(0.15, targetCamY * 0.35, -0.2);

    // Subtle mouse-responsive parallax
    if (rootRef.current && !reducedMotion) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        state.pointer.x * 0.12,
        0.05
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -state.pointer.y * 0.07,
        0.05
      );
    }

    // Natural floating graduation cap above the B.Tech book
    if (capRef.current && !reducedMotion) {
      capRef.current.position.y = 0.42 + Math.sin(t * 1.45) * 0.045;
      capRef.current.rotation.y = -0.32 + Math.sin(t * 0.55) * 0.08;
      capRef.current.rotation.z = -0.06 + Math.cos(t * 0.8) * 0.025;
    }

    if (orbitRef.current && !reducedMotion) {
      orbitRef.current.rotation.y = t * 0.32;
    }

    // Active milestone node pulse
    nodeRefs.current.forEach((node, idx) => {
      if (!node) return;
      const isActive = idx === activeIndex;
      const targetScale = isActive ? 1.45 + (reducedMotion ? 0 : Math.sin(t * 3.0) * 0.12) : 0.88;
      node.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
    });
  });

  const accentColor = isDark ? '#22d3ee' : '#10b981';
  const secondaryColor = isDark ? '#8b5cf6' : '#fbbf24';

  return (
    <group ref={rootRef} scale={0.9}>
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[0, 5, 3]} scale={[8, 4, 1]} rotation={[Math.PI / 2, 0, 0]} />
        <Lightformer form="rect" intensity={1.4} color={isDark ? '#22d3ee' : '#a7f3d0'} position={[-5, 2, 2]} scale={[5, 4, 1]} rotation={[0, Math.PI / 3, 0]} />
        <Lightformer form="rect" intensity={1.1} color="#fef3c7" position={[4, 2, 3]} scale={[4, 3, 1]} rotation={[0, -Math.PI / 3, 0]} />
      </Environment>

      <ambientLight intensity={isDark ? 0.55 : 0.85} />
      <directionalLight position={[4, 6, 5]} intensity={1.3} color="#ffffff" />
      <pointLight position={[-2.2, 1.5, 2.2]} intensity={1.0} color={accentColor} />

      {/* LEFT: Realistic 3D Books Stack + Floating Graduation Cap + Glowing Orbit Rings */}
      <group position={[-2.25, -0.35, 0.2]}>
        {/* Sleek Circular Pedestal */}
        <mesh position={[0, -0.98, 0]}>
          <cylinderGeometry args={[1.18, 1.28, 0.15, 48]} />
          <meshStandardMaterial
            color={isDark ? '#0f172a' : '#e6efea'}
            metalness={0.5}
            roughness={0.22}
          />
        </mesh>
        <mesh position={[0, -0.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.19, 0.016, 12, 64]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.15} />
        </mesh>

        {/* Bottom Book: Schooling */}
        <RealisticBook
          position={[0, -0.74, 0]}
          rotationY={0.14}
          width={1.48}
          depth={1.04}
          height={0.26}
          coverColor={isDark ? '#4c1d95' : '#f5d08a'}
          spineTexture={spineTextures[2]}
          pageTexture={pageTexture}
        />

        {/* Middle Book: Intermediate */}
        <RealisticBook
          position={[-0.04, -0.45, 0.02]}
          rotationY={-0.1}
          width={1.4}
          depth={0.98}
          height={0.25}
          coverColor={isDark ? '#334155' : '#e2e8f0'}
          spineTexture={spineTextures[1]}
          pageTexture={pageTexture}
        />

        {/* Top Book: B.Tech */}
        <RealisticBook
          position={[0.03, -0.17, 0]}
          rotationY={0.08}
          width={1.34}
          depth={0.92}
          height={0.25}
          coverColor={isDark ? '#0891b2' : '#10b981'}
          spineTexture={spineTextures[0]}
          pageTexture={pageTexture}
        />

        {/* Floating Graduation Cap above the B.Tech Book */}
        <group ref={capRef} position={[0.02, 0.42, 0]} rotation={[0.14, -0.32, -0.06]}>
          <mesh position={[0, -0.1, 0]}>
            <cylinderGeometry args={[0.36, 0.4, 0.22, 24]} />
            <meshStandardMaterial color="#1e293b" roughness={0.42} metalness={0.15} />
          </mesh>
          <RoundedBox args={[1.02, 0.05, 1.02]} radius={0.018} smoothness={3} position={[0, 0.04, 0]}>
            <meshStandardMaterial color="#0f172a" roughness={0.32} metalness={0.25} />
          </RoundedBox>
          <mesh position={[0, 0.075, 0]}>
            <sphereGeometry args={[0.042, 12, 12]} />
            <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.65} />
          </mesh>
          <mesh position={[0.36, -0.1, 0.36]} rotation={[0, 0, 0.2]}>
            <cylinderGeometry args={[0.014, 0.032, 0.34, 10]} />
            <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.5} />
          </mesh>
        </group>

        {/* Thin Glowing Orbit Rings */}
        <group ref={orbitRef} position={[0, -0.25, 0]}>
          <mesh rotation={[1.22, 0.35, 0]}>
            <torusGeometry args={[1.25, 0.01, 12, 80]} />
            <meshStandardMaterial color={secondaryColor} emissive={secondaryColor} emissiveIntensity={1.1} transparent opacity={0.7} />
          </mesh>
          <mesh rotation={[1.36, -0.4, 0.2]}>
            <torusGeometry args={[1.36, 0.007, 12, 80]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.95} transparent opacity={0.55} />
          </mesh>
        </group>
      </group>

      {/* RIGHT/BACKGROUND: Curved 3D Emerald/Cyan Glass Timeline Ribbon (strictly behind cards) */}
      <group position={[0.5, 0, 0]}>
        <mesh geometry={ribbonGeometry}>
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={isDark ? 0.65 : 0.45}
            metalness={0.4}
            roughness={0.14}
            transparent
            opacity={0.76}
          />
        </mesh>

        {/* Vertical Timeline Stem */}
        <mesh position={[-0.78, 0, -0.45]}>
          <cylinderGeometry args={[0.018, 0.018, 2.55, 16]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.65} />
        </mesh>

        {/* 3 Glowing Milestone Nodes */}
        {[0.95, 0.0, -0.95].map((yPos, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              nodeRefs.current[idx] = el;
            }}
            position={[-0.78, yPos, -0.42]}
          >
            <sphereGeometry args={[0.085, 16, 16]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive={idx === activeIndex ? secondaryColor : accentColor}
              emissiveIntensity={idx === activeIndex ? 1.8 : 0.9}
              toneMapped={false}
            />
          </mesh>
        ))}

        {/* Glowing Base Ring */}
        <mesh position={[1.15, -1.45, -1.1]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.95, 0.025, 16, 80]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.9} transparent opacity={0.55} />
        </mesh>
      </group>

      <ContactShadows position={[0, -1.48, 0]} opacity={0.28} scale={10} blur={2.5} far={3} />
    </group>
  );
};
