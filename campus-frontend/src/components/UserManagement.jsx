import { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import { Trash2 } from 'lucide-react';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const fetchUsers = () => {
    axiosInstance.get('/auth/users/')
      .then((res) => setUsers(res.data))
      .catch(() => setError('Could not load users.'));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (userId, username) => {
    const confirmed = window.confirm(`Delete user "${username}"? This cannot be undone.`);
    if (!confirmed) return;

    setDeletingId(userId);
    try {
      await axiosInstance.delete(`/auth/users/${userId}/`);
      setUsers((prev) => prev.filter((u) => u.id !== userId));
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to delete user.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleAdmin = async (userId, username, currentStatus) => {
    const action = currentStatus ? 'remove admin access from' : 'make admin';
    const confirmed = window.confirm(`Are you sure you want to ${action} "${username}"?`);
    if (!confirmed) return;

    try {
      const res = await axiosInstance.post(`/auth/users/${userId}/toggle-admin/`);
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, is_admin: res.data.is_admin } : u))
      );
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to update user.');
    }
  };

  return (
    <div style={styles.container}>
      <h3>Manage Students ({users.length})</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Username</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Role</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td style={styles.td}>{u.username}</td>
              <td style={styles.td}>{u.email || '—'}</td>
              <td style={styles.td}>
                <span style={u.is_admin ? styles.adminBadge : styles.studentBadge}>
                  {u.is_admin ? 'Admin' : 'Student'}
                </span>
              </td>
              <td style={styles.td}>
                <button
                  style={styles.deleteBtn}
                  onClick={() => handleDelete(u.id, u.username)}
                  disabled={deletingId === u.id}
                  title="Delete user"
                >
                  <Trash2 size={16} />
                  {deletingId === u.id ? 'Deleting...' : 'Delete'}
                </button>
                <button
                  style={styles.adminToggleBtn}
                  onClick={() => handleToggleAdmin(u.id, u.username, u.is_admin)}
                >
                  {u.is_admin ? 'Remove Admin' : 'Make Admin'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: { background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: 12 },
  th: { textAlign: 'left', padding: '10px', borderBottom: '2px solid #eee', fontSize: 13, color: '#666' },
  td: { padding: '10px', borderBottom: '1px solid #f0f0f0', fontSize: 14 },
  adminBadge: { background: '#eef2ff', color: '#4f46e5', padding: '2px 10px', borderRadius: 12, fontSize: 12 },
  studentBadge: { background: '#f0fdf4', color: '#16a34a', padding: '2px 10px', borderRadius: 12, fontSize: 12 },
  deleteBtn: { display: 'flex', alignItems: 'center', gap: 4, background: '#fee2e2', color: '#991b1b', border: 'none', padding: '6px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 13 },
  adminToggleBtn: { background: '#eef2ff', color: '#4f46e5', border: 'none', padding: '6px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 13, marginLeft: 6 },
};