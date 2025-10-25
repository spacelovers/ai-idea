import React, { useState, useEffect } from 'react';
import { ChatProvider } from './contexts/ChatContext';
import { ThemeProvider } from './contexts/ThemeContext';
import MainLayout from './components/Layout/MainLayout';
import SettingsModal from './components/Settings/SettingsModal';
import AuthModal from './components/Auth/AuthModal';
import Toast from './components/UI/Toast';
import { useAIModel } from './hooks/useAIModel';
import './styles/globals.css';

function App() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const { model, isLoading: modelLoading, error: modelError, loadModel } = useAIModel();

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
  };

  // گوش دادن به eventهای toast از کامپوننت‌های دیگر
  useEffect(() => {
    const handleToastEvent = (event) => {
      const { message, type } = event.detail;
      showToast(message, type);
    };

    window.addEventListener('showToast', handleToastEvent);
    return () => window.removeEventListener('showToast', handleToastEvent);
  }, []);

  useEffect(() => {
    if (modelError) {
      showToast(modelError, 'error');
    }
  }, [modelError]);

  useEffect(() => {
    if (model) {
      showToast('مدل هوش مصنوعی بارگذاری شد!', 'success');
    }
  }, [model]);

  const handleCloseToast = () => {
    setToast(prev => ({ ...prev, show: false }));
  };

  return (
    <ThemeProvider>
      <ChatProvider aiModel={model} showToast={showToast}>
        <div className="App">
          <MainLayout onOpenSettings={() => setSettingsOpen(true)} />

          <SettingsModal
            isOpen={settingsOpen}
            onClose={() => setSettingsOpen(false)}
            modelLoading={modelLoading}
            onLoadModel={loadModel}
          />

          <AuthModal
            isOpen={authOpen}
            onClose={() => setAuthOpen(false)}
          />

          <Toast
            show={toast.show}
            message={toast.message}
            type={toast.type}
            onClose={handleCloseToast}
          />
        </div>
      </ChatProvider>
    </ThemeProvider>
  );
}

export default App;
