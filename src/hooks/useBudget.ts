// hooks/useBudget.ts
import { useState, useEffect, useRef } from 'react';
import type { Category } from '../types';

// Budget storage format: { [category: string]: number }
type BudgetStorage = { [key: string]: number };

export const useBudget = () => {
  const [budgets, setBudgets] = useState<BudgetStorage>(() => {
    const saved = localStorage.getItem('expense-tracker-budgets');
    return saved ? JSON.parse(saved) : {};
  });

  const isInitialMount = useRef(true);

  // Save to localStorage whenever budgets change (skip initial mount)
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    localStorage.setItem('expense-tracker-budgets', JSON.stringify(budgets));
  }, [budgets]);

  const setBudgetLimit = (category: Category, limit: number) => {
    setBudgets({ ...budgets, [category]: limit });
  };

  const removeBudget = (category: Category) => {
    const newBudgets = { ...budgets };
    delete newBudgets[category];
    setBudgets(newBudgets);
  };

  const resetAllBudgets = () => {
    setBudgets({});
  };

  const getBudgetForCategory = (category: Category): number | undefined => {
    return budgets[category];
  };

  const reloadBudgets = () => {
    const saved = localStorage.getItem('expense-tracker-budgets');
    setBudgets(saved ? JSON.parse(saved) : {});
  };

  return {
    budgets,
    setBudgetLimit,
    removeBudget,
    resetAllBudgets,
    getBudgetForCategory,
    reloadBudgets,
  };
};