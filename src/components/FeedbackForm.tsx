import { useState } from 'react';
import { sendFeedback } from '../services/api';

export default function FeedbackForm() {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [responseId, setResponseId] = useState<number | null>(null);
  const [error, setError] = useState('');

  const submitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const data = await sendFeedback(title, message);
      setResponseId(data.id);
      setIsSubmitted(true);
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (isSubmitted) {
    return (
      <div className="success-box">
        <h3>Thank you for your feedback!</h3>
        <p>Your message was saved with ID: {responseId}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submitFeedback} className="card form-card">
      <h2>Give Feedback</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Write your message here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
        rows={5}
      />

      {error && <p className="error-text">{error}</p>}

      <button type="submit" className="blue-btn">
        Submit Feedback
      </button>
    </form>
  );
}