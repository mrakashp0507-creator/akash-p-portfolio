import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { Suspense } from 'react';
import DeviceFrame from './DeviceFrame';
import NodeNetwork from './NodeNetwork';
import PlanetGlow from './PlanetGlow';
import Particles from './Particles';

export default function Hero3D() {
  return (
    <div className="hero-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.2, 5.6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#05060a']} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 4, 4]} intensity={1.0} color="#a5f3fc" />
        <directionalLight position={[-4, -2, -3]} intensity={0.7} color="#8b5cf6" />
        <Suspense fallback={null}>
          <PlanetGlow />
          <NodeNetwork />
          <Particles count={300} radius={9} />
          <DeviceFrame />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  );
}