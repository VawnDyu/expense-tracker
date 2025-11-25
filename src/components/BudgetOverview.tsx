import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Settings, TrendingDown, AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { formatCurrency } from '../utils/format';
import { fadeIn } from '../utils/animations';
import type { BudgetProgress } from '../types';

interface BudgetOverviewProps {
  budgetProgress: BudgetProgress[];
  totalBudget: number;
  totalSpent: number;
  onOpenSettings: () => void;
}

export const BudgetOverview = ({ budgetProgress, totalBudget, totalSpent, onOpenSettings }: BudgetOverviewProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe':
        return 'bg-green-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'danger':
        return 'bg-orange-500';
      case 'exceeded':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'safe':
        return <CheckCircle className="w-3.5 h-3.5" />;
      case 'warning':
        return <AlertTriangle className="w-3.5 h-3.5" />;
      case 'danger':
        return <AlertTriangle className="w-3.5 h-3.5" />;
      case 'exceeded':
        return <AlertCircle className="w-3.5 h-3.5" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'safe':
        return 'On track';
      case 'warning':
        return 'Watch spending';
      case 'danger':
        return 'Near limit';
      case 'exceeded':
        return 'Over budget';
      default:
        return '';
    }
  };

  const totalPercentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;
  const totalRemaining = totalBudget - totalSpent;

  // Count budgets by status for quick overview
  const statusCounts = {
    safe: budgetProgress.filter(b => b.status === 'safe').length,
    warning: budgetProgress.filter(b => b.status === 'warning').length,
    danger: budgetProgress.filter(b => b.status === 'danger').length,
    exceeded: budgetProgress.filter(b => b.status === 'exceeded').length,
  };

  if (budgetProgress.length === 0) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-8 text-center"
      >
        <div className="p-3 bg-gray-100 dark:bg-gray-700/50 rounded-full w-fit mx-auto mb-3">
          <Target className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          No Budget Goals Set
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Set budget limits to track your spending goals
        </p>
        <button
          onClick={onOpenSettings}
          className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors inline-flex items-center gap-2 text-sm"
        >
          <Target className="w-4 h-4" />
          Set Budget Goals
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden"
    >
      {/* Header - Always Visible */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <Target className="w-4 h-4 text-green-500" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
                Budget Goals
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                This month's spending overview
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenSettings}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="Budget Settings"
            >
              <Settings className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {/* Total Spent Card */}
          <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700/30 border border-gray-200 dark:border-gray-600">
            <div className="flex items-center gap-2 mb-1">
              <TrendingDown className="w-3.5 h-3.5 text-gray-500 dark:text-gray-400" />
              <span className="text-xs text-gray-600 dark:text-gray-400">Total Spent</span>
            </div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {formatCurrency(totalSpent)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              of {formatCurrency(totalBudget)}
            </p>
          </div>

          {/* Remaining Card */}
          <div className={`p-3 rounded-lg border ${
            totalRemaining < 0
              ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
              : 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
          }`}>
            <div className="flex items-center gap-2 mb-1">
              {totalRemaining < 0 ? (
                <AlertCircle className="w-3.5 h-3.5 text-red-500" />
              ) : (
                <CheckCircle className="w-3.5 h-3.5 text-green-500" />
              )}
              <span className={`text-xs ${
                totalRemaining < 0 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'
              }`}>
                {totalRemaining < 0 ? 'Over Budget' : 'Remaining'}
              </span>
            </div>
            <p className={`text-lg font-bold ${
              totalRemaining < 0 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'
            }`}>
              {formatCurrency(Math.abs(totalRemaining))}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {totalPercentage.toFixed(0)}% used
            </p>
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div>
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all ${
                totalPercentage >= 100 ? 'bg-red-500' :
                totalPercentage >= 90 ? 'bg-orange-500' :
                totalPercentage >= 75 ? 'bg-yellow-500' :
                'bg-green-500'
              }`}
              style={{ width: `${Math.min(totalPercentage, 100)}%` }}
            />
          </div>
        </div>

        {/* Status Summary Pills */}
        <div className="flex flex-wrap gap-2 mt-4">
          {statusCounts.safe > 0 && (
            <div className="px-2 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium flex items-center gap-1">
              <CheckCircle className="w-3 h-3" />
              {statusCounts.safe} On track
            </div>
          )}
          {statusCounts.warning > 0 && (
            <div className="px-2 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 text-xs font-medium flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              {statusCounts.warning} Warning
            </div>
          )}
          {statusCounts.danger > 0 && (
            <div className="px-2 py-1 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs font-medium flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              {statusCounts.danger} Near limit
            </div>
          )}
          {statusCounts.exceeded > 0 && (
            <div className="px-2 py-1 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-medium flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {statusCounts.exceeded} Exceeded
            </div>
          )}
        </div>

        {/* View Details Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full mt-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
        >
          {isExpanded ? 'Hide Details' : `View ${budgetProgress.length} Budget${budgetProgress.length !== 1 ? 's' : ''}`}
        </button>
      </div>

      {/* Expanded Budget List - Scrollable */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-gray-100 dark:border-gray-700"
          >
            <div className="max-h-96 overflow-y-auto custom-scrollbar">
              <div className="p-4 space-y-3">
                {budgetProgress.map((progress) => {
                  const category = CATEGORIES.expense.find(c => c.value === progress.category);
                  const IconComponent = category?.icon;

                  return (
                    <motion.div
                      key={progress.category}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700/30 border border-gray-200 dark:border-gray-600 hover:border-green-300 dark:hover:border-green-700 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {IconComponent && <IconComponent className="w-4 h-4 text-gray-600 dark:text-gray-400" />}
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {category?.label}
                          </span>
                        </div>
                        <div className={`flex items-center gap-1 text-xs font-medium ${
                          progress.status === 'exceeded' ? 'text-red-500' :
                          progress.status === 'danger' ? 'text-orange-500' :
                          progress.status === 'warning' ? 'text-yellow-600 dark:text-yellow-500' :
                          'text-green-500'
                        }`}>
                          {getStatusIcon(progress.status)}
                          <span>{getStatusText(progress.status)}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 mb-2">
                        <span>{formatCurrency(progress.spent)} / {formatCurrency(progress.limit)}</span>
                        <span className="font-medium">{progress.percentage.toFixed(0)}%</span>
                      </div>

                      {/* Progress Bar */}
                      <div className="h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all ${getStatusColor(progress.status)}`}
                          style={{ width: `${Math.min(progress.percentage, 100)}%` }}
                        />
                      </div>

                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5">
                        {progress.remaining >= 0 ? (
                          <span className="text-green-600 dark:text-green-500 font-medium">
                            {formatCurrency(progress.remaining)} left
                          </span>
                        ) : (
                          <span className="text-red-500 font-medium">
                            {formatCurrency(Math.abs(progress.remaining))} over!
                          </span>
                        )}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};