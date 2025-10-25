import React from 'react';
import { useChat } from '../../contexts/ChatContext';
import { MessageSquare, Settings, User } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const { chatHistory, currentLanguage } = useChat();

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <div className="sidebar-section">
          <h3>{currentLanguage === 'fa' ? 'تاریخچه چت' : 'Chat History'}</h3>
          <ul>
            {chatHistory.map(item => (
              <li key={item.id}>
                <MessageSquare size={16} />
                <span>{item.preview}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
