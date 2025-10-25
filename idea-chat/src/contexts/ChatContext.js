import React, { createContext, useContext, useReducer, useEffect } from 'react';

const ChatContext = createContext();

// حالت اولیه
const initialState = {
messages: [],
currentModel: 'idea',
isConversationMode: false,
isSidebarOpen: true,
chatHistory: [],
onlineContacts: [],
isTyping: false,
currentLanguage: 'fa',
userProfile: {
name: 'کاربر Idea',
email: 'user@idea.ai',
avatar: null
}
};

// Reducer برای مدیریت state
function chatReducer(state, action) {
switch (action.type) {
case 'ADD_MESSAGE':
const newMessage = action.payload;
return {
...state,
messages: [newMessage, ...state.messages],
chatHistory: [
{
id: newMessage.id,
message: newMessage.text,
sender: newMessage.sender,
timestamp: newMessage.timestamp,
preview: newMessage.text.length > 40
? newMessage.text.substring(0, 40) + '...'
: newMessage.text
},
...state.chatHistory.slice(0, 7)
]
};

case 'SET_TYPING':
return { ...state, isTyping: action.payload };

case 'TOGGLE_CONVERSATION_MODE':
const newMode = !state.isConversationMode;
localStorage.setItem('conversationMode', newMode);
return { ...state, isConversationMode: newMode };

case 'TOGGLE_SIDEBAR':
return { ...state, isSidebarOpen: !state.isSidebarOpen };

case 'SET_CURRENT_MODEL':
return { ...state, currentModel: action.payload };

case 'SET_LANGUAGE':
localStorage.setItem('chatLanguage', action.payload);
document.documentElement.dir = action.payload === 'fa' ? 'rtl' : 'ltr';
document.documentElement.lang = action.payload;
return { ...state, currentLanguage: action.payload };

case 'UPDATE_USER_PROFILE':
return {
...state,
userProfile: { ...state.userProfile, ...action.payload }
};

case 'CLEAR_CHAT':
return {
...state,
messages: [],
isTyping: false
};

default:
return state;
}
}

