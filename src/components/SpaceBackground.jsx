import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as random from 'maath/random/dist/maath-random.esm';
import { Points, PointMaterial } from '@react-three/drei';

function Stars(props) {
  const ref = useRef();
  const [sphere] = useState(() => random.inSphere(new Float32Array(8000), { radius: 1.5 }));
  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 12;
    ref.current.rotation.y -= delta / 18;
    // Interactive mouse rotation
    ref.current.rotation.x += (state.pointer.y * 0.1);
    ref.current.rotation.y += (state.pointer.x * 0.1);
  });
  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial transparent color="#a78bfa" size={0.0035} sizeAttenuation depthWrite={false} />
      </Points>
    </group>
  );
}

function NebulaRing() {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.z = state.clock.getElapsedTime() * 0.05;
    ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1 + (state.pointer.y * 0.2);
    ref.current.rotation.y = (state.pointer.x * 0.2);
  });
  return (
    <mesh ref={ref} position={[1.5, -0.5, -2]}>
      <torusGeometry args={[1.2, 0.02, 16, 100]} />
      <meshBasicMaterial color="#06b6d4" transparent opacity={0.15} />
    </mesh>
  );
}

function PlanetOrb() {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.15 + (state.pointer.x * 0.5);
    ref.current.rotation.x = (state.pointer.y * 0.5);
    ref.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
  });
  return (
    <mesh ref={ref} position={[1.8, 0.2, -1.5]}>
      <icosahedronGeometry args={[0.5, 2]} />
      <meshStandardMaterial
        color="#1e1b4b"
        wireframe
        emissive="#7c3aed"
        emissiveIntensity={0.6}
      />
    </mesh>
  );
}

export default function SpaceBackground() {
  return (
    <div className="canvas-bg">
      <Canvas camera={{ position: [0, 0, 1], fov: 75 }} gl={{ antialias: false }}>
        <ambientLight intensity={0.3} />
        <Stars />
        <NebulaRing />
        <PlanetOrb />
      </Canvas>
    </div>
  );
}
