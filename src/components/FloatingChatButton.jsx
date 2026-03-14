import React from 'react';
import { FaRobot } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function FloatingChatButton({ onClick }) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 bg-primary text-background p-4 rounded-full shadow-lg z-50"
      onClick={onClick}
    >
      <FaRobot className="w-6 h-6" />
    </motion.button>
  );
}
