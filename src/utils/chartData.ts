import type { Transaction, Category } from '../types';
import { CATEGORIES } from '../constants';

export interface CategoryData {
  category: string;
  amount: number;
  icon: any; // Lucide icon component
  percentage: number;
}

export const getCategoryData = (transactions: Transaction[]): CategoryData[] => {
  const expenseTransactions = transactions.filter(t => t.type === 'expense');

  if (expenseTransactions.length === 0) return [];

  const total = expenseTransactions.reduce((sum, t) => sum + t.amount, 0);

  // Group by category
  const categoryMap = new Map<Category, number>();
  expenseTransactions.forEach(t => {
    const current = categoryMap.get(t.category) || 0;
    categoryMap.set(t.category, current + t.amount);
  });

  // Convert to array with percentages
  const data: CategoryData[] = [];
  categoryMap.forEach((amount, category) => {
    const percentage = (amount / total) * 100;
    const categoryInfo = getCategoryIcon(category);
    data.push({
      category: category.charAt(0).toUpperCase() + category.slice(1),
      amount,
      icon: categoryInfo,
      percentage,
    });
  });

  // Sort by amount (highest first)
  return data.sort((a, b) => b.amount - a.amount);
};

const getCategoryIcon = (category: Category) => {
  const allCategories = [...CATEGORIES.expense, ...CATEGORIES.income];
  const found = allCategories.find(cat => cat.value === category);
  return found?.icon;
};