import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('colorful-purple');
  const [customBackground, setCustomBackground] = useState(null);
  const [customBgImage, setCustomBgImage] = useState(null);

  // بارگذاری تم از localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('chatTheme') || 'colorful-purple';
    const savedBg = localStorage.getItem('customBg');
    const savedBgImage = localStorage.getItem('customBgImage');

    setCurrentTheme(savedTheme);
    if (savedBg) {
      setCustomBackground(savedBg);
    }
    if (savedBgImage) {
      setCustomBgImage(savedBgImage);
    }
  }, []);

  const switchTheme = (theme) => {
    setCurrentTheme(theme);
    localStorage.setItem('chatTheme', theme);

    // حذف بکگراند سفارشی هنگام تغییر تم
    setCustomBackground(null);
    localStorage.removeItem('customBg');
  };

  const setBackground = (background) => {
    setCustomBackground(background);
    localStorage.setItem('customBg', background);
  };

  const setBackgroundImage = (imageUrl) => {
    setCustomBgImage(imageUrl);
    localStorage.setItem('customBgImage', imageUrl);
  };

  const resetBackground = () => {
    setCustomBackground(null);
    setCustomBgImage(null);
    localStorage.removeItem('customBg');
    localStorage.removeItem('customBgImage');
  };

  const value = {
    currentTheme,
    customBackground,
    customBgImage,
    switchTheme,
    setBackground,
    setBackgroundImage,
    resetBackground
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
