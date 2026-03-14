import React, { Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
const ParticleBackground = React.lazy(() => import('./ParticleBackground'));
const TechSphere = React.lazy(() => import('./TechSphere'));

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <TechSphere />
        </Suspense>
      </div>
      <Suspense fallback={null}>
        <ParticleBackground />
      </Suspense>
      <div className="z-10 text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold"
        >
          Ashish Kumar
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-4 text-xl md:text-2xl"
        >
          AI Engineer | Full Stack Developer | Gen-AI Builder
        </motion.p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="projects"
            smooth={true}
            duration={500}
            className="bg-primary text-background px-6 py-3 rounded-md font-medium hover:brightness-110 cursor-pointer"
          >
            View Projects
          </Link>
          <Link
            to="contact"
            smooth={true}
            duration={500}
            className="bg-primary text-background px-6 py-3 rounded-md font-medium hover:brightness-110 cursor-pointer"
          >
            Contact Me
          </Link>
          <a
            href="/resume.pdf"
            download
            className="bg-primary text-background px-6 py-3 rounded-md font-medium hover:brightness-110"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
