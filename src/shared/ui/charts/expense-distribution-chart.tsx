'use client'

import { useEffect, useRef } from 'react'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
)

interface ExpenseDistributionChartProps {
  categories: any[]
}

export function ExpenseDistributionChart({ categories }: ExpenseDistributionChartProps) {
  const categoriesWithExpenses = categories.filter(category => {
    const spent = category.expenses?.reduce((sum: number, expense: any) => sum + expense.amount, 0) || 0
    return spent > 0
  })

  if (categoriesWithExpenses.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-muted-foreground">
        Нет данных о расходах за выбранный период
      </div>
    )
  }

  const data = {
    labels: categoriesWithExpenses.map(category => category.name),
    datasets: [
      {
        data: categoriesWithExpenses.map(category => {
          const spent = category.expenses?.reduce((sum: number, expense: any) => sum + expense.amount, 0) || 0
          return spent
        }),
        backgroundColor: categoriesWithExpenses.map(category => category.color),
        borderColor: categoriesWithExpenses.map(category => category.color),
        borderWidth: 2,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const value = context.parsed
            return `${context.label}: ${value.toLocaleString('ru-RU')} ₽`
          }
        }
      }
    },
  }

  return (
    <div className="h-64">
      <Doughnut data={data} options={options} />
    </div>
  )
}
