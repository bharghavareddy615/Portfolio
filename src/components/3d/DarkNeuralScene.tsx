import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface DarkNeuralSceneProps {
  reducedMotion: boolean;
}

interface EdgePair {
  a: THREE.Vector3;
  b: THREE.Vector3;
}

export const DarkNeuralScene: React.FC<DarkNeuralSceneProps> = ({ reducedMotion }) => {
  const rootGroupRef = useRef<THREE.Group>(null);
  const globeGroupRef = useRef<THREE.Group>(null);
  const orbitalRingRef = useRef<THREE.Mesh>(null);
  const pulsesRef = useRef<THREE.InstancedMesh>(null);

  // Build Fibonacci sphere nodes, edges, and ambient particles
  const { nodes, edges, lineGeometry, particleGeometry, pulseEdges } = useMemo(() => {
    const nodeCount = 38;
    const radius = 1.42;
    const pts: THREE.Vector3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      pts.push(new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius));
    }

    // Connect nearby nodes to form neural mesh
    const pairs: EdgePair[] = [];
    const positions: number[] = [];
    const colors: number[] = [];
    const cyan = new THREE.Color('#22d3ee');
    const violet = new THREE.Color('#8b5cf6');

    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dist = pts[i].distanceTo(pts[j]);
        if (dist < 1.18) {
          pairs.push({ a: pts[i], b: pts[j] });
          positions.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
          colors.push(cyan.r, cyan.g, cyan.b, violet.r, violet.g, violet.b);
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    lineGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    // Ambient floating particles (deterministic golden-ratio distribution)
    const partCount = 110;
    const partPos = new Float32Array(partCount * 3);
    for (let i = 0; i < partCount; i++) {
      const pr = 1.85 + ((i * 37) % 100) / 100 * 1.4;
      const pTheta = i * 2.399963229728653;
      const pPhi = Math.acos(1 - (2 * (i + 0.5)) / partCount);
      partPos[i * 3] = pr * Math.sin(pPhi) * Math.cos(pTheta);
      partPos[i * 3 + 1] = pr * Math.sin(pPhi) * Math.sin(pTheta);
      partPos[i * 3 + 2] = pr * Math.cos(pPhi);
    }
    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute('position', new THREE.BufferAttribute(partPos, 3));

    // Pick 22 edges for animated signal pulses
    const selectedPulses: EdgePair[] = [];
    const step = Math.max(1, Math.floor(pairs.length / 22));
    for (let i = 0; i < pairs.length && selectedPulses.length < 22; i += step) {
      selectedPulses.push(pairs[i]);
    }

    return {
      nodes: pts,
      edges: pairs,
      lineGeometry: lineGeo,
      particleGeometry: partGeo,
      pulseEdges: selectedPulses,
    };
  }, []);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
      particleGeometry.dispose();
    };
  }, [lineGeometry, particleGeometry]);

  const pulseDummy = useMemo(() => new THREE.Object3D(), []);
  const pulseVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Cursor-responsive parallax on root group (compatible with OrbitControls)
    if (rootGroupRef.current && !reducedMotion) {
      rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.y,
        state.pointer.x * 0.25,
        0.06
      );
      rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.x,
        -state.pointer.y * 0.15,
        0.06
      );
    }

    if (globeGroupRef.current && !reducedMotion) {
      globeGroupRef.current.rotation.y = t * 0.22;
      globeGroupRef.current.rotation.x = Math.sin(t * 0.35) * 0.1;
      globeGroupRef.current.position.y = 0.22 + Math.sin(t * 1.1) * 0.05;
    }

    if (orbitalRingRef.current && !reducedMotion) {
      orbitalRingRef.current.rotation.z = t * 0.18;
    }

    // Animate glowing neural signal pulses along edges
    if (pulsesRef.current && pulseEdges.length > 0) {
      for (let i = 0; i < pulseEdges.length; i++) {
        const edge = pulseEdges[i];
        const progress = reducedMotion ? 0.5 : (t * 0.55 + i * 0.19) % 1;
        pulseVec.lerpVectors(edge.a, edge.b, progress);
        pulseDummy.position.copy(pulseVec);
        const scale = reducedMotion ? 0.8 : 0.75 + Math.sin(progress * Math.PI) * 0.6;
        pulseDummy.scale.setScalar(scale);
        pulseDummy.updateMatrix();
        pulsesRef.current.setMatrixAt(i, pulseDummy.matrix);
      }
      pulsesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootGroupRef} scale={0.9} position={[0, 0.06, 0]}>
      {/* Futuristic AI Lighting */}
      <ambientLight intensity={0.45} color="#1e1b4b" />
      <pointLight position={[3, 3, 4]} intensity={2.2} color="#22d3ee" />
      <pointLight position={[-3, -2, 3]} intensity={2.0} color="#8b5cf6" />
      <pointLight position={[0, -2.5, 0]} intensity={1.4} color="#a855f7" />

      {/* Rotating Neural Network Globe */}
      <group ref={globeGroupRef} position={[0, 0.2, 0]}>
        {/* Deep Blue Inner Core Glow */}
        <mesh>
          <sphereGeometry args={[1.05, 32, 32]} />
          <meshStandardMaterial
            color="#0ea5e9"
            emissive="#1d4ed8"
            emissiveIntensity={0.65}
            transparent
            opacity={0.22}
            roughness={0.2}
          />
        </mesh>

        {/* Outer Cyan Wireframe Boundary */}
        <mesh>
          <sphereGeometry args={[1.45, 24, 24]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.14} />
        </mesh>

        {/* Neural Network Edges */}
        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial vertexColors transparent opacity={0.72} />
        </lineSegments>

        {/* Neural Network Nodes */}
        {nodes.map((pos, idx) => (
          <mesh key={idx} position={[pos.x, pos.y, pos.z]}>
            <sphereGeometry args={[0.048, 12, 12]} />
            <meshStandardMaterial
              color="#e0f2fe"
              emissive={idx % 2 === 0 ? '#22d3ee' : '#a855f7'}
              emissiveIntensity={1.6}
              toneMapped={false}
            />
          </mesh>
        ))}

        {/* Travelling Neural Signal Pulses */}
        {edges.length > 0 && (
          <instancedMesh ref={pulsesRef} args={[undefined, undefined, pulseEdges.length]}>
            <sphereGeometry args={[0.036, 10, 10]} />
            <meshBasicMaterial color="#67e8f9" toneMapped={false} />
          </instancedMesh>
        )}
      </group>

      {/* Tilted Violet Orbital Ring (Design 4) */}
      <mesh ref={orbitalRingRef} position={[0, 0.2, 0]} rotation={[1.28, 0.36, 0]}>
        <torusGeometry args={[2.18, 0.024, 16, 96]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#8b5cf6"
          emissiveIntensity={1.2}
          toneMapped={false}
        />
      </mesh>

      {/* Ambient Floating Particles */}
      <points geometry={particleGeometry}>
        <pointsMaterial color="#67e8f9" size={0.032} transparent opacity={0.55} sizeAttenuation />
      </points>

      {/* Glowing Holographic Base Ring & Disc (Design 4) */}
      <group position={[0, -1.55, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.55, 0.035, 16, 80]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#8b5cf6"
            emissiveIntensity={1.4}
            toneMapped={false}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
          <circleGeometry args={[1.52, 64]} />
          <meshBasicMaterial color="#4c1d95" transparent opacity={0.28} />
        </mesh>
      </group>
    </group>
  );
};
