export default function PlanetGlow() {
  return (
    <group position={[0, -3.4, -4]}>
      <mesh>
        <sphereGeometry args={[3.4, 48, 48]} />
        <meshStandardMaterial
          color="#0b1220"
          emissive="#0a0f1e"
          emissiveIntensity={0.6}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[3.44, 48, 48]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.12}
          side={2}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.2, 0]}>
        <ringGeometry args={[3.6, 5.6, 64]} />
        <meshBasicMaterial
          color="#3b82f6"
          transparent
          opacity={0.08}
          side={2}
        />
      </mesh>
      <pointLight position={[0, 2, 0]} intensity={2} color="#22d3ee" distance={12} />
    </group>
  );
}