import React from 'react';
import { DollarSign, TrendingDown, Calendar, CreditCard } from 'lucide-react';

interface StatsOverviewProps {
  totalAmount: number;
  expenseCount: number;
  averageDaily: number;
  topCategory: string;
}

export function StatsOverview({ totalAmount, expenseCount, averageDaily, topCategory }: StatsOverviewProps) {
  const stats = [
    {
      label: 'Total Spent',
      value: `₹${totalAmount.toFixed(2)}`,
      icon: DollarSign,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700'
    },
    {
      label: 'Expenses',
      value: expenseCount.toString(),
      icon: CreditCard,
      color: 'bg-emerald-500',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-700'
    },
    {
      label: 'Daily Average',
      value: `₹${averageDaily.toFixed(2)}`,
      icon: Calendar,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-700'
    },
    {
      label: 'Top Category',
      value: topCategory || 'N/A',
      icon: TrendingDown,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center">
            <div className={`${stat.bgColor} p-3 rounded-lg`}>
              <stat.icon className={`w-6 h-6 ${stat.color.replace('bg-', 'text-')}`} />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.textColor}`}>
                {stat.value}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}