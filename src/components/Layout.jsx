import React from 'react';
import Navbar from './Navbar';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-background text-white font-sans">
      <Navbar />
      <main>{children}</main>
    </div>
  );
}
