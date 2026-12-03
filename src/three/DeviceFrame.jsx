import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import { projects } from "../data/config";

export default function DeviceFrame() {
  const group = useRef();
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = -0.35 + state.pointer.x * 0.15;
    group.current.rotation.x = 0.08 + state.pointer.y * -0.08;
  });

  return (
    <group ref={group} position={[0, 0, -1]}>
      {/* Glass frame */}
      <RoundedBox args={[4.2, 2.6, 0.12]} radius={0.08} smoothness={4}>
        <meshPhysicalMaterial
          color="#0b1220"
          metalness={0.6}
          roughness={0.25}
          transmission={0.55}
          thickness={0.4}
          clearcoat={1}
          clearcoatRoughness={0.15}
          envMapIntensity={1.2}
        />
      </RoundedBox>

      {/* Neon cyan outline */}
      <mesh position={[0, 0, 0.07]}>
        <planeGeometry args={[4.12, 2.52]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.06} />
      </mesh>

      {/* Project cards fanned in depth */}
      {projects.map((p, i) => {
        const offsetX = (i - 1) * 0.85;
        const offsetY = 0;
        const offsetZ = 0.14 + i * 0.02;
        const rotY = (i - 1) * -0.22;
        const rotZ = (i - 1) * 0.04;
        return (
          <group
            key={p.id}
            position={[offsetX, offsetY, offsetZ]}
            rotation={[0, rotY, rotZ]}
          >
            <RoundedBox args={[0.78, 1.05, 0.02]} radius={0.04} smoothness={3}>
              <meshPhysicalMaterial
                color="#0f1828"
                metalness={0.5}
                roughness={0.15}
                transmission={0.6}
                thickness={0.2}
                clearcoat={1}
              />
            </RoundedBox>
            <mesh position={[0, 0.26, 0.012]}>
              <planeGeometry args={[0.62, 0.34]} />
              <meshBasicMaterial color={i === 0 ? '#3b82f6' : i === 1 ? '#22d3ee' : '#8b5cf6'} transparent opacity={0.55} />
            </mesh>
            <Text
              position={[0, -0.04, 0.014]}
              fontSize={0.075}
              color="#e8edf7"
              anchorX="center"
              anchorY="middle"
              font={undefined}
            >
              {p.name}
            </Text>
            <Text
              position={[0, -0.20, 0.014]}
              fontSize={0.045}
              color="#8a94a8"
              anchorX="center"
              anchorY="middle"
            >
              {p.category.split(' / ')[0]}
            </Text>
          </group>
        );
      })}
    </group>
  );
}