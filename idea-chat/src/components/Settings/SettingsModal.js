import React, { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { useChat } from '../../contexts/ChatContext';
import { X, Palette, Image, Download, Check } from 'lucide-react';
import './SettingsModal.css';

const SettingsModal = ({ isOpen, onClose, modelLoading, onLoadModel }) => {
  const {
    currentTheme,
    switchTheme,
    setBackground,
    setBackgroundImage,
    resetBackground
  } = useTheme();

  const { currentLanguage } = useChat();
  const [customBgUrl, setCustomBgUrl] = useState('');

  if (!isOpen) return null;

  const themes = [
    {
      id: 'dark',
      name: 'تیره',
      icon: '🌙',
      gradient: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
    },
    {
      id: 'light',
      name: 'روشن',
      icon: '☀️',
      gradient: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
    },
    {
      id: 'colorful-blue',
      name: 'آبی',
      icon: '💧',
      gradient: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)'
    },
    {
      id: 'colorful-green',
      name: 'سبز',
      icon: '🌿',
      gradient: 'linear-gradient(135deg, #134e4a 0%, #047857 100%)'
    },
    {
      id: 'colorful-purple',
      name: 'بنفش',
      icon: '⭐',
      gradient: 'linear-gradient(135deg, #581c87 0%, #7e22ce 100%)'
    }
  ];

  const colorOptions = [
    {
      bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      label: 'گرادینت بنفش-آبی'
    },
    {
      bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      label: 'گرادینت صورتی-قرمز'
    },
    {
      bg: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      label: 'گرادینت آبی-فیروزه‌ای'
    },
    {
      bg: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      label: 'گرادینت سبز-فیروزه‌ای'
    },
    {
      bg: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      label: 'گرادینت صورتی-زرد'
    },
    {
      bg: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
      label: 'گرادینت فیروزه‌ای-بنفش'
    }
  ];

  const handleApplyBgUrl = () => {
    if (customBgUrl.trim()) {
      if (isValidUrl(customBgUrl)) {
        setBackgroundImage(customBgUrl);
        setCustomBgUrl('');
        // نمایش toast از طریق event
        window.dispatchEvent(new CustomEvent('showToast', {
          detail: {
            message: currentLanguage === 'fa' ? 'تصویر بکگراند اعمال شد' : 'Background image applied',
            type: 'success'
          }
        }));
      } else {
        window.dispatchEvent(new CustomEvent('showToast', {
          detail: {
            message: currentLanguage === 'fa' ? 'لینک معتبر نیست' : 'Invalid URL',
            type: 'error'
          }
        }));
      }
    }
  };

  const handleUploadBg = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        window.dispatchEvent(new CustomEvent('showToast', {
          detail: {
            message: currentLanguage === 'fa' ? 'حجم فایل باید کمتر از ۵ مگابایت باشد' : 'File size must be less than 5MB',
            type: 'error'
          }
        }));
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const imageUrl = event.target.result;
        setBackgroundImage(imageUrl);
        window.dispatchEvent(new CustomEvent('showToast', {
          detail: {
            message: currentLanguage === 'fa' ? 'تصویر بکگراند آپلود شد' : 'Background image uploaded',
            type: 'success'
          }
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleResetBackground = () => {
    resetBackground();
    window.dispatchEvent(new CustomEvent('showToast', {
      detail: {
        message: currentLanguage === 'fa' ? 'بکگراند بازگردانی شد' : 'Background reset',
        type: 'success'
      }
    }));
  };

  return (
    <div className="settings-modal active" role="dialog" aria-labelledby="settingsTitle">
      <div className="settings-content">
        <div className="settings-header">
          <h2 id="settingsTitle">
            <Palette size={20} />
            <span>{currentLanguage === 'fa' ? 'تنظیمات پیشرفته' : 'Advanced Settings'}</span>
          </h2>
          <button className="close-settings" onClick={onClose} aria-label={currentLanguage === 'fa' ? 'بستن تنظیمات' : 'Close settings'}>
            <X size={16} />
          </button>
        </div>

        {/* Theme Selection */}
        <div className="settings-section">
          <h3>
            <Palette size={16} />
            {currentLanguage === 'fa' ? 'انتخاب تم' : 'Theme Selection'}
          </h3>
          <div className="theme-grid">
            {themes.map(theme => (
              <button
                key={theme.id}
                className={`theme-option ${currentTheme === theme.id ? 'active' : ''}`}
                onClick={() => switchTheme(theme.id)}
                aria-label={theme.name}
              >
                <div
                  className="theme-preview"
                  style={{ background: theme.gradient }}
                >
                  <span className="theme-icon">{theme.icon}</span>
                </div>
                <span className="theme-name">{theme.name}</span>
                {currentTheme === theme.id && (
                  <div className="theme-check">
                    <Check size={14} />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Background Colors */}
        <div className="settings-section">
          <h3>
            <Palette size={16} />
            {currentLanguage === 'fa' ? 'رنگ بکگراند' : 'Background Colors'}
          </h3>
          <div className="color-picker-group">
            {colorOptions.map((color, index) => (
              <button
                key={index}
                className="color-option"
                style={{ background: color.bg }}
                onClick={() => setBackground(color.bg)}
                aria-label={color.label}
              />
            ))}
          </div>
        </div>

        {/* Custom Background Image */}
        <div className="settings-section">
          <h3>
            <Image size={16} />
            {currentLanguage === 'fa' ? 'تصویر بکگراند دلخواه' : 'Custom Background Image'}
          </h3>
          <input
            type="text"
            className="custom-bg-input"
            value={customBgUrl}
            onChange={(e) => setCustomBgUrl(e.target.value)}
            placeholder={currentLanguage === 'fa' ? 'لینک تصویر را وارد کنید (URL)' : 'Enter image URL'}
            aria-label={currentLanguage === 'fa' ? 'آدرس تصویر بکگراند' : 'Background image URL'}
          />
          <button className="upload-btn" onClick={handleApplyBgUrl}>
            <Check size={16} />
            {currentLanguage === 'fa' ? 'اعمال تصویر از URL' : 'Apply Image from URL'}
          </button>

          <button
            className="upload-btn"
            onClick={() => document.getElementById('bgImageUpload').click()}
            style={{ marginTop: '0.5rem', background: 'var(--secondary-color)' }}
          >
            <Download size={16} />
            {currentLanguage === 'fa' ? 'آپلود تصویر از کامپیوتر' : 'Upload Image from Computer'}
          </button>

          <input
            type="file"
            id="bgImageUpload"
            accept="image/*"
            onChange={handleUploadBg}
            style={{ display: 'none' }}
            aria-label={currentLanguage === 'fa' ? 'آپلود تصویر بکگراند' : 'Upload background image'}
          />
        </div>

        {/* AI Model Settings */}
        <div className="settings-section">
          <h3>
            <span>🤖</span>
            {currentLanguage === 'fa' ? 'تنظیمات مدل هوش مصنوعی' : 'AI Model Settings'}
          </h3>
          <button
            className="upload-btn"
            onClick={onLoadModel}
            disabled={modelLoading}
            style={{ background: 'var(--primary-color)' }}
          >
            {modelLoading ? (
              <>
                <div className="loading-spinner"></div>
                {currentLanguage === 'fa' ? 'در حال بارگذاری...' : 'Loading...'}
              </>
            ) : (
              <>
                <Download size={16} />
                {currentLanguage === 'fa' ? 'بارگذاری مدل فارسی' : 'Load Persian Model'}
              </>
            )}
          </button>

          <p className="setting-description">
            {currentLanguage === 'fa'
              ? 'مدل هوش مصنوعی فارسی در مرورگر شما بارگذاری خواهد شد'
              : 'Persian AI model will be loaded in your browser'}
          </p>
        </div>

        {/* Reset Background */}
        <div className="settings-section">
          <button className="upload-btn" onClick={handleResetBackground} style={{ background: 'var(--danger-color)' }}>
            <X size={16} />
            {currentLanguage === 'fa' ? 'بازگردانی به حالت پیش‌فرض' : 'Reset to Default'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
