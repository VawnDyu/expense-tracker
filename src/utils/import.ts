export interface BackupData {
  version: string;
  exportDate: string;
  data: {
    transactions: any[];
    budgets: any;
    notifications: any[];
    notificationState: any;
    theme: string;
  };
}

export const validateBackupData = (data: any): data is BackupData => {
  if (!data || typeof data !== 'object') return false;
  if (!data.version || !data.data) return false;

  const { data: backupData } = data;

  // Check required fields
  if (!Array.isArray(backupData.transactions)) return false;
  if (typeof backupData.budgets !== 'object') return false;

  return true;
};

export const importBackupData = (data: BackupData): {
  success: boolean;
  message: string;
  stats?: {
    transactions: number;
    budgets: number;
    notifications: number;
  };
} => {
  try {
    if (!validateBackupData(data)) {
      return {
        success: false,
        message: 'Invalid backup file format'
      };
    }

    const { transactions, budgets, notifications, notificationState, theme } = data.data;

    // Import transactions
    if (transactions && Array.isArray(transactions)) {
      localStorage.setItem('expense-tracker-transactions', JSON.stringify(transactions));
    }

    // Import budgets - Convert array to object format if needed
    if (budgets) {
      let budgetObj: any;

      if (Array.isArray(budgets)) {
        // Convert array [{category, limit}] to object {category: limit}
        budgetObj = budgets.reduce((obj: any, budget: any) => {
          obj[budget.category] = budget.limit;
          return obj;
        }, {});
      } else {
        // Already in object format
        budgetObj = budgets;
      }

      localStorage.setItem('expense-tracker-budgets', JSON.stringify(budgetObj));
    }

    // Import notifications
    if (notifications && Array.isArray(notifications)) {
      localStorage.setItem('budgetNotifications', JSON.stringify(notifications));
    }

    // Import notification state
    if (notificationState && typeof notificationState === 'object') {
      localStorage.setItem('budgetNotificationState', JSON.stringify(notificationState));
    }

    // Import theme
    if (theme !== undefined) {
      localStorage.setItem('expense-tracker-theme', theme);
    }

    return {
      success: true,
      message: 'Data imported successfully',
      stats: {
        transactions: transactions?.length || 0,
        budgets: Array.isArray(budgets) ? budgets.length : Object.keys(budgets || {}).length,
        notifications: notifications?.length || 0
      }
    };
  } catch (error) {
    console.error('Import error:', error);
    return {
      success: false,
      message: 'Failed to import data. Please check the file format.'
    };
  }
};

// Import CSV transactions (bonus feature)
export const importTransactionsFromCSV = async (file: File): Promise<{
  success: boolean;
  message: string;
  transactions?: any[];
}> => {
  try {
    const text = await file.text();
    const lines = text.split('\n').filter(line => line.trim());

    if (lines.length < 2) {
      return {
        success: false,
        message: 'CSV file is empty or invalid'
      };
    }

    // Skip header row
    const dataLines = lines.slice(1);
    const transactions: any[] = [];

    for (const line of dataLines) {
      const parts = line.split(',');

      if (parts.length < 5) continue;

      // Parse CSV row: Date,Type,Category,Description,Amount
      const transaction = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        date: parts[0].trim(),
        type: parts[1].trim().toLowerCase(),
        category: parts[2].trim().toLowerCase(),
        description: parts[3].replace(/"/g, '').trim(),
        amount: parseFloat(parts[4].trim()),
        createdAt: Date.now()
      };

      // Validate transaction
      if (transaction.date && transaction.type && transaction.category && !isNaN(transaction.amount)) {
        transactions.push(transaction);
      }
    }

    if (transactions.length === 0) {
      return {
        success: false,
        message: 'No valid transactions found in CSV'
      };
    }

    // Get existing transactions
    const existing = JSON.parse(localStorage.getItem('transactions') || '[]');

    // Merge and save
    const merged = [...existing, ...transactions];
    localStorage.setItem('transactions', JSON.stringify(merged));

    return {
      success: true,
      message: `Successfully imported ${transactions.length} transactions`,
      transactions
    };
  } catch (error) {
    console.error('CSV import error:', error);
    return {
      success: false,
      message: 'Failed to parse CSV file'
    };
  }
};