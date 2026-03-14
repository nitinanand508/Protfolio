import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export default function ProjectCard({ repo }) {
  const { name, html_url, homepage, description } = repo;
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-accent bg-opacity-50 backdrop-blur-md rounded-lg p-6 relative"
    >
      <h3 className="text-xl font-semibold mb-2">{name}</h3>
      <p className="text-sm mb-4">{description}</p>
      <div className="flex space-x-4">
        <a href={html_url} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
          <FaGithub />
        </a>
        {homepage && (
          <a href={homepage} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
            <FaExternalLinkAlt />
          </a>
        )}
      </div>
    </motion.div>
  );
}
