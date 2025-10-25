import React, { useState } from 'react';
import { useChat } from '../../contexts/ChatContext';
import { Copy, Edit3, Check, User, Bot } from 'lucide-react';
import './Message.css';

const Message = ({ message }) => {
  const [copied, setCopied] = useState(false);
  const { currentLanguage } = useChat();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.text);
      setCopied(true);

      // نمایش toast
      window.dispatchEvent(new CustomEvent('showToast', {
        detail: {
          message: currentLanguage === 'fa' ? 'پیام کپی شد' : 'Message copied',
          type: 'success'
        }
      }));

      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      window.dispatchEvent(new CustomEvent('showToast', {
        detail: {
          message: currentLanguage === 'fa' ? 'خطا در کپی کردن' : 'Error copying message',
          type: 'error'
        }
      }));
    }
  };

  const handleEdit = () => {
    const newText = prompt(
      currentLanguage === 'fa' ? 'ویرایش پیام:' : 'Edit message:',
      message.text
    );

    if (newText && newText !== message.text) {
      // در اینجا می‌توانید تابع editMessage را از context فراخوانی کنید
      window.dispatchEvent(new CustomEvent('showToast', {
        detail: {
          message: currentLanguage === 'fa' ? 'پیام ویرایش شد' : 'Message edited',
          type: 'success'
        }
      }));
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString(
      currentLanguage === 'fa' ? 'fa-IR' : 'en-US',
      {
        hour: '2-digit',
        minute: '2-digit'
      }
    );
  };

  const getAvatar = () => {
    if (message.sender === 'user') {
      return <User size={16} />;
    } else {
      return <Bot size={16} />;
    }
  };

  return (
    <div className={`message ${message.sender}`} role="article">
      <div className="message-avatar" aria-hidden="true">
        {getAvatar()}
        <div className="time-badge">{formatTime(message.timestamp)}</div>
      </div>

      <div className="message-content">
        <div className="message-bubble">
          <div className="message-text">
            {message.text.split('\n').map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>
        </div>

        <div className="message-actions">
          <button
            className="action-icon"
            onClick={handleCopy}
            aria-label={currentLanguage === 'fa' ? 'کپی پیام' : 'Copy message'}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied
              ? (currentLanguage === 'fa' ? 'کپی شد!' : 'Copied!')
              : (currentLanguage === 'fa' ? 'کپی' : 'Copy')
            }</span>
          </button>

          {message.sender === 'user' && (
            <button
              className="action-icon"
              onClick={handleEdit}
              aria-label={currentLanguage === 'fa' ? 'ویرایش پیام' : 'Edit message'}
            >
              <Edit3 size={14} />
              <span>{currentLanguage === 'fa' ? 'ویرایش' : 'Edit'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Message;
