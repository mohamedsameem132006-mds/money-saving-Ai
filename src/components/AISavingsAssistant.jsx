import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Brain, 
  Sparkles, 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  AlertCircle, 
  PiggyBank, 
  Coffee, 
  Car, 
  ShoppingBag, 
  DollarSign, 
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function AISavingsAssistant() {
  const { 
    getAIInsights, 
    getFinancialHealthScore, 
    getForecastMetrics,
    monthlyBudget,
    settings 
  } = useApp();

  const insights = getAIInsights();
  const healthScore = getFinancialHealthScore();
  const metrics = getForecastMetrics();

  // Helper to resolve icon for insights
  const getInsightIcon = (iconName, type) => {
    const color = type === 'warning' ? '#ef4444' : type === 'success' ? '#10b981' : '#3b82f6';
    switch (iconName) {
      case 'food':
        return <Coffee size={24} style={{ color }} />;
      case 'shopping':
        return <ShoppingBag size={24} style={{ color }} />;
      case 'fuel':
        return <Car size={24} style={{ color }} />;
      case 'savings':
        return <PiggyBank size={24} style={{ color }} />;
      case 'budget':
        return <ShieldCheck size={24} style={{ color }} />;
      case 'forecast':
        return <TrendingUp size={24} style={{ color }} />;
      default:
        return <Sparkles size={24} style={{ color }} />;
    }
  };

  // Generate personalized saving tips based on health score
  const getPersonalizedTips = () => {
    if (healthScore >= 80) {
      return [
        "Invest your surplus cash: Since your health score is excellent, consider transferring extra savings into mutual funds, SIPs, or high-yield savings accounts.",
        "Set up an automated investment plan: Schedule automated transfers on salary day to build wealth effortlessly.",
        "Increase savings goals: Challenge yourself by setting higher savings targets on your electric bike or vacation funds."
      ];
    } else if (healthScore >= 60) {
      return [
        "Negotiate recurring subscriptions: Go through your upcoming bills and cancel memberships you haven't used in 30 days.",
        "Adopt the 24-hour rule: Before purchasing any non-essential shopping item, wait 24 hours to avoid impulse buys.",
        "Try meal prepping: Dining out and food orders make up a high portion of your expense. Prepping meals can save up to 40% on food."
      ];
    } else {
      return [
        "Implement a strict 50/30/20 budget immediately: Limit essential expenses to 50% of your income and savings to 20%.",
        "Set daily spending caps: Break your monthly budget into daily limits. If you exceed the cap, reduce spending the next day.",
        "Review your highest category: Your highest spending category is draining your balance. Set a strict category limit in the Budget Planner."
      ];
    }
  };

  const tips = getPersonalizedTips();

  return (
    <div style={styles.container} className="animate-fade-in">
      
      {/* AI Assistant Intro Banner */}
      <section className="glass-card" style={styles.heroCard}>
        <div style={styles.heroText}>
          <div style={styles.iconBadge}>
            <Brain size={32} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>AI Financial Assistant</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Your financial habits, decoded. Fintrix AI analyzes your income, budgets, and transactions to unlock saving opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Analytics Summary Row */}
      <section style={styles.summaryGrid}>
        
        {/* Health Score Meter */}
        <div className="glass-card" style={styles.summaryCard}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Activity size={20} style={{ color: 'var(--color-primary)' }} />
            <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Financial Health</h3>
          </div>
          
          <div style={styles.healthScoreWrapper}>
            <div style={styles.healthNumber}>{healthScore}</div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              Status: <span style={{ color: healthScore >= 80 ? 'var(--color-success)' : healthScore >= 60 ? 'var(--color-warning)' : 'rgb(var(--color-danger-rgb))' }}>{metrics.healthLabel}</span>
            </div>
            {/* Visual Indicator Progress Bar */}
            <div style={styles.healthBarBg}>
              <div 
                style={{ 
                  ...styles.healthBarFill, 
                  width: `${healthScore}%`,
                  background: healthScore >= 80 ? 'var(--color-success)' : healthScore >= 60 ? 'var(--color-warning)' : 'rgb(var(--color-danger-rgb))'
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Prediction Meter */}
        <div className="glass-card" style={styles.summaryCard}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Zap size={20} style={{ color: 'var(--color-warning)' }} />
            <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Smart Expense Prediction</h3>
          </div>
          <div style={styles.predictDetails}>
            <div style={styles.predictRow}>
              <span>Daily Avg Velocity:</span>
              <strong style={{ fontSize: '1.05rem' }}>{settings.currency}{metrics.dailyAvg.toLocaleString()}</strong>
            </div>
            <div style={styles.predictRow}>
              <span>Projected Month End:</span>
              <strong style={{ fontSize: '1.05rem', color: metrics.predictedMonthEnd > monthlyBudget ? 'rgb(var(--color-danger-rgb))' : 'var(--text-primary)' }}>
                {settings.currency}{metrics.predictedMonthEnd.toLocaleString()}
              </strong>
            </div>
            <div style={styles.predictRow}>
              <span>Saving Opportunity:</span>
              <strong style={{ color: 'var(--color-success)' }}>{settings.currency}{metrics.savingOpportunity.toLocaleString()}</strong>
            </div>
          </div>
        </div>

      </section>

      {/* Main Insights Grid */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, margin: '1rem 0 0.5rem 0' }}>AI Insights & Recommendations</h3>
        <div style={styles.insightsGrid}>
          {insights.map((insight, idx) => (
            <div 
              key={idx} 
              className="glass-card" 
              style={{
                ...styles.insightCard,
                borderLeft: `4px solid ${insight.type === 'warning' ? 'rgb(var(--color-danger-rgb))' : insight.type === 'success' ? 'var(--color-success)' : 'var(--color-primary)'}`
              }}
            >
              <div style={styles.insightHeader}>
                <div style={styles.insightIconCircle}>
                  {getInsightIcon(insight.icon, insight.type)}
                </div>
                {insight.type === 'warning' && (
                  <span className="badge badge-expense" style={{ fontSize: '0.7rem' }}>Action needed</span>
                )}
                {insight.type === 'success' && (
                  <span className="badge badge-income" style={{ fontSize: '0.7rem' }}>Great job</span>
                )}
              </div>
              <p style={styles.insightText}>{insight.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Saving Tips Section */}
      <section className="glass-card" style={styles.tipsCard}>
        <h3 style={{ ...styles.cardTitle, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={20} style={{ color: 'var(--color-purple)' }} />
          Personalized money saving tips
        </h3>
        <ul style={styles.tipsList}>
          {tips.map((tip, idx) => (
            <li key={idx} style={styles.tipItem}>
              <span style={styles.tipNumber}>{idx + 1}</span>
              <p style={{ fontSize: '0.93rem', color: 'var(--text-secondary)' }}>{tip}</p>
            </li>
          ))}
        </ul>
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
  heroCard: {
    padding: '2rem',
    background: 'linear-gradient(135deg, rgba(var(--color-primary-rgb), 0.08), rgba(6, 182, 212, 0.08))'
  },
  heroText: {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center'
  },
  iconBadge: {
    width: '64px',
    height: '64px',
    borderRadius: '16px',
    backgroundColor: 'rgba(var(--color-primary-rgb), 0.1)',
    color: 'var(--color-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  },
  summaryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem'
  },
  summaryCard: {
    padding: '1.5rem'
  },
  healthScoreWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100px',
    gap: '0.25rem'
  },
  healthNumber: {
    fontSize: '3.2rem',
    fontWeight: '800',
    fontFamily: 'var(--font-heading)',
    lineHeight: 1,
    color: 'var(--color-primary)'
  },
  healthBarBg: {
    width: '100%',
    height: '6px',
    backgroundColor: 'var(--border-subtle)',
    borderRadius: '10px',
    marginTop: '0.5rem',
    overflow: 'hidden'
  },
  healthBarFill: {
    height: '100%',
    borderRadius: '10px',
    transition: 'width 0.8s ease-in-out'
  },
  predictDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    height: '100px',
    justifyContent: 'center'
  },
  predictRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
    color: 'var(--text-secondary)'
  },
  insightsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem'
  },
  insightCard: {
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    justifyContent: 'space-between'
  },
  insightHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  insightIconCircle: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: 'var(--bg-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  insightText: {
    fontSize: '0.9rem',
    lineHeight: 1.45,
    fontWeight: '500',
    color: 'var(--text-primary)'
  },
  tipsCard: {
    padding: '1.75rem'
  },
  tipsList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
    marginTop: '1.25rem'
  },
  tipItem: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'flex-start'
  },
  tipNumber: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    color: 'var(--color-purple)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '0.85rem',
    flexShrink: 0
  }
};
