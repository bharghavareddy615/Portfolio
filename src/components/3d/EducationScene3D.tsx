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
    ctx.fillStyle = textColor;
    ctx.font = '700 24px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 128, 33);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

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
      createBookSpineTexture('Intermediate', isDark ? '#334155' : '#f1f5f9', isDark ? '#e2e8f0' : '#0f172a'),
      createBookSpineTexture('Schooling', isDark ? '#4c1d95' : '#fde68a', isDark ? '#e9d5ff' : '#1e293b'),
    ],
    [isDark]
  );

  // Curved 3D Emerald/Cyan Glass Timeline Ribbon (CatmullRomCurve3)
  const ribbonGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.6, 1.35, -0.5),
      new THREE.Vector3(2.2, 1.25, -0.9),
      new THREE.Vector3(3.1, 0.55, -0.2),
      new THREE.Vector3(0.4, 0.05, 0.2),
      new THREE.Vector3(2.7, -0.55, -0.7),
      new THREE.Vector3(1.8, -1.25, -0.2),
      new THREE.Vector3(-0.3, -1.38, 0.35),
    ]);
    return new THREE.TubeGeometry(curve, 96, 0.065, 16, false);
  }, []);

  useEffect(() => {
    return () => {
      ribbonGeometry.dispose();
      spineTextures.forEach((t) => t.dispose());
    };
  }, [ribbonGeometry, spineTextures]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Scroll-driven 3D camera movement along the timeline
    const targetCamY = reducedMotion ? 0.1 : 0.65 - scrollProgress * 1.25;
    const targetCamX = reducedMotion ? 0.2 : -0.15 + Math.sin(scrollProgress * Math.PI) * 0.45;
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.07);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.07);
    camera.lookAt(0.35, targetCamY * 0.45, 0);

    // Mouse-responsive parallax
    if (rootRef.current && !reducedMotion) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        state.pointer.x * 0.14,
        0.05
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -state.pointer.y * 0.08,
        0.05
      );
    }

    // Gentle floating graduation cap & orbit rings
    if (capRef.current && !reducedMotion) {
      capRef.current.position.y = 0.72 + Math.sin(t * 1.5) * 0.035;
      capRef.current.rotation.y = -0.35 + Math.sin(t * 0.6) * 0.08;
    }
    if (orbitRef.current && !reducedMotion) {
      orbitRef.current.rotation.y = t * 0.35;
    }

    // Highlight active timeline node
    nodeRefs.current.forEach((node, idx) => {
      if (!node) return;
      const isActive = idx === activeIndex;
      const targetScale = isActive ? 1.45 + (reducedMotion ? 0 : Math.sin(t * 3.2) * 0.12) : 0.9;
      node.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
    });
  });

  const accentColor = isDark ? '#22d3ee' : '#10b981';
  const secondaryColor = isDark ? '#8b5cf6' : '#fbbf24';

  return (
    <group ref={rootRef}>
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2} color="#ffffff" position={[0, 5, 3]} scale={[8, 4, 1]} rotation={[Math.PI / 2, 0, 0]} />
        <Lightformer form="rect" intensity={1.3} color={isDark ? '#22d3ee' : '#a7f3d0'} position={[-5, 2, 2]} scale={[5, 4, 1]} rotation={[0, Math.PI / 3, 0]} />
      </Environment>

      <ambientLight intensity={isDark ? 0.55 : 0.85} />
      <directionalLight position={[4, 6, 5]} intensity={1.25} color="#ffffff" />
      <pointLight position={[-2.2, 1.5, 2]} intensity={1.1} color={accentColor} />

      {/* LEFT: 3D Books Stack + Graduation Cap + Glowing Orbit Rings on Pedestal */}
      <group position={[-2.15, -0.35, 0.3]}>
        {/* Pedestal */}
        <mesh position={[0, -0.95, 0]}>
          <cylinderGeometry args={[1.15, 1.25, 0.16, 48]} />
          <meshStandardMaterial
            color={isDark ? '#0f172a' : '#e2ece7'}
            metalness={0.45}
            roughness={0.25}
          />
        </mesh>
        <mesh position={[0, -0.86, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.16, 0.018, 12, 64]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.1} />
        </mesh>

        {/* Bottom Book: Schooling */}
        <group position={[0, -0.66, 0]} rotation={[0, 0.14, 0]}>
          <RoundedBox args={[1.45, 0.28, 1.05]} radius={0.04} smoothness={3}>
            <meshStandardMaterial color={isDark ? '#4c1d95' : '#fde68a'} roughness={0.35} />
          </RoundedBox>
          <mesh position={[0, 0, 0.53]}>
            <planeGeometry args={[1.28, 0.22]} />
            <meshBasicMaterial map={spineTextures[2]} />
          </mesh>
        </group>

        {/* Middle Book: Intermediate */}
        <group position={[-0.04, -0.34, 0.02]} rotation={[0, -0.1, 0]}>
          <RoundedBox args={[1.38, 0.26, 0.98]} radius={0.04} smoothness={3}>
            <meshStandardMaterial color={isDark ? '#334155' : '#f1f5f9'} roughness={0.35} />
          </RoundedBox>
          <mesh position={[0, 0, 0.495]}>
            <planeGeometry args={[1.2, 0.2]} />
            <meshBasicMaterial map={spineTextures[1]} />
          </mesh>
        </group>

        {/* Top Book: B.Tech */}
        <group position={[0.03, -0.02, 0]} rotation={[0, 0.08, 0]}>
          <RoundedBox args={[1.32, 0.26, 0.92]} radius={0.04} smoothness={3}>
            <meshStandardMaterial color={isDark ? '#0891b2' : '#10b981'} roughness={0.28} metalness={0.15} />
          </RoundedBox>
          <mesh position={[0, 0, 0.465]}>
            <planeGeometry args={[1.16, 0.2]} />
            <meshBasicMaterial map={spineTextures[0]} />
          </mesh>
        </group>

        {/* Graduation Cap */}
        <group ref={capRef} position={[0.02, 0.72, 0]} rotation={[0.12, -0.35, -0.08]}>
          {/* Skullcap */}
          <mesh position={[0, -0.1, 0]}>
            <cylinderGeometry args={[0.38, 0.42, 0.24, 24]} />
            <meshStandardMaterial color="#1e293b" roughness={0.45} />
          </mesh>
          {/* Mortarboard */}
          <RoundedBox args={[1.05, 0.055, 1.05]} radius={0.02} smoothness={2} position={[0, 0.05, 0]}>
            <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.2} />
          </RoundedBox>
          {/* Gold Button & Tassel */}
          <mesh position={[0, 0.09, 0]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[0.38, -0.1, 0.38]} rotation={[0, 0, 0.2]}>
            <cylinderGeometry args={[0.015, 0.035, 0.36, 10]} />
            <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.5} />
          </mesh>
        </group>

        {/* Glowing Orbit Rings around Books */}
        <group ref={orbitRef} position={[0, -0.15, 0]}>
          <mesh rotation={[1.2, 0.35, 0]}>
            <torusGeometry args={[1.28, 0.012, 12, 80]} />
            <meshStandardMaterial color={secondaryColor} emissive={secondaryColor} emissiveIntensity={1.1} transparent opacity={0.7} />
          </mesh>
          <mesh rotation={[1.35, -0.4, 0.2]}>
            <torusGeometry args={[1.4, 0.008, 12, 80]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.9} transparent opacity={0.55} />
          </mesh>
        </group>
      </group>

      {/* RIGHT: Curved 3D Emerald/Cyan Glass Timeline Ribbon + Vertical Stem & Glowing Nodes */}
      <group position={[0.45, 0, 0]}>
        <mesh geometry={ribbonGeometry}>
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={isDark ? 0.55 : 0.32}
            metalness={0.35}
            roughness={0.18}
            transparent
            opacity={0.58}
          />
        </mesh>

        {/* Vertical Timeline Stem */}
        <mesh position={[-0.75, 0, 0.1]}>
          <cylinderGeometry args={[0.02, 0.02, 2.55, 16]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.7} />
        </mesh>

        {/* 3 Glowing Milestone Nodes */}
        {[0.95, 0.0, -0.95].map((yPos, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              nodeRefs.current[idx] = el;
            }}
            position={[-0.75, yPos, 0.12]}
          >
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive={idx === activeIndex ? secondaryColor : accentColor}
              emissiveIntensity={idx === activeIndex ? 1.8 : 0.9}
              toneMapped={false}
            />
          </mesh>
        ))}

        {/* Glowing Base Ring */}
        <mesh position={[1.15, -1.42, -0.25]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.95, 0.028, 16, 80]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.95} transparent opacity={0.65} />
        </mesh>
      </group>

      <ContactShadows position={[0, -1.48, 0]} opacity={0.28} scale={9} blur={2.4} far={3} />
    </group>
  );
};
