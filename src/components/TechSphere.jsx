import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';

function Sphere() {
  const mesh = useRef();
  useFrame(({ clock }) => {
    mesh.current.rotation.y = clock.getElapsedTime() * 0.2;
  });
  return (
    <mesh ref={mesh} scale={[1.5, 1.5, 1.5]}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial color="#00ffff" wireframe opacity={0.4} transparent />
    </mesh>
  );
}

export default function TechSphere() {
  return (
    <Canvas className="w-full h-full" camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade />
      <Sphere />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
