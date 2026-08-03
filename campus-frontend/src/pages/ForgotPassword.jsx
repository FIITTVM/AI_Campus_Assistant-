import { useState } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import Logo from '../components/Logo';
import { Mail } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const res = await axiosInstance.post('/auth/password-reset/', { email });
      setMessage(res.data.detail);
    } catch (err) {
      setMessage('Something went wrong. Please try again.');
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
            <h2 style={{ margin: '16px 0 6px' }}>Forgot Password</h2>
            <p style={{ color: '#888', fontSize: 14 }}>
              Enter your email and we'll send you a reset link.
            </p>
          </div>

          {message && <p style={styles.message}>{message}</p>}

          <div style={styles.inputWrapper}>
            <Mail size={18} color="#999" style={styles.inputIcon} />
            <input
              style={styles.input}
              type="email"
              placeholder="Your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>

          <p style={{ textAlign: 'center', marginTop: 16, fontSize: 14 }}>
            <Link to="/login" style={{ color: '#4f46e5' }}>Back to Login</Link>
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
  inputWrapper: { position: 'relative', margin: '16px 0' },
  inputIcon: { position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' },
  input: { width: '100%', padding: '12px 40px', borderRadius: 8, border: '1px solid #ddd', boxSizing: 'border-box', fontSize: 15 },
  button: { width: '100%', padding: '13px', background: 'linear-gradient(135deg, #6d28d9, #4f46e5)', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 16, fontWeight: 600 },
  message: { fontSize: 14, color: '#4f46e5', background: '#eef2ff', padding: '10px 14px', borderRadius: 8, textAlign: 'center' },
};