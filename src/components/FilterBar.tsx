import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, ChevronDown } from 'lucide-react';
import { CATEGORIES } from '../constants';
import type { Category } from '../types';

interface FilterBarProps {
  filterCategory: Category | 'all';
  onFilterChange: (category: Category | 'all') => void;
}

export const FilterBar = ({ filterCategory, onFilterChange }: FilterBarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const allCategories = [
    { value: 'all', label: 'All Categories', icon: Filter },
    ...CATEGORIES.expense,
    ...CATEGORIES.income.filter(
      cat => !CATEGORIES.expense.some(expCat => expCat.value === cat.value)
    ),
  ];

  const selectedCategory = allCategories.find(cat => cat.value === filterCategory);
  const SelectedIcon = selectedCategory?.icon;
  const isActive = filterCategory !== 'all'; // This was missing!

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <Filter className="w-4 h-4 text-blue-500" />
        </div>
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Filter by Category
        </h3>
      </div>

      <div className="relative" ref={dropdownRef}>
        {/* Dropdown Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border transition-colors ${
            isActive
              ? 'border-blue-300 dark:border-blue-700 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
              : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:border-blue-300 dark:hover:border-blue-700'
          }`}
        >
          <span className="flex items-center gap-2 font-medium text-sm">
            {SelectedIcon && <SelectedIcon className="w-4 h-4" />}
            {selectedCategory?.label}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {/* Dropdown Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute z-10 w-full mt-2 py-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg max-h-64 overflow-y-auto custom-scrollbar"
            >
              {allCategories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <button
                    key={category.value}
                    onClick={() => {
                      onFilterChange(category.value as Category | 'all');
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${
                      filterCategory === category.value
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                        : 'text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {IconComponent && <IconComponent className="w-4 h-4" />}
                    <span className="font-medium">{category.label}</span>
                    {filterCategory === category.value && (
                      <span className="ml-auto text-blue-500">✓</span>
                    )}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};