import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Target, Plus, Trash2, Calendar, CheckCircle, Flame, ArrowUpRight } from 'lucide-react';

export default function SavingsGoals() {
  const {
    savingsGoals,
    addSavingsGoal,
    updateGoalSavedAmount,
    deleteGoal,
    settings,
    getMonthTotalIncome,
    getMonthTotalExpenses
  } = useApp();

  const [showAddForm, setShowAddForm] = useState(false);
  
  // New goal state
  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [savedAmount, setSavedAmount] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [category, setCategory] = useState('Gadgets');

  // Fund allocation state
  const [fundGoalId, setFundGoalId] = useState(null);
  const [fundAmount, setFundAmount] = useState('');

  // Calculate monthly savings velocity to estimate completion dates
  const curMonth = '2026-06';
  const currentSavingsVelocity = Math.max(
    1000, 
    (getMonthTotalIncome(curMonth) - getMonthTotalExpenses(curMonth)) || 15000
  );

  const handleAddGoalSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || Number(targetAmount) <= 0) return;

    addSavingsGoal({
      title: title.trim(),
      targetAmount: Number(targetAmount),
      savedAmount: Number(savedAmount || 0),
      targetDate: targetDate || new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().substring(0, 10), // default 6 months out
      category
    });

    // Reset Form
    setTitle('');
    setTargetAmount('');
    setSavedAmount('');
    setTargetDate('');
    setShowAddForm(false);
  };

  const handleAddFunds = (e) => {
    e.preventDefault();
    if (Number(fundAmount) <= 0 || !fundGoalId) return;

    updateGoalSavedAmount(fundGoalId, Number(fundAmount));
    setFundGoalId(null);
    setFundAmount('');
  };

  // Estimate completion date based on average savings velocity
  const getEstimatedCompletion = (goal) => {
    const remaining = goal.targetAmount - goal.savedAmount;
    if (remaining <= 0) return 'Achieved!';
    
    const monthsNeeded = remaining / currentSavingsVelocity;
    
    // Create estimated date
    const estDate = new Date();
    estDate.setMonth(estDate.getMonth() + Math.ceil(monthsNeeded));
    return estDate.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  return (
    <div style={styles.container} className="animate-fade-in">
      
      {/* Header and Add Goal Switch */}
      <section style={styles.headerRow}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Savings Goals Tracker</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Set targets, accumulate savings, and hit milestones with dynamic progress meters.
          </p>
        </div>
        <button 
          className="btn btn-primary" 
          onClick={() => setShowAddForm(!showAddForm)}
          style={{ padding: '0.6rem 1.2rem', borderRadius: '12px' }}
        >
          <Plus size={18} /> {showAddForm ? 'View Goals' : 'Create Goal'}
        </button>
      </section>

      {/* Add New Goal Form View */}
      {showAddForm && (
        <section className="glass-card animate-fade-in" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem' }}>Create Savings Goal</h3>
          <form onSubmit={handleAddGoalSubmit} style={styles.goalForm}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
              <div className="form-group" style={{ flex: 1, minWidth: '220px' }}>
                <label className="form-label">Goal Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Buy Premium Electric Bike"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group" style={{ flex: 1, minWidth: '220px' }}>
                <label className="form-label">Category</label>
                <select
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Gadgets">Gadgets & Tech</option>
                  <option value="Transport">Transport / Vehicles</option>
                  <option value="Travel">Travel & Vacation</option>
                  <option value="Security">Emergency / Security</option>
                  <option value="Real Estate">Real Estate / Home</option>
                  <option value="Education">Education</option>
                  <option value="Others">Others</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginTop: '1rem' }}>
              <div className="form-group" style={{ flex: 1, minWidth: '140px' }}>
                <label className="form-label">Target Amount ({settings.currency})</label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="e.g. 150000"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(e.target.value)}
                  min="1"
                  required
                />
              </div>

              <div className="form-group" style={{ flex: 1, minWidth: '140px' }}>
                <label className="form-label">Initial Balance (Optional)</label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="0.00"
                  value={savedAmount}
                  onChange={(e) => setSavedAmount(e.target.value)}
                  min="0"
                />
              </div>

              <div className="form-group" style={{ flex: 1, minWidth: '140px' }}>
                <label className="form-label">Target Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setShowAddForm(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" style={{ padding: '0.65rem 2rem', borderRadius: '12px' }}>
                Create Goal
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Fund Goal Overlay Dialog */}
      {fundGoalId && (
        <div className="modal-overlay" onClick={() => setFundGoalId(null)}>
          <div className="modal-content glass-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '360px', padding: '1.5rem' }}>
            <h4 style={{ fontWeight: 700, marginBottom: '1rem' }}>Add Funds to Savings Goal</h4>
            <form onSubmit={handleAddFunds}>
              <div className="form-group">
                <label className="form-label">Amount ({settings.currency})</label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="Enter amount to add"
                  value={fundAmount}
                  onChange={(e) => setFundAmount(e.target.value)}
                  min="1"
                  autoFocus
                  required
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
                <button type="button" className="btn btn-secondary" style={{ padding: '0.45rem 1rem' }} onClick={() => setFundGoalId(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-success" style={{ padding: '0.45rem 1.5rem' }}>
                  Add Savings
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Savings Goals Grid */}
      <section style={styles.goalsGrid}>
        {savingsGoals.map(goal => {
          const pct = Math.min(100, Math.round((goal.savedAmount / goal.targetAmount) * 100));
          const strokeDashArray = `${pct} ${100 - pct}`;
          const isFinished = pct >= 100;

          // Estimations
          const estCompletion = getEstimatedCompletion(goal);

          return (
            <div key={goal.id} className="glass-card" style={styles.goalCard}>
              <div style={styles.goalCardHeader}>
                <div>
                  <span style={styles.goalCategory}>{goal.category}</span>
                  <h4 style={styles.goalTitle}>{goal.title}</h4>
                </div>
                <button 
                  onClick={() => deleteGoal(goal.id)} 
                  style={styles.deleteBtn}
                  title="Remove Goal"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Progress Circle Visual */}
              <div style={styles.circleContainer}>
                <svg width="120" height="120" viewBox="0 0 42 42" className="progress-circle-svg">
                  <circle cx="21" cy="21" r="15.915" className="progress-circle-bg" strokeWidth="3" />
                  <circle 
                    cx="21" 
                    cy="21" 
                    r="15.915" 
                    className="progress-circle-bar" 
                    strokeWidth="3.2" 
                    strokeDasharray={strokeDashArray}
                    strokeDashoffset="25"
                    style={{ '--circle-color': isFinished ? 'var(--color-success)' : 'var(--color-info)' }}
                  />
                </svg>
                <div style={styles.circleCenterText}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>{pct}%</span>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>
                    {isFinished ? 'Done' : 'Saved'}
                  </span>
                </div>
              </div>

              {/* Details and Actions */}
              <div style={styles.goalDetails}>
                <div style={styles.detailsRow}>
                  <span style={{ color: 'var(--text-secondary)' }}>Saved:</span>
                  <strong style={{ color: isFinished ? 'var(--color-success)' : 'var(--text-primary)' }}>
                    {settings.currency}{goal.savedAmount.toLocaleString()}
                  </strong>
                </div>
                <div style={styles.detailsRow}>
                  <span style={{ color: 'var(--text-secondary)' }}>Target:</span>
                  <strong>{settings.currency}{goal.targetAmount.toLocaleString()}</strong>
                </div>
              </div>

              {/* Projections */}
              <div style={styles.projectionsRow}>
                <div style={styles.projItem}>
                  <Calendar size={14} style={{ color: 'var(--text-muted)' }} />
                  <div>
                    <div style={styles.projLabel}>Target Date</div>
                    <div style={styles.projVal}>{goal.targetDate}</div>
                  </div>
                </div>
                <div style={styles.projItem}>
                  <Flame size={14} style={{ color: isFinished ? 'var(--color-success)' : 'var(--color-warning)' }} />
                  <div>
                    <div style={styles.projLabel}>Est. Completion</div>
                    <div style={styles.projVal}>{estCompletion}</div>
                  </div>
                </div>
              </div>

              {/* Add funds button */}
              {!isFinished && (
                <button 
                  className="btn btn-secondary" 
                  style={styles.addFundsBtn}
                  onClick={() => setFundGoalId(goal.id)}
                >
                  <ArrowUpRight size={16} /> Allocate Funds
                </button>
              )}
              {isFinished && (
                <div style={styles.completedBadge}>
                  <CheckCircle size={16} style={{ marginRight: '4px' }} /> Goal Achieved!
                </div>
              )}
            </div>
          );
        })}
      </section>

    </div>
  );
}

const styles = {
  container: {
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem'
  },
  goalForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  goalsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem'
  },
  goalCard: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
    alignItems: 'center',
    position: 'relative'
  },
  goalCardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '100%'
  },
  goalCategory: {
    fontSize: '0.75rem',
    fontWeight: '700',
    color: 'var(--color-primary)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  },
  goalTitle: {
    fontSize: '1rem',
    fontWeight: '700',
    marginTop: '0.15rem'
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: 'var(--text-muted)',
    padding: '4px',
    borderRadius: '6px',
    transition: 'color var(--transition-fast)'
  },
  circleContainer: {
    position: 'relative',
    width: '120px',
    height: '120px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  circleCenterText: {
    position: 'absolute',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    lineHeight: 1.1
  },
  goalDetails: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
    borderBottom: '1px solid var(--border-glass)',
    paddingBottom: '0.75rem'
  },
  detailsRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.85rem'
  },
  projectionsRow: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    gap: '1rem'
  },
  projItem: {
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center',
    flex: 1
  },
  projLabel: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    fontWeight: '600'
  },
  projVal: {
    fontSize: '0.82rem',
    fontWeight: '600'
  },
  addFundsBtn: {
    width: '100%',
    padding: '0.5rem',
    borderRadius: '10px',
    fontSize: '0.85rem'
  },
  completedBadge: {
    width: '100%',
    padding: '0.5rem',
    borderRadius: '10px',
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    color: 'var(--color-success)',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: '0.85rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
};
