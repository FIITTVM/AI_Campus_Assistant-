import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/Logo';
import HeroIllustration from '../components/HeroIllustration';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = await login(username, password);
      navigate(user.is_admin ? '/admin' : '/chat');
    } catch (err) {
      setError('Invalid username or password.');
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.leftPanel}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 30 }}>
          <Logo size={36} />
          <span style={{ fontWeight: 'bold', fontSize: 20 }}>Smart Campus Assistant</span>
        </div>
        <h1 style={{ fontSize: 32, lineHeight: 1.3, marginBottom: 16 }}>
          Ask anything about <span style={{ color: '#4f46e5' }}>college life</span>
        </h1>
        <p style={{ color: '#666', maxWidth: 380 }}>
          Syllabus, timetable, exams, placements, circulars — get instant, document-grounded answers from your AI campus assistant.
        </p>
        <div style={{ marginTop: 30 }}>
          <HeroIllustration />
        </div>
      </div>

      <div style={styles.rightPanel}>
        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={{ marginBottom: 20 }}>Login</h2>
          {error && <p style={styles.error}>{error}</p>}
          <input
            style={styles.input}
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button style={styles.button} type="submit">Login</button>
          <p style={{ marginTop: 12 }}>Don't have an account? <Link to="/register">Register</Link></p>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: { display: 'flex', minHeight: '100vh', background: '#fff' },
  leftPanel: { flex: 1.2, padding: '60px', background: '#f7f8fc', display: 'flex', flexDirection: 'column', justifyContent: 'center' },
  rightPanel: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 },
  form: { width: '100%', maxWidth: 340 },
  input: { width: '100%', padding: '12px', margin: '8px 0', borderRadius: '8px', border: '1px solid #ccc', boxSizing: 'border-box' },
  button: { width: '100%', padding: '12px', marginTop: '10px', background: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px' },
  error: { color: 'red', fontSize: '14px' },
};