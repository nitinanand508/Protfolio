import React, { useEffect, useState } from 'react';
import { fetchRepos } from '../services/github';
import ProjectCard from './ProjectCard';
import { motion } from 'framer-motion';

export default function Projects() {
  const [repos, setRepos] = useState([]);
  useEffect(() => {
    (async () => {
      const all = await fetchRepos();
      // highlight particular projects first
      const order = ['Guard-X', 'portfolio-website', 'ai-surveillance', 'other'];
      const sorted = all.sort((a, b) => {
        const ia = order.indexOf(a.name.toLowerCase()) === -1 ? 999 : order.indexOf(a.name.toLowerCase());
        const ib = order.indexOf(b.name.toLowerCase()) === -1 ? 999 : order.indexOf(b.name.toLowerCase());
        return ia - ib;
      });
      setRepos(sorted.slice(0, 8));
    })();
  }, []);

  return (
    <section id="projects" className="py-20 px-4 max-w-6xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-6"
      >
        Projects
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {repos.map((r) => (
          <ProjectCard key={r.id} repo={r} />
        ))}
      </div>
    </section>
  );
}
