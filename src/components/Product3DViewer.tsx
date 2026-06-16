import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls, Sphere, Box, Cylinder } from "@react-three/drei";
import * as THREE from "three";
import { Product3DConfig } from "@/lib/data/products";

function PowderShape({ color, secondaryColor }: { color: string, secondaryColor?: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1.8, 64, 64]}>
        <MeshDistortMaterial 
          color={color} 
          distort={0.4} 
          speed={2} 
          roughness={0.8} 
          metalness={0.1}
          wireframe={false}
        />
      </Sphere>
      {/* Surrounding particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh key={i} position={[(Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6]}>
          <sphereGeometry args={[Math.random() * 0.15 + 0.05, 16, 16]} />
          <meshStandardMaterial color={secondaryColor || color} roughness={0.9} />
        </mesh>
      ))}
    </Float>
  );
}

function GrainsShape({ color, secondaryColor }: { color: string, secondaryColor?: string }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: 50 }).map((_, i) => (
        <Float key={i} speed={Math.random() * 2 + 1} rotationIntensity={2} floatIntensity={2} 
               position={[(Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4]}>
          <mesh>
            <sphereGeometry args={[Math.random() * 0.2 + 0.1, 16, 16]} />
            <meshStandardMaterial color={Math.random() > 0.5 ? color : (secondaryColor || color)} roughness={0.5} metalness={0.1} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function ChunksShape({ color, secondaryColor }: { color: string, secondaryColor?: string }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: 15 }).map((_, i) => (
        <Float key={i} speed={1.5} rotationIntensity={1.5} floatIntensity={1.5} 
               position={[(Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4]}>
          <Box args={[Math.random() * 0.6 + 0.3, Math.random() * 0.6 + 0.3, Math.random() * 0.6 + 0.3]}>
            <meshStandardMaterial color={Math.random() > 0.5 ? color : (secondaryColor || color)} roughness={0.9} metalness={0.1} />
          </Box>
        </Float>
      ))}
    </group>
  );
}

function JarShape({ color, secondaryColor }: { color: string, secondaryColor?: string }) {
  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.5}>
      <group>
        {/* Jar body */}
        <Cylinder args={[1.2, 1.2, 2.5, 32]}>
          <meshStandardMaterial color="#ffffff" transparent={true} opacity={0.3} roughness={0.1} metalness={0.9} />
        </Cylinder>
        {/* Jar content */}
        <Cylinder args={[1.15, 1.15, 2.2, 32]} position={[0, -0.1, 0]}>
          <meshStandardMaterial color={color} roughness={0.6} metalness={0.2} />
        </Cylinder>
        {/* Jar lid */}
        <Cylinder args={[1.3, 1.3, 0.4, 32]} position={[0, 1.45, 0]}>
          <meshStandardMaterial color={secondaryColor || "#ca8a04"} roughness={0.4} metalness={0.6} />
        </Cylinder>
      </group>
    </Float>
  );
}

export default function Product3DViewer({ config }: { config: Product3DConfig }) {
  return (
    <div className="w-full h-[400px] sm:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden glass-card relative group">
      <div className="absolute inset-0 bg-gradient-to-tr from-background/40 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20">
        <span className="px-4 py-2 rounded-full bg-background/50 backdrop-blur-md text-sm font-medium tracking-wide">
          Drag to Rotate
        </span>
      </div>
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <pointLight position={[-10, -5, -5]} intensity={0.5} color="#ffffff" />
        
        {config.shape === "powder" && <PowderShape color={config.color} secondaryColor={config.secondaryColor} />}
        {config.shape === "grains" && <GrainsShape color={config.color} secondaryColor={config.secondaryColor} />}
        {config.shape === "chunks" && <ChunksShape color={config.color} secondaryColor={config.secondaryColor} />}
        {config.shape === "jar" && <JarShape color={config.color} secondaryColor={config.secondaryColor} />}
        
        <OrbitControls enableZoom={false} autoRotate={true} autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
