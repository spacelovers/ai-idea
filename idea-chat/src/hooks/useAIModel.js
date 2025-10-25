import { useState, useEffect, useRef } from 'react';
import { pipeline } from '@xenova/transformers';

export const useAIModel = () => {
const [model, setModel] = useState(null);
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState(null);

const loadModel = async () => {
try {
setIsLoading(true);
setError(null);

// استفاده از یک مدل سبک فارسی
const textGenerator = await pipeline(
'text-generation',
'Xenova/persian-gpt2-small' // مدل سبک فارسی
);

setModel(textGenerator);
localStorage.setItem('modelLoaded', 'true');
} catch (err) {
console.error('خطا در بارگذاری مدل:', err);
setError('خطا در بارگذاری مدل هوش مصنوعی');
} finally {
setIsLoading(false);
}
};

const generateResponse = async (prompt, options = {}) => {
if (!model) {
throw new Error('مدل بارگذاری نشده است');
}

const {
max_length = 100,
temperature = 0.7,
top_p = 0.9,
} = options;

try {
const result = await model(prompt, {
max_length,
temperature,
top_p,
do_sample: true,
pad_token_id: 50256, // برای مدل‌های GPT
});

return result[0].generated_text.replace(prompt, '').trim();
} catch (err) {
console.error('خطا در تولید پاسخ:', err);
throw new Error('خطا در تولید پاسخ هوش مصنوعی');
}
};

// بارگذاری خودکار مدل
useEffect(() => {
const shouldLoadModel = localStorage.getItem('autoLoadModel') !== 'false';
if (shouldLoadModel && !model && !isLoading) {
loadModel();
}
}, []);

return {
model,
isLoading,
error,
loadModel,
generateResponse,
};
};
