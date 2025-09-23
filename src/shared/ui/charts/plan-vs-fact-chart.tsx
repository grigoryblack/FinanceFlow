'use client'

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

interface PlanVsFactChartProps {
  categories: any[]
}

export function PlanVsFactChart({ categories }: PlanVsFactChartProps) {
  if (categories.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-muted-foreground">
        Нет категорий для отображения
      </div>
    )
  }

  const data = {
    labels: categories.map(category => category.name),
    datasets: [
      {
        label: 'План',
        data: categories.map(category => category.amount),
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1,
      },
      {
        label: 'Факт',
        data: categories.map(category => {
          const spent = category.expenses?.reduce((sum: number, expense: any) => sum + expense.amount, 0) || 0
          return spent
        }),
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
        borderColor: 'rgba(16, 185, 129, 1)',
        borderWidth: 1,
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
      },
      x: {
        ticks: {
          maxRotation: 45,
          minRotation: 0
        }
      }
    },
  }

  return (
    <div className="h-64">
      <Bar data={data} options={options} />
    </div>
  )
}
