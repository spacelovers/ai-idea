import React from 'react';
import { useChat } from '../../contexts/ChatContext';
import { Menu, Settings } from 'lucide-react';
import './Header.css';

const Header = ({ onOpenSettings }) => {
  const { toggleSidebar, userProfile, currentLanguage } = useChat();

  return (
    <header className="header">
      <div className="logo-section">
        <button className="sidebar-toggle" onClick={toggleSidebar}>
          <Menu size={20} />
        </button>
        <div className="logo">
          <span>IA</span>
        </div>
        <div className="logo-text">
          <h1>Idea</h1>
          <p>{currentLanguage === 'fa' ? 'چت‌بات هوش مصنوعی' : 'AI Chatbot'}</p>
        </div>
      </div>
      <div className="user-section">
        <button className="settings-btn" onClick={onOpenSettings}>
          <Settings size={20} />
        </button>
        <div className="user-profile">
          <span>{userProfile.name}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
