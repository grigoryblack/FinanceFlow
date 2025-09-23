'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../shared/ui/card'
import { Progress } from '../../../shared/ui/progress'
import { MonthNavigation } from '../../../shared/ui/month-navigation'
import { getCurrentMonth, getCurrentYear, formatCurrency } from '../../../shared/lib/date-utils'
import { ApiClient } from '../../../shared/lib/api-client'
import { ExpenseDistributionChart } from '../../../shared/ui/charts/expense-distribution-chart'
import { PlanVsFactChart } from '../../../shared/ui/charts/plan-vs-fact-chart'
import { MonthlyTrendsChart } from '../../../shared/ui/charts/monthly-trends-chart'

export function AnalyticsPage() {
  const [currentMonth, setCurrentMonth] = useState(getCurrentMonth())
  const [currentYear, setCurrentYear] = useState(getCurrentYear())
  const [categories, setCategories] = useState<any[]>([])
  const [budget, setBudget] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    loadData()
  }, [currentMonth, currentYear])

  const loadData = async () => {
    setIsLoading(true)
    try {
      const [categoriesData, budgetData] = await Promise.all([
        ApiClient.getCategories(currentMonth, currentYear),
        ApiClient.getBudget(currentMonth, currentYear)
      ])
      setCategories(categoriesData as any[])
      setBudget(budgetData as any)
    } catch (error) {
      console.error('Error loading analytics data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getTotalExpenses = () => {
    return categories.reduce((sum, category) => {
      const categorySpent = category.expenses?.reduce((expSum: number, expense: any) => expSum + expense.amount, 0) || 0
      return sum + categorySpent
    }, 0)
  }

  const totalExpenses = getTotalExpenses()
  const totalBudget = budget?.income || 0

  return (
    <div className="w-full max-w-none sm:max-w-7xl mx-auto px-2 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-6 overflow-x-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-xl sm:text-2xl font-bold">Аналитика</h1>
        <MonthNavigation 
          currentMonth={currentMonth}
          currentYear={currentYear}
          onMonthChange={setCurrentMonth}
          onYearChange={setCurrentYear}
        />
      </div>

      <div className="grid gap-4 sm:gap-6">
        {/* Общая статистика */}
        <Card>
          <CardHeader>
            <CardTitle>Общая статистика</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {formatCurrency(totalExpenses)}
                </div>
                <div className="text-sm text-muted-foreground">Общие расходы</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {formatCurrency(totalBudget)}
                </div>
                <div className="text-sm text-muted-foreground">Общий бюджет</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {totalBudget > 0 ? ((totalExpenses / totalBudget) * 100).toFixed(1) : '0.0'}%
                </div>
                <div className="text-sm text-muted-foreground">Использовано</div>
              </div>
            </div>
            <div className="mt-4">
              <Progress value={totalBudget > 0 ? (totalExpenses / totalBudget) * 100 : 0} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Графики */}
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Распределение расходов</CardTitle>
            </CardHeader>
            <CardContent>
              <ExpenseDistributionChart categories={categories} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>План vs Факт</CardTitle>
            </CardHeader>
            <CardContent>
              <PlanVsFactChart categories={categories} />
            </CardContent>
          </Card>
        </div>

        {/* Месячные тренды */}
        <Card>
          <CardHeader>
            <CardTitle>Месячные тренды</CardTitle>
          </CardHeader>
          <CardContent>
            <MonthlyTrendsChart currentYear={currentYear} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default AnalyticsPage
