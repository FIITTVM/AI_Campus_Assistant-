import { useState, useRef, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';
import Navbar from '../components/Navbar';

function BotAvatar() {
  return (
    <div style={styles.avatar}>
      <span style={{ fontSize: 16 }}>🤖</span>
    </div>
  );
}

export default function Chat() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Hi! Ask me anything about syllabus, timetable, exams, placements, or college rules.", sources: [] },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    const question = input.trim();
    if (!question || loading) return;

    setMessages((prev) => [...prev, { sender: 'user', text: question }]);
    setInput('');
    setLoading(true);

    try {
      const res = await axiosInstance.post('/chatbot/ask/', { question });
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: res.data.answer, sources: res.data.sources || [] },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: "Sorry, something went wrong. Please try again.", sources: [] },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.chatContainer}>
        <div style={styles.messagesArea}>
          {messages.map((msg, i) => (
            <div key={i} style={msg.sender === 'user' ? styles.userRow : styles.botRow}>
              {msg.sender === 'bot' && <BotAvatar />}
              <div style={msg.sender === 'user' ? styles.userBubble : styles.botBubble}>
                {msg.text.split('\n').map((line, idx) => (
                  line.trim() ? <p key={idx} style={styles.line}>{line}</p> : null
                ))}
                {msg.sources && msg.sources.length > 0 && (
                  <p style={styles.sourceText}>
                    📄 Source: {msg.sources.join(', ')}
                  </p>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div style={styles.botRow}>
              <BotAvatar />
              <div style={styles.botBubble}>
                <p style={{ margin: 0, fontStyle: 'italic', color: '#888' }}>Thinking...</p>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSend} style={styles.inputArea}>
          <input
            style={styles.input}
            type="text"
            placeholder="Ask about syllabus, timetable, exams..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button style={styles.sendBtn} type="submit" disabled={loading}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: { height: '100vh', display: 'flex', flexDirection: 'column', background: '#f4f6f8' },
  chatContainer: { flex: 1, display: 'flex', flexDirection: 'column', maxWidth: '700px', width: '100%', margin: '0 auto', padding: '20px', boxSizing: 'border-box' },
  messagesArea: { flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', paddingBottom: '20px' },
  userRow: { display: 'flex', justifyContent: 'flex-end' },
  botRow: { display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-end' },
  avatar: { width: 32, height: 32, borderRadius: '50%', background: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginRight: 8 },
  userBubble: { background: '#4f46e5', color: 'white', padding: '10px 16px', borderRadius: '16px 16px 4px 16px', maxWidth: '75%' },
  botBubble: { background: 'white', color: '#222', padding: '10px 16px', borderRadius: '16px 16px 16px 4px', maxWidth: '75%', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
  line: { margin: '4px 0' },
  sourceText: { fontSize: '12px', color: '#666', marginTop: '8px', marginBottom: 0 },
  inputArea: { display: 'flex', gap: '10px', paddingTop: '10px', borderTop: '1px solid #ddd' },
  input: { flex: 1, padding: '12px', borderRadius: '24px', border: '1px solid #ccc', outline: 'none', fontSize: '15px' },
  sendBtn: { padding: '12px 24px', borderRadius: '24px', border: 'none', background: '#4f46e5', color: 'white', fontWeight: 'bold', cursor: 'pointer' },
};