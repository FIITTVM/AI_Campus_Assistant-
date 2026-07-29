import { useEffect, useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import axiosInstance from '../api/axiosInstance';

export default function AnalyticsCharts() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    axiosInstance.get('/analytics/dashboard/')
      .then((res) => setData(res.data))
      .catch(() => setError('Could not load analytics. Make sure you are logged in as an admin.'));
  }, []);

  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!data) return <p>Loading analytics...</p>;

  return (
    <div>
      {/* Summary cards */}
      <div style={styles.cardsRow}>
        <div style={styles.card}>
          <h2 style={styles.cardNumber}>{data.total_queries}</h2>
          <p>Total Queries</p>
        </div>
        <div style={styles.card}>
          <h2 style={styles.cardNumber}>{data.total_documents}</h2>
          <p>Documents Uploaded</p>
        </div>
        <div style={styles.card}>
          <h2 style={styles.cardNumber}>{data.total_students}</h2>
          <p>Registered Students</p>
        </div>
      </div>

      {/* Query volume line chart */}
      <div style={styles.chartBox}>
        <h3>Query Volume (Last 7 Days)</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data.query_volume_last_7_days}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Line type="monotone" dataKey="count" stroke="#4f46e5" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Top documents bar chart */}
      <div style={styles.chartBox}>
        <h3>Most Referenced Documents</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data.top_referenced_documents}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="title" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="usage_count" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Top questions list */}
      <div style={styles.chartBox}>
        <h3>Most Asked Questions</h3>
        <ol>
          {data.top_questions.map((q, i) => (
            <li key={i} style={{ marginBottom: '6px' }}>
              {q.question} <span style={{ color: '#888' }}>({q.count}x)</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const styles = {
  cardsRow: { display: 'flex', gap: '16px', marginBottom: '24px' },
  card: { background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', flex: 1, textAlign: 'center' },
  cardNumber: { margin: 0, fontSize: '32px', color: '#4f46e5' },
  chartBox: { background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '20px' },
};