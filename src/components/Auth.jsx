import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { LogIn, UserPlus, Lock, Mail, Eye, EyeOff, Key, TrendingUp } from 'lucide-react';

export default function Auth() {
  const { login, register, googleSignIn, showToast } = useApp();
  const [mode, setMode] = useState('login'); // 'login', 'register', 'forgot'
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'login') {
      if (!email || !password) {
        showToast('Please fill all fields', 'error');
        return;
      }
      login(email, password);
    } else if (mode === 'register') {
      if (!name || !email || !password || !confirmPassword) {
        showToast('Please fill all fields', 'error');
        return;
      }
      if (password !== confirmPassword) {
        showToast('Passwords do not match', 'error');
        return;
      }
      if (password.length < 6) {
        showToast('Password must be at least 6 characters', 'error');
        return;
      }
      register(name, email, password);
    } else {
      // Forgot Password Mock
      if (!forgotEmail) {
        showToast('Please enter your email', 'error');
        return;
      }
      showToast(`Password reset link sent to ${forgotEmail}`, 'success');
      setMode('login');
    }
  };

  return (
    <div style={styles.authContainer} className="animate-fade-in">
      <div style={styles.backgroundBlur1}></div>
      <div style={styles.backgroundBlur2}></div>
      
      <div style={styles.authCard} className="glass-card">
        {/* Brand Logo */}
        <div style={styles.brandContainer}>
          <div style={styles.logoIcon}>
            <TrendingUp size={28} />
          </div>
          <span style={styles.brandName}>Fintrix AI</span>
        </div>

        {mode === 'login' && (
          <form onSubmit={handleSubmit} style={styles.form}>
            <h2 style={styles.title}>Welcome Back</h2>
            <p style={styles.subtitle}>Enter your details to access your dashboard</p>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div style={styles.inputWrapper}>
                <Mail size={18} style={styles.inputIcon} />
                <input
                  type="email"
                  className="form-input"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={styles.inputWithIcon}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <div style={styles.labelRow}>
                <label className="form-label">Password</label>
                <span 
                  onClick={() => setMode('forgot')} 
                  style={styles.forgotLink}
                >
                  Forgot password?
                </span>
              </div>
              <div style={styles.inputWrapper}>
                <Lock size={18} style={styles.inputIcon} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.inputWithIcon}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.passwordToggle}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={styles.submitBtn}>
              <LogIn size={18} /> Sign In
            </button>
          </form>
        )}

        {mode === 'register' && (
          <form onSubmit={handleSubmit} style={styles.form}>
            <h2 style={styles.title}>Create Account</h2>
            <p style={styles.subtitle}>Start tracking your finances intelligently</p>

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div style={styles.inputWrapper}>
                <UserPlus size={18} style={styles.inputIcon} />
                <input
                  type="text"
                  className="form-input"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={styles.inputWithIcon}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div style={styles.inputWrapper}>
                <Mail size={18} style={styles.inputIcon} />
                <input
                  type="email"
                  className="form-input"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={styles.inputWithIcon}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={styles.inputWrapper}>
                <Lock size={18} style={styles.inputIcon} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Minimum 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.inputWithIcon}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <div style={styles.inputWrapper}>
                <Key size={18} style={styles.inputIcon} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Repeat your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  style={styles.inputWithIcon}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-success" style={styles.submitBtn}>
              <UserPlus size={18} /> Create Account
            </button>
          </form>
        )}

        {mode === 'forgot' && (
          <form onSubmit={handleSubmit} style={styles.form}>
            <h2 style={styles.title}>Reset Password</h2>
            <p style={styles.subtitle}>Enter email to receive reset instructions</p>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div style={styles.inputWrapper}>
                <Mail size={18} style={styles.inputIcon} />
                <input
                  type="email"
                  className="form-input"
                  placeholder="name@example.com"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  style={styles.inputWithIcon}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={styles.submitBtn}>
              Send Recovery Email
            </button>

            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={() => setMode('login')} 
              style={{ width: '100%', marginTop: '0.75rem' }}
            >
              Back to Login
            </button>
          </form>
        )}

        {/* Separator */}
        <div style={styles.divider}>
          <span style={styles.dividerLine}></span>
          <span style={styles.dividerText}>or continue with</span>
          <span style={styles.dividerLine}></span>
        </div>

        {/* Google OAuth (Mock UI Ready) */}
        <button type="button" onClick={googleSignIn} style={styles.googleBtn} className="btn">
          <svg style={styles.googleIcon} viewBox="0 0 24 24" width="20" height="20">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          Google
        </button>

        {/* Footer Toggle */}
        {mode !== 'forgot' && (
          <div style={styles.footerText}>
            {mode === 'login' ? (
              <>
                Don't have an account?{' '}
                <span onClick={() => setMode('register')} style={styles.toggleLink}>
                  Sign up
                </span>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <span onClick={() => setMode('login')} style={styles.toggleLink}>
                  Sign in
                </span>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  authContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    width: '100vw',
    position: 'relative',
    overflow: 'hidden',
    padding: '1.5rem',
  },
  backgroundBlur1: {
    position: 'absolute',
    width: '350px',
    height: '350px',
    borderRadius: '50%',
    background: 'rgba(37, 99, 235, 0.15)',
    filter: 'blur(80px)',
    top: '10%',
    left: '10%',
    zIndex: 1,
  },
  backgroundBlur2: {
    position: 'absolute',
    width: '400px',
    height: '400px',
    borderRadius: '50%',
    background: 'rgba(16, 185, 129, 0.12)',
    filter: 'blur(90px)',
    bottom: '10%',
    right: '10%',
    zIndex: 1,
  },
  authCard: {
    width: '100%',
    maxWidth: '440px',
    zIndex: 10,
    padding: '2.5rem',
    borderRadius: '24px',
    display: 'flex',
    flexDirection: 'column',
  },
  brandContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    marginBottom: '2rem',
  },
  logoIcon: {
    width: '42px',
    height: '42px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #2563eb, #06b6d4)',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
  },
  brandName: {
    fontSize: '1.6rem',
    fontWeight: '800',
    letterSpacing: '-0.02em',
  },
  title: {
    fontSize: '1.75rem',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: '0.25rem',
  },
  subtitle: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    textAlign: 'center',
    marginBottom: '1.75rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  inputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: '1rem',
    color: 'var(--text-muted)',
    pointerEvents: 'none',
  },
  inputWithIcon: {
    paddingLeft: '2.75rem',
    paddingRight: '2.75rem',
  },
  passwordToggle: {
    position: 'absolute',
    right: '1rem',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: 'var(--text-muted)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
  },
  labelRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  forgotLink: {
    fontSize: '0.85rem',
    color: 'var(--color-primary)',
    fontWeight: '600',
    cursor: 'pointer',
  },
  submitBtn: {
    width: '100%',
    padding: '0.85rem',
    marginTop: '0.75rem',
    fontSize: '1rem',
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '1.5rem 0',
    gap: '0.75rem',
  },
  dividerLine: {
    flex: 1,
    height: '1px',
    background: 'var(--border-subtle)',
  },
  dividerText: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    fontWeight: '500',
  },
  googleBtn: {
    width: '100%',
    background: 'var(--bg-primary)',
    border: '1px solid var(--border-glass)',
    color: 'var(--text-primary)',
    padding: '0.8rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.75rem',
    fontWeight: '600',
    boxShadow: 'var(--shadow-sm)',
  },
  googleIcon: {
    display: 'block',
  },
  footerText: {
    textAlign: 'center',
    marginTop: '1.75rem',
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
  },
  toggleLink: {
    color: 'var(--color-primary)',
    fontWeight: '700',
    cursor: 'pointer',
  }
};
