import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, 
  Lock, 
  Settings as PrefsIcon, 
  Database, 
  Eye, 
  EyeOff, 
  Save, 
  Download, 
  Upload 
} from 'lucide-react';

export default function Settings() {
  const {
    currentUser,
    updateProfile,
    changePassword,
    settings,
    setSettings,
    backupData,
    restoreData,
    showToast
  } = useApp();

  // Profile Form state
  const [profileName, setProfileName] = useState(currentUser?.name || '');
  const [profileEmail, setProfileEmail] = useState(currentUser?.email || '');

  // Password Form state
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  // File upload state for restore
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataText = event.target.result;
      const success = restoreData(dataText);
      if (success) {
        // reload views or notify
      }
    };
    reader.readAsText(file);
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    if (!profileName.trim() || !profileEmail.trim()) {
      showToast('Please fill all fields', 'error');
      return;
    }
    updateProfile(profileName.trim(), profileEmail.trim());
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!oldPassword || !newPassword || !confirmPassword) {
      showToast('Please fill all password fields', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast('New passwords do not match', 'error');
      return;
    }
    if (newPassword.length < 6) {
      showToast('New password must be at least 6 characters', 'error');
      return;
    }

    try {
      const success = changePassword(oldPassword, newPassword);
      if (success) {
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handlePreferenceChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
    showToast('Preferences updated', 'success');
  };

  return (
    <div style={styles.container} className="animate-fade-in">
      
      {/* 2-Column Settings Grid */}
      <div style={styles.settingsGrid}>
        
        {/* Left Column: Profile & Preference Settings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1 }}>
          
          {/* Profile Form */}
          <div className="glass-card" style={styles.sectionCard}>
            <div style={styles.sectionHeader}>
              <User size={20} style={{ color: 'var(--color-primary)' }} />
              <h3 style={styles.sectionTitle}>Profile Details</h3>
            </div>
            <form onSubmit={handleProfileSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-input"
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" style={styles.saveBtn}>
                <Save size={16} /> Save Changes
              </button>
            </form>
          </div>

          {/* Preferences */}
          <div className="glass-card" style={styles.sectionCard}>
            <div style={styles.sectionHeader}>
              <PrefsIcon size={20} style={{ color: 'var(--color-info)' }} />
              <h3 style={styles.sectionTitle}>System Preferences</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              
              {/* Currency Selector */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Primary Currency</label>
                <select
                  className="form-select"
                  value={settings.currency}
                  onChange={(e) => handlePreferenceChange('currency', e.target.value)}
                >
                  <option value="₹">₹ (INR - Rupee)</option>
                  <option value="$">$ (USD - Dollar)</option>
                  <option value="€">€ (EUR - Euro)</option>
                  <option value="£">£ (GBP - Pound)</option>
                  <option value="¥">¥ (JPY - Yen)</option>
                </select>
              </div>

              {/* Language Selector */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Language</label>
                <select
                  className="form-select"
                  value={settings.language}
                  onChange={(e) => handlePreferenceChange('language', e.target.value)}
                >
                  <option value="EN">English (US/UK)</option>
                  <option value="HI">Hindi (हिंदी)</option>
                  <option value="ES">Spanish (Español)</option>
                  <option value="FR">French (Français)</option>
                </select>
              </div>

              {/* Toggle Notifications */}
              <div style={styles.toggleRow}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>App Notifications</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Get bill alerts and budget limit reminders</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.notificationsEnabled}
                  onChange={(e) => handlePreferenceChange('notificationsEnabled', e.target.checked)}
                  style={styles.toggleCheckbox}
                />
              </div>

            </div>
          </div>

        </div>

        {/* Right Column: Security & System Data Backup/Restore */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1 }}>
          
          {/* Change Password Form */}
          <div className="glass-card" style={styles.sectionCard}>
            <div style={styles.sectionHeader}>
              <Lock size={20} style={{ color: 'var(--color-purple)' }} />
              <h3 style={styles.sectionTitle}>Security Settings</h3>
            </div>
            <form onSubmit={handlePasswordSubmit}>
              <div className="form-group">
                <label className="form-label">Current Password</label>
                <input
                  type="password"
                  className="form-input"
                  placeholder="••••••••"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">New Password</label>
                <input
                  type="password"
                  className="form-input"
                  placeholder="Minimum 6 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Confirm New Password</label>
                <input
                  type="password"
                  className="form-input"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-secondary" style={styles.saveBtn}>
                Update Password
              </button>
            </form>
          </div>

          {/* Backup & Restore Settings */}
          <div className="glass-card" style={styles.sectionCard}>
            <div style={styles.sectionHeader}>
              <Database size={20} style={{ color: 'var(--color-success)' }} />
              <h3 style={styles.sectionTitle}>Data Management</h3>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.45, marginBottom: '1.25rem' }}>
              Your financial data is saved locally on your device. Use the options below to back up or restore your records.
            </p>

            <div style={styles.dbActions}>
              {/* Backup */}
              <div style={styles.dbActionBox} onClick={backupData}>
                <Download size={24} style={{ color: 'var(--color-success)' }} />
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>Export Backup</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Download full dashboard database as JSON</p>
                </div>
              </div>

              {/* Restore */}
              <label style={styles.dbActionBox}>
                <Upload size={24} style={{ color: 'var(--color-info)' }} />
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>Import Restore</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Select and import a .json backup file</p>
                </div>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

const styles = {
  container: {
    padding: '2rem'
  },
  settingsGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1.5rem'
  },
  sectionCard: {
    padding: '1.75rem'
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    borderBottom: '1px solid var(--border-glass)',
    paddingBottom: '0.75rem',
    marginBottom: '1.25rem'
  },
  sectionTitle: {
    fontSize: '1.1rem',
    fontWeight: '700'
  },
  saveBtn: {
    width: '100%',
    padding: '0.7rem',
    borderRadius: '10px',
    fontSize: '0.95rem',
    marginTop: '0.5rem'
  },
  toggleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid var(--border-subtle)',
    paddingTop: '1.25rem',
    marginTop: '0.5rem'
  },
  toggleCheckbox: {
    width: '42px',
    height: '22px',
    cursor: 'pointer'
  },
  dbActions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  dbActionBox: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    padding: '1rem',
    backgroundColor: 'var(--bg-primary)',
    border: '1px solid var(--border-glass)',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all var(--transition-fast)'
  },
  dbActionBoxHover: {
    transform: 'translateY(-2px)',
    backgroundColor: 'var(--bg-glass-hover)'
  }
};
