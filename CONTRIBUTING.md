# Contributing to Expense Tracker

First off, thank you for considering contributing to Expense Tracker! It's people like you that make this project better for everyone.

## 📜 Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to [VawnDyu](https://github.com/VawnDyu).

### Our Standards

- Be respectful and inclusive
- Welcome newcomers and help them get started
- Focus on what is best for the community
- Show empathy towards other community members
- Accept constructive criticism gracefully

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have:
- Node.js 16 or higher installed
- npm or yarn package manager
- Git for version control
- A code editor (VS Code recommended)
- Basic knowledge of React, TypeScript, and Tailwind CSS

### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork locally:
```bash
git clone https://github.com/VawnDyu/expense-tracker.git
cd expense-tracker
```

3. Add the original repository as upstream:
```bash
git remote add upstream https://github.com/VawnDyu/expense-tracker.git
```

4. Install dependencies:
```bash
npm install
```

5. Start the development server:
```bash
npm run dev
```

## 🤝 How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce** the issue
- **Expected behavior** vs actual behavior
- **Screenshots** if applicable
- **Environment details** (browser, OS, screen size)

**Bug Report Template:**
```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
- OS: [e.g., Windows 11, macOS 14]
- Browser: [e.g., Chrome 120, Firefox 121]
- Screen Size: [e.g., 1920x1080]
```

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear and descriptive title**
- **Provide a detailed description** of the proposed feature
- **Explain why this enhancement would be useful**
- **Include mockups or examples** if possible

### Your First Code Contribution

Unsure where to begin? Look for issues labeled:
- `good first issue` - Simple issues perfect for beginners
- `help wanted` - Issues where we need community help
- `bug` - Known bugs that need fixing
- `enhancement` - Feature requests

## 💻 Development Setup

### Project Structure

```
expense-tracker/
├── src/
│   ├── components/        # React components
│   ├── hooks/            # Custom React hooks
│   ├── utils/            # Utility functions
│   ├── types/            # TypeScript type definitions
│   ├── constants/        # App constants and categories
│   ├── App.tsx           # Main application component
│   └── main.tsx          # Application entry point
├── public/               # Static assets
└── package.json
```

### Key Technologies

- **React 18+** with TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lucide React** for icons
- **Recharts** for data visualization
- **Vite** as build tool

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler check
```

## 📝 Coding Standards

### TypeScript Guidelines

- Always use TypeScript, avoid `any` type when possible
- Define interfaces for component props
- Use type inference where appropriate
- Keep type definitions in `types/` folder

**Example:**
```typescript
interface TransactionFormProps {
  onAddTransaction: (transaction: Transaction) => void;
  onError: (message: string) => void;
}

export const TransactionForm = ({ onAddTransaction, onError }: TransactionFormProps) => {
  // Component code
};
```

### React Best Practices

- Use functional components with hooks
- Keep components focused and single-purpose
- Extract reusable logic into custom hooks
- Use meaningful component and variable names
- Implement proper error boundaries

### Styling Guidelines

- Use Tailwind CSS utility classes
- Follow mobile-first responsive design (minimum 768px)
- Maintain consistent spacing using Tailwind's spacing scale
- Use dark mode classes: `dark:bg-gray-900`
- Keep custom CSS minimal

**Example:**
```tsx
<div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
    Title
  </h2>
</div>
```

### File Organization

- One component per file
- Name files using PascalCase for components: `TransactionForm.tsx`
- Name utility files using camelCase: `calculations.ts`
- Group related files in appropriate directories

### Code Formatting

- Use 2 spaces for indentation
- Use semicolons
- Use single quotes for strings
- Add trailing commas in multi-line arrays/objects
- Maximum line length: 100 characters

## 📦 Commit Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```bash
feat(transactions): add CSV import functionality

Add ability to import transactions from CSV files.
Includes validation and error handling.

Closes #123

---

fix(budget): correct calculation for budget progress

Fixed issue where budget progress was showing incorrect
percentage when multiple transactions existed.

Fixes #456

---

docs(readme): update installation instructions

Added prerequisites section and clarified setup steps.
```

### Commit Best Practices

- Write clear, concise commit messages
- Use present tense ("add feature" not "added feature")
- Reference issues and pull requests when relevant
- Keep commits atomic and focused
- Squash related commits before submitting PR

## 🔄 Pull Request Process

### Before Submitting

1. **Update your fork** with the latest upstream changes:
```bash
git fetch upstream
git checkout main
git merge upstream/main
```

2. **Create a feature branch**:
```bash
git checkout -b feature/your-feature-name
```

3. **Make your changes** following our coding standards

4. **Test thoroughly** on tablet and desktop viewports

5. **Commit your changes** using conventional commit format

### Submitting Your PR

1. **Push to your fork**:
```bash
git push origin feature/your-feature-name
```

2. **Create Pull Request** on GitHub with:
   - Clear title describing the change
   - Detailed description of what and why
   - Screenshots/GIFs for UI changes
   - Reference related issues

3. **Fill out the PR template**:
```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tested on tablet (768px+)
- [ ] Tested on desktop (1024px+)
- [ ] Tested in light mode
- [ ] Tested in dark mode
- [ ] All features work as expected

## Screenshots
Add screenshots for UI changes

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No console errors or warnings
```

### PR Review Process

1. Maintainers will review your PR
2. Address any requested changes
3. Once approved, your PR will be merged
4. Your contribution will be included in the next release

### After Your PR is Merged

1. Delete your feature branch:
```bash
git branch -d feature/your-feature-name
git push origin --delete feature/your-feature-name
```

2. Update your local main branch:
```bash
git checkout main
git pull upstream main
```

## 🧪 Testing

### Manual Testing Checklist

Before submitting, test:

- [ ] All transaction operations (add, edit, delete)
- [ ] Budget setting and notifications
- [ ] Search and filtering
- [ ] Data export/import
- [ ] Theme toggle (light/dark mode)
- [ ] Keyboard shortcuts
- [ ] Responsive layout on tablet and desktop
- [ ] localStorage persistence

### Browser Testing

Test on latest versions of:
- Chrome
- Firefox
- Safari
- Edge

### Viewport Testing

- Tablet: 768px - 1023px
- Desktop: 1024px+

## 🎨 Adding New Features

### Adding a New Category

1. Open `src/constants/index.ts`
2. Add your category to the appropriate array:
```typescript
export const CATEGORIES = {
  expense: [
    // ... existing categories
    { value: 'pets', label: 'Pets', icon: PawPrint }
  ]
};
```
3. Import the icon from `lucide-react`
4. Update TypeScript types if needed

### Adding a New Component

1. Create component file in `src/components/`
2. Follow existing component patterns
3. Add TypeScript interfaces for props
4. Use Tailwind for styling
5. Add to exports if needed

### Adding a New Hook

1. Create hook file in `src/hooks/`
2. Follow `use` prefix naming convention
3. Document the hook's purpose
4. Export from `hooks/index.ts` if needed

## 💬 Getting Help

- Create an issue for questions
- Join our discussions on GitHub
- Check existing documentation
- Review closed issues for similar problems

## 🏆 Recognition

Contributors are recognized in:
- README.md contributors section
- Release notes for their contributions
- GitHub's contributor graph

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT License).

---

Thank you for contributing to Expense Tracker! 🎉