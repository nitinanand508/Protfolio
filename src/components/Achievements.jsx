import React from 'react';
import { motion } from 'framer-motion';
import AchievementTimeline from './AchievementTimeline';

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 px-4 max-w-6xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-6"
      >
        Achievements
      </motion.h2>
      <AchievementTimeline />
    </section>
  );
}
