import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/Logo';
import { User, Lock, Mail, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function AuthPage() {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [studentId, setStudentId] = useState('');
  const [department, setDepartment] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const switchMode = (newMode) => {
    setMode(newMode);
    setError('');
    setSuccess('');
  };

  const handleLogin = async (e) => {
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

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register({ username, email, password, student_id: studentId, department });
      setSuccess('Registered successfully! You can now login.');
      setMode('login');
      setUsername('');
      setPassword('');
    } catch (err) {
      setError('Registration failed. Username may already be taken.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.rightPanel}>
        <form onSubmit={mode === 'login' ? handleLogin : handleRegister} style={styles.form}>
          <div style={{ textAlign: 'center' }}>
            <div style={styles.logoCircle}>
              <Logo size={30} />
            </div>
            <h2 style={{ margin: '16px 0 6px' }}>
              {mode === 'login' ? 'Smart Campus Assistant — Login' : 'Create Your Account'}
            </h2>
            <p style={{ color: '#888', fontSize: 14, marginTop: 0 }}>
              {mode === 'login' ? 'Access your Smart Campus Portal securely.' : 'Register to start using the assistant.'}
            </p>
          </div>

          {error && <p style={styles.error}>{error}</p>}
          {success && <p style={styles.success}>{success}</p>}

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

          {mode === 'register' && (
            <>
              <div style={styles.inputWrapper}>
                <Mail size={18} color="#999" style={styles.inputIcon} />
                <input
                  style={styles.input}
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <input
                style={styles.plainInput}
                type="text"
                placeholder="Student ID"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
              />
              <input
                style={styles.plainInput}
                type="text"
                placeholder="Department"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              />
            </>
          )}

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
            >
              {showPassword ? <EyeOff size={18} color="#999" /> : <Eye size={18} color="#999" />}
            </button>
          </div>

          {mode === 'login' && (
            <div style={{ textAlign: 'right', marginBottom: 12 }}>
              <span
                onClick={() => navigate('/forgot-password')}
                style={{ fontSize: 14, color: '#4f46e5', cursor: 'pointer' }}
              >
                Forgot Password?
              </span>
            </div>
          )}

          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Register'}
            <ArrowRight size={18} />
          </button>

          <p style={{ textAlign: 'center', marginTop: 18, fontSize: 14 }}>
            {mode === 'login' ? (
              <>Don't have an account?{' '}
                <span onClick={() => switchMode('register')} style={styles.link}>Register</span>
              </>
            ) : (
              <>Already have an account?{' '}
                <span onClick={() => switchMode('login')} style={styles.link}>Login</span>
              </>
            )}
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
  plainInput: { width: '100%', padding: '12px', margin: '8px 0', borderRadius: 8, border: '1px solid #ddd', boxSizing: 'border-box', fontSize: 15 },
  eyeButton: { position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 4 },
  button: { width: '100%', padding: '13px', background: 'linear-gradient(135deg, #6d28d9, #4f46e5)', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 16, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 },
  error: { color: 'red', fontSize: 14, textAlign: 'center' },
  success: { color: 'green', fontSize: 14, textAlign: 'center' },
  link: { color: '#4f46e5', fontWeight: 600, cursor: 'pointer' },
};