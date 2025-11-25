// utils/export.ts
import type { Transaction, Budget, BudgetProgress, BudgetNotification } from '../types';
import { CATEGORIES } from '../constants';

// Export Transactions to CSV
export const exportTransactionsToCSV = (transactions: Transaction[]): void => {
  if (transactions.length === 0) {
    alert('No transactions to export!');
    return;
  }

  // CSV Headers
  const headers = ['Date', 'Type', 'Category', 'Description', 'Amount'];

  // CSV Rows
  const rows = transactions.map(t => {
    const category = CATEGORIES.expense.find(c => c.value === t.category) ||
                     CATEGORIES.income.find(c => c.value === t.category);
    const categoryLabel = category?.label || t.category;

    return [
      t.date,
      t.type.charAt(0).toUpperCase() + t.type.slice(1),
      categoryLabel,
      `"${t.description || 'No description'}"`, // Wrap in quotes to handle commas
      t.amount.toFixed(2)
    ];
  });

  // Combine headers and rows
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  downloadCSV(csvContent, 'transactions');
};

// Export Budget Report to CSV
export const exportBudgetReportToCSV = (
  budgets: Budget[],
  budgetProgress: BudgetProgress[]
): void => {
  if (budgets.length === 0) {
    alert('No budgets to export!');
    return;
  }

  // CSV Headers
  const headers = ['Category', 'Budget Limit', 'Spent', 'Remaining', 'Percentage', 'Status'];

  // CSV Rows
  const rows = budgetProgress.map(progress => {
    const category = CATEGORIES.expense.find(c => c.value === progress.category);
    const categoryLabel = category?.label || progress.category;

    return [
      categoryLabel,
      progress.limit.toFixed(2),
      progress.spent.toFixed(2),
      progress.remaining.toFixed(2),
      `${progress.percentage.toFixed(1)}%`,
      progress.status.charAt(0).toUpperCase() + progress.status.slice(1)
    ];
  });

  // Add summary row
  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgetProgress.reduce((sum, p) => sum + p.spent, 0);
  const totalRemaining = totalBudget - totalSpent;
  const totalPercentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  rows.push([]);
  rows.push([
    'TOTAL',
    totalBudget.toFixed(2),
    totalSpent.toFixed(2),
    totalRemaining.toFixed(2),
    `${totalPercentage.toFixed(1)}%`,
    totalRemaining >= 0 ? 'Under budget' : 'Over budget'
  ]);

  // Combine headers and rows
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  downloadCSV(csvContent, 'budget-report');
};

// Export Notifications to CSV
export const exportNotificationsToCSV = (notifications: BudgetNotification[]): void => {
  if (notifications.length === 0) {
    alert('No notifications to export!');
    return;
  }

  // CSV Headers
  const headers = ['Timestamp', 'Category', 'Type', 'Percentage', 'Remaining', 'Status'];

  // CSV Rows
  const rows = notifications.map(n => {
    const category = CATEGORIES.expense.find(c => c.value === n.category);
    const categoryLabel = category?.label || n.category;
    const date = new Date(n.timestamp).toLocaleString();

    let type = '';
    if (n.type === '75') type = '75% Warning';
    else if (n.type === '90') type = '90% Danger';
    else if (n.type === 'exceeded') type = 'Exceeded';

    return [
      date,
      categoryLabel,
      type,
      `${n.percentage.toFixed(1)}%`,
      n.remaining.toFixed(2),
      n.read ? 'Read' : 'Unread'
    ];
  });

  // Combine headers and rows
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  downloadCSV(csvContent, 'notifications');
};

