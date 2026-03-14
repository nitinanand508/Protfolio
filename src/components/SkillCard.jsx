import React from 'react';
import { motion } from 'framer-motion';

export default function SkillCard({ skill }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-accent bg-opacity-50 backdrop-blur-md rounded-lg px-4 py-2 text-center cursor-default"
    >
      {skill}
    </motion.div>
  );
}
