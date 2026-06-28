import React, { createContext, useState, useEffect, useContext } from 'react';

const AppContext = createContext();

// Preloaded Categories
const DEFAULT_INCOME_CATEGORIES = ['Salary', 'Freelance', 'Business', 'Bonus'];
const DEFAULT_EXPENSE_CATEGORIES = [
  'Food', 'Grocery', 'Shopping', 'Rent', 'Fuel', 'Education', 
  'Medical', 'Entertainment', 'Travel', 'Bills', 'EMI', 'Others'
];

// Preloaded Bills
const DEFAULT_UPCOMING_BILLS = [
  { id: 'bill-1', title: 'Electricity Bill', amount: 2450, dueDate: '2026-07-05', category: 'Bills', paid: false },
  { id: 'bill-2', title: 'Netflix Subscription', amount: 649, dueDate: '2026-07-10', category: 'Entertainment', paid: false },
  { id: 'bill-3', title: 'Gym Membership', amount: 1500, dueDate: '2026-07-15', category: 'Others', paid: false },
  { id: 'bill-4', title: 'House Rent', amount: 18000, dueDate: '2026-07-01', category: 'Rent', paid: false }
];

// Realistic Sample Transactions Seed Data (relative to current date: Jun 2026)
const getSeedTransactions = () => [
  {
    id: 'tx-1',
    title: 'Monthly Salary',
    amount: 75000,
    category: 'Salary',
    date: '2026-06-01',
    paymentMethod: 'Bank Transfer',
    notes: 'Primary job credit',
    type: 'income'
  },
  {
    id: 'tx-2',
    title: 'Apartment Rent',
    amount: 18000,
    category: 'Rent',
    date: '2026-06-02',
    paymentMethod: 'Net Banking',
    notes: 'June rent paid',
    type: 'expense'
  },
  {
    id: 'tx-3',
    title: 'Website Design Freelance',
    amount: 22000,
    category: 'Freelance',
    date: '2026-06-10',
    paymentMethod: 'PayPal',
    notes: 'Landing page client project',
    type: 'income'
  },
  {
    id: 'tx-4',
    title: 'Grocery Shopping',
    amount: 4500,
    category: 'Grocery',
    date: '2026-06-12',
    paymentMethod: 'Credit Card',
    notes: 'Weekly whole food restocking',
    type: 'expense'
  },
  {
    id: 'tx-5',
    title: 'Dinner with Friends',
    amount: 3200,
    category: 'Food',
    date: '2026-06-15',
    paymentMethod: 'UPI',
    notes: 'Italian restaurant downtown',
    type: 'expense'
  },
  {
    id: 'tx-6',
    title: 'Car Petrol Refill',
    amount: 3500,
    category: 'Fuel',
    date: '2026-06-18',
    paymentMethod: 'Debit Card',
    notes: 'Full tank',
    type: 'expense'
  },
  {
    id: 'tx-7',
    title: 'New Wireless Headphones',
    amount: 8900,
    category: 'Shopping',
    date: '2026-06-20',
    paymentMethod: 'Credit Card',
    notes: 'Noise cancelling gadgets purchase',
    type: 'expense'
  },
  {
    id: 'tx-8',
    title: 'Movie Tickets & Snacks',
    amount: 1200,
    category: 'Entertainment',
    date: '2026-06-22',
    paymentMethod: 'UPI',
    notes: 'Sci-fi IMAX movie',
    type: 'expense'
  },
  {
    id: 'tx-9',
    title: 'Consultation Fee',
    amount: 1500,
    category: 'Medical',
    date: '2026-06-24',
    paymentMethod: 'UPI',
    notes: 'Dental checkup',
    type: 'expense'
  },
  {
    id: 'tx-10',
    title: 'Quarterly Bonus',
    amount: 15000,
    category: 'Bonus',
    date: '2026-06-25',
    paymentMethod: 'Bank Transfer',
    notes: 'Q2 Performance bonus',
    type: 'income'
  },
  {
    id: 'tx-11',
    title: 'Weekend Getaway',
    amount: 12500,
    category: 'Travel',
    date: '2026-06-27',
    paymentMethod: 'Credit Card',
    notes: 'Resort stay & tolls',
    type: 'expense'
  },
  // May Transactions (for historical comparison)
  {
    id: 'tx-may-1',
    title: 'May Salary',
    amount: 75000,
    category: 'Salary',
    date: '2026-05-01',
    paymentMethod: 'Bank Transfer',
    notes: 'Salary credit',
    type: 'income'
  },
  {
    id: 'tx-may-2',
    title: 'May Rent',
    amount: 18000,
    category: 'Rent',
    date: '2026-05-02',
    paymentMethod: 'Net Banking',
    notes: 'Rent',
    type: 'expense'
  },
  {
    id: 'tx-may-3',
    title: 'Organic Groceries',
    amount: 3800,
    category: 'Grocery',
    date: '2026-05-08',
    paymentMethod: 'Debit Card',
    notes: 'Weekly grocery',
    type: 'expense'
  },
  {
    id: 'tx-may-4',
    title: 'Sushi Restaurant Dinner',
    amount: 2500,
    category: 'Food',
    date: '2026-05-14',
    paymentMethod: 'UPI',
    notes: 'Dinner date',
    type: 'expense'
  },
  {
    id: 'tx-may-5',
    title: 'Summer Jackets Shopping',
    amount: 7200,
    category: 'Shopping',
    date: '2026-05-19',
    paymentMethod: 'Credit Card',
    notes: 'Clothing store',
    type: 'expense'
  },
  {
    id: 'tx-may-6',
    title: 'Fuel Refill',
    amount: 3600,
    category: 'Fuel',
    date: '2026-05-22',
    paymentMethod: 'Cash',
    notes: 'Fuel',
    type: 'expense'
  },
  {
    id: 'tx-may-7',
    title: 'Netflix Subscription',
    amount: 649,
    category: 'Entertainment',
    date: '2026-05-24',
    paymentMethod: 'Auto Debit',
    notes: 'Entertainment subscription',
    type: 'expense'
  }
];

