import type { Transaction, Balance } from '../types';

export const calculateBalance = (transactions: Transaction[]): Balance => {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    income,
    expense,
    total: income - expense,
  };
};