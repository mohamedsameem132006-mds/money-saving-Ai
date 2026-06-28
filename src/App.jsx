import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import TransactionHistory from './components/TransactionHistory';
import AISavingsAssistant from './components/AISavingsAssistant';
import BudgetPlanner from './components/BudgetPlanner';
import SavingsGoals from './components/SavingsGoals';
import Settings from './components/Settings';
import AddTransactionModal from './components/AddTransactionModal';

import {
  LayoutDashboard,
  History,
  Brain,
  PiggyBank,
  Target,
  Settings as SettingsIcon,
  Plus,
  Bell,
  Search,
  LogOut,
  Moon,
  Sun,
  Menu,
  CheckCircle,
  AlertTriangle,
  Info,
  X
} from 'lucide-react';

export default function App() {
  const {
    currentUser,
    logout,
    activeView,
    setActiveView,
    searchQuery,
    setSearchQuery,
    settings,
    setSettings,
    toasts,
    upcomingBills,
    payUpcomingBill
  } = useApp();

  const [showAddModal, setShowAddModal] = useState(false);
  const [editTxData, setEditTxData] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // If not logged in, render authentication flow
  if (!currentUser) {
    return <Auth />;
  }

  // Filter unpaid bills for notification badge
  const unpaidBills = upcomingBills.filter(b => !b.paid);

  // Quick helper to switch theme
  const toggleTheme = () => {
    setSettings(prev => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light'
    }));
  };

  const handleOpenAddModal = () => {
    setEditTxData(null);
    setShowAddModal(true);
  };

  const handleOpenEditModal = (tx) => {
    setEditTxData(tx);
    setShowAddModal(true);
  };

  const handleCloseModal = () => {
    setEditTxData(null);
    setShowAddModal(false);
  };

  // Render correct view based on navigation
  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard onEditTransaction={handleOpenEditModal} onQuickAdd={handleOpenAddModal} />;
      case 'transactions':
        return <TransactionHistory onEditTransaction={handleOpenEditModal} />;
      case 'ai-assistant':
        return <AISavingsAssistant />;
      case 'budget':
        return <BudgetPlanner />;
      case 'goals':
        return <SavingsGoals />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard onEditTransaction={handleOpenEditModal} onQuickAdd={handleOpenAddModal} />;
    }
  };

  // Get active menu label
  const getViewTitle = () => {
    switch (activeView) {
      case 'dashboard': return 'Finances Dashboard';
      case 'transactions': return 'Transaction History';
      case 'ai-assistant': return 'AI Insights & Forecasts';
      case 'budget': return 'Budget Planner';
      case 'goals': return 'Savings Goals';
      case 'settings': return 'App Settings';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="app-container" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Sidebar - Desktop */}
      <aside className={`sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-logo">
          <Brain size={28} style={{ color: 'var(--color-primary)' }} />
          <span>Fintrix AI</span>
        </div>

        <ul className="sidebar-menu">
          <li>
            <div 
              className={`sidebar-item ${activeView === 'dashboard' ? 'active' : ''}`}
              onClick={() => { setActiveView('dashboard'); setMobileMenuOpen(false); }}
            >
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </div>
          </li>
          <li>
            <div 
              className={`sidebar-item ${activeView === 'transactions' ? 'active' : ''}`}
              onClick={() => { setActiveView('transactions'); setMobileMenuOpen(false); }}
            >
              <History size={20} />
              <span>Transactions</span>
            </div>
          </li>
          <li>
            <div 
              className={`sidebar-item ${activeView === 'ai-assistant' ? 'active' : ''}`}
              onClick={() => { setActiveView('ai-assistant'); setMobileMenuOpen(false); }}
            >
              <Brain size={20} />
              <span>AI Assistant</span>
            </div>
          </li>
          <li>
            <div 
              className={`sidebar-item ${activeView === 'budget' ? 'active' : ''}`}
              onClick={() => { setActiveView('budget'); setMobileMenuOpen(false); }}
            >
              <PiggyBank size={20} />
              <span>Budget Planner</span>
            </div>
          </li>
          <li>
            <div 
              className={`sidebar-item ${activeView === 'goals' ? 'active' : ''}`}
              onClick={() => { setActiveView('goals'); setMobileMenuOpen(false); }}
            >
              <Target size={20} />
              <span>Savings Goals</span>
            </div>
          </li>
          <li>
            <div 
              className={`sidebar-item ${activeView === 'settings' ? 'active' : ''}`}
              onClick={() => { setActiveView('settings'); setMobileMenuOpen(false); }}
            >
              <SettingsIcon size={20} />
              <span>Settings</span>
            </div>
          </li>
        </ul>

        {/* Sidebar Footer User Section */}
        <div className="sidebar-footer">
          <div className="user-avatar">
            {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="user-info">
            <div className="user-name">{currentUser.name}</div>
            <div className="user-email">{currentUser.email}</div>
          </div>
          <button 
            onClick={logout} 
            title="Log Out" 
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
          >
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="main-content">
        {/* Navbar */}
        <nav className="navbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button 
              className="nav-icon-btn mobile-only" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{ display: 'none' }} /* overridden by css but nice to define fallback */
            >
              <Menu size={20} />
            </button>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{getViewTitle()}</h1>
          </div>

          {/* Search bar (Global search) */}
          <div className="nav-search">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Search transactions, notes..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClick={() => {
                if (activeView !== 'transactions') {
                  setActiveView('transactions');
                }
              }}
            />
          </div>

          {/* Actions */}
          <div className="nav-actions">
            <button className="nav-icon-btn" onClick={toggleTheme} title="Toggle Theme">
              {settings.theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            {/* Notification bell and panel */}
            <div style={{ position: 'relative' }}>
              <button 
                className="nav-icon-btn" 
                onClick={() => setShowNotifications(!showNotifications)}
                title="Reminders & Notifications"
              >
                <Bell size={18} />
                {unpaidBills.length > 0 && (
                  <span className="nav-badge">{unpaidBills.length}</span>
                )}
              </button>

              {showNotifications && (
                <div style={styles.notificationDropdown} className="glass-card">
                  <div style={styles.notifHeader}>
                    <h4>Reminders & Bills</h4>
                    <button style={styles.closeBtn} onClick={() => setShowNotifications(false)}>
                      <X size={14} />
                    </button>
                  </div>
                  <div style={styles.notifList}>
                    {unpaidBills.length === 0 ? (
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', padding: '1rem 0' }}>
                        All caught up! No pending bills.
                      </p>
                    ) : (
                      unpaidBills.map(bill => (
                        <div key={bill.id} style={styles.notifItem}>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{bill.title}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--color-danger)' }}>
                              Due: {bill.dueDate} • {settings.currency}{bill.amount}
                            </div>
                          </div>
                          <button 
                            className="btn btn-primary" 
                            style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', borderRadius: '8px' }}
                            onClick={() => { payUpcomingBill(bill.id); }}
                          >
                            Pay
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Add Transaction Button */}
            <button 
              className="btn btn-primary" 
              onClick={handleOpenAddModal}
              style={{ padding: '0.6rem 1.2rem', borderRadius: '12px' }}
            >
              <Plus size={18} />
              <span className="desktop-only">Add Transaction</span>
            </button>
          </div>
        </nav>

        {/* Dynamic page content */}
        <div style={{ flex: 1 }}>
          {renderView()}
        </div>
      </main>

      {/* Floating Add Button for Mobile */}
      <button className="floating-add-btn" onClick={handleOpenAddModal} title="Quick Add">
        <Plus size={24} />
      </button>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav">
        <button 
          className={`mobile-nav-item ${activeView === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveView('dashboard')}
        >
          <LayoutDashboard size={22} />
          <span>Dashboard</span>
        </button>
        <button 
          className={`mobile-nav-item ${activeView === 'transactions' ? 'active' : ''}`}
          onClick={() => setActiveView('transactions')}
        >
          <History size={22} />
          <span>Transactions</span>
        </button>
        <button 
          className={`mobile-nav-item ${activeView === 'ai-assistant' ? 'active' : ''}`}
          onClick={() => setActiveView('ai-assistant')}
        >
          <Brain size={22} />
          <span>AI Coach</span>
        </button>
        <button 
          className={`mobile-nav-item ${activeView === 'budget' ? 'active' : ''}`}
          onClick={() => setActiveView('budget')}
        >
          <PiggyBank size={22} />
          <span>Budget</span>
        </button>
        <button 
          className={`mobile-nav-item ${activeView === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveView('settings')}
        >
          <SettingsIcon size={22} />
          <span>Settings</span>
        </button>
      </nav>

      {/* Transaction Modal (Add / Edit) */}
      {showAddModal && (
        <AddTransactionModal 
          onClose={handleCloseModal} 
          editData={editTxData}
        />
      )}

      {/* Toast notifications container */}
      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            {toast.type === 'success' && <CheckCircle size={18} style={{ color: 'var(--color-success)' }} />}
            {toast.type === 'error' && <AlertTriangle size={18} style={{ color: 'var(--color-danger)' }} />}
            {toast.type === 'warning' && <AlertTriangle size={18} style={{ color: 'var(--color-warning)' }} />}
            {toast.type === 'info' && <Info size={18} style={{ color: 'var(--color-info)' }} />}
            <span style={{ fontSize: '0.9rem' }}>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  notificationDropdown: {
    position: 'absolute',
    right: 0,
    top: '50px',
    width: '320px',
    padding: '1.25rem',
    borderRadius: '16px',
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    boxShadow: 'var(--shadow-lg)'
  },
  notifHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid var(--border-glass)',
    paddingBottom: '0.5rem',
    marginBottom: '0.75rem'
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: 'var(--text-muted)',
    display: 'flex'
  },
  notifList: {
    maxHeight: '240px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem'
  },
  notifItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.5rem 0',
    borderBottom: '1px solid var(--border-subtle)'
  }
};
