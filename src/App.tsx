import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet } from 'lucide-react';
import { useTransactions } from './hooks/useTransactions';
import { useBudget } from './hooks/useBudget';
import { useTheme } from './hooks/useTheme';
import { useToast } from './hooks/useToast';
import { useBudgetNotifications } from './hooks/useBudgetNotifications';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { calculateBalance } from './utils/calculations';
import { calculateBudgetProgress, getTotalBudget, getTotalSpent, budgetStorageToArray } from './utils/budgetCalculations';
import { importBackupData } from './utils/import';
import { BalanceCard } from './components/BalanceCard';
import { TransactionForm } from './components/TransactionForm';
import { FilterBar } from './components/FilterBar';
import { DateRangeFilter } from './components/DateRangeFilter';
import { SearchBar } from './components/SearchBar';
import { TransactionList } from './components/TransactionList';
import { ExpenseChart } from './components/ExpenseChart';
import { EditTransactionModal } from './components/EditTransactionModal';
import { BudgetOverview } from './components/BudgetOverview';
import { SetBudgetModal } from './components/SetBudgetModal';
import { NotificationBell } from './components/NotificationBell';
import { SettingsMenu } from './components/SettingsMenu';
import { Toast } from './components/Toast';
import { LoadingScreen, SuccessLoadingScreen } from './components/LoadingScreen';
import { fadeIn } from './utils/animations';
import type { Transaction, Category } from './types';
import { HelpGuideModal } from './components/HelpGuideModal';

