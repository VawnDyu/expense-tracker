import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ChevronDown, TrendingDown, TrendingUp } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { fadeIn } from '../utils/animations';
import type { TransactionType, Category } from '../types';

interface TransactionFormProps {
  onAddTransaction: (transaction: {
    type: TransactionType;
    amount: number;
    category: Category;
    description: string;
    date: string;
  }) => void;
  onError?: (message: string) => void; // Add this
}

export const TransactionForm = ({ onAddTransaction, onError }: TransactionFormProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('food');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!amount || parseFloat(amount) <= 0) {
      if (onError) {
        onError('Please enter a valid amount');
      }
      return;
    }

    onAddTransaction({
      type,
      amount: parseFloat(amount),
      category,
      description,
      date,
    });

    // Reset form
    setAmount('');
    setDescription('');
    setDate(new Date().toISOString().split('T')[0]);
    setIsOpen(false);
  };

  const categories = type === 'income' ? CATEGORIES.income : CATEGORIES.expense;
  const selectedCategory = categories.find(cat => cat.value === category);
  const SelectedIcon = selectedCategory?.icon;

  return (
    <motion.div
      data-transaction-form
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700"
    >
      {/* Header - Always Visible */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/30 rounded-t-2xl transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <Plus className="w-4 h-4 text-green-500" />
          </div>
          <div className="text-left">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
              Add Transaction
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Track your income and expenses
            </p>
          </div>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Content Area - Fixed Height Container */}
      <div className="relative" style={{ minHeight: '360px' }}>
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* Empty State When Collapsed */
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="text-center">
                <Plus className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Click to add transaction
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                  Track your income and expenses
                </p>
              </div>
            </motion.div>
          ) : (
            /* Form - Expanded */
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0"
            >
              <form onSubmit={handleSubmit} className="p-4 pt-0 space-y-4 h-full flex flex-col">
                <div className="flex-1 space-y-4">
                  {/* Type Selection */}
                  <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-700/50 rounded-xl">
                    <button
                      type="button"
                      onClick={() => {
                        setType('expense');
                        setCategory('food');
                      }}
                      className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1.5 ${
                        type === 'expense'
                          ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      <TrendingDown className="w-4 h-4" />
                      Expense
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setType('income');
                        setCategory('salary');
                      }}
                      className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1.5 ${
                        type === 'income'
                          ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      <TrendingUp className="w-4 h-4" />
                      Income
                    </button>
                  </div>

                  {/* Amount & Category in One Row */}
                  <div className="grid grid-cols-2 gap-3">
                    {/* Amount */}
                    <div>
                      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Amount
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent transition-shadow"
                        required
                      />
                    </div>

                    {/* Category - Custom Dropdown */}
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
                          <span className="truncate">{selectedCategory?.label}</span>
                        </span>
                        <ChevronDown className={`w-3 h-3 text-gray-400 transition-transform ${showCategoryDropdown ? 'rotate-180' : ''}`} />
                      </button>

                      {/* Category Dropdown */}
                      <AnimatePresence>
                        {showCategoryDropdown && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="absolute z-20 w-full mt-1 py-1 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-lg max-h-48 overflow-y-auto custom-scrollbar"
                          >
                            {categories.map((cat) => {
                              const IconComponent = cat.icon;
                              return (
                                <button
                                  key={cat.value}
                                  type="button"
                                  onClick={() => {
                                    setCategory(cat.value as Category);
                                    setShowCategoryDropdown(false);
                                  }}
                                  className={`w-full flex items-center gap-2 px-3 py-2 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${
                                    category === cat.value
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
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Description
                    </label>
                    <input
                      type="text"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="e.g., Lunch at cafe"
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent transition-shadow"
                      required
                    />
                  </div>

                  {/* Date */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent transition-shadow"
                      required
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add Transaction
                </motion.button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};