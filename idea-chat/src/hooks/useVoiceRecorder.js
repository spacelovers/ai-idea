import { useState, useRef, useCallback } from 'react';

export const useVoiceRecorder = () => {
const [isRecording, setIsRecording] = useState(false);
const [transcript, setTranscript] = useState('');
const [isSupported, setIsSupported] = useState(false);

const recognitionRef = useRef(null);

const initializeRecognition = useCallback(() => {
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
recognitionRef.current = new SpeechRecognition();

recognitionRef.current.continuous = false;
recognitionRef.current.interimResults = false;
recognitionRef.current.lang = 'fa-IR';

recognitionRef.current.onstart = () => {
setIsRecording(true);
};

recognitionRef.current.onresult = (event) => {
const text = event.results[0][0].transcript;
setTranscript(text);
};

recognitionRef.current.onerror = (event) => {
console.error('خطا در تشخیص صوت:', event.error);
setIsRecording(false);
};

recognitionRef.current.onend = () => {
setIsRecording(false);
};

setIsSupported(true);
} else {
setIsSupported(false);
console.warn('تشخیص صوت در این مرورگر پشتیبانی نمی‌شود');
}
}, []);

const startRecording = useCallback(() => {
if (!recognitionRef.current) {
initializeRecognition();
}

if (recognitionRef.current && isSupported) {
setTranscript('');
recognitionRef.current.start();
}
}, [isSupported, initializeRecognition]);

const stopRecording = useCallback(() => {
if (recognitionRef.current && isRecording) {
recognitionRef.current.stop();
}
}, [isRecording]);

const toggleRecording = useCallback(() => {
if (isRecording) {
stopRecording();
} else {
startRecording();
}
}, [isRecording, startRecording, stopRecording]);

return {
isRecording,
transcript,
isSupported,
startRecording,
stopRecording,
toggleRecording,
};
};
