import React from 'react';
import { Wallet, BarChart3 } from 'lucide-react';
import { useExpenses } from './hooks/useExpenses';
import { ExpenseForm } from './components/ExpenseForm';
import { FilterControls } from './components/FilterControls';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseCharts } from './components/ExpenseCharts';
import { StatsOverview } from './components/StatsOverview';
import type { ExpenseFormData } from './types/expense';

function App() {
  const {
    expenses,
    totalAmount,
    categoryStats,
    filters,
    setFilters,
    addExpense,
    updateExpense,
    deleteExpense
  } = useExpenses();

  const handleAddExpense = (formData: ExpenseFormData) => {
    addExpense({
      amount: parseFloat(formData.amount),
      category: formData.category,
      description: formData.description,
      date: formData.date
    });
  };

  const averageDaily = expenses.length > 0 ? totalAmount / Math.max(expenses.length, 1) : 0;
  const topCategory = categoryStats.length > 0 ? categoryStats[0].category : '';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Wallet className="w-8 h-8 text-white" />
              </div>
              <div className="ml-4">
                <h1 className="text-2xl font-bold text-gray-900">Personal Finance Tracker</h1>
                <p className="text-sm text-gray-600">Track your expenses and visualize your spending habits</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <BarChart3 className="w-4 h-4" />
              <span>Dashboard</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Stats Overview */}
          <StatsOverview
            totalAmount={totalAmount}
            expenseCount={expenses.length}
            averageDaily={averageDaily}
            topCategory={topCategory}
          />

          {/* Add Expense Form */}
          <ExpenseForm onSubmit={handleAddExpense} />

          {/* Filters */}
          <FilterControls filters={filters} onFilterChange={setFilters} />

          {/* Charts */}
          <ExpenseCharts expenses={expenses} categoryStats={categoryStats} />

          {/* Expense List */}
          <ExpenseList
            expenses={expenses}
            onUpdate={updateExpense}
            onDelete={deleteExpense}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500 text-sm">
            <p>Personal Finance Tracker - Built with React, TypeScript, and Recharts</p>
            <p className="mt-1">Data is stored locally in your browser</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;