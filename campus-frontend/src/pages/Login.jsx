import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/Logo';
import { User, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(username, password);
      navigate(user.is_admin ? '/admin' : '/chat');
    } catch (err) {
      setError('Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.rightPanel}>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={{ textAlign: 'center' }}>
            <div style={styles.logoCircle}>
              <Logo size={30} />
            </div>
            <h2 style={{ margin: '16px 0 6px' }}>Smart Campus Assistant — Login</h2>
            <p style={{ color: '#888', fontSize: 14, marginTop: 0 }}>Access your Smart Campus Portal securely.</p>
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <div style={styles.inputWrapper}>
            <User size={18} color="#999" style={styles.inputIcon} />
            <input
              style={styles.input}
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div style={styles.inputWrapper}>
            <Lock size={18} color="#999" style={styles.inputIcon} />
            <input
              style={styles.input}
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={styles.eyeButton}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} color="#999" /> : <Eye size={18} color="#999" />}
            </button>
          </div>

          <div style={styles.rowBetween}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#555' }}>
              <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
              Remember me
            </label>
            <Link to="/forgot-password" style={{ fontSize: 14, color: '#4f46e5' }}>Forgot Password?</Link>
          </div>

          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'} <ArrowRight size={18} />
          </button>

          <p style={{ textAlign: 'center', marginTop: 18, fontSize: 14 }}>
            Don't have an account? <Link to="/register" style={{ color: '#4f46e5', fontWeight: 600 }}>Register</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundImage: 'url(/campus_bg.png)',
    backgroundSize: 'cover',
    backgroundPosition: 'left center',
    backgroundRepeat: 'no-repeat',
  },
  rightPanel: {
    width: '45%',
    minWidth: 380,
    display: 'flex',
    justifyContent: 'center',
    padding: '40px',
  },
  form: {
    width: '100%',
    maxWidth: 380,
    background: 'white',
    padding: '40px',
    borderRadius: 20,
    boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
  },
  logoCircle: { width: 60, height: 60, borderRadius: '50%', background: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' },
  inputWrapper: { position: 'relative', margin: '10px 0' },
  inputIcon: { position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' },
  input: { width: '100%', padding: '12px 40px', borderRadius: 8, border: '1px solid #ddd', boxSizing: 'border-box', fontSize: 15 },
  eyeButton: { position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 4 },
  rowBetween: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '12px 0 18px' },
  button: { width: '100%', padding: '13px', background: 'linear-gradient(135deg, #6d28d9, #4f46e5)', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 16, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 },
  error: { color: 'red', fontSize: 14, textAlign: 'center' },
};