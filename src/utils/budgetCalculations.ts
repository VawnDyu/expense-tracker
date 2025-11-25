// utils/budgetCalculations.ts
import type { Transaction, Budget, BudgetProgress } from '../types';

// Storage format: { [category: string]: number }
type BudgetStorage = { [key: string]: number };

export const calculateBudgetProgress = (
  budgets: Budget[] | BudgetStorage, // Accept both formats
  transactions: Transaction[],
  currentMonth: Date = new Date()
): BudgetProgress[] => {
  const month = currentMonth.getMonth();
  const year = currentMonth.getFullYear();

  // Convert to array format if it's an object
  const budgetArray: Budget[] = Array.isArray(budgets)
    ? budgets
    : Object.entries(budgets).map(([category, limit]) => ({
        category: category as any,
        limit
      }));

  // Filter transactions for current month
  const monthTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    return (
      t.type === 'expense' &&
      date.getMonth() === month &&
      date.getFullYear() === year
    );
  });

  // Calculate spending per category
  const spendingMap = new Map<string, number>();
  monthTransactions.forEach(t => {
    const current = spendingMap.get(t.category) || 0;
    spendingMap.set(t.category, current + t.amount);
  });

  // Create progress for each budget
  return budgetArray.map(budget => {
    const spent = spendingMap.get(budget.category) || 0;
    const percentage = budget.limit > 0 ? (spent / budget.limit) * 100 : 0;
    const remaining = budget.limit - spent;

    let status: 'safe' | 'warning' | 'danger' | 'exceeded' = 'safe';
    if (percentage >= 100) {
      status = 'exceeded';
    } else if (percentage >= 90) {
      status = 'danger';
    } else if (percentage >= 70) {
      status = 'warning';
    }

    return {
      category: budget.category,
      limit: budget.limit,
      spent,
      percentage,
      remaining,
      status,
    };
  });
};

export const getTotalBudget = (budgets: Budget[] | BudgetStorage): number => {
  if (Array.isArray(budgets)) {
    return budgets.reduce((sum, b) => sum + b.limit, 0);
  }
  return Object.values(budgets).reduce((sum, limit) => sum + limit, 0);
};

export const getTotalSpent = (progress: BudgetProgress[]): number => {
  return progress.reduce((sum, p) => sum + p.spent, 0);
};

// Helper: Convert storage object to Budget array (handles both formats)
export const budgetStorageToArray = (storage: Budget[] | BudgetStorage): Budget[] => {
  // If it's already an array, return as is
  if (Array.isArray(storage)) {
    return storage;
  }

  // Convert object to array
  return Object.entries(storage).map(([category, limit]) => ({
    category: category as any,
    limit
  }));
};