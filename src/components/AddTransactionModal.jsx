import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { X, Check } from 'lucide-react';

export default function AddTransactionModal({ onClose, editData }) {
  const { 
    addTransaction, 
    editTransaction, 
    incomeCategories, 
    expenseCategories,
    settings 
  } = useApp();

  const isEditing = !!editData;

  // Form State
  const [type, setType] = useState('expense'); // 'income' or 'expense'
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().substring(0, 10));
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [notes, setNotes] = useState('');

  // Categories based on active type
  const activeCategories = type === 'income' ? incomeCategories : expenseCategories;

  // Initialize form if editing
  useEffect(() => {
    if (isEditing) {
      setType(editData.type || 'expense');
      setTitle(editData.title || '');
      setAmount(editData.amount || '');
      setCategory(editData.category || '');
      setDate(editData.date || new Date().toISOString().substring(0, 10));
      setPaymentMethod(editData.paymentMethod || 'UPI');
      setNotes(editData.notes || '');
    }
  }, [editData, isEditing]);

  // Set default category when type or category availability changes
  useEffect(() => {
    if (!isEditing || editData.type !== type) {
      setCategory(activeCategories[0] || '');
    }
  }, [type, isEditing, editData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;
    if (Number(amount) <= 0) return;
    if (!category) return;

    const data = {
      title: title.trim(),
      amount: Number(amount),
      category,
      date,
      paymentMethod,
      notes: notes.trim(),
      type
    };

    if (isEditing) {
      editTransaction(editData.id, data);
    } else {
      addTransaction(data);
    }

    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content glass-card" 
        onClick={(e) => e.stopPropagation()}
        style={{ backgroundColor: 'var(--bg-glass)', backdropFilter: 'blur(20px)' }}
      >
        <div className="modal-header">
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
            {isEditing ? 'Edit Transaction' : 'Add New Transaction'}
          </h2>
          <button 
            onClick={onClose} 
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            
            {/* Type Selector (Income vs Expense Toggle) */}
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label className="form-label">Transaction Type</label>
              <div style={styles.toggleContainer}>
                <button
                  type="button"
                  onClick={() => setType('expense')}
                  style={{
                    ...styles.toggleBtn,
                    ...(type === 'expense' ? styles.toggleBtnActiveExpense : {})
                  }}
                >
                  Expense
                </button>
                <button
                  type="button"
                  onClick={() => setType('income')}
                  style={{
                    ...styles.toggleBtn,
                    ...(type === 'income' ? styles.toggleBtnActiveIncome : {})
                  }}
                >
                  Income
                </button>
              </div>
            </div>

            {/* Title */}
            <div className="form-group">
              <label className="form-label">Transaction Title</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g., Weekly Groceries"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            {/* Amount */}
            <div className="form-group">
              <label className="form-label">Amount ({settings.currency})</label>
              <input
                type="number"
                className="form-input"
                placeholder="0.00"
                min="0.01"
                step="any"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              {/* Category */}
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Category</label>
                <select
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                >
                  {activeCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="form-group">
              <label className="form-label">Payment Method</label>
              <select
                className="form-select"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="UPI">UPI / GPay / PhonePe</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Debit Card">Debit Card</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="PayPal">PayPal</option>
                <option value="Cash">Cash</option>
                <option value="Net Banking">Net Banking</option>
              </select>
            </div>

            {/* Notes */}
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Notes (Optional)</label>
              <textarea
                className="form-textarea"
                placeholder="Additional details..."
                rows="3"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              ></textarea>
            </div>

          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button 
              type="submit" 
              className={type === 'income' ? 'btn btn-success' : 'btn btn-primary'}
              style={{ padding: '0.75rem 2rem', borderRadius: '12px' }}
            >
              <Check size={18} /> {isEditing ? 'Save Changes' : 'Save Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  toggleContainer: {
    display: 'flex',
    backgroundColor: 'var(--bg-primary)',
    borderRadius: '12px',
    padding: '4px',
    border: '1px solid var(--border-glass)'
  },
  toggleBtn: {
    flex: 1,
    padding: '0.6rem',
    border: 'none',
    borderRadius: '8px',
    background: 'none',
    color: 'var(--text-secondary)',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all var(--transition-fast)'
  },
  toggleBtnActiveExpense: {
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    color: 'rgb(239, 68, 68)'
  },
  toggleBtnActiveIncome: {
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    color: 'rgb(16, 185, 129)'
  }
};