// Export Complete Report (All Data)
export const exportCompleteReport = (
  transactions: Transaction[],
  budgets: Budget[],
  budgetProgress: BudgetProgress[],
  notifications: BudgetNotification[]
): void => {
  // const date = new Date().toISOString().split('T')[0];

  let report = '=== EXPENSE TRACKER COMPLETE REPORT ===\n';
  report += `Generated: ${new Date().toLocaleString()}\n\n`;

  // Summary
  const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const balance = income - expenses;

  report += '--- SUMMARY ---\n';
  report += `Total Income: $${income.toFixed(2)}\n`;
  report += `Total Expenses: $${expenses.toFixed(2)}\n`;
  report += `Balance: $${balance.toFixed(2)}\n`;
  report += `Total Transactions: ${transactions.length}\n\n`;

  // Budget Summary
  if (budgets.length > 0) {
    const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
    const totalSpent = budgetProgress.reduce((sum, p) => sum + p.spent, 0);

    report += '--- BUDGET SUMMARY ---\n';
    report += `Total Budget: $${totalBudget.toFixed(2)}\n`;
    report += `Total Spent: $${totalSpent.toFixed(2)}\n`;
    report += `Remaining: $${(totalBudget - totalSpent).toFixed(2)}\n`;
    report += `Budgets: ${budgets.length}\n`;
    report += `Active Alerts: ${notifications.filter(n => !n.read).length}\n\n`;
  }

  // Transactions
  report += '--- TRANSACTIONS ---\n';
  report += 'Date,Type,Category,Description,Amount\n';
  transactions.forEach(t => {
    const category = CATEGORIES.expense.find(c => c.value === t.category) ||
                     CATEGORIES.income.find(c => c.value === t.category);
    const categoryLabel = category?.label || t.category;
    report += `${t.date},${t.type},${categoryLabel},"${t.description || 'N/A'}",${t.amount.toFixed(2)}\n`;
  });

  // Budget Details
  if (budgets.length > 0) {
    report += '\n--- BUDGET DETAILS ---\n';
    report += 'Category,Limit,Spent,Remaining,Percentage,Status\n';
    budgetProgress.forEach(p => {
      const category = CATEGORIES.expense.find(c => c.value === p.category);
      const categoryLabel = category?.label || p.category;
      report += `${categoryLabel},${p.limit.toFixed(2)},${p.spent.toFixed(2)},${p.remaining.toFixed(2)},${p.percentage.toFixed(1)}%,${p.status}\n`;
    });
  }

  // Notifications
  if (notifications.length > 0) {
    report += '\n--- NOTIFICATIONS ---\n';
    report += 'Timestamp,Category,Type,Percentage,Remaining,Status\n';
    notifications.forEach(n => {
      const category = CATEGORIES.expense.find(c => c.value === n.category);
      const categoryLabel = category?.label || n.category;
      const date = new Date(n.timestamp).toLocaleString();
      let type = '';
      if (n.type === '75') type = '75% Warning';
      else if (n.type === '90') type = '90% Danger';
      else if (n.type === 'exceeded') type = 'Exceeded';
      report += `${date},${categoryLabel},${type},${n.percentage.toFixed(1)}%,${n.remaining.toFixed(2)},${n.read ? 'Read' : 'Unread'}\n`;
    });
  }

  downloadTXT(report, 'complete-report');
};

// Helper function to download CSV
const downloadCSV = (content: string, filename: string): void => {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  const date = new Date().toISOString().split('T')[0];

  link.setAttribute('href', url);
  link.setAttribute('download', `expense-tracker-${filename}-${date}.csv`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Helper function to download TXT
const downloadTXT = (content: string, filename: string): void => {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  const date = new Date().toISOString().split('T')[0];

  link.setAttribute('href', url);
  link.setAttribute('download', `expense-tracker-${filename}-${date}.txt`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Export JSON backup (for importing later)
export const exportBackupJSON = (): void => {
  const backup = {
    version: '1.0',
    exportDate: new Date().toISOString(),
    data: {
      transactions: JSON.parse(localStorage.getItem('expense-tracker-transactions') || '[]'),
      budgets: JSON.parse(localStorage.getItem('expense-tracker-budgets') || '{}'),
      notifications: JSON.parse(localStorage.getItem('budgetNotifications') || '[]'),
      notificationState: JSON.parse(localStorage.getItem('budgetNotificationState') || '{}'),
      theme: localStorage.getItem('expense-tracker-theme') || 'false'
    }
  };

  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  const date = new Date().toISOString().split('T')[0];

  link.setAttribute('href', url);
  link.setAttribute('download', `expense-tracker-backup-${date}.json`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};