function App() {
  const {
    transactions,
    filteredTransactions,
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
    reloadTransactions
  } = useTransactions();

  const {
    budgets,
    setBudgetLimit,
    removeBudget,
    resetAllBudgets,
    reloadBudgets
  } = useBudget();

  const { isDark, toggleTheme } = useTheme();
  const { toast, showToast, hideToast } = useToast();

  // Calculate budget progress
  const balance = calculateBalance(filteredTransactions);
  const budgetProgress = calculateBudgetProgress(budgets, transactions);
  const totalBudget = getTotalBudget(budgets);
  const totalSpent = getTotalSpent(budgetProgress);

  // Notifications hook
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAllNotifications,
    resetAllNotifications,
    reloadNotifications,
  } = useBudgetNotifications(budgetProgress);

  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [importSuccess, setImportSuccess] = useState(false);
  const [importStats, setImportStats] = useState<any>(null);

  // Keyboard Shortcuts
  useKeyboardShortcuts({
    // Escape: Close any open modal
    onEscapePress: () => {
      if (isEditModalOpen) {
        setIsEditModalOpen(false);
        setEditingTransaction(null);
      } else if (isBudgetModalOpen) {
        setIsBudgetModalOpen(false);
      } else if (isHelpModalOpen) {
        setIsHelpModalOpen(false);
      }
    },

    // Ctrl/Cmd + E: Scroll to transaction form
    onAddTransaction: () => {
      const form = document.querySelector('[data-transaction-form]');
      if (form) {
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    },

    // Ctrl/Cmd + K: Focus on search input
    onOpenSearch: () => {
      const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement;
      if (searchInput) {
        searchInput.focus();
        searchInput.select();
      }
    },

    // Ctrl/Cmd + B: Open budget settings
    onOpenBudget: () => {
      if (!isBudgetModalOpen) {
        setIsBudgetModalOpen(true);
      }
    },

    // Ctrl/Cmd + /: Open help
    onOpenHelp: () => {
      if (!isHelpModalOpen) {
        setIsHelpModalOpen(true);
      }
    },

    // Ctrl/Cmd + D: Toggle theme
    onToggleTheme: toggleTheme,

    // Disable shortcuts when typing in edit modal
    isEnabled: !isEditModalOpen
  });

  const handleAddTransaction = (transaction: any) => {
    addTransaction(transaction);
    showToast(
      `${transaction.type === 'income' ? 'Income' : 'Expense'} added successfully!`,
      'success'
    );
  };

  const handleEditTransaction = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = (id: string, updates: Partial<Transaction>) => {
    updateTransaction(id, updates);
    showToast('Transaction updated successfully!', 'success');
    setIsEditModalOpen(false);
    setEditingTransaction(null);
  };

  const handleTransactionError = (message: string) => {
    showToast(message, 'error');
  };

  const handleDeleteTransaction = (id: string) => {
    deleteTransaction(id);
    showToast('Transaction deleted', 'info');
  };

  const handleReset = () => {
    resetAllTransactions();
    resetAllBudgets();
    resetAllNotifications();
    showToast('All data has been reset', 'warning');
  };

  const handleImport = async (data: any) => {
    try {
      setIsImporting(true);

      // Small delay to show loading screen
      await new Promise(resolve => setTimeout(resolve, 800));

      const result = importBackupData({
        version: '1.0',
        exportDate: new Date().toISOString(),
        data
      });

      if (result.success) {
        // Show success screen with stats
        setImportStats(result.stats);
        setIsImporting(false);
        setImportSuccess(true);

        // Wait 1.5 seconds to show success screen
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Reload data from localStorage WITHOUT page reload
        reloadTransactions();
        reloadBudgets();
        reloadNotifications();
        toggleTheme();

        // Hide success screen
        setImportSuccess(false);

        // Show success toast
        showToast(
          `Imported: ${result.stats?.transactions} transactions, ${result.stats?.budgets} budgets`,
          'success',
          5000
        );

      } else {
        setIsImporting(false);
        showToast(result.message, 'error');
      }
    } catch (error) {
      console.error('Import error:', error);
      setIsImporting(false);
      setImportSuccess(false);
      showToast('Failed to import data', 'error');
    }
  };

  const handleSaveBudget = (category: Category, limit: number) => {
    setBudgetLimit(category, limit);
    showToast(`Budget for ${category} set to $${limit.toFixed(2)}`, 'success');
  };

  const handleRemoveBudget = (category: Category) => {
    removeBudget(category);
    showToast(`Budget for ${category} removed`, 'info');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Loading Screens */}
      <LoadingScreen
        isVisible={isImporting}
        message="Importing Data"
      />

      <SuccessLoadingScreen
        isVisible={importSuccess}
        message="Import Successful!"
        stats={importStats}
      />

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />

      {/* Help Guide Modal */}
      <HelpGuideModal
        isOpen={isHelpModalOpen}
        onClose={() => setIsHelpModalOpen(false)}
      />

      {/* Edit Transaction Modal */}
      <EditTransactionModal
        transaction={editingTransaction}
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingTransaction(null);
        }}
        onSave={handleSaveEdit}
      />

      {/* Set Budget Modal */}
      <SetBudgetModal
        isOpen={isBudgetModalOpen}
        onClose={() => setIsBudgetModalOpen(false)}
        budgets={budgetStorageToArray(budgets)}
        onSaveBudget={handleSaveBudget}
        onRemoveBudget={handleRemoveBudget}
      />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.header
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500 rounded-xl">
                <Wallet className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Expense Tracker
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Manage your finances efficiently
                </p>
              </div>
            </div>

            {/* Consolidated Actions */}
            <div className="flex items-center gap-3">
              <NotificationBell
                notifications={notifications}
                unreadCount={unreadCount}
                onMarkAsRead={markAsRead}
                onMarkAllAsRead={markAllAsRead}
                onDelete={deleteNotification}
                onClearAll={clearAllNotifications}
              />
              <SettingsMenu
                isDark={isDark}
                onToggleTheme={toggleTheme}
                onReset={handleReset}
                onImport={handleImport}
                onOpenHelp={() => setIsHelpModalOpen(true)}
                transactions={transactions}
                budgets={budgetStorageToArray(budgets)}
                budgetProgress={budgetProgress}
                notifications={notifications}
              />
            </div>
          </div>
        </motion.header>

        {/* Balance Cards */}
        <BalanceCard balance={balance} />

        {/* Budget Overview */}
        <div className="mb-8">
          <BudgetOverview
            budgetProgress={budgetProgress}
            totalBudget={totalBudget}
            totalSpent={totalSpent}
            onOpenSettings={() => setIsBudgetModalOpen(true)}
          />
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Left Column - Form */}
          <div className="lg:col-span-1">
            <TransactionForm
              onAddTransaction={handleAddTransaction}
              onError={handleTransactionError}
            />
          </div>

          {/* Right Column - Chart */}
          <div className="lg:col-span-2">
            <ExpenseChart transactions={filteredTransactions} />
          </div>
        </div>

        {/* Search and Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
          <DateRangeFilter
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
          />
          <FilterBar
            filterCategory={filterCategory}
            onFilterChange={setFilterCategory}
          />
        </div>

        {/* Transaction List */}
        <TransactionList
          transactions={filteredTransactions}
          onDelete={handleDeleteTransaction}
          onEdit={handleEditTransaction}
        />
      </div>
    </div>
  );
}

export default App;