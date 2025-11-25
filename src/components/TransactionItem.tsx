import { motion } from 'framer-motion';
import { Trash2, Edit } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/format';
import { CATEGORIES } from '../constants';
import { fadeIn } from '../utils/animations';
import type { Transaction } from '../types';

interface TransactionItemProps {
  transaction: Transaction;
  onDelete: (id: string) => void;
  onEdit: (transaction: Transaction) => void;
}

export const TransactionItem = ({ transaction, onDelete, onEdit }: TransactionItemProps) => {
  const categories = transaction.type === 'income' ? CATEGORIES.income : CATEGORIES.expense;
  const categoryInfo = categories.find(cat => cat.value === transaction.category);
  const IconComponent = categoryInfo?.icon;

  return (
    <motion.div
      variants={fadeIn}
      layout
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, x: -100 }}
      className="group relative bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700 hover:border-gray-200 dark:hover:border-gray-600 transition-all hover:shadow-md"
    >
      <div className="flex items-center justify-between">
        {/* Left side: Icon, Category, Description */}
        <div className="flex items-center gap-4 flex-1">
          <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-gray-50 dark:bg-gray-700/50 rounded-xl">
            {IconComponent && <IconComponent className="w-5 h-5 text-gray-600 dark:text-gray-400" />}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 dark:text-white truncate">
              {transaction.description}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                {categoryInfo?.label}
              </span>
              <span className="text-xs text-gray-400 dark:text-gray-500">•</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {formatDate(transaction.date)}
              </span>
            </div>
          </div>
        </div>

        {/* Right side: Amount and Actions */}
        <div className="flex items-center gap-3">
          <span
            className={`text-lg font-bold tabular-nums ${
              transaction.type === 'income' ? 'text-green-500' : 'text-red-500'
            }`}
          >
            {transaction.type === 'income' ? '+' : '-'}
            {formatCurrency(transaction.amount)}
          </span>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onEdit(transaction)}
              className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all"
              aria-label="Edit transaction"
            >
              <Edit className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onDelete(transaction.id)}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
              aria-label="Delete transaction"
            >
              <Trash2 className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};