# 💰 Expense Tracker

A modern, feature-rich expense tracking application built with React, TypeScript, and Tailwind CSS. Track your income and expenses, set budgets, receive notifications, and gain insights into your spending habits with beautiful data visualizations.

![Expense Tracker](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18+-61DAFB.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 🚀 Demo
[Live Demo](https://vawndyu.github.io/expense-tracker)

## ✨ Features

### 💳 Transaction Management
- **Add Transactions**: Easily add income and expenses with categories, descriptions, and dates
- **Edit Transactions**: Modify existing transactions with a smooth modal interface
- **Delete Transactions**: Remove unwanted transactions with a single click
- **Search & Filter**: Find transactions quickly using search, date range, and category filters
- **Real-time Balance**: View your current balance calculated from all transactions

### 📊 Budget Management
- **Set Category Budgets**: Define spending limits for different expense categories
- **Budget Progress**: Visual progress bars showing how much of each budget has been used
- **Total Budget Overview**: See your overall budget vs. actual spending
- **Budget Alerts**: Get notified when you reach 75%, 90%, or exceed your budget

### 🔔 Smart Notifications
- **Budget Warnings**: Automatic notifications at 75% and 90% of budget usage
- **Overspending Alerts**: Get notified when you exceed your budget
- **Notification Center**: Bell icon showing unread notification count
- **Mark as Read**: Individual or bulk read status management
- **Clear Notifications**: Delete individual or all notifications

### 📈 Data Visualization
- **Expense Chart**: Beautiful donut chart showing expense breakdown by category
- **Category Icons**: Visual category representation with Lucide icons
- **Progress Indicators**: Color-coded progress bars (green → yellow → red)

### 🎨 User Experience
- **Dark Mode**: Toggle between light and dark themes
- **Keyboard Shortcuts**:
  - `Ctrl/Cmd + E` - Jump to transaction form
  - `Ctrl/Cmd + K` - Focus search
  - `Ctrl/Cmd + B` - Open budget settings
  - `Ctrl/Cmd + /` - Open help guide
  - `Ctrl/Cmd + D` - Toggle dark mode
  - `Esc` - Close modals
- **Smooth Animations**: Framer Motion powered transitions
- **Responsive Design**: Optimized for tablet and desktop devices
- **Toast Notifications**: Real-time feedback for all actions

### 💾 Data Management
- **Auto-save**: All data automatically saved to localStorage
- **Export Data**: Download your data as a JSON backup file
- **Import Data**: Restore data from backup files
- **Reset All**: Clear all data and start fresh
- **CSV Import**: Import transactions from CSV files (bonus feature)

### 📱 Categories

**Income Categories:**
- 💰 Salary
- 💼 Freelance
- 💸 Other Income

**Expense Categories:**
- 🍔 Food & Dining
- 🚗 Transport
- 🎮 Entertainment
- 🏠 Bills & Utilities
- 🛍️ Shopping
- 🏥 Health
- 🔧 Other

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn
- Modern web browser with localStorage support
- **Recommended**: Tablet or desktop device for optimal experience (minimum 768px width)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/VawnDyu/expense-tracker.git
cd expense-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Tech Stack

- **React 18+** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Recharts** - Data visualization
- **Vite** - Build tool

## 📁 Project Structure

```
expense-tracker/
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── postcss.config.js
├── public/
│   ├── favicon.svg
│   └── screenshots/
│       ├── budget-overview.png
│       ├── dark-mode.png
│       ├── light-mode.png
│       └── notifications.png
├── README.md
├── src/
│   ├── App.css
│   ├── App.tsx
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── BalanceCard.tsx
│   │   ├── BudgetOverview.tsx
│   │   ├── DateRangeFilter.tsx
│   │   ├── EditTransactionModal.tsx
│   │   ├── ExpenseChart.tsx
│   │   ├── ExportButton.tsx
│   │   ├── FilterBar.tsx
│   │   ├── HelpGuideModal.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── NotificationBell.tsx
│   │   ├── ResetButton.tsx
│   │   ├── SearchBar.tsx
│   │   ├── SetBudgetModal.tsx
│   │   ├── SettingsMenu.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── Toast.tsx
│   │   ├── TransactionForm.tsx
│   │   ├── TransactionItem.tsx
│   │   └── TransactionList.tsx
│   ├── constants/
│   │   └── index.ts
│   ├── hooks/
│   │   ├── useBudget.ts
│   │   ├── useBudgetNotifications.ts
│   │   ├── useKeyboardShortcuts.ts
│   │   ├── useTheme.ts
│   │   ├── useToast.ts
│   │   └── useTransactions.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── types/
│   │   └── index.ts
│   └── utils/
│       ├── animations.ts
│       ├── budgetCalculations.ts
│       ├── calculations.ts
│       ├── chartData.ts
│       ├── export.ts
│       ├── format.ts
│       ├── import.ts
│       ├── storage.ts
│       └── theme.ts
├── tailwind.config.js
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## 🎯 Usage

### Adding a Transaction

1. Fill in the transaction form in the left column
2. Select transaction type (Income/Expense)
3. Enter amount, choose category, add description, and select date
4. Click "Add Transaction"

### Setting a Budget

1. Click the "Set Budget" button in the Budget Overview section
2. Select a category from the dropdown
3. Enter your budget amount
4. Click "Save Budget"

### Viewing Notifications

1. Click the bell icon in the header
2. View all budget notifications
3. Mark individual notifications as read or clear all
4. Delete unwanted notifications

### Exporting Data

1. Click the settings gear icon in the header
2. Select "Export Data"
3. Your data will be downloaded as a JSON file

### Importing Data

1. Click the settings gear icon
2. Select "Import Data"
3. Choose your backup JSON file
4. Data will be imported with a loading screen

## 🎨 Customization

### Adding New Categories

Edit `src/constants/index.ts` to add new categories:

```typescript
export const CATEGORIES = {
  income: [
    { value: 'custom', label: 'Custom Income', icon: CustomIcon }
  ],
  expense: [
    { value: 'custom', label: 'Custom Expense', icon: CustomIcon }
  ]
};
```

### Changing Color Theme

Edit Tailwind classes in components or modify `tailwind.config.js` for global theme changes.

## 🔒 Data Privacy

- All data is stored locally in your browser's localStorage
- No data is sent to any external servers
- Your financial information stays on your device
- Export your data anytime for backup

## 🐛 Known Issues

- Mobile layout (< 768px) may experience display issues - tablet or desktop recommended
- Best viewed on screens 768px width or larger

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

Vonne Dew - [@VawnDyu](https://github.com/VawnDyu)

Project Link: [https://github.com/VawnDyu/expense-tracker](https://github.com/yourusername/expense-tracker)

## 🙏 Acknowledgments

- [Lucide Icons](https://lucide.dev/) for beautiful icons
- [Recharts](https://recharts.org/) for charting library
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling

## 📸 Screenshots

<details>
<summary>Click to view screenshots</summary>

### Light Mode
![Light Mode Dashboard](public/screenshots/light-mode.png)

### Dark Mode
![Dark Mode Dashboard](public/screenshots/dark-mode.png)

### Budget Overview
![Budget Overview](public/screenshots/budget-overview.png)

### Notifications
![Notifications](public/screenshots/notifications.png)

</details>

---

⭐ If you find this project helpful, please give it a star on GitHub!