import React from 'react';
import SkillCard from './SkillCard';
import { motion } from 'framer-motion';

export default function About() {
  const skills = [
    'C',
    'Java',
    'Python',
    'React',
    'Node.js',
    'SQL',
    'MySQL',
    'Data Structures',
    'GEN-AI',
    'Linux',
    'Numpy',
    'Pandas',
    'Scikit-learn'
  ];

  return (
    <section id="about" className="py-20 px-4 max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-6"
      >
        About Me
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="leading-relaxed"
      >
        I am currently pursuing a B.Tech in Computer Science and Engineering at NIST University
        (2024–Present). Passionate about building AI-powered applications and full-stack
        solutions. Skilled in a wide range of programming languages, frameworks, and tools,
        with a focus on generative AI and machine learning projects.
      </motion.p>

      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        {skills.map((s) => (
          <SkillCard key={s} skill={s} />
        ))}
      </div>
    </section>
  );
}
