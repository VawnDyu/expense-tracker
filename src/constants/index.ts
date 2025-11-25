import {
  Briefcase,
  Laptop,
  Wallet,
  UtensilsCrossed,
  Car,
  Film,
  Smartphone,
  ShoppingBag,
  HeartPulse,
  Package
} from 'lucide-react';

export const CATEGORIES = {
  income: [
    { value: 'salary', label: 'Salary', icon: Briefcase },
    { value: 'freelance', label: 'Freelance', icon: Laptop },
    { value: 'other', label: 'Other Income', icon: Wallet },
  ],
  expense: [
    { value: 'food', label: 'Food & Dining', icon: UtensilsCrossed },
    { value: 'transport', label: 'Transport', icon: Car },
    { value: 'entertainment', label: 'Entertainment', icon: Film },
    { value: 'bills', label: 'Bills & Utilities', icon: Smartphone },
    { value: 'shopping', label: 'Shopping', icon: ShoppingBag },
    { value: 'health', label: 'Health', icon: HeartPulse },
    { value: 'other', label: 'Other', icon: Package },
  ],
} as const;

export const COLORS = {
  income: '#10b981',  // green
  expense: '#ef4444', // red
} as const;