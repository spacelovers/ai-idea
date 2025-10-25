import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../../contexts/ChatContext';
import Message from './Message';
import ChatInput from './ChatInput';
import TypingIndicator from './TypingIndicator';
import { useVoiceRecorder } from '../../hooks/useVoiceRecorder';

const ChatPanel = () => {
const {
messages,
isTyping,
isConversationMode,
toggleConversationMode,
currentLanguage,
addMessage,
generateAIResponse
} = useChat();

const { isRecording, transcript, toggleRecording, isSupported } = useVoiceRecorder();
const messagesEndRef = useRef(null);

const scrollToBottom = () => {
messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
};

useEffect(() => {
scrollToBottom();
}, [messages, isTyping]);

useEffect(() => {
if (transcript) {
// استفاده از متن تبدیل شده از صوت
addMessage(transcript, 'user');
generateAIResponse(transcript);
}
}, [transcript]);

return (
<div className="chat-panel">
<div className="chat-messages">
{/* Conversation Mode Toggle */}
<div className="mode-toggle-container">
<span className="mode-label">{currentLanguage === 'fa' ? 'حالت محاوره‌ای' : 'Conversation Mode'}</span>
<button
className={`mode-toggle ${isConversationMode ? 'active' : ''}`}
onClick={toggleConversationMode}
role="switch"
aria-checked={isConversationMode}
/>
</div>

{/* Chat Messages */}
<div ref={messagesEndRef} />
{messages.map(message => (
<Message key={message.id} message={message} />
))}

{isTyping && <TypingIndicator />}

{/* Welcome Message */}
{messages.length === 0 && (
<div className="welcome-message">
<div className="welcome-content">
<h3>
👋 {currentLanguage === 'fa' ? 'سلام! من Idea هستم' : 'Hello! I\'m Idea'}
</h3>
<p>
{currentLanguage === 'fa'
? 'دستیار هوش مصنوعی فارسی شما. چطور می‌تونم کمکتون کنم؟'
: 'Your Persian AI assistant. How can I help you today?'}
</p>
</div>
</div>
)}
</div>

<ChatInput
onVoiceToggle={toggleRecording}
isRecording={isRecording}
isVoiceSupported={isSupported}
/>
</div>
);
};

export default ChatPanel;