export const ChatProvider = ({ children, aiModel, showToast }) => {
const [state, dispatch] = useReducer(chatReducer, initialState);

// بارگذاری تنظیمات از localStorage
useEffect(() => {
const savedLanguage = localStorage.getItem('chatLanguage') || 'fa';
const savedConversationMode = localStorage.getItem('conversationMode') === 'true';

dispatch({ type: 'SET_LANGUAGE', payload: savedLanguage });
if (savedConversationMode) {
dispatch({ type: 'TOGGLE_CONVERSATION_MODE' });
}
}, []);

const addMessage = (text, sender) => {
const newMessage = {
id: Date.now(),
text,
sender,
timestamp: new Date()
};

dispatch({
type: 'ADD_MESSAGE',
payload: newMessage
});
};

const setTyping = (isTyping) => {
dispatch({ type: 'SET_TYPING', payload: isTyping });
};

const toggleConversationMode = () => {
dispatch({ type: 'TOGGLE_CONVERSATION_MODE' });
};

const toggleSidebar = () => {
dispatch({ type: 'TOGGLE_SIDEBAR' });
};

const setCurrentModel = (model) => {
dispatch({ type: 'SET_CURRENT_MODEL', payload: model });
};

const switchLanguage = (language) => {
dispatch({ type: 'SET_LANGUAGE', payload: language });
};

const updateUserProfile = (profile) => {
dispatch({ type: 'UPDATE_USER_PROFILE', payload: profile });
};

const clearChat = () => {
dispatch({ type: 'CLEAR_CHAT' });
};

const generateAIResponse = async (userMessage) => {
if (!aiModel) {
// اگر مدل بارگذاری نشده، از پاسخ‌های پیش‌فرض استفاده کن
return generateFallbackResponse(userMessage);
}

setTyping(true);

try {
const prompt = state.isConversationMode
? createConversationalPrompt(userMessage, state.currentLanguage)
: createFormalPrompt(userMessage, state.currentLanguage);

const response = await aiModel.generateResponse(prompt, {
max_length: 150,
temperature: 0.8,
});

addMessage(response, 'ai');
showToast(
state.currentLanguage === 'fa' ? 'پاسخ تولید شد' : 'Response generated',
'success'
);
} catch (error) {
console.error('Error generating AI response:', error);
const fallbackResponse = generateFallbackResponse(userMessage);
addMessage(fallbackResponse, 'ai');
showToast(
state.currentLanguage === 'fa'
? 'خطا در تولید پاسخ. از مدل پیش‌فرض استفاده شد.'
: 'Error generating response. Using fallback model.',
'error'
);
} finally {
setTyping(false);
}
};

const generateFallbackResponse = (userMessage) => {
const responses = {
fa: {
formal: [
'این سوال جالبی است! اجازه دهید در مورد آن فکر کنم... 🤔',
'حتماً! می‌توانم در این زمینه به شما کمک کنم. 💡',
'عالی است! بیایید با هم این موضوع را بررسی کنیم. ✨',
'سوال خوبی است! چند ایده دارم که می‌توانم به اشتراک بگذارم. 🚀'
],
conversational: [
'اوه، این سوال جالبیه! بذار یه کم فکر کنم... 🤔',
'حتماً می‌تونم کمکت کنم! چیزای جالبی دارم بگم. 💡',
'عالیه! بیا با هم چکش کنیم. ✨',
'سوال خوبیه! چند تا ایده دارم که می‌تونم بگم. 🚀'
]
},
en: {
formal: [
'That\'s an interesting question! Let me think about it... 🤔',
'Certainly! I can help you with that. 💡',
'Great! Let\'s explore this topic together. ✨',
'Good question! I have some ideas to share. 🚀'
],
conversational: [
'Oh, that\'s interesting! Let me think for a sec... 🤔',
'Sure thing! I\'ve got some cool ideas for you. 💡',
'Awesome! Let\'s dive into this together. ✨',
'Nice question! I have a few thoughts to share. 🚀'
]
}
};

const mode = state.isConversationMode ? 'conversational' : 'formal';
const responseList = responses[state.currentLanguage][mode];
return responseList[Math.floor(Math.random() * responseList.length)];
};

const createFormalPrompt = (message, language) => {
if (language === 'fa') {
return `شما یک دستیار هوش مصنوعی فارسی به نام Idea هستید. به سوال زیر پاسخ رسمی و مفید بدهید:

سوال: ${message}

پاسخ:`;
} else {
return `You are an AI assistant named Idea. Provide a formal and helpful response to the following question:

Question: ${message}

Response:`;
}
};

const createConversationalPrompt = (message, language) => {
if (language === 'fa') {
return `شما Idea هستید، یک دستیار فارسی دوستانه. به صورت خودمانی و صمیمی پاسخ دهید:

کاربر: ${message}

ایده:`;
} else {
return `You are Idea, a friendly AI assistant. Respond in a casual, conversational way:

User: ${message}

Idea:`;
}
};

const trainWithExcel = async (file) => {
// شبیه‌سازی آموزش با Excel
return new Promise((resolve) => {
setTimeout(() => {
showToast(
state.currentLanguage === 'fa'
? 'آموزش با فایل Excel تکمیل شد'
: 'Excel training completed',
'success'
);
resolve();
}, 2000);
});
};

const value = {
...state,
addMessage,
setTyping,
toggleConversationMode,
toggleSidebar,
setCurrentModel,
switchLanguage,
updateUserProfile,
clearChat,
generateAIResponse,
trainWithExcel
};

return (
<ChatContext.Provider value={value}>
{children}
</ChatContext.Provider>
);
};

export const useChat = () => {
const context = useContext(ChatContext);
if (!context) {
throw new Error('useChat must be used within a ChatProvider');
}
return context;
};
