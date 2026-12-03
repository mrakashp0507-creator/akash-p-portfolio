
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  Float,
  MeshDistortMaterial,
  Sparkles,
  Torus,
} from '@react-three/drei';

export default function HeroSphere() {
  const groupRef = useRef();
  const sphereRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.18;
      groupRef.current.rotation.x = state.pointer.y * 0.15;
      groupRef.current.rotation.z = -state.pointer.x * 0.12;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.12;
      ringRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.5}>
        {/* Main glowing sphere */}
        <mesh ref={sphereRef} scale={1.25}>
          <sphereGeometry args={[1, 96, 96]} />
          <MeshDistortMaterial
            color="#3420a8"
            emissive="#4216bb"
            emissiveIntensity={1.1}
            roughness={0.18}
            metalness={0.8}
            distort={0.28}
            speed={2}
          />
        </mesh>

        {/* Inner blue glow */}
        <mesh scale={1.12}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshBasicMaterial
            color="#168bff"
            transparent
            opacity={0.12}
            wireframe
          />
        </mesh>

        {/* Outer orbital ring */}
        <group ref={ringRef}>
          <Torus args={[1.65, 0.012, 16, 120]}>
            <meshBasicMaterial color="#38bdf8" />
          </Torus>
          <Torus
            args={[1.85, 0.008, 16, 120]}
            rotation={[1.1, 0.4, 0.3]}
          >
            <meshBasicMaterial
              color="#a855f7"
              transparent
              opacity={0.8}
            />
          </Torus>
        </group>

        {/* Small floating particles */}
        <Sparkles
          count={100}
          scale={4.5}
          size={3}
          speed={0.4}
          color="#8b5cf6"
        />
        <Sparkles
          count={65}
          scale={3.5}
          size={2}
          speed={0.6}
          color="#38bdf8"
        />
      </Float>
    </group>
  );
}
