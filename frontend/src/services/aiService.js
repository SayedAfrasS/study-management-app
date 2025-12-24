import axios from 'axios';

export async function getStudyAssistantAdvice(message) {
  const text = (message || '').trim();
  if (!text) throw new Error('Message cannot be empty.');
  if (text.length > 1000) throw new Error('Message exceeds 1000 characters.');

  const res = await axios.post('/api/ai/study-assistant', { message: text });
  return res.data?.result || '';
}
