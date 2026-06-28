import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  PiggyBank, 
  Settings, 
  AlertTriangle, 
  CheckCircle, 
  ArrowRight,
  TrendingDown,
  ChevronRight
} from 'lucide-react';

export default function BudgetPlanner() {
  const {
    monthlyBudget,
    setMonthlyBudget,
    transactions,
    settings,
    getMonthTotalExpenses
  } = useApp();

  const [inputBudget, setInputBudget] = useState(monthlyBudget.toString());
  const [isSetting, setIsSetting] = useState(false);

  // Active month: June 2026
  const activeMonthStr = '2026-06';
  const totalExpenses = getMonthTotalExpenses(activeMonthStr);
  const remainingBudget = monthlyBudget - totalExpenses;
  const percentageSpent = Math.round((totalExpenses / monthlyBudget) * 100);

  // Get status details
  const getBudgetStatus = () => {
    if (percentageSpent > 100) {
      return {
        label: 'Limit Crossed!',
        desc: 'Red alert: You have exceeded your monthly budget allocation.',
        color: 'var(--color-danger)',
        bgColor: 'rgba(239, 68, 68, 0.1)'
      };
    }
    if (percentageSpent >= 80) {
      return {
        label: 'Warning: Exceeding 80%',
        desc: 'Yellow alert: You have spent over 80% of your budget. Spend with caution.',
        color: 'var(--color-warning)',
        bgColor: 'rgba(245, 158, 11, 0.1)'
      };
    }
    return {
      label: 'On Track',
      desc: 'Good job: Your monthly spending is well within limits.',
      color: 'var(--color-success)',
      bgColor: 'rgba(16, 185, 129, 0.1)'
    };
  };

  const status = getBudgetStatus();

  // Category wise spend breakdown
  const categorySpends = {};
  transactions
    .filter(t => t.type === 'expense' && t.date.startsWith(activeMonthStr))
    .forEach(t => {
      categorySpends[t.category] = (categorySpends[t.category] || 0) + t.amount;
    });

  // Category specific limits (Mock allocation: Rent 35%, Food 15%, Groceries 10%, Shopping 15%, Fuel 10%, Others 15%)
  const categoryLimits = {
    Rent: Math.round(monthlyBudget * 0.40),
    Food: Math.round(monthlyBudget * 0.15),
    Grocery: Math.round(monthlyBudget * 0.12),
    Shopping: Math.round(monthlyBudget * 0.10),
    Fuel: Math.round(monthlyBudget * 0.08),
    Bills: Math.round(monthlyBudget * 0.08),
    Entertainment: Math.round(monthlyBudget * 0.05),
    Travel: Math.round(monthlyBudget * 0.05),
    Others: Math.round(monthlyBudget * 0.10)
  };

  const handleSaveBudget = (e) => {
    e.preventDefault();
    const newBudget = Number(inputBudget);
    if (newBudget > 0) {
      setMonthlyBudget(newBudget);
      setIsSetting(false);
    }
  };

  return (
    <div style={styles.container} className="animate-fade-in">
      
      {/* Set/Track Monthly Budget Header */}
      <section className="glass-card" style={styles.headerCard}>
        <div style={styles.headerLayout}>
          <div style={styles.titleArea}>
            <div style={styles.headerIconWrapper}>
              <PiggyBank size={28} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Budget Control Hub</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Set limits, track remaining balances, and prevent overspending.
              </p>
            </div>
          </div>

          <div style={styles.budgetActionArea}>
            {isSetting ? (
              <form onSubmit={handleSaveBudget} style={styles.budgetForm}>
                <input
                  type="number"
                  className="form-input"
                  value={inputBudget}
                  onChange={(e) => setInputBudget(e.target.value)}
                  style={{ width: '130px', padding: '0.45rem 0.75rem', borderRadius: '10px' }}
                  min="1"
                  required
                />
                <button type="submit" className="btn btn-success" style={{ padding: '0.45rem 1rem', borderRadius: '10px', fontSize: '0.85rem' }}>
                  Save
                </button>
                <button type="button" className="btn btn-secondary" style={{ padding: '0.45rem 1rem', borderRadius: '10px', fontSize: '0.85rem' }} onClick={() => setIsSetting(false)}>
                  Cancel
                </button>
              </form>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={styles.budgetValue}>{settings.currency}{monthlyBudget.toLocaleString()}</span>
                <button className="btn btn-secondary btn-icon-only" onClick={() => setIsSetting(true)} title="Set New Budget">
                  <Settings size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Budget Health Grid */}
      <section style={styles.healthGrid}>
        
        {/* Core Progress Tracker */}
        <div className="glass-card" style={{ flex: 2, minWidth: '320px', padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem' }}>Monthly Spending Progress</h3>
          
          <div style={styles.progressMetrics}>
            <div style={styles.metricItem}>
              <span style={styles.metricLabel}>Spent So Far</span>
              <strong style={{ ...styles.metricVal, color: 'var(--text-primary)' }}>
                {settings.currency}{totalExpenses.toLocaleString()}
              </strong>
            </div>
            <div style={styles.metricItem}>
              <span style={styles.metricLabel}>Remaining Budget</span>
              <strong style={{ ...styles.metricVal, color: remainingBudget >= 0 ? 'var(--color-success)' : 'var(--color-danger)' }}>
                {settings.currency}{remainingBudget.toLocaleString()}
              </strong>
            </div>
          </div>

          {/* Master Progress Bar */}
          <div style={styles.masterBarBg}>
            <div 
              style={{ 
                ...styles.masterBarFill, 
                width: `${Math.min(100, percentageSpent)}%`,
                background: percentageSpent > 100 ? 'var(--color-danger)' : percentageSpent >= 80 ? 'var(--color-warning)' : 'var(--color-success)'
              }}
            ></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            <span>Spent: {percentageSpent}%</span>
            <span>Limit: {settings.currency}{monthlyBudget.toLocaleString()}</span>
          </div>
        </div>

        {/* Dynamic Warning Alert Card */}
        <div className="glass-card" style={{ ...styles.statusCard, borderColor: status.color, backgroundColor: status.bgColor }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            {percentageSpent >= 80 ? (
              <AlertTriangle size={24} style={{ color: status.color }} />
            ) : (
              <CheckCircle size={24} style={{ color: status.color }} />
            )}
            <h4 style={{ color: status.color, fontWeight: 700 }}>{status.label}</h4>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>{status.desc}</p>
        </div>

      </section>

      {/* Category Wise Limits List */}
      <section className="glass-card" style={{ padding: '1.75rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem' }}>Category Budget Allocations</h3>
        <div style={styles.categoryGrid}>
          {Object.entries(categoryLimits).map(([cat, limit]) => {
            const actual = categorySpends[cat] || 0;
            const pct = Math.min(100, Math.round((actual / limit) * 100));

            return (
              <div key={cat} style={styles.catBudgetBox} className="glass-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{cat}</span>
                  <span style={{ fontWeight: 700, fontSize: '0.9rem', color: actual > limit ? 'var(--color-danger)' : 'var(--text-primary)' }}>{pct}%</span>
                </div>
                <div style={styles.catProgressBarBg}>
                  <div 
                    style={{ 
                      ...styles.catProgressBarFill, 
                      width: `${pct}%`,
                      backgroundColor: actual > limit ? 'var(--color-danger)' : pct >= 80 ? 'var(--color-warning)' : 'var(--color-primary)'
                    }}
                  ></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                  <span>Spent: {settings.currency}{actual.toLocaleString()}</span>
                  <span>Limit: {settings.currency}{limit.toLocaleString()}</span>
                </div>
              </div>
            );
          })}
        </div>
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
  headerCard: {
    padding: '1.5rem'
  },
  headerLayout: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem'
  },
  titleArea: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  },
  headerIconWrapper: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    backgroundColor: 'rgba(var(--color-primary-rgb), 0.1)',
    color: 'var(--color-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  budgetActionArea: {
    display: 'flex',
    alignItems: 'center'
  },
  budgetValue: {
    fontFamily: 'var(--font-heading)',
    fontSize: '1.75rem',
    fontWeight: '800',
    color: 'var(--color-primary)'
  },
  budgetForm: {
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center'
  },
  healthGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1.5rem'
  },
  progressMetrics: {
    display: 'flex',
    gap: '2.5rem',
    marginBottom: '1.5rem'
  },
  metricItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem'
  },
  metricLabel: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  },
  metricVal: {
    fontSize: '1.5rem',
    fontWeight: '800'
  },
  masterBarBg: {
    width: '100%',
    height: '10px',
    backgroundColor: 'var(--border-subtle)',
    borderRadius: '10px',
    overflow: 'hidden'
  },
  masterBarFill: {
    height: '100%',
    borderRadius: '10px',
    transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
  },
  statusCard: {
    flex: 1,
    minWidth: '260px',
    padding: '1.75rem',
    borderLeft: '4px solid',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center'
  },
  categoryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.25rem'
  },
  catBudgetBox: {
    padding: '1rem',
    boxShadow: 'none',
    border: '1px solid var(--border-glass)'
  },
  catProgressBarBg: {
    width: '100%',
    height: '6px',
    backgroundColor: 'var(--border-subtle)',
    borderRadius: '10px',
    overflow: 'hidden'
  },
  catProgressBarFill: {
    height: '100%',
    borderRadius: '10px',
    transition: 'width 0.6s ease-out'
  }
};
