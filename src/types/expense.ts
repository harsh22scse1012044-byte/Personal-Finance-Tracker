export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  createdAt: string;
}

export interface ExpenseFormData {
  amount: string;
  category: string;
  description: string;
  date: string;
}

export interface FilterState {
  category: string;
  dateRange: 'week' | 'month' | 'year' | 'custom';
  startDate: string;
  endDate: string;
}

export const EXPENSE_CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Healthcare',
  'Travel',
  'Education',
  'Groceries',
  'Other'
] as const;

export const CATEGORY_COLORS = {
  'Food & Dining': '#EF4444',
  'Transportation': '#3B82F6',
  'Shopping': '#8B5CF6',
  'Entertainment': '#F59E0B',
  'Bills & Utilities': '#10B981',
  'Healthcare': '#EC4899',
  'Travel': '#06B6D4',
  'Education': '#84CC16',
  'Groceries': '#F97316',
  'Other': '#6B7280'
} as const;