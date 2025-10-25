import React from 'react';
import { useChat } from '../../contexts/ChatContext';
import { Bot } from 'lucide-react';
import './TypingIndicator.css';

const TypingIndicator = () => {
  const { currentLanguage } = useChat();

  return (
    <div className="typing-indicator" role="status" aria-live="polite">
      <div className="typing-avatar">
        <Bot size={16} />
      </div>

      <div className="typing-content">
        <div className="typing-bubble">
          <div className="typing-dots">
            <div className="typing-dot"></div>
            <div className="typing-dot"></div>
            <div className="typing-dot"></div>
          </div>
          <span className="typing-text">
            {currentLanguage === 'fa' ? 'در حال تایپ...' : 'Typing...'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;
