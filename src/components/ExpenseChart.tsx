import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingDown, PieChart as PieChartIcon } from 'lucide-react';
import { formatCurrency } from '../utils/format';
import { getCategoryData } from '../utils/chartData';
import { fadeIn } from '../utils/animations';
import type { Transaction } from '../types';

interface ExpenseChartProps {
  transactions: Transaction[];
}

const COLORS = ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#10b981', '#14b8a6'];

export const ExpenseChart = ({ transactions }: ExpenseChartProps) => {
  const [showChart, setShowChart] = useState(false);
  const categoryData = getCategoryData(transactions);

    if (categoryData.length === 0) {
      return (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700"
        >
          {/* Header */}
          <div className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <TrendingDown className="w-4 h-4 text-red-500" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
                  Expense Breakdown
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Visualize your spending
                </p>
              </div>
            </div>
          </div>

          {/* Empty State */}
          <div className="flex items-center justify-center" style={{ minHeight: '360px' }}>
            <div className="text-center">
              <TrendingDown className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                No expense data yet
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                Add some expenses to see the breakdown
              </p>
            </div>
          </div>
        </motion.div>
      );
    }

  // Convert to format Recharts expects
  const chartData = categoryData.map(item => ({
    ...item,
    name: item.category,
  }));

  const totalAmount = categoryData.reduce((sum, item) => sum + item.amount, 0);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700"
    >
      {/* Header - Always Visible */}
      <div className="p-4 border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <TrendingDown className="w-4 h-4 text-red-500" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
                Expense Breakdown
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {categoryData.length} categories • {formatCurrency(totalAmount)}
              </p>
            </div>
          </div>

          {/* Toggle View Button */}
          <button
            onClick={() => setShowChart(!showChart)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-xs font-medium text-gray-700 dark:text-gray-300"
          >
            {showChart ? (
              <>
                <TrendingDown className="w-3.5 h-3.5" />
                Show List
              </>
            ) : (
              <>
                <PieChartIcon className="w-3.5 h-3.5" />
                Show Chart
              </>
            )}
          </button>
        </div>
      </div>

      {/* Content Area */}
      <AnimatePresence mode="wait">
        {showChart ? (
          /* Chart View */
          <motion.div
            key="chart"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="p-6"
            style={{ minHeight: '360px' }} // Added fixed height
          >
            <div className="w-full h-full flex items-center justify-center">
              <div style={{ width: '100%', height: '280px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(props: any) => {
                        const percent = props.percent || 0;
                        return `${(percent * 100).toFixed(0)}%`;
                      }}
                      outerRadius={90}
                      fill="#8884d8"
                      dataKey="amount"
                    >
                      {chartData.map((_item, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      cursor={false}
                      wrapperStyle={{ outline: 'none' }}
                      content={({ active, payload }) => {
                        if (!active || !payload || !payload.length) return null;

                        const data = payload[0].payload;
                        return (
                          <div className="bg-white dark:bg-gray-800 p-3 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 pointer-events-none">
                            <p className="font-semibold text-gray-900 dark:text-white text-sm">
                              {data.icon && <data.icon className="w-4 h-4 inline mr-1" />}
                              {data.category}
                            </p>
                            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                              {formatCurrency(data.amount)} ({data.percentage.toFixed(1)}%)
                            </p>
                          </div>
                        );
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        ) : (
          /* List View */
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="p-4"
            style={{ minHeight: '360px' }} // Added fixed height
          >
            <div className="space-y-2 max-h-80 overflow-y-auto custom-scrollbar">
              {categoryData.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={item.category}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/30 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      {IconComponent && <IconComponent className="w-5 h-5 text-gray-600 dark:text-gray-400" />}
                      <span className="font-medium text-gray-900 dark:text-white text-sm">
                        {item.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="px-2.5 py-1 bg-gray-200 dark:bg-gray-600 rounded-md">
                        <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                          {item.percentage.toFixed(1)}%
                        </span>
                      </div>
                      <span className="font-bold text-gray-900 dark:text-white text-sm min-w-[90px] text-right">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};