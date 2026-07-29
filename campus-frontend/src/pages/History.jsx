import { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import Navbar from '../components/Navbar';

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axiosInstance.get('/chatbot/history/')
      .then((res) => setHistory(res.data))
      .catch(() => setError('Could not load your history.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f8' }}>
      <Navbar />
      <div style={styles.container}>
        <h1>Your Query History</h1>

        {loading && <p>Loading...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {!loading && history.length === 0 && <p>You haven't asked anything yet — try the Chat page!</p>}

        {history.map((item) => (
          <div key={item.id} style={styles.card}>
            <p style={styles.question}>Q: {item.question}</p>
            <p style={styles.answer}>{item.answer}</p>
            {item.source_documents && item.source_documents.length > 0 && (
              <p style={styles.sources}>📄 Source: {item.source_documents.join(', ')}</p>
            )}
            <p style={styles.date}>{new Date(item.created_at).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '700px', margin: '0 auto', padding: '30px' },
  card: { background: 'white', padding: '16px 20px', borderRadius: '10px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '14px' },
  question: { fontWeight: 'bold', margin: '0 0 6px 0' },
  answer: { margin: '0 0 8px 0', color: '#333' },
  sources: { fontSize: '13px', color: '#666', margin: '0 0 6px 0' },
  date: { fontSize: '12px', color: '#999', margin: 0 },
};