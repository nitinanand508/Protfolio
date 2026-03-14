import React from 'react';
import { motion } from 'framer-motion';

const data = [
  {
    date: '2023',
    title: 'NMIET Hackathon – Top 5 Finalist'
  },
  {
    date: '2023',
    title: 'GITA Hackathon – Best Innovation Award'
  },
  {
    date: '2024',
    title: 'IEEE Conference Project Showcase'
  }
];

export default function AchievementTimeline() {
  return (
    <div className="relative before:absolute before:left-1/2 before:-translate-x-1/2 before:w-1 before:h-full before:bg-primary">
      {data.map((item, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className={`mb-10 w-full flex ${idx % 2 === 0 ? 'justify-end' : 'justify-start'}`}
        >
          <div className="w-1/2 bg-accent bg-opacity-50 backdrop-blur-md p-4 rounded-md">
            <p className="text-sm text-primary">{item.date}</p>
            <p className="font-semibold">{item.title}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
