import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshWobbleMaterial } from '@react-three/drei';

function Cube({ position, color, speed }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * speed;
      ref.current.rotation.y = state.clock.elapsedTime * speed * 0.7;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={ref} position={position}>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <MeshWobbleMaterial color={color} emissive={color} emissiveIntensity={0.4} factor={0.3} speed={2} metalness={0.2} roughness={0.3} />
      </mesh>
    </Float>
  );
}

export default function FloatingCubes() {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#7c3aed" />
        <pointLight position={[-5, -5, 5]} intensity={1.5} color="#06b6d4" />
        <Cube position={[-2, 1, 0]} color="#7c3aed" speed={0.5} />
        <Cube position={[2, -1, -1]} color="#06b6d4" speed={0.3} />
        <Cube position={[0, 2, -2]} color="#a78bfa" speed={0.7} />
        <Cube position={[-1.5, -2, 0]} color="#0891b2" speed={0.4} />
        <Cube position={[2.5, 1.5, -1]} color="#7c3aed" speed={0.6} />
      </Canvas>
    </div>
  );
}