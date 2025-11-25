import type { LucideIcon } from 'lucide-react';

export type TransactionType = 'income' | 'expense';

export type Category =
  | 'salary'
  | 'freelance'
  | 'food'
  | 'transport'
  | 'entertainment'
  | 'bills'
  | 'shopping'
  | 'health'
  | 'other';

export type NotificationSeverity = 'info' | 'warning' | 'critical';

export interface BudgetNotification {
  id: string;
  category: string;
  type: '75' | '90' | 'exceeded';
  percentage: number;
  remaining: number;
  timestamp: number;
  read: boolean;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: Category;
  description: string;
  date: string; // ISO format (YYYY-MM-DD)
  createdAt: number;
}

export interface Balance {
  income: number;
  expense: number;
  total: number;
}

export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface CategoryInfo {
  value: string;
  label: string;
  icon: LucideIcon;
}

export interface Budget {
  category: Category;
  limit: number;
}

export interface BudgetProgress {
  category: Category;
  limit: number;
  spent: number;
  percentage: number;
  remaining: number;
  status: 'safe' | 'warning' | 'danger' | 'exceeded';
}