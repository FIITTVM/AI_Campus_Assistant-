import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import Logo from '../components/Logo';
import { Lock } from 'lucide-react';

export default function ResetPassword() {
  const { uid, token } = useParams();
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (newPassword !== confirmPassword) {
      setError("Passwords don't match.");
      return;
    }

    setLoading(true);
    try {
      const res = await axiosInstance.post('/auth/password-reset/confirm/', {
        uid, token, new_password: newPassword,
      });
      setMessage(res.data.detail);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.detail || 'Reset failed. The link may have expired.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={{ textAlign: 'center' }}>
          <Logo size={50} />
          <h2 style={{ margin: '16px 0 6px' }}>Reset Password</h2>
          <p style={{ color: '#888', fontSize: 14 }}>Enter your new password below.</p>
        </div>

        {error && <p style={styles.errorMsg}>{error}</p>}
        {message && <p style={styles.successMsg}>{message} Redirecting to login...</p>}

        <div style={styles.inputWrapper}>
          <Lock size={18} color="#999" style={styles.inputIcon} />
          <input
            style={styles.input}
            type="password"
            placeholder="New password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
        </div>

        <div style={styles.inputWrapper}>
          <Lock size={18} color="#999" style={styles.inputIcon} />
          <input
            style={styles.input}
            type="password"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        <button style={styles.button} type="submit" disabled={loading}>
          {loading ? 'Resetting...' : 'Reset Password'}
        </button>

        <p style={{ textAlign: 'center', marginTop: 16, fontSize: 14 }}>
          <Link to="/login" style={{ color: '#4f46e5' }}>Back to Login</Link>
        </p>
      </form>
    </div>
  );
}

const styles = {
  page: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f4f6f8' },
  form: { background: 'white', padding: 40, borderRadius: 16, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', width: '100%', maxWidth: 380 },
  inputWrapper: { position: 'relative', margin: '16px 0' },
  inputIcon: { position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' },
  input: { width: '100%', padding: '12px 40px', borderRadius: 8, border: '1px solid #ddd', boxSizing: 'border-box', fontSize: 15 },
  button: { width: '100%', padding: '13px', background: '#4f46e5', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 16, fontWeight: 600 },
  errorMsg: { fontSize: 14, color: '#991b1b', background: '#fee2e2', padding: '10px 14px', borderRadius: 8, textAlign: 'center' },
  successMsg: { fontSize: 14, color: '#166534', background: '#dcfce7', padding: '10px 14px', borderRadius: 8, textAlign: 'center' },
};