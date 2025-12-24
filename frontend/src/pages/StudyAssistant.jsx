import { useState } from 'react';
import { getStudyAssistantAdvice } from '../services/aiService';
import Card from '../components/Card';
import Button from '../components/Button';

const StudyAssistant = () => {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResponse('');
    const text = message.trim();
    if (!text) {
      setError('Please enter a question or request.');
      return;
    }
    if (text.length > 1000) {
      setError('Message must be 1000 characters or less.');
      return;
    }
    setLoading(true);
    try {
      const result = await getStudyAssistantAdvice(text);
      setResponse(result);
    } catch (err) {
      const apiMessage = err?.response?.data?.message;
      const apiDetail = err?.response?.data?.detail;
      setError(apiDetail || apiMessage || err.message || 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">AI Study Assistant</h1>

      <Card className="mb-6">
        <form onSubmit={onSubmit}>
          <label htmlFor="assistant-input" className="label">Your message</label>
          <textarea
            id="assistant-input"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask for study planning, attendance analysis, GPA/CGPA guidance, or productivity tips..."
            className="w-full h-32 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200 resize-none"
            maxLength={1000}
          />
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-gray-500">{message.length}/1000</span>
            <Button
              type="submit"
              disabled={loading}
            >
              {loading ? 'Thinking…' : 'Send'}
            </Button>
          </div>
        </form>
      </Card>

      {error && (
        <Card className="mb-6 border-red-300 bg-red-50">
          <p className="text-sm text-red-700">{error}</p>
        </Card>
      )}

      <Card>
        <h2 className="text-lg font-semibold text-black mb-4">Response</h2>
        <div className="min-h-[200px] max-h-[480px] overflow-y-auto whitespace-pre-wrap leading-relaxed text-gray-800 bg-gray-50 p-4 rounded-lg border border-gray-200">
          {!response && !loading && !error && (
            <p className="text-gray-500 text-sm">Responses appear here in concise, structured mentor-style blocks.</p>
          )}
          {response && (
            <div className="text-sm">{response}</div>
          )}
          {loading && (
            <div className="flex items-center gap-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></div>
              <p className="text-gray-600 text-sm">Thinking…</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default StudyAssistant;
