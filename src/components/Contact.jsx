import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaEnvelope, FaPhone } from 'react-icons/fa';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // could integrate EmailJS or backend; for now link
    setSent(true);
  };

  return (
    <section id="contact" className="py-20 px-4 max-w-2xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-6"
      >
        Contact
      </motion.h2>
      <div className="bg-accent bg-opacity-50 backdrop-blur-md p-8 rounded-lg flex flex-col space-y-6">
        <div className="flex items-center space-x-4">
          <FaEnvelope />
          <a href="mailto:ashishkeshri4323@gmail.com" className="hover:text-primary">
            ashishkeshri4323@gmail.com
          </a>
        </div>
        <div className="flex items-center space-x-4">
          <FaPhone />
          <span>+91 9263012471</span>
        </div>
        <div className="flex items-center space-x-4">
          <FaGithub />
          <a href="https://github.com/aashishh4323" target="_blank" rel="noreferrer" className="hover:text-primary">
            github.com/aashishh4323
          </a>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="bg-background bg-opacity-30 backdrop-blur-md rounded-md px-3 py-2"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="bg-background bg-opacity-30 backdrop-blur-md rounded-md px-3 py-2"
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            placeholder="Message"
            className="bg-background bg-opacity-30 backdrop-blur-md rounded-md px-3 py-2 resize-none"
          />
          <button type="submit" className="bg-primary text-background px-4 py-2 rounded-md">
            Send Message
          </button>
          {sent && <p className="text-sm text-primary">Thank you! I'll get back soon.</p>}
        </form>
      </div>
    </section>
  );
}
