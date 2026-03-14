import React from 'react';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';

export default function ParticleBackground() {
  const particlesInit = async (engine) => {
    await loadFull(engine);
  };
  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        background: { color: { value: 'transparent' } },
        fpsLimit: 60,
        particles: {
          color: { value: '#0ff' },
          links: { enable: true, color: '#0ff' },
          move: { enable: true, speed: 1 },
          number: { value: 100 },
          opacity: { value: 0.5 }
        }
      }}
      className="absolute inset-0 z-0"
    />
  );
}
