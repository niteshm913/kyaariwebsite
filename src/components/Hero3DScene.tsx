import { Canvas } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial, Stars } from "@react-three/drei";

export default function Hero3DScene() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        
        {/* Subtle star background */}
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />

        {/* Floating abstract shape 1 */}
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2} position={[-2, 1, -2]}>
          <Sphere args={[0.8, 64, 64]}>
            <MeshDistortMaterial color="#cc0000" attach="material" distort={0.4} speed={2} roughness={0.2} metalness={0.8} />
          </Sphere>
        </Float>

        {/* Floating abstract shape 2 */}
        <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5} position={[2.5, -1, -3]}>
          <Sphere args={[1.2, 64, 64]}>
            <MeshDistortMaterial color="#ffaa00" attach="material" distort={0.3} speed={1.5} roughness={0.3} metalness={0.5} />
          </Sphere>
        </Float>

        {/* Floating abstract shape 3 */}
        <Float speed={2.5} rotationIntensity={1} floatIntensity={2.5} position={[0, -2, -1]}>
          <Sphere args={[0.5, 64, 64]}>
            <MeshDistortMaterial color="#008000" attach="material" distort={0.5} speed={3} roughness={0.1} metalness={0.9} />
          </Sphere>
        </Float>
      </Canvas>
    </div>
  );
}
