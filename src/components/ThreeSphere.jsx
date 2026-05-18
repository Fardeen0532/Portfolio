import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float, Stars } from '@react-three/drei';

function AnimatedSphere() {
  const meshRef = useRef();
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} castShadow>
        <sphereGeometry args={[1.8, 64, 64]} />
        <MeshDistortMaterial
          color="#7c3aed"
          emissive="#4c1d95"
          emissiveIntensity={0.8}
          attach="material"
          distort={0.45}
          speed={2}
          roughness={0.4}
          metalness={0.2}
          wireframe={false}
        />
      </mesh>
    </Float>
  );
}

function RingMesh() {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = Math.PI / 2.5;
      ref.current.rotation.z = state.clock.elapsedTime * 0.2;
    }
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[2.8, 0.04, 16, 100]} />
      <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={2} />
    </mesh>
  );
}

function RingMesh2() {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = Math.PI / 3;
      ref.current.rotation.z = -state.clock.elapsedTime * 0.1;
    }
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[3.5, 0.02, 16, 100]} />
      <meshStandardMaterial color="#a78bfa" emissive="#a78bfa" emissiveIntensity={1.5} />
    </mesh>
  );
}

export default function ThreeSphere() {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={1} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#a78bfa" />
        <pointLight position={[-10, -10, -5]} intensity={1.5} color="#06b6d4" />
        <pointLight position={[0, -10, 5]} intensity={1} color="#7c3aed" />
        <Stars radius={100} depth={50} count={3000} factor={4} fade speed={1} />
        <AnimatedSphere />
        <RingMesh />
        <RingMesh2 />
      </Canvas>
    </div>
  );
}