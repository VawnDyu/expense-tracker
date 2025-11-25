import type { Transaction, Budget } from '../types';

const STORAGE_KEY = 'expense-tracker-transactions';
const THEME_KEY = 'expense-tracker-theme';
const BUDGET_KEY = 'expense-tracker-budgets';

export const loadTransactions = (): Transaction[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading transactions:', error);
    return [];
  }
};

export const saveTransactions = (transactions: Transaction[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    console.error('Error saving transactions:', error);
  }
};

export const loadTheme = (): boolean => {
  try {
    const storedTheme = localStorage.getItem(THEME_KEY);
    return storedTheme === 'dark';
  } catch (error) {
    console.error('Error loading theme:', error);
    return false;
  }
};

export const saveTheme = (isDark: boolean): void => {
  try {
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  } catch (error) {
    console.error('Error saving theme:', error);
  }
};

export const loadBudgets = (): Budget[] => {
  try {
    const stored = localStorage.getItem(BUDGET_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading budgets:', error);
    return [];
  }
};

export const saveBudgets = (budgets: Budget[]): void => {
  try {
    localStorage.setItem(BUDGET_KEY, JSON.stringify(budgets));
  } catch (error) {
    console.error('Error saving budgets:', error);
  }
};