import React, { useState } from 'react';
import { useChat } from '../../contexts/ChatContext';
import { X, User, Mail, Lock } from 'lucide-react';
import './AuthModal.css';

const AuthModal = ({ isOpen, onClose }) => {
  const { currentLanguage, updateUserProfile } = useChat();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // شبیه‌سازی فرآیند لاگین
    setTimeout(() => {
      if (formData.username && formData.password) {
        updateUserProfile({
          name: formData.username,
          email: formData.email || `${formData.username}@idea.ai`
        });

        window.dispatchEvent(new CustomEvent('showToast', {
          detail: {
            message: currentLanguage === 'fa' ? 'ورود موفقیت‌آمیز بود' : 'Login successful',
            type: 'success'
          }
        }));

        setFormData({ username: '', email: '', password: '' });
        onClose();
      } else {
        window.dispatchEvent(new CustomEvent('showToast', {
          detail: {
            message: currentLanguage === 'fa' ? 'لطفا اطلاعات را کامل وارد کنید' : 'Please fill all required fields',
            type: 'error'
          }
        }));
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleCancel = () => {
    setFormData({ username: '', email: '', password: '' });
    onClose();
  };

  return (
    <div className="auth-modal active" role="dialog" aria-labelledby="authTitle">
      <div className="auth-content">
        <div className="auth-header">
          <h2 id="authTitle">
            {currentLanguage === 'fa' ? 'ورود به سیستم' : 'Login to System'}
          </h2>
          <p>
            {currentLanguage === 'fa'
              ? 'لطفا اطلاعات کاربری خود را وارد کنید'
              : 'Please enter your credentials'}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">
              <User size={16} />
              {currentLanguage === 'fa' ? 'نام کاربری' : 'Username'}
              <span className="required">*</span>
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              required
              disabled={isLoading}
              placeholder={currentLanguage === 'fa' ? 'نام کاربری خود را وارد کنید' : 'Enter your username'}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">
              <Mail size={16} />
              {currentLanguage === 'fa' ? 'ایمیل (اختیاری)' : 'Email (Optional)'}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              disabled={isLoading}
              placeholder={currentLanguage === 'fa' ? 'ایمیل خود را وارد کنید' : 'Enter your email'}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              <Lock size={16} />
              {currentLanguage === 'fa' ? 'رمز عبور' : 'Password'}
              <span className="required">*</span>
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
              disabled={isLoading}
              placeholder={currentLanguage === 'fa' ? 'رمز عبور خود را وارد کنید' : 'Enter your password'}
            />
          </div>

          <div className="auth-buttons">
            <button
              type="button"
              className="auth-btn secondary"
              onClick={handleCancel}
              disabled={isLoading}
            >
              {currentLanguage === 'fa' ? 'انصراف' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="auth-btn primary"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="loading-spinner small"></div>
                  {currentLanguage === 'fa' ? 'در حال ورود...' : 'Logging in...'}
                </>
              ) : (
                currentLanguage === 'fa' ? 'ورود' : 'Login'
              )}
            </button>
          </div>

          <div className="auth-footer">
            <p>
              {currentLanguage === 'fa'
                ? 'با ورود به سیستم، با قوانین و شرایط موافقت می‌کنید'
                : 'By logging in, you agree to our terms and conditions'}
            </p>
          </div>
        </form>

        <button className="close-auth" onClick={onClose} aria-label={currentLanguage === 'fa' ? 'بستن' : 'Close'}>
          <X size={20} />
        </button>
      </div>
    </div>
  );
};

export default AuthModal;
