import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Target, Trash2, ChevronDown, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../constants';
import type { Budget, Category } from '../types';

interface SetBudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
  budgets: Budget[];
  onSaveBudget: (category: Category, limit: number) => void;
  onRemoveBudget: (category: Category) => void;
}

export const SetBudgetModal = ({ isOpen, onClose, budgets, onSaveBudget, onRemoveBudget }: SetBudgetModalProps) => {
  const [selectedCategory, setSelectedCategory] = useState<Category>(CATEGORIES.expense[0].value as Category);
  const [amount, setAmount] = useState('');
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  const categoryDropdownRef = useRef<HTMLDivElement>(null);

  // Close category dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target as Node)) {
        setShowCategoryDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSave = () => {
    if (amount && parseFloat(amount) > 0) {
      onSaveBudget(selectedCategory, parseFloat(amount));
      setAmount('');
      setShowCategoryDropdown(false);
    }
  };

  const expenseCategories = CATEGORIES.expense;
  const selectedCategoryInfo = expenseCategories.find(cat => cat.value === selectedCategory);
  const SelectedIcon = selectedCategoryInfo?.icon;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 w-full max-w-4xl"
            >
              {/* Header */}
              <div className="p-4 flex items-center justify-between border-b border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <Target className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Set Budget
                    </h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Set spending limits by category
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              {/* Two Column Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                {/* Left Side - Form */}
                <div className="p-4 border-r border-gray-100 dark:border-gray-700">
                  <div className="space-y-4" style={{ height: '400px' }}>
                    <div className="flex-1 space-y-4">
                      {/* Category Dropdown */}
                      <div className="relative" ref={categoryDropdownRef}>
                        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          Category
                        </label>
                        <button
                          type="button"
                          onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-green-500 transition-shadow"
                        >
                          <span className="flex items-center gap-1.5">
                            {SelectedIcon && <SelectedIcon className="w-4 h-4" />}
                            <span className="truncate">{selectedCategoryInfo?.label}</span>
                          </span>
                          <ChevronDown className={`w-3 h-3 text-gray-400 transition-transform ${showCategoryDropdown ? 'rotate-180' : ''}`} />
                        </button>

                        {/* Category Dropdown Menu */}
                        <AnimatePresence>
                          {showCategoryDropdown && (
                            <motion.div
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ duration: 0.2 }}
                              className="absolute z-20 w-full mt-1 py-1 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-lg max-h-48 overflow-y-auto custom-scrollbar"
                            >
                              {expenseCategories.map((cat) => {
                                const IconComponent = cat.icon;
                                return (
                                  <button
                                    key={cat.value}
                                    type="button"
                                    onClick={() => {
                                      setSelectedCategory(cat.value as Category);
                                      setShowCategoryDropdown(false);
                                    }}
                                    className={`w-full flex items-center gap-2 px-3 py-2 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${
                                      selectedCategory === cat.value
                                        ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                                        : 'text-gray-700 dark:text-gray-300'
                                    }`}
                                  >
                                    <IconComponent className="w-4 h-4" />
                                    <span>{cat.label}</span>
                                  </button>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Amount Input */}
                      <div>
                        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          Budget Amount
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          placeholder="0.00"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent transition-shadow"
                        />
                      </div>

                      {/* Save Button */}
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSave}
                        disabled={!amount || parseFloat(amount) <= 0}
                        className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm shadow-sm"
                      >
                        <Save className="w-4 h-4" />
                        Save Budget
                      </motion.button>

                      {/* Quick Tips */}
                      <div className="mt-6 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800">
                        <div className="flex items-start gap-2">
                          <Sparkles className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-xs font-medium text-blue-900 dark:text-blue-300 mb-1">
                              Pro Tips
                            </p>
                            <ul className="text-xs text-blue-700 dark:text-blue-400 space-y-1">
                              <li>• Set realistic budgets based on your spending habits</li>
                              <li>• Review and adjust monthly for better control</li>
                              <li>• You'll get alerts at 90% and 100% usage</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Current Budgets */}
                <div className="p-4" style={{ height: '400px' }}>
                  <h3 className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Current Budgets ({budgets.length})
                  </h3>

                  {budgets.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-[calc(100%-2rem)] text-center">
                      <div className="p-3 bg-gray-100 dark:bg-gray-700/50 rounded-full mb-3">
                        <Target className="w-6 h-6 text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                        No budgets set yet
                      </p>
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        Add your first budget to start tracking
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-y-auto h-[calc(100%-2rem)] space-y-2 custom-scrollbar pr-2">
                      {budgets.map((budget) => {
                        const categoryInfo = expenseCategories.find(c => c.value === budget.category);
                        const IconComponent = categoryInfo?.icon;

                        return (
                          <motion.div
                            key={budget.category}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/30 border border-gray-200 dark:border-gray-600 hover:border-green-300 dark:hover:border-green-700 transition-colors"
                          >
                            <div className="flex items-center gap-2 flex-1 min-w-0">
                              {IconComponent && (
                                <IconComponent className="w-4 h-4 text-gray-600 dark:text-gray-400 flex-shrink-0" />
                              )}
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                                  {categoryInfo?.label || budget.category}
                                </p>
                                <p className="text-xs font-semibold text-gray-900 dark:text-white">
                                  ₱{budget.limit.toFixed(2)}
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => onRemoveBudget(budget.category)}
                              className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors flex-shrink-0 ml-2"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </motion.div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};