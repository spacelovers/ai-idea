import React, { useState, useRef } from 'react';
import { useChat } from '../../contexts/ChatContext';
import {
Paperclip,
FileSpreadsheet,
Bot,
Smile,
Mic,
MicOff,
Send,
Loader2
} from 'lucide-react';

const ChatInput = ({ onVoiceToggle, isRecording, isVoiceSupported }) => {
const [message, setMessage] = useState('');
const [isProcessing, setIsProcessing] = useState(false);
const {
addMessage,
generateAIResponse,
currentLanguage,
trainWithExcel
} = useChat();

const fileInputRef = useRef();
const excelInputRef = useRef();

const handleSend = async () => {
if (message.trim() && !isProcessing) {
setIsProcessing(true);
try {
addMessage(message, 'user');
setMessage('');
await generateAIResponse(message);
} catch (error) {
console.error('Error sending message:', error);
} finally {
setIsProcessing(false);
}
}
};

const handleKeyPress = (e) => {
if (e.key === 'Enter' && !e.shiftKey) {
e.preventDefault();
handleSend();
}
};

const handleFileUpload = (e) => {
const files = Array.from(e.target.files);
if (files.length > 0) {
const fileNames = files.map(f => f.name).join(', ');
addMessage(
currentLanguage === 'fa'
? `📎 فایل‌های پیوست شده: ${fileNames}`
: `📎 Attached files: ${fileNames}`,
'user'
);
}
};

const handleExcelUpload = async (e) => {
const file = e.target.files[0];
if (file) {
if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls') || file.name.endsWith('.csv')) {
addMessage(
currentLanguage === 'fa'
? `📊 فایل اکسل برای آموزش: ${file.name}`
: `📊 Excel file for training: ${file.name}`,
'user'
);

setIsProcessing(true);
try {
await trainWithExcel(file);
} catch (error) {
console.error('Error training with Excel:', error);
} finally {
setIsProcessing(false);
}
}
}
};

const addRandomEmoji = () => {
const emojis = ['😊', '😂', '❤️', '👍', '🎉', '🚀', '💡', '✨', '🔥', '💯'];
const emoji = emojis[Math.floor(Math.random() * emojis.length)];
setMessage(prev => prev + emoji);
};

return (
<div className="chat-input-container">
{/* Action Buttons */}
<div className="action-buttons-row">
<button className="action-button" onClick={() => fileInputRef.current.click()}>
<Paperclip size={16} />
<span>{currentLanguage === 'fa' ? 'پیوست' : 'Attach'}</span>
</button>
<button className="action-button" onClick={() => excelInputRef.current.click()}>
<FileSpreadsheet size={16} />
<span>{currentLanguage === 'fa' ? 'آموزش' : 'Train'}</span>
</button>
<button className="action-button" onClick={addRandomEmoji}>
<Smile size={16} />
<span>{currentLanguage === 'fa' ? 'ایموجی' : 'Emoji'}</span>
</button>
{isVoiceSupported && (
<button
className={`action-button ${isRecording ? 'recording' : ''}`}
onClick={onVoiceToggle}
>
{isRecording ? <MicOff size={16} /> : <Mic size={16} />}
<span>{isRecording
? (currentLanguage === 'fa' ? 'توقف' : 'Stop')
: (currentLanguage === 'fa' ? 'صدا' : 'Voice')}
</span>
</button>
)}
</div>

{/* Input Area */}
<div className="chat-input-wrapper">
<textarea
className="chat-input"
value={message}
onChange={(e) => setMessage(e.target.value)}
onKeyPress={handleKeyPress}
placeholder={currentLanguage === 'fa' ? 'پیام خود را بنویسید...' : 'Type your message...'}
rows="1"
disabled={isProcessing}
/>
<button
className="send-btn"
onClick={handleSend}
disabled={!message.trim() || isProcessing}
>
{isProcessing ? <Loader2 size={18} className="spin" /> : <Send size={18} />}
</button>
</div>

{/* Hidden File Inputs */}
<input
type="file"
ref={fileInputRef}
multiple
accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.txt"
onChange={handleFileUpload}
style={{ display: 'none' }}
/>
<input
type="file"
ref={excelInputRef}
accept=".xlsx,.xls,.csv"
onChange={handleExcelUpload}
style={{ display: 'none' }}
/>
</div>
);
};

export default ChatInput;
