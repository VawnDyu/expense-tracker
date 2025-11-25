import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { formatCurrency } from '../utils/format';
import { fadeIn } from '../utils/animations';
import type { Balance } from '../types';

interface BalanceCardProps {
  balance: Balance;
}

export const BalanceCard = ({ balance }: BalanceCardProps) => {
  // Calculate savings rate (income - expenses) / income * 100
  const savingsRate = balance.income > 0 ? ((balance.total / balance.income) * 100) : 0;
  const isPositive = balance.total >= 0;

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: {
            staggerChildren: 0.1,
          },
        },
      }}
    >
      {/* Total Balance */}
      <motion.div
        variants={fadeIn}
        whileHover={{ y: -4 }}
        className={`relative overflow-hidden rounded-2xl p-6 text-white group shadow-lg hover:shadow-2xl transition-all ${
          isPositive
            ? 'bg-gradient-to-br from-blue-500 to-blue-600'
            : 'bg-gradient-to-br from-red-500 to-red-600'
        }`}
      >
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-sm font-medium opacity-90">Total Balance</span>
              {savingsRate > 0 && (
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-xs opacity-75">
                    {savingsRate.toFixed(0)}% savings rate
                  </span>
                </div>
              )}
            </div>
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold tracking-tight mb-1">
            {formatCurrency(balance.total)}
          </p>
          <div className="flex items-center gap-2 text-sm opacity-90">
            {isPositive ? (
              <>
                <ArrowUpRight className="w-4 h-4" />
                <span>Positive balance</span>
              </>
            ) : (
              <>
                <ArrowDownRight className="w-4 h-4" />
                <span>In deficit</span>
              </>
            )}
          </div>
        </div>
        {/* Decorative circles */}
        <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-700" />
      </motion.div>

      {/* Income */}
      <motion.div
        variants={fadeIn}
        whileHover={{ y: -4 }}
        className="relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 group hover:border-green-300 dark:hover:border-green-700 hover:shadow-lg transition-all"
      >
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Income</span>
            <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg group-hover:bg-green-100 dark:group-hover:bg-green-900/30 transition-colors">
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
            {formatCurrency(balance.income)}
          </p>
          <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-500">
            <ArrowUpRight className="w-3 h-3" />
            <span className="font-medium">Money in</span>
          </div>
        </div>
        {/* Subtle decorative element */}
        <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-green-50 dark:bg-green-900/10 rounded-full group-hover:scale-110 transition-transform duration-500" />
      </motion.div>

      {/* Expenses */}
      <motion.div
        variants={fadeIn}
        whileHover={{ y: -4 }}
        className="relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 group hover:border-red-300 dark:hover:border-red-700 hover:shadow-lg transition-all"
      >
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Expenses</span>
            <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-lg group-hover:bg-red-100 dark:group-hover:bg-red-900/30 transition-colors">
              <TrendingDown className="w-4 h-4 text-red-500" />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
            {formatCurrency(balance.expense)}
          </p>
          <div className="flex items-center gap-1 text-xs text-red-600 dark:text-red-500">
            <ArrowDownRight className="w-3 h-3" />
            <span className="font-medium">Money out</span>
          </div>
        </div>
        {/* Subtle decorative element */}
        <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-red-50 dark:bg-red-900/10 rounded-full group-hover:scale-110 transition-transform duration-500" />
      </motion.div>
    </motion.div>
  );
};