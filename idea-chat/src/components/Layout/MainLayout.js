import React from 'react';
import { useChat } from '../../contexts/ChatContext';
import { useTheme } from '../../contexts/ThemeContext';
import Header from './Header';
import Sidebar from './Sidebar';
import ChatPanel from '../Chat/ChatPanel';
import BackgroundOverlay from '../UI/BackgroundOverlay';
import './MainLayout.css';

const MainLayout = ({ onOpenSettings }) => {
  const { isSidebarOpen } = useChat();
  const { currentTheme, customBackground, customBgImage } = useTheme();

  // اعمال تم فعلی به body
  React.useEffect(() => {
    document.body.className = `theme-${currentTheme}`;

    // اعمال بکگراند سفارشی اگر وجود دارد
    if (customBackground) {
      document.body.style.setProperty('--bg-primary', customBackground);
    } else {
      document.body.style.removeProperty('--bg-primary');
    }
  }, [currentTheme, customBackground]);

  return (
    <div className="main-layout">
      <BackgroundOverlay backgroundImage={customBgImage} />

      <Header onOpenSettings={onOpenSettings} />

      <div className={`main-container ${!isSidebarOpen ? 'panel-collapsed' : ''}`}>
        <ChatPanel />
        <Sidebar />
      </div>
    </div>
  );
};

export default MainLayout;
