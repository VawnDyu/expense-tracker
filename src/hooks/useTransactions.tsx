import { useState, useEffect, useRef } from 'react';
import { loadTransactions, saveTransactions } from '../utils/storage';
import type { Transaction, Category, DateRange } from '../types';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => loadTransactions());
  const [filterCategory, setFilterCategory] = useState<Category | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState<DateRange>({
    startDate: '',
    endDate: '',
  });
  const isInitialMount = useRef(true);

  // Save to localStorage whenever transactions change (skip initial mount)
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    saveTransactions(transactions);
  }, [transactions]);

  const addTransaction = (transaction: Omit<Transaction, 'id' | 'createdAt'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
      createdAt: Date.now(),
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const updateTransaction = (id: string, updates: Partial<Transaction>) => {
    setTransactions(transactions.map(t =>
      t.id === id ? { ...t, ...updates } : t
    ));
  };

  const deleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const resetAllTransactions = () => {
    setTransactions([]);
    setFilterCategory('all');
    setSearchQuery('');
    setDateRange({ startDate: '', endDate: '' });
  };

  const reloadTransactions = () => {
    const saved = localStorage.getItem('expense-tracker-transactions');
    setTransactions(saved ? JSON.parse(saved) : []);
  };

  // Filter by search query
  let filtered = transactions.filter(t => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      t.description.toLowerCase().includes(query) ||
      t.category.toLowerCase().includes(query) ||
      t.amount.toString().includes(query)
    );
  });

  // Filter by category
  filtered = filterCategory === 'all'
    ? filtered
    : filtered.filter(t => t.category === filterCategory);

  // Filter by date range
  if (dateRange.startDate && dateRange.endDate) {
    filtered = filtered.filter(t => {
      return t.date >= dateRange.startDate && t.date <= dateRange.endDate;
    });
  }

  return {
    transactions,
    filteredTransactions: filtered,
    filterCategory,
    setFilterCategory,
    searchQuery,
    setSearchQuery,
    dateRange,
    setDateRange,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    resetAllTransactions,
    reloadTransactions,
  };
};