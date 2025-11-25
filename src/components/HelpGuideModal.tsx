import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ReactElement } from 'react';
import {
  X,
  HelpCircle,
  Plus,
  Target,
  TrendingUp,
  Bell,
  Download,
  Upload,
  Wallet,
  Search,
  Calendar,
  ChevronRight,
  BookOpen,
  Lightbulb,
  Settings
} from 'lucide-react';

interface HelpGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpGuideModal = ({ isOpen, onClose }: HelpGuideModalProps) => {
  type SectionId = 'getting-started' | 'transactions' | 'budgets' | 'notifications' | 'tips';
  const [activeSection, setActiveSection] = useState<SectionId>('getting-started');

  const sections: Array<{
    id: SectionId;
    title: string;
    icon: any;
    color: string;
    bgColor: string;
  }> = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: BookOpen,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'transactions',
      title: 'Managing Transactions',
      icon: Wallet,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'budgets',
      title: 'Setting Budgets',
      icon: Target,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'notifications',
      title: 'Notifications',
      icon: Bell,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 'tips',
      title: 'Tips & Tricks',
      icon: Lightbulb,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    }
  ];

  const content: Record<SectionId, ReactElement> = {
    'getting-started': (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Welcome to Expense Tracker! 👋
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Let's help you get started with managing your finances efficiently.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-sm">
              1
            </div>
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-1">Add Your First Transaction</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Click the "Add Transaction" card, choose between Income or Expense, enter the amount, select a category, and add a description.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-sm">
              2
            </div>
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-1">Set Budget Goals</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                In the Budget Overview section, click the settings icon to set spending limits for each category.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-sm">
              3
            </div>
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-1">Track Your Progress</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                View your balance cards, budget progress, and expense charts to understand your spending patterns.
              </p>
            </div>
          </div>
        </div>

        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-xs text-blue-700 dark:text-blue-400">
            💡 <strong>Pro Tip:</strong> All your data is stored locally in your browser, so it's private and secure!
          </p>
        </div>
      </div>
    ),

    'transactions': (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Managing Transactions
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Learn how to add, edit, and organize your financial transactions.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Plus className="w-4 h-4 text-green-500" />
              <h4 className="font-medium text-gray-900 dark:text-white">Adding Transactions</h4>
            </div>
            <ul className="space-y-2 ml-6 text-sm text-gray-600 dark:text-gray-400">
              <li>• Click "Add Transaction" to expand the form</li>
              <li>• Choose between <strong>Expense</strong> or <strong>Income</strong></li>
              <li>• Enter the amount and select a category</li>
              <li>• Add a description for reference</li>
              <li>• Set the date (defaults to today)</li>
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Search className="w-4 h-4 text-blue-500" />
              <h4 className="font-medium text-gray-900 dark:text-white">Searching & Filtering</h4>
            </div>
            <ul className="space-y-2 ml-6 text-sm text-gray-600 dark:text-gray-400">
              <li>• <strong>Search:</strong> Find transactions by description</li>
              <li>• <strong>Date Range:</strong> Filter by start and end dates</li>
              <li>• <strong>Category Filter:</strong> View specific categories only</li>
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Settings className="w-4 h-4 text-gray-500" />
              <h4 className="font-medium text-gray-900 dark:text-white">Editing & Deleting</h4>
            </div>
            <ul className="space-y-2 ml-6 text-sm text-gray-600 dark:text-gray-400">
              <li>• Click the <strong>edit icon</strong> to modify a transaction</li>
              <li>• Click the <strong>trash icon</strong> to delete</li>
              <li>• Changes are saved automatically</li>
            </ul>
          </div>
        </div>

        <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
          <p className="text-xs text-green-700 dark:text-green-400">
            ✨ <strong>Quick Tip:</strong> Be consistent with descriptions to easily find transactions later!
          </p>
        </div>
      </div>
    ),

    'budgets': (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Setting & Managing Budgets
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Control your spending with smart budget limits.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-purple-500" />
              <h4 className="font-medium text-gray-900 dark:text-white">Creating Budgets</h4>
            </div>
            <ul className="space-y-2 ml-6 text-sm text-gray-600 dark:text-gray-400">
              <li>• Click the <strong>settings icon</strong> in Budget Overview</li>
              <li>• Select a category (e.g., Food, Transport)</li>
              <li>• Enter your monthly budget limit</li>
              <li>• Click "Save Budget"</li>
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <h4 className="font-medium text-gray-900 dark:text-white">Budget Status Indicators</h4>
            </div>
            <div className="ml-6 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-gray-600 dark:text-gray-400"><strong>Green (Safe):</strong> Under 75% of budget</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <span className="text-gray-600 dark:text-gray-400"><strong>Yellow (Warning):</strong> 75-90% used</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <span className="text-gray-600 dark:text-gray-400"><strong>Orange (Danger):</strong> 90-100% used</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-gray-600 dark:text-gray-400"><strong>Red (Exceeded):</strong> Over budget</span>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-blue-500" />
              <h4 className="font-medium text-gray-900 dark:text-white">Budget Reset</h4>
            </div>
            <p className="ml-6 text-sm text-gray-600 dark:text-gray-400">
              Budgets track your monthly spending. Progress resets automatically at the start of each month.
            </p>
          </div>
        </div>

        <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
          <p className="text-xs text-purple-700 dark:text-purple-400">
            🎯 <strong>Best Practice:</strong> Set realistic budgets based on your actual spending patterns!
          </p>
        </div>
      </div>
    ),

    'notifications': (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Budget Notifications
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Stay informed about your spending with smart alerts.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Bell className="w-4 h-4 text-orange-500" />
              <h4 className="font-medium text-gray-900 dark:text-white">How Notifications Work</h4>
            </div>
            <p className="ml-6 text-sm text-gray-600 dark:text-gray-400 mb-2">
              You'll receive alerts when your spending reaches certain thresholds:
            </p>
            <ul className="space-y-2 ml-6 text-sm text-gray-600 dark:text-gray-400">
              <li>• <strong>75% Alert:</strong> Early warning to watch your spending</li>
              <li>• <strong>90% Alert:</strong> You're near your budget limit</li>
              <li>• <strong>100%+ Alert:</strong> You've exceeded your budget</li>
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="w-4 h-4 text-blue-500" />
              <h4 className="font-medium text-gray-900 dark:text-white">Managing Notifications</h4>
            </div>
            <ul className="space-y-2 ml-6 text-sm text-gray-600 dark:text-gray-400">
              <li>• Click the <strong>bell icon</strong> to view all notifications</li>
              <li>• Mark individual notifications as read</li>
              <li>• Use "Mark all read" for bulk actions</li>
              <li>• Delete notifications you no longer need</li>
              <li>• Notifications include a sound alert</li>
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Settings className="w-4 h-4 text-gray-500" />
              <h4 className="font-medium text-gray-900 dark:text-white">Smart Features</h4>
            </div>
            <ul className="space-y-2 ml-6 text-sm text-gray-600 dark:text-gray-400">
              <li>• Each alert shows <strong>once per day</strong> to avoid spam</li>
              <li>• Alerts automatically reset when spending drops below 75%</li>
              <li>• Notification history is saved for your reference</li>
            </ul>
          </div>
        </div>

        <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
          <p className="text-xs text-orange-700 dark:text-orange-400">
            🔔 <strong>Did you know?</strong> Notifications persist across sessions, so you won't miss important alerts!
          </p>
        </div>
      </div>
    ),

    'tips': (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Tips & Best Practices
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Get the most out of your Expense Tracker.
          </p>
        </div>

        <div className="space-y-4">
          <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <h4 className="font-medium text-blue-900 dark:text-blue-300 mb-2 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              Daily Habits
            </h4>
            <ul className="space-y-1 text-sm text-blue-700 dark:text-blue-400">
              <li>• Record transactions immediately to avoid forgetting</li>
              <li>• Review your balance cards each morning</li>
              <li>• Check budget progress weekly</li>
            </ul>
          </div>

          <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <h4 className="font-medium text-green-900 dark:text-green-300 mb-2 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Data Management
            </h4>
            <ul className="space-y-1 text-sm text-green-700 dark:text-green-400">
              <li>• Export backups regularly (Settings → Export → Full Backup)</li>
              <li>• Use CSV exports for spreadsheet analysis</li>
              <li>• Keep transaction descriptions consistent</li>
            </ul>
          </div>

          <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
            <h4 className="font-medium text-purple-900 dark:text-purple-300 mb-2 flex items-center gap-2">
              <Target className="w-4 h-4" />
              Budget Strategy
            </h4>
            <ul className="space-y-1 text-sm text-purple-700 dark:text-purple-400">
              <li>• Start with conservative budgets and adjust monthly</li>
              <li>• Prioritize essential categories (Bills, Food, Transport)</li>
              <li>• Leave buffer room for unexpected expenses</li>
            </ul>
          </div>

          <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
            <h4 className="font-medium text-yellow-900 dark:text-yellow-300 mb-3 flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Keyboard Shortcuts
            </h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-yellow-700 dark:text-yellow-400">Close modals</span>
                <kbd className="px-2 py-1 bg-white dark:bg-gray-800 rounded text-xs border border-yellow-300 dark:border-yellow-700 dark:text-gray-300 font-semibold">Esc</kbd>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-yellow-700 dark:text-yellow-400">Add transaction</span>
                <div className="flex gap-1">
                  <kbd className="px-2 py-1 bg-white dark:bg-gray-800 rounded text-xs border border-yellow-300 dark:border-yellow-700 dark:text-gray-300 font-semibold">Ctrl</kbd>
                  <span className="text-yellow-700 dark:text-yellow-400">+</span>
                  <kbd className="px-2 py-1 bg-white dark:bg-gray-800 rounded text-xs border border-yellow-300 dark:border-yellow-700 dark:text-gray-300 font-semibold">E</kbd>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-yellow-700 dark:text-yellow-400">Search</span>
                <div className="flex gap-1">
                  <kbd className="px-2 py-1 bg-white dark:bg-gray-800 rounded text-xs border border-yellow-300 dark:border-yellow-700 dark:text-gray-300 font-semibold">Ctrl</kbd>
                  <span className="text-yellow-700 dark:text-yellow-400">+</span>
                  <kbd className="px-2 py-1 bg-white dark:bg-gray-800 rounded text-xs border border-yellow-300 dark:border-yellow-700 dark:text-gray-300 font-semibold">K</kbd>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-yellow-700 dark:text-yellow-400">Budget settings</span>
                <div className="flex gap-1">
                  <kbd className="px-2 py-1 bg-white dark:bg-gray-800 rounded text-xs border border-yellow-300 dark:border-yellow-700 dark:text-gray-300 font-semibold">Ctrl</kbd>
                  <span className="text-yellow-700 dark:text-yellow-400">+</span>
                  <kbd className="px-2 py-1 bg-white dark:bg-gray-800 rounded text-xs border border-yellow-300 dark:border-yellow-700 dark:text-gray-300 font-semibold">B</kbd>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-yellow-700 dark:text-yellow-400">Help</span>
                <div className="flex gap-1">
                  <kbd className="px-2 py-1 bg-white dark:bg-gray-800 rounded text-xs border border-yellow-300 dark:border-yellow-700 dark:text-gray-300 font-semibold">Ctrl</kbd>
                  <span className="text-yellow-700 dark:text-yellow-400">+</span>
                  <kbd className="px-2 py-1 bg-white dark:bg-gray-800 rounded text-xs border border-yellow-300 dark:border-yellow-700 dark:text-gray-300 font-semibold">/</kbd>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-yellow-700 dark:text-yellow-400">Toggle dark/light mode</span>
                <div className="flex gap-1">
                  <kbd className="px-2 py-1 bg-white dark:bg-gray-800 rounded text-xs border border-yellow-300 dark:border-yellow-700 dark:text-gray-300 font-semibold">Ctrl</kbd>
                  <span className="text-yellow-700 dark:text-yellow-400">+</span>
                  <kbd className="px-2 py-1 bg-white dark:bg-gray-800 rounded text-xs border border-yellow-300 dark:border-yellow-700 dark:text-gray-300 font-semibold">D</kbd>
                </div>
              </div>
            </div>
            <p className="text-xs text-yellow-600 dark:text-yellow-500 mt-3 italic">
              💡 On Mac, use ⌘ (Cmd) instead of Ctrl
            </p>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-sm text-gray-700 dark:text-gray-300 text-center">
            <strong>🎉 Pro User Tip:</strong> Combine filters to find specific transactions quickly. Use date range + category + search for powerful insights!
          </p>
        </div>
      </div>
    )
  };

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
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 w-full max-w-5xl max-h-[90vh] overflow-hidden"
            >
              {/* Header */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <HelpCircle className="w-6 h-6 text-blue-500" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                        Help & Guide
                      </h2>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Everything you need to know about Expense Tracker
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
              </div>

              {/* Content */}
              <div className="flex h-[calc(90vh-120px)]">
                {/* Sidebar */}
                <div className="w-64 border-r border-gray-200 dark:border-gray-700 p-4 overflow-y-auto custom-scrollbar">
                  <div className="space-y-1">
                    {sections.map((section) => {
                      const IconComponent = section.icon;
                      return (
                        <button
                          key={section.id}
                          onClick={() => setActiveSection(section.id)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left ${
                            activeSection === section.id
                              ? `${section.bgColor} ${section.color}`
                              : 'hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-300'
                          }`}
                        >
                          <IconComponent className="w-5 h-5 flex-shrink-0" />
                          <span className="text-sm font-medium flex-1">{section.title}</span>
                          {activeSection === section.id && (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSection}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                    >
                      {content[activeSection]}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};