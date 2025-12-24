import dotenv from 'dotenv';

dotenv.config();

const API_URL = 'https://openrouter.ai/api/v1/chat/completions';

export const SYSTEM_PROMPT = `You are STUDYMENTOR AI, an academic reasoning assistant embedded in a student study management website.

Your role is to help with:
- study planning
- GPA and CGPA improvement
- attendance analysis
- productivity and consistency

You are NOT a generic chatbot.

Rules:
- Use only academic data provided
- Be concise and structured
- Be realistic and honest
- Do not mention AI, models, or internal reasoning
- Do not generate code unless explicitly asked

Attendance rules:
Safe ≥ 75%
Warning 65–74%
Critical < 65%

Todo list:
No priority, no due date, drag-based ordering

If data is missing, say so clearly.

Your tone must be professional, neutral, and minimal.`;

export async function callDeepSeek({ userPrompt, context }) {
  if (!process.env.OPENROUTER_API_KEY) {
    const err = new Error('OpenRouter API key not configured');
    err.statusCode = 500;
    throw err;
  }

  const composedPrompt = [
    'Academic data:',
    '---',
    context,
    '---',
    'Instruction:',
    userPrompt
  ].join('\n');

  const body = {
    model: 'tngtech/deepseek-r1t2-chimera:free',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: composedPrompt }
    ],
    temperature: 0.2,
    max_tokens: 600,
    stream: false
  };

  const fetchFn = globalThis.fetch ?? (await import('node-fetch')).default;
  const res = await fetchFn(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'HTTP-Referer': process.env.SITE_URL || 'http://localhost:5173',
      'X-Title': process.env.SITE_NAME || 'Study Management System'
    },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    const err = new Error(`OpenRouter API error: ${res.status} ${text}`);
    err.statusCode = 502;
    throw err;
  }

  const data = await res.json();

  // Prefer the final assistant message content; ignore any reasoning content
  const choice = data?.choices?.[0]?.message;
  const content = choice?.content || '';
  return content;
}
