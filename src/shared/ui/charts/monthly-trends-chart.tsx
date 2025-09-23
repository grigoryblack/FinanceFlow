'use client'

import { useState, useEffect } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { ApiClient } from '../../lib/api-client'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

interface MonthlyTrendsChartProps {
  currentYear: number
}

export function MonthlyTrendsChart({ currentYear }: MonthlyTrendsChartProps) {
  const [monthlyData, setMonthlyData] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    loadMonthlyData()
  }, [currentYear])

  const loadMonthlyData = async () => {
    setIsLoading(true)
    try {
      const data = []
      for (let month = 1; month <= 12; month++) {
        try {
          const [categories, budget] = await Promise.all([
            ApiClient.getCategories(month, currentYear),
            ApiClient.getBudget(month, currentYear)
          ])
          
          const totalSpent = (categories as any[]).reduce((sum: number, category: any) => {
            const categorySpent = category.expenses?.reduce((expSum: number, expense: any) => expSum + expense.amount, 0) || 0
            return sum + categorySpent
          }, 0)

          data.push({
            month,
            spent: totalSpent,
            budget: (budget as any)?.income || 0
          })
        } catch (error) {
          // If no data for month, add zero values
          data.push({
            month,
            spent: 0,
            budget: 0
          })
        }
      }
      setMonthlyData(data)
    } catch (error) {
      console.error('Error loading monthly trends:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="h-64 flex items-center justify-center text-muted-foreground">
        Загрузка данных...
      </div>
    )
  }

  const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек']

  const data = {
    labels: months,
    datasets: [
      {
        label: 'Бюджет',
        data: monthlyData.map(item => item.budget),
        borderColor: 'rgba(59, 130, 246, 1)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.1,
      },
      {
        label: 'Расходы',
        data: monthlyData.map(item => item.spent),
        borderColor: 'rgba(239, 68, 68, 1)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.1,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const value = context.parsed.y
            return `${context.dataset.label}: ${value.toLocaleString('ru-RU')} ₽`
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value: any) {
            return value.toLocaleString('ru-RU') + ' ₽'
          }
        }
      }
    },
  }

  return (
    <div className="h-64">
      <Line data={data} options={options} />
    </div>
  )
}
