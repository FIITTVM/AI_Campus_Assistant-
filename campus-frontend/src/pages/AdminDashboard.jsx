import { useState } from 'react';
import Navbar from '../components/Navbar';
import DocumentUpload from '../components/DocumentUpload';
import DocumentList from '../components/DocumentList';
import AnalyticsCharts from '../components/AnalyticsCharts';
import UserManagement from '../components/UserManagement';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('documents');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f8' }}>
      <Navbar />
      <div style={styles.container}>
        <h1>Admin Dashboard</h1>

        <div style={styles.tabs}>
          <button style={activeTab === 'documents' ? styles.activeTab : styles.tab} onClick={() => setActiveTab('documents')}>
            Documents
          </button>
          <button style={activeTab === 'analytics' ? styles.activeTab : styles.tab} onClick={() => setActiveTab('analytics')}>
            Analytics
          </button>
          <button style={activeTab === 'users' ? styles.activeTab : styles.tab} onClick={() => setActiveTab('users')}>
            Users
          </button>
        </div>

        {activeTab === 'documents' && (
          <div style={styles.grid}>
            <DocumentUpload onUploadSuccess={() => setRefreshTrigger((n) => n + 1)} />
            <DocumentList refreshTrigger={refreshTrigger} />
          </div>
        )}

        {activeTab === 'analytics' && <AnalyticsCharts />}
        {activeTab === 'users' && <UserManagement />}
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '900px', margin: '0 auto', padding: '30px' },
  tabs: { display: 'flex', gap: '10px', marginBottom: '20px' },
  tab: { padding: '10px 20px', border: 'none', background: '#e5e7eb', borderRadius: '8px', cursor: 'pointer' },
  activeTab: { padding: '10px 20px', border: 'none', background: '#4f46e5', color: 'white', borderRadius: '8px', cursor: 'pointer' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' },
};