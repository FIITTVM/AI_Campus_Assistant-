import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <span style={styles.logo}>🎓 Smart Campus Assistant</span>
        <Link to="/chat" style={styles.link}>Chat</Link>
        <Link to="/history" style={styles.link}>History</Link>
        {user?.is_admin && <Link to="/admin" style={styles.link}>Admin</Link>}
      </div>
      <div style={styles.right}>
        <span style={styles.username}>{user?.username}</span>
        <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

const styles = {
  nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px', background: '#4f46e5', color: 'white' },
  left: { display: 'flex', alignItems: 'center', gap: '20px' },
  logo: { fontWeight: 'bold', fontSize: '18px' },
  link: { color: 'white', textDecoration: 'none' },
  right: { display: 'flex', alignItems: 'center', gap: '12px' },
  username: { fontSize: '14px' },
  logoutBtn: { background: 'white', color: '#4f46e5', border: 'none', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
};