import { useState, useEffect, useRef } from 'react';
import { aiService } from '../services/aiService';
import { api } from '../services/api';
import './Companion.css';

export const Companion = () => {
  const [messages, setMessages] = useState<Array<{ text: string; isUser: boolean }>>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const thoughts = api.getThoughts();
    const greeting = thoughts.length > 0 
      ? "I'm here with you. How are you feeling right now?"
      : "Welcome. I'm here to listen. What's on your mind?";
    
    setMessages([{ text: greeting, isUser: false }]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setMessages(prev => [...prev, { text: userMessage, isUser: true }]);
    setInput('');
    setIsLoading(true);

    try {
      const thoughts = api.getThoughts();
      const recentMood = thoughts.length > 0 ? thoughts[0].mood : 'Thoughtful';
      
      let response = '';
      
      // Check for specific requests
      if (userMessage.toLowerCase().includes('solution') || userMessage.toLowerCase().includes('help me') || userMessage.toLowerCase().includes('what should i do')) {
        response = await aiService.getSolution(userMessage, recentMood);
      } else if (userMessage.toLowerCase().includes('ground') || userMessage.toLowerCase().includes('anxious') || userMessage.toLowerCase().includes('panic')) {
        response = await aiService.getGroundingExercise();
      } else if (userMessage.toLowerCase().includes('reflect') || userMessage.toLowerCase().includes('think about')) {
        response = await aiService.getReflectiveQuestion(userMessage);
      } else {
        // Get empathetic response with practical advice
        response = await aiService.getResponse(userMessage, recentMood);
      }

      setMessages(prev => [...prev, { text: response, isUser: false }]);
    } catch (error: any) {
      console.error('AI Error:', error);
      setMessages(prev => [...prev, { 
        text: `I'm having trouble connecting right now. Error: ${error.message}. Please check your internet connection and try again.`, 
        isUser: false 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickResponses = [
    "I'm feeling anxious",
    "I can't sleep",
    "What should I do?",
    "I need solutions",
    "Help me feel better"
  ];

  return (
    <div className="container">
      <div className="companion-container">
        {!aiService.isConfigured() && (
          <div className="ai-notice" style={{ marginBottom: '20px' }}>
            <p>💡 Add your Google Gemini API key in aiService.ts for intelligent AI responses</p>
            <p style={{ fontSize: '0.9em', marginTop: '5px' }}>Get free key: <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer">makersuite.google.com</a></p>
          </div>
        )}

        <div className="companion-header">
          <h2>💙 Your AI Companion</h2>
          <p>A calm presence, here to listen and understand</p>
        </div>

        <div className="messages-container">
          {messages.map((msg, i) => (
            <div key={i} className={`message ${msg.isUser ? 'user-message' : 'companion-message'}`}>
              {!msg.isUser && <span className="message-icon">💙</span>}
              <div className="message-bubble">
                <p>{msg.text}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="message companion-message">
              <span className="message-icon">💙</span>
              <div className="message-bubble loading-bubble">
                <p>Listening...</p>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="quick-responses">
          {quickResponses.map(resp => (
            <button
              key={resp}
              className="quick-btn"
              onClick={() => {
                setInput(resp);
                setTimeout(() => handleSend(), 100);
              }}
              disabled={isLoading}
            >
              {resp}
            </button>
          ))}
        </div>

        <div className="input-container">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Share what's on your mind..."
            disabled={isLoading}
          />
          <button className="btn-primary" onClick={handleSend} disabled={isLoading || !input.trim()}>
            {isLoading ? 'Sending...' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  );
};
