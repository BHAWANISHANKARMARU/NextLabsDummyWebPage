"use client";
import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

export default function NeonGlobe({ width = "100%", height = "700px" }) {
  return (
    <div style={{ width, height }}>
      <Canvas camera={{ position: [0, 0, 6], fov: 40 }}>
        <color attach="background" args={["#050510"]} />
        <ambientLight intensity={0.4} />
        <directionalLight intensity={1.5} position={[5, 5, 5]} />

        <Globe />

        <OrbitControls enablePan={false} enableZoom={true} />
        <EffectComposer>
          <Bloom
            intensity={0.5}
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}

function Globe() {
  const globeRef = useRef();
  const earthTexture = useTexture('data:image/jpeg;base64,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');

  const globeGeo = useMemo(() => new THREE.SphereGeometry(1.6, 128, 128), []);

  const globeMat = useMemo(() => {
    return new THREE.MeshStandardMaterial({
        map: earthTexture,
    });
  }, [earthTexture]);

  // Atmosphere glow
  const atmoMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { glowColor: { value: new THREE.Color("#39d0ff") } },
        vertexShader: `
          varying vec3 vNormal;
          void main(){
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vNormal;
          uniform vec3 glowColor;
          void main(){
            float intensity = pow(0.6 - dot(vNormal, vec3(0.0,0.0,1.0)), 2.0);
            gl_FragColor = vec4(glowColor * intensity, intensity);
          }
        `,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
      }),
    []
  );


  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (globeRef.current) globeRef.current.rotation.y = t * 0.08;
  });

  return (
    <group>
      <mesh ref={globeRef} geometry={globeGeo} material={globeMat} />
      <mesh scale={1.1} material={atmoMat}>
        <sphereGeometry args={[1.6, 64, 64]} />
      </mesh>
      <Satellites />
    </group>
  );
}

function Satellites() {
  const satellites = useMemo(() => {
    const satData = [];
    for (let i = 0; i < 3; i++) {
      const radius = 1.8 + Math.random() * 0.5;
      const speed = 0.1 + Math.random() * 0.2;
      const initialAngle = Math.random() * Math.PI * 2;
      satData.push({ radius, speed, initialAngle, ref: React.createRef() });
    }
    return satData;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    satellites.forEach(sat => {
      if (sat.ref.current) {
        const angle = sat.initialAngle + t * sat.speed;
        sat.ref.current.position.x = sat.radius * Math.cos(angle);
        sat.ref.current.position.z = sat.radius * Math.sin(angle);
      }
    });
  });

  return (
    <group>
      {satellites.map((sat, i) => (
        <mesh key={i} ref={sat.ref}>
          <boxGeometry args={[0.1, 0.1, 0.1]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
}
