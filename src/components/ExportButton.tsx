// components/ExportButton.tsx
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, FileText, Target, Bell, Package, ChevronDown } from 'lucide-react';
import type { Transaction, Budget, BudgetProgress, BudgetNotification } from '../types';
import {
  exportTransactionsToCSV,
  exportBudgetReportToCSV,
  exportNotificationsToCSV,
  exportCompleteReport,
  exportBackupJSON
} from '../utils/export';

interface ExportButtonProps {
  transactions: Transaction[];
  budgets?: Budget[];
  budgetProgress?: BudgetProgress[];
  notifications?: BudgetNotification[];
  onExport: () => void;
}

export const ExportButton = ({
  transactions,
  budgets = [],
  budgetProgress = [],
  notifications = [],
  onExport
}: ExportButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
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
    onExport();
    setIsOpen(false);
  };

  const exportOptions = [
    {
      id: 'transactions',
      label: 'Transactions',
      description: 'Export transaction history',
      icon: FileText,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      disabled: transactions.length === 0
    },
    {
      id: 'budget',
      label: 'Budget Report',
      description: 'Export budget analysis',
      icon: Target,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      disabled: budgets.length === 0
    },
    {
      id: 'notifications',
      label: 'Notifications',
      description: 'Export notification history',
      icon: Bell,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      disabled: notifications.length === 0
    },
    {
      id: 'complete',
      label: 'Complete Report',
      description: 'Export everything (TXT)',
      icon: Package,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      disabled: transactions.length === 0
    },
    {
      id: 'backup',
      label: 'Backup (JSON)',
      description: 'Full data backup',
      icon: Download,
      color: 'text-gray-500',
      bgColor: 'bg-gray-50 dark:bg-gray-700/50',
      disabled: false
    }
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Export Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors relative"
        title="Export Data"
      >
        <Download className="w-5 h-5 text-gray-600 dark:text-gray-400" />
      </motion.button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="p-3 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <Download className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                  Export Data
                </h3>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Choose what to export
              </p>
            </div>

            {/* Export Options */}
            <div className="py-2">
              {exportOptions.map((option) => {
                const IconComponent = option.icon;
                return (
                  <button
                    key={option.id}
                    onClick={() => handleExport(option.id as any)}
                    disabled={option.disabled}
                    className={`w-full flex items-start gap-3 px-3 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                      option.disabled ? '' : 'cursor-pointer'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${option.bgColor} flex-shrink-0`}>
                      <IconComponent className={`w-4 h-4 ${option.color}`} />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {option.label}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {option.description}
                      </p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-gray-400 -rotate-90 flex-shrink-0 mt-1" />
                  </button>
                );
              })}
            </div>

            {/* Footer Info */}
            <div className="p-3 bg-gray-50 dark:bg-gray-700/30 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                💡 Tip: Use JSON backup to restore all your data later
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};