// Default Savings Goals
const DEFAULT_SAVINGS_GOALS = [
  { id: 'goal-1', title: 'Buy Premium Laptop', targetAmount: 120000, savedAmount: 45000, targetDate: '2026-12-15', category: 'Gadgets' },
  { id: 'goal-2', title: 'Electric Bike Fund', targetAmount: 150000, savedAmount: 85000, targetDate: '2026-09-30', category: 'Transport' },
  { id: 'goal-3', title: 'Europe Vacation', targetAmount: 250000, savedAmount: 120000, targetDate: '2027-05-10', category: 'Travel' },
  { id: 'goal-4', title: 'Emergency Fund', targetAmount: 200000, savedAmount: 140000, targetDate: '2026-08-31', category: 'Security' },
  { id: 'goal-5', title: 'Home Down Payment', targetAmount: 1000000, savedAmount: 350000, targetDate: '2029-01-01', category: 'Real Estate' }
];

export const AppProvider = ({ children }) => {
  // Global toasts
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Auth States
  const [currentUser, setCurrentUser] = useState(() => {
    const stored = localStorage.getItem('exp_user');
    return stored ? JSON.parse(stored) : null;
  });

  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const stored = localStorage.getItem('exp_users_db');
    if (stored) return JSON.parse(stored);
    
    // Seed default user database
    const defaultDB = [{ email: 'demo@ai-expense.com', name: 'Demo User', password: 'password123' }];
    localStorage.setItem('exp_users_db', JSON.stringify(defaultDB));
    return defaultDB;
  });

  // Main Transactions State
  const [transactions, setTransactions] = useState(() => {
    const stored = localStorage.getItem('exp_transactions');
    if (stored) return JSON.parse(stored);
    const seeds = getSeedTransactions();
    localStorage.setItem('exp_transactions', JSON.stringify(seeds));
    return seeds;
  });

  // Custom Categories State
  const [customIncomeCategories, setCustomIncomeCategories] = useState(() => {
    const stored = localStorage.getItem('exp_custom_inc_cats');
    return stored ? JSON.parse(stored) : [];
  });

  const [customExpenseCategories, setCustomExpenseCategories] = useState(() => {
    const stored = localStorage.getItem('exp_custom_exp_cats');
    return stored ? JSON.parse(stored) : [];
  });

  // Budgets State
  const [monthlyBudget, setMonthlyBudget] = useState(() => {
    const stored = localStorage.getItem('exp_monthly_budget');
    return stored ? Number(stored) : 50000;
  });

  // Savings Goals State
  const [savingsGoals, setSavingsGoals] = useState(() => {
    const stored = localStorage.getItem('exp_savings_goals');
    if (stored) return JSON.parse(stored);
    localStorage.setItem('exp_savings_goals', JSON.stringify(DEFAULT_SAVINGS_GOALS));
    return DEFAULT_SAVINGS_GOALS;
  });

  // Upcoming Bills State
  const [upcomingBills, setUpcomingBills] = useState(() => {
    const stored = localStorage.getItem('exp_upcoming_bills');
    if (stored) return JSON.parse(stored);
    localStorage.setItem('exp_upcoming_bills', JSON.stringify(DEFAULT_UPCOMING_BILLS));
    return DEFAULT_UPCOMING_BILLS;
  });

  // Settings State
  const [settings, setSettings] = useState(() => {
    const stored = localStorage.getItem('exp_settings');
    return stored ? JSON.parse(stored) : {
      currency: '₹',
      language: 'EN',
      theme: 'dark',
      notificationsEnabled: true
    };
  });

  // Active View navigation
  const [activeView, setActiveView] = useState('dashboard');

  // Search Query state
  const [searchQuery, setSearchQuery] = useState('');

  // Sync to LocalStorage on updates
  useEffect(() => {
    localStorage.setItem('exp_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('exp_savings_goals', JSON.stringify(savingsGoals));
  }, [savingsGoals]);

  useEffect(() => {
    localStorage.setItem('exp_upcoming_bills', JSON.stringify(upcomingBills));
  }, [upcomingBills]);

  useEffect(() => {
    localStorage.setItem('exp_custom_inc_cats', JSON.stringify(customIncomeCategories));
  }, [customIncomeCategories]);

  useEffect(() => {
    localStorage.setItem('exp_custom_exp_cats', JSON.stringify(customExpenseCategories));
  }, [customExpenseCategories]);

  useEffect(() => {
    localStorage.setItem('exp_monthly_budget', monthlyBudget.toString());
  }, [monthlyBudget]);

  useEffect(() => {
    localStorage.setItem('exp_settings', JSON.stringify(settings));
    document.documentElement.setAttribute('data-theme', settings.theme);
  }, [settings]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('exp_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('exp_user');
    }
  }, [currentUser]);

  // Auth Operations
  const login = (email, password) => {
    const user = registeredUsers.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (user) {
      setCurrentUser({ email: user.email, name: user.name });
      showToast(`Welcome back, ${user.name}!`, 'success');
      return true;
    }
    showToast('Invalid email or password', 'error');
    return false;
  };

  const register = (name, email, password) => {
    const exists = registeredUsers.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      showToast('Account with this email already exists', 'error');
      return false;
    }
    const newUser = { email, name, password };
    const updatedUsers = [...registeredUsers, newUser];
    setRegisteredUsers(updatedUsers);
    localStorage.setItem('exp_users_db', JSON.stringify(updatedUsers));
    
    // Auto-login
    setCurrentUser({ email, name });
    showToast('Registration successful! Welcome!', 'success');
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    setActiveView('dashboard');
    showToast('Logged out successfully', 'info');
  };

  const changePassword = (oldPassword, newPassword) => {
    if (!currentUser) return false;
    const updated = registeredUsers.map(u => {
      if (u.email === currentUser.email) {
        if (u.password === oldPassword) {
          return { ...u, password: newPassword };
        }
        throw new Error('Incorrect current password');
      }
      return u;
    });
    setRegisteredUsers(updated);
    localStorage.setItem('exp_users_db', JSON.stringify(updated));
    showToast('Password changed successfully', 'success');
    return true;
  };

  const updateProfile = (name, email) => {
    if (!currentUser) return false;
    
    const updatedUsers = registeredUsers.map(u => {
      if (u.email === currentUser.email) {
        return { ...u, name, email };
      }
      return u;
    });

    setRegisteredUsers(updatedUsers);
    localStorage.setItem('exp_users_db', JSON.stringify(updatedUsers));
    setCurrentUser({ name, email });
    showToast('Profile updated successfully', 'success');
    return true;
  };

  // Google Sign In Mock
  const googleSignIn = () => {
    const googleUser = {
      email: 'alex.finance@google.com',
      name: 'Alex Mercer',
      avatarUrl: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Alex'
    };
    // Ensure user registered mock
    if (!registeredUsers.some(u => u.email === googleUser.email)) {
      const updated = [...registeredUsers, { ...googleUser, password: 'google-oauth-dummy' }];
      setRegisteredUsers(updated);
      localStorage.setItem('exp_users_db', JSON.stringify(updated));
    }
    setCurrentUser(googleUser);
    showToast('Signed in with Google successfully!', 'success');
  };

  // Transaction Operations
  const addTransaction = (tx) => {
    const newTx = {
      ...tx,
      id: `tx-${Date.now()}`,
      amount: Number(tx.amount)
    };
    setTransactions(prev => [newTx, ...prev]);
    showToast('Transaction added successfully', 'success');
    
    // Check if budget exceeded
    const curMonthExpenses = getMonthTotalExpenses(newTx.date.substring(0, 7));
    const totalWithNew = curMonthExpenses + newTx.amount;
    if (newTx.type === 'expense' && totalWithNew > monthlyBudget) {
      showToast(`Alert: Monthly budget exceeded! (${settings.currency}${totalWithNew} / ${settings.currency}${monthlyBudget})`, 'error');
    } else if (newTx.type === 'expense' && totalWithNew > monthlyBudget * 0.8) {
      showToast(`Warning: Spent over 80% of monthly budget`, 'warning');
    }
  };

  const editTransaction = (id, updatedTx) => {
    setTransactions(prev => prev.map(tx => tx.id === id ? { ...tx, ...updatedTx, amount: Number(updatedTx.amount) } : tx));
    showToast('Transaction updated successfully', 'success');
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(tx => tx.id !== id));
    showToast('Transaction deleted', 'info');
  };

  // Bill Actions
  const payUpcomingBill = (id) => {
    const bill = upcomingBills.find(b => b.id === id);
    if (!bill) return;

    // Set as paid
    setUpcomingBills(prev => prev.map(b => b.id === id ? { ...b, paid: true } : b));
    
    // Add to transaction history
    addTransaction({
      title: `Bill Paid: ${bill.title}`,
      amount: bill.amount,
      category: bill.category,
      date: new Date().toISOString().substring(0, 10),
      paymentMethod: 'Auto Debit',
      notes: 'Paid from upcoming bill reminders',
      type: 'expense'
    });

    showToast(`Paid bill: ${bill.title}`, 'success');
  };

  // Custom Categories operations
  const addCategory = (name, type) => {
    const formattedName = name.trim();
    if (!formattedName) return;

    if (type === 'income') {
      if (DEFAULT_INCOME_CATEGORIES.concat(customIncomeCategories).includes(formattedName)) {
        showToast('Category already exists', 'error');
        return;
      }
      setCustomIncomeCategories(prev => [...prev, formattedName]);
    } else {
      if (DEFAULT_EXPENSE_CATEGORIES.concat(customExpenseCategories).includes(formattedName)) {
        showToast('Category already exists', 'error');
        return;
      }
      setCustomExpenseCategories(prev => [...prev, formattedName]);
    }
    showToast(`Custom category "${formattedName}" created`, 'success');
  };

  // Savings Goal Operations
  const addSavingsGoal = (goal) => {
    const newGoal = {
      ...goal,
      id: `goal-${Date.now()}`,
      targetAmount: Number(goal.targetAmount),
      savedAmount: Number(goal.savedAmount || 0)
    };
    setSavingsGoals(prev => [...prev, newGoal]);
    showToast(`Savings goal "${goal.title}" created`, 'success');
  };

  const updateGoalSavedAmount = (id, extraAmount) => {
    setSavingsGoals(prev => prev.map(g => {
      if (g.id === id) {
        const newSaved = g.savedAmount + Number(extraAmount);
        if (newSaved >= g.targetAmount) {
          showToast(`Milestone Reached! Savings goal "${g.title}" achieved!`, 'success');
        }
        return { ...g, savedAmount: newSaved };
      }
      return g;
    }));
  };

  const deleteGoal = (id) => {
    setSavingsGoals(prev => prev.filter(g => g.id !== id));
    showToast('Savings goal deleted', 'info');
  };

  // Backup & Restore
  const backupData = () => {
    const data = {
      transactions,
      savingsGoals,
      upcomingBills,
      monthlyBudget,
      customIncomeCategories,
      customExpenseCategories,
      settings
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expense_tracker_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    showToast('Backup file downloaded successfully', 'success');
  };

  const restoreData = (jsonData) => {
    try {
      const data = JSON.parse(jsonData);
      if (data.transactions) setTransactions(data.transactions);
      if (data.savingsGoals) setSavingsGoals(data.savingsGoals);
      if (data.upcomingBills) setUpcomingBills(data.upcomingBills);
      if (data.monthlyBudget) setMonthlyBudget(data.monthlyBudget);
      if (data.customIncomeCategories) setCustomIncomeCategories(data.customIncomeCategories);
      if (data.customExpenseCategories) setCustomExpenseCategories(data.customExpenseCategories);
      if (data.settings) setSettings(data.settings);
      showToast('Data restored successfully!', 'success');
      return true;
    } catch (err) {
      showToast('Failed to restore. Invalid backup format.', 'error');
      return false;
    }
  };

  // Helper selectors
  const getMonthTotalExpenses = (monthStr) => {
    // monthStr: 'YYYY-MM'
    return transactions
      .filter(tx => tx.type === 'expense' && tx.date.startsWith(monthStr))
      .reduce((sum, tx) => sum + tx.amount, 0);
  };

  const getMonthTotalIncome = (monthStr) => {
    return transactions
      .filter(tx => tx.type === 'income' && tx.date.startsWith(monthStr))
      .reduce((sum, tx) => sum + tx.amount, 0);
  };

  // Dynamic AI Insight Generator Engine
  const getAIInsights = () => {
    // Current month is 2026-06 (seeded)
    const curMonth = '2026-06';
    const lastMonth = '2026-05';

    const curIncome = getMonthTotalIncome(curMonth);
    const curExpenses = getMonthTotalExpenses(curMonth);
    
    const lastIncome = getMonthTotalIncome(lastMonth);
    const lastExpenses = getMonthTotalExpenses(lastMonth);

    const foodCur = transactions.filter(t => t.type === 'expense' && t.category === 'Food' && t.date.startsWith(curMonth)).reduce((sum, t) => sum + t.amount, 0);
    const foodLast = transactions.filter(t => t.type === 'expense' && t.category === 'Food' && t.date.startsWith(lastMonth)).reduce((sum, t) => sum + t.amount, 0);

    const shoppingCur = transactions.filter(t => t.type === 'expense' && t.category === 'Shopping' && t.date.startsWith(curMonth)).reduce((sum, t) => sum + t.amount, 0);
    const shoppingLast = transactions.filter(t => t.type === 'expense' && t.category === 'Shopping' && t.date.startsWith(lastMonth)).reduce((sum, t) => sum + t.amount, 0);

    const fuelCur = transactions.filter(t => t.type === 'expense' && t.category === 'Fuel' && t.date.startsWith(curMonth)).reduce((sum, t) => sum + t.amount, 0);
    const fuelLast = transactions.filter(t => t.type === 'expense' && t.category === 'Fuel' && t.date.startsWith(lastMonth)).reduce((sum, t) => sum + t.amount, 0);

    const curSavings = Math.max(0, curIncome - curExpenses);
    const lastSavings = Math.max(0, lastIncome - lastExpenses);

    // Compute category expenses
    const categoryTotals = {};
    transactions
      .filter(t => t.type === 'expense' && t.date.startsWith(curMonth))
      .forEach(t => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
      });

    let highestExpenseCat = 'None';
    let highestExpenseVal = 0;
    Object.entries(categoryTotals).forEach(([cat, val]) => {
      if (val > highestExpenseVal) {
        highestExpenseVal = val;
        highestExpenseCat = cat;
      }
    });

    const insights = [];

    // Food insight
    if (foodLast > 0) {
      const pct = Math.round(((foodCur - foodLast) / foodLast) * 100);
      if (pct > 5) {
        insights.push({
          type: 'warning',
          text: `You spent ${pct}% more on Food this month. Reduce food expenses by ${settings.currency}${Math.round((foodCur - foodLast) * 0.7)} to reach your savings goal.`,
          icon: 'food'
        });
      } else if (pct < -5) {
        insights.push({
          type: 'success',
          text: `Awesome! Food expenses decreased by ${Math.abs(pct)}% compared to last month. Keep it up!`,
          icon: 'food'
        });
      } else {
        insights.push({
          type: 'info',
          text: 'Food spending is stable compared to last month.',
          icon: 'food'
        });
      }
    } else {
      insights.push({
        type: 'info',
        text: `You spent ${settings.currency}${foodCur} on Food this month.`,
        icon: 'food'
      });
    }

    // Shopping insight
    if (shoppingCur > shoppingLast) {
      insights.push({
        type: 'warning',
        text: `Shopping expenses increased by ${settings.currency}${shoppingCur - shoppingLast} compared to last month. Consider delay-buying non-essentials.`,
        icon: 'shopping'
      });
    } else if (shoppingCur < shoppingLast && shoppingCur > 0) {
      insights.push({
        type: 'success',
        text: `Great discipline! Shopping expenses are down by ${settings.currency}${shoppingLast - shoppingCur} this month.`,
        icon: 'shopping'
      });
    }

    // Fuel insight
    if (Math.abs(fuelCur - fuelLast) < 400) {
      insights.push({
        type: 'info',
        text: 'Fuel spending is stable.',
        icon: 'fuel'
      });
    } else if (fuelCur > fuelLast) {
      insights.push({
        type: 'warning',
        text: `Fuel spending is up by ${settings.currency}${fuelCur - fuelLast} this month.`,
        icon: 'fuel'
      });
    }

    // Savings increase insight
    if (lastSavings > 0) {
      const savPct = Math.round(((curSavings - lastSavings) / lastSavings) * 100);
      if (savPct > 0) {
        insights.push({
          type: 'success',
          text: `You saved ${savPct}% more than last month. Outstanding financial discipline!`,
          icon: 'savings'
        });
      }
    }

    // Highest category insight
    if (highestExpenseVal > 0) {
      insights.push({
        type: 'info',
        text: `Your highest spending category this month is ${highestExpenseCat} (${settings.currency}${highestExpenseVal}).`,
        icon: 'alert'
      });
    }

    // Budget recommendation
    const recommendedBudget = Math.round(curIncome * 0.65);
    insights.push({
      type: 'info',
      text: `Recommended monthly budget based on your income: ${settings.currency}${recommendedBudget} (50% Essentials, 15% Wants, 35% Savings).`,
      icon: 'budget'
    });

    // 6-month forecast
    const monthlySavingAvg = curSavings > 0 ? curSavings : 15000;
    const estSavingsSixMonths = monthlySavingAvg * 6;
    insights.push({
      type: 'success',
      text: `Estimated savings after six months at current rate: ${settings.currency}${estSavingsSixMonths.toLocaleString()}`,
      icon: 'forecast'
    });

    return insights;
  };

  // Financial Health Score Calc (out of 100)
  const getFinancialHealthScore = () => {
    const curMonth = '2026-06';
    const income = getMonthTotalIncome(curMonth);
    const expenses = getMonthTotalExpenses(curMonth);

    if (income === 0) return 0;
    
    const savings = income - expenses;
    const savingsRate = savings / income;

    let score = 50; // base score

    // Factor 1: Savings Rate (max +35 points)
    if (savingsRate >= 0.40) score += 35;
    else if (savingsRate >= 0.25) score += 25;
    else if (savingsRate >= 0.10) score += 15;
    else if (savingsRate > 0) score += 5;
    else score -= 15; // negative savings reduces score

    // Factor 2: Budget Control (max +15 points)
    const budgetPct = expenses / monthlyBudget;
    if (budgetPct <= 0.8) score += 15;
    else if (budgetPct <= 1.0) score += 5;
    else score -= 10;

    // Factor 3: Goals progress (max +10 points)
    const goalsCount = savingsGoals.length;
    if (goalsCount > 0) {
      const avgGoalProgress = savingsGoals.reduce((sum, g) => sum + (g.savedAmount / g.targetAmount), 0) / goalsCount;
      score += Math.round(avgGoalProgress * 10);
    }

    // Bound between 0 and 100
    return Math.max(0, Math.min(100, score));
  };

  // Forecast AI Utilities
  const getForecastMetrics = () => {
    // Current spend velocity
    const curMonth = '2026-06';
    const totalSpent = getMonthTotalExpenses(curMonth);
    const dayOfMonth = new Date().getDate(); // approximate current day in seed context as day 28 (from system date metadata)
    const activeDay = 28; // seed simulation anchor
    const dailyAvg = totalSpent / activeDay;
    const predictedMonthEnd = Math.round(dailyAvg * 30);
    const savingOpportunity = Math.max(0, monthlyBudget - totalSpent);

    return {
      dailyAvg: Math.round(dailyAvg),
      predictedMonthEnd,
      savingOpportunity,
      healthLabel: getHealthLabel(getFinancialHealthScore())
    };
  };

  const getHealthLabel = (score) => {
    if (score >= 85) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 50) return 'Average';
    return 'Critical';
  };

  // Preloaded variables list for UI imports
  const incomeCategories = DEFAULT_INCOME_CATEGORIES.concat(customIncomeCategories);
  const expenseCategories = DEFAULT_EXPENSE_CATEGORIES.concat(customExpenseCategories);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        login,
        register,
        logout,
        googleSignIn,
        changePassword,
        updateProfile,

        transactions,
        addTransaction,
        editTransaction,
        deleteTransaction,
        
        incomeCategories,
        expenseCategories,
        addCategory,

        monthlyBudget,
        setMonthlyBudget,

        savingsGoals,
        addSavingsGoal,
        updateGoalSavedAmount,
        deleteGoal,

        upcomingBills,
        payUpcomingBill,

        settings,
        setSettings,

        activeView,
        setActiveView,

        searchQuery,
        setSearchQuery,

        toasts,
        showToast,

        backupData,
        restoreData,

        // AI calculations
        getAIInsights,
        getFinancialHealthScore,
        getForecastMetrics,
        getMonthTotalIncome,
        getMonthTotalExpenses
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
