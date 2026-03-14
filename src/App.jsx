import React, { useState } from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import FloatingChatButton from './components/FloatingChatButton';
import ChatAssistant from './components/ChatAssistant';

function App() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <Layout>
      <Hero />
      <About />
      <Projects />
      <Achievements />
      <Contact />
      <FloatingChatButton onClick={() => setChatOpen(true)} />
      {chatOpen && <ChatAssistant onClose={() => setChatOpen(false)} />}
    </Layout>
  );
}

export default App;
