import { useState, useMemo } from 'react';
import { format, isWithinInterval, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear, parseISO } from 'date-fns';
import type { Expense, FilterState } from '../types/expense';
import { useLocalStorage } from './useLocalStorage';

export function useExpenses() {
  const [expenses, setExpenses] = useLocalStorage<Expense[]>('expenses', []);
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    dateRange: 'month',
    startDate: '',
    endDate: ''
  });

  const addExpense = (expense: Omit<Expense, 'id' | 'createdAt'>) => {
    const newExpense: Expense = {
      ...expense,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };
    setExpenses(prev => [newExpense, ...prev]);
  };

  const updateExpense = (id: string, updatedExpense: Partial<Expense>) => {
    setExpenses(prev => 
      prev.map(expense => 
        expense.id === id ? { ...expense, ...updatedExpense } : expense
      )
    );
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id));
  };

  const filteredExpenses = useMemo(() => {
    let filtered = expenses;

    // Filter by category
    if (filters.category !== 'all') {
      filtered = filtered.filter(expense => expense.category === filters.category);
    }

    // Filter by date range
    const now = new Date();
    let startDate: Date;
    let endDate: Date;

    switch (filters.dateRange) {
      case 'week':
        startDate = startOfWeek(now);
        endDate = endOfWeek(now);
        break;
      case 'month':
        startDate = startOfMonth(now);
        endDate = endOfMonth(now);
        break;
      case 'year':
        startDate = startOfYear(now);
        endDate = endOfYear(now);
        break;
      case 'custom':
        if (filters.startDate && filters.endDate) {
          startDate = parseISO(filters.startDate);
          endDate = parseISO(filters.endDate);
        } else {
          return filtered;
        }
        break;
      default:
        return filtered;
    }

    filtered = filtered.filter(expense => {
      const expenseDate = parseISO(expense.date);
      return isWithinInterval(expenseDate, { start: startDate, end: endDate });
    });

    return filtered;
  }, [expenses, filters]);

  const totalAmount = useMemo(() => {
    return filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  }, [filteredExpenses]);

  const categoryStats = useMemo(() => {
    const stats = filteredExpenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(stats)
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount);
  }, [filteredExpenses]);

  return {
    expenses: filteredExpenses,
    totalAmount,
    categoryStats,
    filters,
    setFilters,
    addExpense,
    updateExpense,
    deleteExpense
  };
}