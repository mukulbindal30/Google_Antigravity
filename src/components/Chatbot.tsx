'use client';

import { useState } from 'react';
import styles from './Chatbot.module.css';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Hi! I am your Engineering AI Assistant. How can I help you find or understand documents today?' }
  ]);
  const [input, setInput] = useState('');

  const toggleChat = () => setIsOpen(!isOpen);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    const currentInput = input;
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [
        ...prev, 
        { role: 'ai', content: `You asked: "${currentInput}". I am currently running in prototype mode, but once connected to an LLM, I can search the entire engineering database to answer your question!` }
      ]);
    }, 1000);
  };

  return (
    <div className={styles.chatbotContainer}>
      {isOpen && (
        <div className={`${styles.chatWindow} glass-panel fade-in`}>
          <div className={styles.chatHeader}>
            <div className={styles.headerInfo}>
              <span className={styles.aiAvatar}>✨</span>
              <h3>AI Assistant</h3>
            </div>
            <button className={styles.closeBtn} onClick={toggleChat}>✕</button>
          </div>
          
          <div className={styles.messagesContainer}>
            {messages.map((msg, idx) => (
              <div key={idx} className={`${styles.message} ${msg.role === 'ai' ? styles.aiMsg : styles.userMsg}`}>
                {msg.content}
              </div>
            ))}
          </div>

          <form className={styles.inputForm} onSubmit={sendMessage}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything..." 
              className={styles.chatInput}
            />
            <button type="submit" className={styles.sendBtn}>➔</button>
          </form>
        </div>
      )}

      <button className={styles.toggleBtn} onClick={toggleChat} aria-label="Toggle AI Chat">
        {isOpen ? '✕' : '✨'}
      </button>
    </div>
  );
}
