import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Settings,
  Download,
  Upload,
  Trash2,
  Moon,
  Sun,
  FileText,
  Target,
  Bell,
  Package,
  X,
  AlertTriangle,
  HelpCircle
} from 'lucide-react';
import type { Transaction, Budget, BudgetProgress, BudgetNotification } from '../types';
import {
  exportTransactionsToCSV,
  exportBudgetReportToCSV,
  exportNotificationsToCSV,
  exportCompleteReport,
  exportBackupJSON
} from '../utils/export';

interface SettingsMenuProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onReset: () => void;
  onImport: (data: any) => void;
  onOpenHelp: () => void;
  transactions: Transaction[];
  budgets?: Budget[];
  budgetProgress?: BudgetProgress[];
  notifications?: BudgetNotification[];
}

export const SettingsMenu = ({
  isDark,
  onToggleTheme,
  onReset,
  onImport,
  onOpenHelp,
  transactions,
  budgets = [],
  budgetProgress = [],
  notifications = []
}: SettingsMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setShowResetConfirm(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleExport = (type: 'transactions' | 'budget' | 'notifications' | 'complete' | 'backup') => {
    switch (type) {
      case 'transactions':
        exportTransactionsToCSV(transactions);
        break;
      case 'budget':
        exportBudgetReportToCSV(budgets, budgetProgress);
        break;
      case 'notifications':
        exportNotificationsToCSV(notifications);
        break;
      case 'complete':
        exportCompleteReport(transactions, budgets, budgetProgress, notifications);
        break;
      case 'backup':
        exportBackupJSON();
        break;
    }
    setIsOpen(false);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const data = JSON.parse(text);

      // Validate backup format
      if (!data.version || !data.data) {
        throw new Error('Invalid backup file format');
      }

      // Confirm import
      const confirmed = window.confirm(
        `Import backup from ${new Date(data.exportDate).toLocaleDateString()}?\n\n` +
        `This will replace all current data:\n` +
        `• ${data.data.transactions?.length || 0} transactions\n` +
        `• ${Object.keys(data.data.budgets || {}).length} budgets\n` +
        `• ${data.data.notifications?.length || 0} notifications\n\n` +
        `Current data will be lost. Continue?`
      );

      if (confirmed) {
        onImport(data.data);
        setIsOpen(false);
      }
    } catch (error) {
      alert('Failed to import backup. Please check the file format.');
      console.error('Import error:', error);
    }

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleResetClick = () => {
    setShowResetConfirm(true);
  };

  const handleResetConfirm = () => {
    onReset();
    setShowResetConfirm(false);
    setIsOpen(false);
  };

  const exportOptions = [
    {
      id: 'transactions',
      label: 'Transactions (CSV)',
      description: 'All income & expenses with details',
      icon: FileText,
      color: 'text-blue-500',
      disabled: transactions.length === 0
    },
    {
      id: 'budget',
      label: 'Budget Report (CSV)',
      description: 'Budget usage and status by category',
      icon: Target,
      color: 'text-green-500',
      disabled: budgets.length === 0
    },
    {
      id: 'notifications',
      label: 'Notifications (CSV)',
      description: 'Budget alert history',
      icon: Bell,
      color: 'text-orange-500',
      disabled: notifications.length === 0
    },
    {
      id: 'complete',
      label: 'Complete Report (TXT)',
      description: 'Full summary with all data',
      icon: Package,
      color: 'text-purple-500',
      disabled: transactions.length === 0
    },
    {
      id: 'backup',
      label: 'Full Backup (JSON)',
      description: 'Complete backup for restoring later',
      icon: Download,
      color: 'text-gray-600 dark:text-gray-400',
      disabled: false
    }
  ];

  return (
    <>
      <div className="relative" ref={dropdownRef}>
        {/* Settings Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          title="Settings"
        >
          <Settings className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </motion.button>

        {/* Dropdown Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50 overflow-hidden"
            >
              {/* Header */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Settings className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                      Settings
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
                  >
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </div>

              <div className="max-h-[32rem] overflow-y-auto custom-scrollbar">
                {/* Help Section */}
                <div className="p-3 border-b border-gray-100 dark:border-gray-700">
                  <button
                    onClick={() => {
                      onOpenHelp();
                      setIsOpen(false);
                    }}
                    className="w-full flex items-start gap-3 px-3 py-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors text-left"
                  >
                    <HelpCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
                        Help & Guide
                      </p>
                      <p className="text-xs text-blue-600 dark:text-blue-500 mt-0.5">
                        Learn how to use Expense Tracker
                      </p>
                    </div>
                  </button>
                </div>

                {/* Theme Toggle */}
                <div className="p-3 border-b border-gray-100 dark:border-gray-700">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 px-1">
                    APPEARANCE
                  </p>
                  <button
                    onClick={onToggleTheme}
                    className="w-full flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {isDark ? (
                        <Moon className="w-5 h-5 text-blue-500" />
                      ) : (
                        <Sun className="w-5 h-5 text-yellow-500" />
                      )}
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {isDark ? 'Dark Mode' : 'Light Mode'}
                      </span>
                    </div>
                    <div className={`w-11 h-6 rounded-full transition-colors ${
                      isDark ? 'bg-blue-500' : 'bg-gray-300'
                    } relative`}>
                      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                        isDark ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </div>
                  </button>
                </div>

                {/* Export Section */}
                <div className="p-3 border-b border-gray-100 dark:border-gray-700">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 px-1">
                    EXPORT DATA
                  </p>
                  <div className="space-y-1">
                    {exportOptions.map((option) => {
                      const IconComponent = option.icon;
                      return (
                        <button
                          key={option.id}
                          onClick={() => handleExport(option.id as any)}
                          disabled={option.disabled}
                          className="w-full flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-left"
                        >
                          <IconComponent className={`w-4 h-4 ${option.color} mt-0.5 flex-shrink-0`} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              {option.label}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                              {option.description}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Import Section */}
                <div className="p-3 border-b border-gray-100 dark:border-gray-700">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 px-1">
                    IMPORT DATA
                  </p>
                  <button
                    onClick={handleImportClick}
                    className="w-full flex items-start gap-3 px-3 py-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors text-left"
                  >
                    <Upload className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
                        Import Backup
                      </p>
                      <p className="text-xs text-blue-600 dark:text-blue-500 mt-0.5">
                        Restore all data from JSON backup file
                      </p>
                    </div>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>

                {/* Reset Section */}
                <div className="p-3">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 px-1">
                    DANGER ZONE
                  </p>
                  {!showResetConfirm ? (
                    <button
                      onClick={handleResetClick}
                      className="w-full flex items-start gap-3 px-3 py-2.5 rounded-lg bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors text-left"
                    >
                      <Trash2 className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-red-700 dark:text-red-400">
                          Reset All Data
                        </p>
                        <p className="text-xs text-red-600 dark:text-red-500 mt-0.5">
                          Permanently delete all transactions, budgets & notifications
                        </p>
                      </div>
                    </button>
                  ) : (
                    <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                      <div className="flex items-start gap-2 mb-3">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-red-700 dark:text-red-400">
                            Are you sure?
                          </p>
                          <p className="text-xs text-red-600 dark:text-red-500 mt-1">
                            This will permanently delete all transactions, budgets, and notifications. This action cannot be undone.
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={handleResetConfirm}
                          className="flex-1 px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg transition-colors"
                        >
                          Yes, Delete All
                        </button>
                        <button
                          onClick={() => setShowResetConfirm(false)}
                          className="flex-1 px-3 py-1.5 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};