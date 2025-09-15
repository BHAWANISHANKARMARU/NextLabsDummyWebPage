'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Line, OrbitControls } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

function Node({ position, color }) {
  const ref = useRef();

  useFrame(({ clock }) => {
    if (ref.current) {
      const pulse = 0.6 + Math.sin(clock.getElapsedTime() * 2 + position[0]) * 0.1;
      ref.current.scale.setScalar(pulse);
    }
  });

  return (
    <Sphere ref={ref} args={[0.2, 16, 16]} position={position}>
      <meshStandardMaterial emissive={color} emissiveIntensity={1.5} color={color} />
    </Sphere>
  );
}

function Scene() {
  const nodes = useMemo(
    () => [
      { pos: [0, 0, 0], color: '#00aaff' }, // central infrastructure
      { pos: [2, 1, -1], color: '#ff4b4b' },
      { pos: [-2, -1, 1], color: '#4bff94' },
      { pos: [1.5, -2, 2], color: '#ff944b' },
      { pos: [-1.5, 2, -2], color: '#4b94ff' },
    ],
    []
  );

  const edges = useMemo(
    () => [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 4],
      [3, 4],
    ],
    []
  );

  return (
    <group>
      {nodes.map((node, i) => (
        <Node key={i} position={node.pos} color={node.color} />
      ))}
      {edges.map(([a, b], i) => (
        <Line
          key={i}
          points={[nodes[a].pos, nodes[b].pos]}
          color="#ffffff"
          lineWidth={1}
          transparent
          opacity={0.6}
        />
      ))}
    </group>
  );
}

export default function DataNetworkScene() {
  return (
    <Canvas style={{ height: '600px',width: '100%' }}>
      <ambientLight intensity={0.3} />
      <pointLight position={[6, 5, 5]} intensity={1.2} />
      <Scene />
      <OrbitControls autoRotate autoRotateSpeed={0.6} enableZoom={false} />
    </Canvas>
  );
}
