import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const systemPrompt = "hey!! how can i help you";

export default function ChatAssistant({ onClose }) {
  const [messages, setMessages] = useState([{
    role: 'system',
    content: systemPrompt
  }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef();

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', content: input };
    const newMsgs = [...messages, userMsg];
    setMessages(newMsgs);
    setInput('');
    setLoading(true);
    try {
      const host = window.location.hostname;
      const isLocal = host === 'localhost' || host === '127.0.0.1';
      const apiBase = isLocal ? 'http://localhost:3002' : '';
      const res = await axios.post(`${apiBase}/api/chat`, { messages: newMsgs });
      const raw = res.data.content || '';
      // typing animation
      const placeHolder = { role: 'assistant', content: '' };
      setMessages((prev) => [...prev, placeHolder]);
      scrollToBottom();
      let idx = 0;
      const interval = setInterval(() => {
        idx += 1;
        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = { role: 'assistant', content: raw.slice(0, idx) };
          return copy;
        });
        scrollToBottom();
        if (idx >= raw.length) {
          clearInterval(interval);
        }
      }, 20);
    } catch (err) {
        console.error('Chat send error', err?.response?.data || err.message || err);
        // Show a friendly assistant message on failure
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: 'Sorry — the assistant failed to respond. Please try again.' }
        ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([{ role: 'system', content: systemPrompt }]);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-accent bg-opacity-80 backdrop-blur-md w-11/12 max-w-md h-3/4 flex flex-col rounded-lg p-4"
      >
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-semibold">AI Assistant</h3>
          <button onClick={onClose} className="text-primary font-bold">
            ×
          </button>
        </div>
        <div className="flex-1 overflow-y-auto mb-2 flex flex-col">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`my-2 p-2 rounded ${
                m.role === 'user' ? 'bg-primary text-background self-end' : 'bg-accent bg-opacity-60 text-white self-start'
              }`}
            >
              {m.content}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
        <div className="flex items-center space-x-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            rows={1}
            className="flex-1 bg-background bg-opacity-40 backdrop-blur-md rounded-md px-3 py-2 resize-none"
            placeholder="Ask me anything..."
          />
          <button
            onClick={sendMessage}
            disabled={loading}
            className="bg-primary text-background px-4 py-2 rounded-md"
          >
            Send
          </button>
        </div>
        <button onClick={clearChat} className="text-sm text-primary mt-2 self-end">
          Clear
        </button>
      </motion.div>
    </div>
  );
}
