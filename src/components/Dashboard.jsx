import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Wallet, 
  TrendingUp, 
  Calendar as CalendarIcon, 
  DollarSign, 
  Plus, 
  Play, 
  Check, 
  HeartPulse, 
  ChevronRight, 
  Trash2, 
  Edit 
} from 'lucide-react';

// Animated Number Counter Component
function AnimatedCounter({ value, prefix = '' }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value, 10) || 0;
    if (start === end) {
      setDisplayValue(end);
      return;
    }

    const duration = 1000; // 1 second
    const stepTime = Math.abs(Math.floor(duration / Math.max(end, 1)));
    const increment = end > start ? Math.ceil(end / 30) : Math.floor(end / 30);
    
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
        clearInterval(timer);
        setDisplayValue(end);
      } else {
        setDisplayValue(current);
      }
    }, 25);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{prefix}{displayValue.toLocaleString()}</span>;
}

export default function Dashboard({ onEditTransaction, onQuickAdd }) {
  const {
    transactions,
    deleteTransaction,
    monthlyBudget,
    savingsGoals,
    upcomingBills,
    payUpcomingBill,
    settings,
    getFinancialHealthScore,
    getForecastMetrics,
    getMonthTotalIncome,
    getMonthTotalExpenses,
    setActiveView
  } = useApp();

  // Current date anchor (seeded in June 2026)
  const currentMonthStr = '2026-06';
  
  // Calculate metric values
  const currentIncome = getMonthTotalIncome(currentMonthStr);
  const currentExpenses = getMonthTotalExpenses(currentMonthStr);
  const currentSavings = Math.max(0, currentIncome - currentExpenses);
  
  // Total balance = Sum of all income - Sum of all expenses
  const totalBalance = transactions.reduce((sum, tx) => {
    return tx.type === 'income' ? sum + tx.amount : sum - tx.amount;
  }, 0);

  const healthScore = getFinancialHealthScore();
  const forecast = getForecastMetrics();

  // 1. Expense by Category data for Pie/Donut Chart
  const expenseTransactions = transactions.filter(t => t.type === 'expense' && t.date.startsWith(currentMonthStr));
  const categoryTotals = {};
  expenseTransactions.forEach(t => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });
  
  const totalExpenseSum = Object.values(categoryTotals).reduce((a, b) => a + b, 0);
  const pieData = Object.entries(categoryTotals).map(([name, value]) => ({
    name,
    value,
    percentage: totalExpenseSum > 0 ? Math.round((value / totalExpenseSum) * 100) : 0
  })).sort((a, b) => b.value - a.value);

  // Colors list for categories
  const categoryColors = {
    Food: '#ff6b6b',
    Grocery: '#fcc419',
    Shopping: '#845ef7',
    Rent: '#339af0',
    Fuel: '#20c997',
    Education: '#e64980',
    Medical: '#fab005',
    Entertainment: '#15aabf',
    Travel: '#ff922b',
    Bills: '#4c6ef5',
    EMI: '#be4bdb',
    Others: '#868e96'
  };

  // 2. Monthly Expenses data for Bar Chart (last 3 months)
  const monthlyBarData = [
    { month: 'Apr', income: getMonthTotalIncome('2026-04') || 60000, expense: getMonthTotalExpenses('2026-04') || 42000 },
    { month: 'May', income: getMonthTotalIncome('2026-05'), expense: getMonthTotalExpenses('2026-05') },
    { month: 'Jun', income: currentIncome, expense: currentExpenses }
  ];

  // 3. Mini Calendar Widget helpers
  const today = new Date();
  const daysInMonth = 30; // June 2026 has 30 days
  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Check if a day has transaction
  const hasTxOnDay = (day) => {
    const dayStr = day < 10 ? `0${day}` : `${day}`;
    const dateStr = `2026-06-${dayStr}`;
    return transactions.some(tx => tx.date === dateStr);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }} className="animate-fade-in">
      
      {/* Metric Cards Grid */}
      <section className="metrics-grid">
        {/* Total Balance */}
        <div className="glass-card metric-card" style={{ '--card-color': 'var(--color-primary)' }}>
          <div className="metric-icon-wrapper" style={{ '--icon-color-rgb': 'var(--color-primary-rgb)' }}>
            <Wallet size={24} />
          </div>
          <div className="metric-details">
            <p>Total Balance</p>
            <div className="metric-value">
              <AnimatedCounter value={totalBalance} prefix={settings.currency} />
            </div>
          </div>
        </div>

        {/* Income */}
        <div className="glass-card metric-card" style={{ '--card-color': 'var(--color-success)' }}>
          <div className="metric-icon-wrapper" style={{ '--icon-color-rgb': 'var(--color-success-rgb)' }}>
            <ArrowUpRight size={24} />
          </div>
          <div className="metric-details">
            <p>Monthly Income</p>
            <div className="metric-value" style={{ color: 'var(--color-success)' }}>
              <AnimatedCounter value={currentIncome} prefix={settings.currency} />
            </div>
          </div>
        </div>

        {/* Expenses */}
        <div className="glass-card metric-card" style={{ '--card-color': 'var(--color-danger)' }}>
          <div className="metric-icon-wrapper" style={{ '--icon-color-rgb': 'var(--color-danger-rgb)' }}>
            <ArrowDownRight size={24} />
          </div>
          <div className="metric-details">
            <p>Monthly Expenses</p>
            <div className="metric-value" style={{ color: 'rgb(var(--color-danger-rgb))' }}>
              <AnimatedCounter value={currentExpenses} prefix={settings.currency} />
            </div>
          </div>
        </div>

        {/* Savings */}
        <div className="glass-card metric-card" style={{ '--card-color': 'var(--color-info)' }}>
          <div className="metric-icon-wrapper" style={{ '--icon-color-rgb': '6, 182, 212' }}>
            <TrendingUp size={24} />
          </div>
          <div className="metric-details">
            <p>Monthly Savings</p>
            <div className="metric-value" style={{ color: 'var(--color-info)' }}>
              <AnimatedCounter value={currentSavings} prefix={settings.currency} />
            </div>
          </div>
        </div>
      </section>

      {/* Main Dashboard Layout */}
      <div className="dashboard-grid">
        
        {/* Left Column: Charts and History */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Charts Row */}
          <div style={styles.chartsGrid}>
            
            {/* Bar Chart: Income vs Expenses */}
            <div className="glass-card" style={{ flex: 1, minWidth: '300px' }}>
              <h3 style={styles.cardTitle}>Income vs Expense trend</h3>
              <div className="chart-container" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', paddingBottom: '20px' }}>
                {monthlyBarData.map((data, index) => {
                  const maxVal = Math.max(...monthlyBarData.map(d => Math.max(d.income, d.expense)), 1);
                  const incomeHeight = `${(data.income / maxVal) * 150}px`;
                  const expenseHeight = `${(data.expense / maxVal) * 150}px`;

                  return (
                    <div key={index} style={styles.barGroup}>
                      <div style={styles.barColumns}>
                        {/* Income Bar */}
                        <div 
                          style={{ ...styles.chartBar, height: incomeHeight, background: 'var(--color-success)' }}
                          title={`Income: ${settings.currency}${data.income}`}
                        >
                          <span style={styles.barTooltip}>{settings.currency}{data.income.toLocaleString()}</span>
                        </div>
                        {/* Expense Bar */}
                        <div 
                          style={{ ...styles.chartBar, height: expenseHeight, background: 'rgb(var(--color-danger-rgb))' }}
                          title={`Expense: ${settings.currency}${data.expense}`}
                        >
                          <span style={styles.barTooltip}>{settings.currency}{data.expense.toLocaleString()}</span>
                        </div>
                      </div>
                      <span style={styles.barLabel}>{data.month}</span>
                    </div>
                  );
                })}
              </div>
              <div style={styles.legend}>
                <div style={styles.legendItem}>
                  <span style={{ ...styles.legendDot, background: 'var(--color-success)' }}></span>
                  <span>Income</span>
                </div>
                <div style={styles.legendItem}>
                  <span style={{ ...styles.legendDot, background: 'rgb(var(--color-danger-rgb))' }}></span>
                  <span>Expense</span>
                </div>
              </div>
            </div>

            {/* Pie/Donut Chart: Expense by Category */}
            <div className="glass-card" style={{ flex: 1, minWidth: '300px' }}>
              <h3 style={styles.cardTitle}>Expense by Category</h3>
              {pieData.length === 0 ? (
                <div style={styles.emptyChart}>No expenses this month</div>
              ) : (
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', height: '200px' }}>
                  {/* SVG Pie Chart */}
                  <svg width="150" height="150" viewBox="0 0 42 42" className="progress-circle-svg">
                    <circle cx="21" cy="21" r="15.915" fill="none" stroke="var(--border-subtle)" strokeWidth="4" />
                    {(() => {
                      let accumulatedPercent = 0;
                      return pieData.map((slice, i) => {
                        const strokeDashArray = `${slice.percentage} ${100 - slice.percentage}`;
                        const strokeDashOffset = 100 - accumulatedPercent + 25; // start from top
                        accumulatedPercent += slice.percentage;
                        const color = categoryColors[slice.name] || '#868e96';

                        return (
                          <circle
                            key={i}
                            cx="21"
                            cy="21"
                            r="15.915"
                            fill="none"
                            stroke={color}
                            strokeWidth="4.2"
                            strokeDasharray={strokeDashArray}
                            strokeDashoffset={strokeDashOffset}
                          />
                        );
                      });
                    })()}
                  </svg>
                  {/* Donut Legend */}
                  <div style={styles.pieLegendList}>
                    {pieData.slice(0, 4).map((slice, i) => (
                      <div key={i} style={styles.pieLegendItem}>
                        <span style={{ ...styles.legendDot, background: categoryColors[slice.name] || '#868e96' }}></span>
                        <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{slice.name}</span>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>({slice.percentage}%)</span>
                      </div>
                    ))}
                    {pieData.length > 4 && (
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', paddingLeft: '1.25rem' }}>
                        + {pieData.length - 4} more categories
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Recent Transactions Widget */}
          <div className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={styles.cardTitle}>Recent Transactions</h3>
              <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={() => setActiveView('transactions')}>
                View All <ChevronRight size={16} />
              </button>
            </div>

            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Amount</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.slice(0, 5).map(tx => (
                    <tr key={tx.id}>
                      <td>{tx.date}</td>
                      <td style={{ fontWeight: 600 }}>{tx.title}</td>
                      <td>
                        <span style={{
                          ...styles.categoryPill,
                          backgroundColor: `${categoryColors[tx.category] || 'var(--color-primary)'}18`,
                          color: categoryColors[tx.category] || 'var(--color-primary)'
                        }}>
                          {tx.category}
                        </span>
                      </td>
                      <td style={{ fontWeight: 700, color: tx.type === 'income' ? 'var(--color-success)' : 'rgb(var(--color-danger-rgb))' }}>
                        {tx.type === 'income' ? '+' : '-'}{settings.currency}{tx.amount.toLocaleString()}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button onClick={() => onEditTransaction(tx)} style={styles.actionBtn} title="Edit">
                            <Edit size={14} />
                          </button>
                          <button onClick={() => deleteTransaction(tx.id)} style={{ ...styles.actionBtn, color: 'rgb(var(--color-danger-rgb))' }} title="Delete">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right Column: Widgets */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Financial Health Meter Gauge */}
          <div className="glass-card" style={styles.healthMeterCard}>
            <h3 style={styles.cardTitle}>Financial Health Score</h3>
            <div style={styles.gaugeContainer}>
              <svg width="150" height="90" className="gauge-svg">
                <defs>
                  <linearGradient id="gauge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="50%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
                {/* Background arc */}
                <path d="M 15 80 A 60 60 0 0 1 135 80" className="gauge-bg" strokeWidth="12" />
                {/* Score arc */}
                <path 
                  d="M 15 80 A 60 60 0 0 1 135 80" 
                  className="gauge-bar" 
                  strokeWidth="12" 
                  strokeDasharray="188.5"
                  // 188.5 is full semicircle. 0% progress -> strokeDashoffset=188.5, 100% -> strokeDashoffset=0
                  strokeDashoffset={188.5 - (188.5 * healthScore) / 100}
                />
              </svg>
              <div style={styles.gaugeCenterText}>
                <span style={styles.gaugeScoreVal}>{healthScore}</span>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
                  {forecast.healthLabel}
                </span>
              </div>
            </div>
            <p style={styles.healthTip}>
              {healthScore >= 80 ? 'Fantastic! Your spending is well optimized.' : 
               healthScore >= 60 ? 'Good, but you can save more by reducing entertainment expenses.' : 
               'Caution: Expenses are high relative to income. Review your budget!'}
            </p>
          </div>

          {/* Quick Add Income / Expense */}
          <div className="glass-card" style={{ padding: '1.25rem' }}>
            <h3 style={{ ...styles.cardTitle, marginBottom: '1rem' }}>Quick Actions</h3>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                className="btn btn-success" 
                style={{ flex: 1, padding: '0.75rem', borderRadius: '12px' }}
                onClick={onQuickAdd}
              >
                <Plus size={18} /> Add Income
              </button>
              <button 
                className="btn btn-danger" 
                style={{ 
                  flex: 1, 
                  padding: '0.75rem', 
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, rgb(var(--color-danger-rgb)), #c53030)',
                  color: 'white',
                  boxShadow: '0 4px 14px rgba(var(--color-danger-rgb), 0.3)'
                }}
                onClick={onQuickAdd}
              >
                <Plus size={18} /> Add Expense
              </button>
            </div>
          </div>

          {/* Calendar View */}
          <div className="glass-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <CalendarIcon size={18} style={{ color: 'var(--color-primary)' }} />
              <h3 style={styles.cardTitle}>Calendar (June 2026)</h3>
            </div>
            <div style={styles.calendarGrid}>
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, idx) => (
                <div key={idx} style={styles.calendarHeaderCell}>{d}</div>
              ))}
              {/* June 2026 starts on a Monday (index 1) */}
              <div style={styles.calendarCellEmpty}></div>
              {calendarDays.map(day => {
                const isActive = day === 28; // simulation date anchor
                const hasTx = hasTxOnDay(day);

                return (
                  <div 
                    key={day} 
                    style={{
                      ...styles.calendarCell,
                      ...(isActive ? styles.calendarCellActive : {}),
                      ...(hasTx && !isActive ? styles.calendarCellHasTx : {})
                    }}
                    title={hasTx ? 'Transaction exists' : ''}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming Bills Widget */}
          <div className="glass-card">
            <h3 style={{ ...styles.cardTitle, marginBottom: '1rem' }}>Upcoming Bills</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {upcomingBills.filter(b => !b.paid).slice(0, 3).map(bill => (
                <div key={bill.id} style={styles.billItem}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{bill.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Due: {bill.dueDate}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{settings.currency}{bill.amount}</span>
                    <button 
                      className="btn btn-secondary btn-icon-only" 
                      onClick={() => payUpcomingBill(bill.id)} 
                      title="Quick Pay Bill"
                      style={{ width: '28px', height: '28px', borderRadius: '8px' }}
                    >
                      <Check size={14} />
                    </button>
                  </div>
                </div>
              ))}
              {upcomingBills.filter(b => !b.paid).length === 0 && (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No bills due!</p>
              )}
            </div>
          </div>

          {/* Savings Goal Widget */}
          <div className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={styles.cardTitle}>Savings Goals</h3>
              <button className="btn btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', borderRadius: '8px' }} onClick={() => setActiveView('goals')}>
                Manage
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {savingsGoals.slice(0, 2).map(goal => {
                const pct = Math.min(100, Math.round((goal.savedAmount / goal.targetAmount) * 100));
                return (
                  <div key={goal.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600 }}>
                      <span>{goal.title}</span>
                      <span>{pct}%</span>
                    </div>
                    <div style={styles.progressBarBg}>
                      <div style={{ ...styles.progressBarFill, width: `${pct}%` }}></div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <span>{settings.currency}{goal.savedAmount.toLocaleString()}</span>
                      <span>Target: {settings.currency}{goal.targetAmount.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

const styles = {
  chartsGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1.5rem'
  },
  cardTitle: {
    fontSize: '1.1rem',
    fontWeight: '700',
    marginBottom: '1.25rem'
  },
  barGroup: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem'
  },
  barColumns: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '0.5rem',
    height: '150px',
    borderBottom: '1px solid var(--border-glass)',
    paddingBottom: '4px'
  },
  chartBar: {
    width: '28px',
    borderRadius: '4px 4px 0 0',
    position: 'relative',
    cursor: 'pointer',
    transition: 'transform var(--transition-fast)'
  },
  barTooltip: {
    position: 'absolute',
    bottom: '100%',
    left: '50%',
    transform: 'translateX(-50%) translateY(-6px)',
    backgroundColor: 'var(--text-primary)',
    color: 'var(--bg-primary)',
    fontSize: '0.7rem',
    padding: '2px 6px',
    borderRadius: '4px',
    whiteSpace: 'nowrap',
    opacity: 0,
    pointerEvents: 'none',
    transition: 'opacity var(--transition-fast)'
  },
  barLabel: {
    fontSize: '0.8rem',
    fontWeight: '600',
    color: 'var(--text-secondary)'
  },
  legend: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1.5rem',
    marginTop: '1rem'
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    fontSize: '0.85rem'
  },
  legendDot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%'
  },
  emptyChart: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '150px',
    color: 'var(--text-muted)'
  },
  pieLegendList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    flex: 1
  },
  pieLegendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  categoryPill: {
    padding: '0.25rem 0.6rem',
    borderRadius: 'var(--radius-full)',
    fontSize: '0.75rem',
    fontWeight: '700'
  },
  actionBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: 'var(--text-muted)',
    padding: '4px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  healthMeterCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '1.5rem'
  },
  gaugeContainer: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '0.5rem'
  },
  gaugeCenterText: {
    position: 'absolute',
    bottom: '5px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  gaugeScoreVal: {
    fontSize: '2rem',
    fontWeight: '800',
    lineHeight: 1
  },
  healthTip: {
    fontSize: '0.82rem',
    color: 'var(--text-secondary)',
    textAlign: 'center',
    marginTop: '1rem',
    lineHeight: 1.4
  },
  calendarGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: '4px',
    textAlign: 'center'
  },
  calendarHeaderCell: {
    fontSize: '0.75rem',
    fontWeight: '700',
    color: 'var(--text-muted)',
    padding: '4px 0'
  },
  calendarCellEmpty: {
    height: '28px'
  },
  calendarCell: {
    height: '28px',
    fontSize: '0.8rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '500'
  },
  calendarCellActive: {
    background: 'var(--color-primary)',
    color: 'white',
    fontWeight: '700'
  },
  calendarCellHasTx: {
    background: 'rgba(var(--color-primary-rgb), 0.08)',
    border: '1px solid rgba(var(--color-primary-rgb), 0.2)',
    fontWeight: '600'
  },
  billItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.5rem 0.75rem',
    background: 'var(--bg-primary)',
    border: '1px solid var(--border-glass)',
    borderRadius: '10px'
  },
  progressBarBg: {
    width: '100%',
    height: '6px',
    backgroundColor: 'var(--border-subtle)',
    borderRadius: '10px',
    overflow: 'hidden'
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: 'var(--color-info)',
    borderRadius: '10px'
  }
};
