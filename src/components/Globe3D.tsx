import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, Float } from "@react-three/drei";
import * as THREE from "three";

function Globe() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Stylized Earth core */}
      <Sphere args={[2, 64, 64]}>
        <meshStandardMaterial 
          color="#022c22" // Dark green
          roughness={0.7} 
          metalness={0.3} 
          wireframe={true}
          transparent={true}
          opacity={0.3}
        />
      </Sphere>

      {/* Solid Inner Core */}
      <Sphere args={[1.9, 64, 64]}>
        <meshStandardMaterial 
          color="#064e3b" // Deep emerald
          roughness={0.9} 
          metalness={0.1} 
        />
      </Sphere>
      
      {/* Glow / Atmosphere */}
      <Sphere args={[2.1, 32, 32]}>
        <meshBasicMaterial 
          color="#10b981" // Primary green
          transparent={true} 
          opacity={0.15} 
          side={THREE.BackSide} 
          blending={THREE.AdditiveBlending}
        />
      </Sphere>
      
      {/* Stylized Markers for Active Export Regions */}
      {/* UAE/Gulf */}
      <GlobeMarker position={[1.4, 0.8, 1.1]} color="#eab308" />
      {/* Nepal */}
      <GlobeMarker position={[1.2, 1.2, 1.0]} color="#10b981" />
      {/* Bangladesh */}
      <GlobeMarker position={[1.0, 0.9, 1.5]} color="#10b981" />
      {/* General Southeast Asia direction */}
      <GlobeMarker position={[0.5, 0.5, 1.8]} color="#94a3b8" opacity={0.5} />
    </group>
  );
}

function GlobeMarker({ position, color, opacity = 1 }: { position: [number, number, number], color: string, opacity?: number }) {
  return (
    <Float speed={2} rotationIntensity={0} floatIntensity={0.5}>
      <mesh position={position}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color={color} transparent={true} opacity={opacity} />
        <pointLight color={color} intensity={0.8 * opacity} distance={2} />
      </mesh>
    </Float>
  );
}

export default function Globe3D() {
  return (
    <div className="w-full aspect-square max-h-[500px] relative z-10">
      <Canvas camera={{ position: [0, 0, 5], fov: 55 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 5, 5]} intensity={2} color="#ffffff" />
        <pointLight position={[-10, -5, -5]} intensity={1} color="#10b981" />
        <Globe />
      </Canvas>
    </div>
  );
}
