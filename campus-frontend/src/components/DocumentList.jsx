import { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';

export default function DocumentList({ refreshTrigger }) {
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    axiosInstance.get('/documents/list/')
      .then((res) => setDocuments(res.data))
      .catch(() => setDocuments([]));
  }, [refreshTrigger]); // re-fetch whenever refreshTrigger changes (i.e. after a new upload)

  return (
    <div style={styles.container}>
      <h3>Uploaded Documents ({documents.length})</h3>
      {documents.length === 0 && <p>No documents uploaded yet.</p>}
      <ul style={styles.list}>
        {documents.map((doc) => (
          <li key={doc.id} style={styles.item}>
            <span>{doc.title}</span>
            <span style={styles.badge}>{doc.category}</span>
            <span style={doc.is_processed ? styles.processed : styles.pending}>
              {doc.is_processed ? '✓ Processed' : 'Pending'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: { background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
  list: { listStyle: 'none', padding: 0 },
  item: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #eee' },
  badge: { background: '#eef2ff', color: '#4f46e5', padding: '2px 10px', borderRadius: '12px', fontSize: '12px' },
  processed: { color: 'green', fontSize: '13px' },
  pending: { color: 'orange', fontSize: '13px' },
};