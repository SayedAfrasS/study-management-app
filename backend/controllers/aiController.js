import Subject from '../models/Subject.js';
import Todo from '../models/Todo.js';
import User from '../models/User.js';
import { callDeepSeek } from '../utils/deepseekClient.js';

function isStringSafe(str) {
  return typeof str === 'string' && str.trim().length > 0;
}

function clampMessage(msg) {
  if (!isStringSafe(msg)) return '';
  const trimmed = msg.trim();
  // Limit to 1000 characters
  return trimmed.length > 1000 ? trimmed.slice(0, 1000) : trimmed;
}

function sanitizeOutput(text) {
  if (typeof text !== 'string') return '';
  // Remove emojis and non-BMP symbols, strip HTML tags, and collapse excessive whitespace
  const noEmojis = text.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, '');
  const noTags = noEmojis.replace(/<[^>]*>/g, '');
  return noTags.replace(/[\u0000-\u001F\u007F]/g, '').trim();
}

export const studyAssistant = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const message = clampMessage(req.body?.message);

    if (!message) {
      return res.status(400).json({ message: 'Message is required and must be non-empty.' });
    }

    // Gather academic data in parallel
    const [subjects, todos, user] = await Promise.all([
      Subject.find({ user: userId, isActive: true }).lean(),
      Todo.find({ user: userId }).sort({ order: 1 }).lean(),
      User.findById(userId).lean()
    ]);

    // Build a concise context block
    const subjectLines = (subjects || []).map(s => {
      const pct = s.totalClasses > 0 ? Math.round((s.attendedClasses / Math.max(1, s.totalClasses)) * 100) : 0;
      return `- ${s.name} | credits: ${s.credits} | attendance: ${pct}% (${s.attendedClasses}/${s.totalClasses})`;
    });

    const todoLines = (todos || []).map(t => `- ${t.title}`);

    const cgpa = Number(user?.previousCGPA ?? 0);
    const totalCredits = Number(user?.totalCompletedCredits ?? 0);
    const targetCGPA = Number(user?.targetCGPA ?? 0);

    const context = [
      'Subjects:',
      subjectLines.length ? subjectLines.join('\n') : 'No subject data provided',
      '',
      'Todos (drag-ordered):',
      todoLines.length ? todoLines.join('\n') : 'No todos provided',
      '',
      'GPA/CGPA:',
      `- CGPA: ${isFinite(cgpa) ? cgpa : 'N/A'} | Completed Credits: ${isFinite(totalCredits) ? totalCredits : 'N/A'} | Target CGPA: ${isFinite(targetCGPA) ? targetCGPA : 'N/A'}`
    ].join('\n');

    const aiText = await callDeepSeek({ userPrompt: message, context });
    const safeText = sanitizeOutput(aiText);

    return res.status(200).json({ result: safeText });
  } catch (err) {
    const status = err.statusCode || 500;
    return res.status(status).json({ message: 'AI service failed', detail: err.message });
  }
};
