'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../shared/ui/card'
import { Progress } from '../../../shared/ui/progress'
import { Input } from '../../../shared/ui/input'
import { Button } from '../../../shared/ui/button'
import { ApiClient } from '../../../shared/lib/api-client'
import { formatCurrency, getDaysPassed, getDaysInMonth, getMonthProgress } from '../../../shared/lib/date-utils'
import { MonthEndTransferService } from '../../../shared/lib/month-end-transfer'
import { Edit2, Check, X } from 'lucide-react'

interface PlanFactWidgetProps {
  month: number
  year: number
  categories?: any[]
  onCategoryUpdate?: () => void
}

export function PlanFactWidget({ month, year, categories: propCategories, onCategoryUpdate }: PlanFactWidgetProps) {
  const [categories, setCategories] = useState<any[]>(propCategories || [])
  const [budget, setBudget] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [editingAmounts, setEditingAmounts] = useState<{[key: string]: string}>({})

  useEffect(() => {
    if (propCategories && propCategories.length > 0) {
      setCategories(propCategories)
      loadBudget()
    } else if (!propCategories) {
      loadData()
    }
    
    // Check for month-end auto transfer on component mount
    MonthEndTransferService.checkAndAutoTransfer().catch(console.error)
  }, [month, year, propCategories])

  const loadData = async () => {
    if (isLoading) return // Prevent multiple simultaneous loads
    
    setIsLoading(true)
    try {
      const [categoriesData, budgetData] = await Promise.all([
        ApiClient.getCategories(month, year),
        ApiClient.getBudget(month, year)
      ])
      setCategories(categoriesData as any[])
      setBudget(budgetData as any)
    } catch (error) {
      console.error('Error loading plan/fact data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const loadBudget = async () => {
    try {
      const budgetData = await ApiClient.getBudget(month, year)
      setBudget(budgetData as any)
    } catch (error) {
      console.error('Error loading budget data:', error)
    }
  }

  const handleAmountChange = (categoryId: string, value: string) => {
    setEditingAmounts(prev => ({
      ...prev,
      [categoryId]: value
    }))
  }

  const handleAmountBlur = async (categoryId: string) => {
    const value = editingAmounts[categoryId]
    if (!value) return
    
    try {
      const amount = parseFloat(value)
      if (isNaN(amount) || amount < 0) {
        // Reset to original value
        setEditingAmounts(prev => {
          const newState = { ...prev }
          delete newState[categoryId]
          return newState
        })
        return
      }

      await ApiClient.updateCategory(categoryId, { amount })
      
      // Update local state
      setCategories(prev => prev.map(cat => 
        cat.id === categoryId ? { ...cat, amount } : cat
      ))
      
      // Clear editing state
      setEditingAmounts(prev => {
        const newState = { ...prev }
        delete newState[categoryId]
        return newState
      })
      
      // Notify parent component
      if (onCategoryUpdate) {
        onCategoryUpdate()
      }
    } catch (error) {
      console.error('Error updating category:', error)
      // Reset to original value on error
      setEditingAmounts(prev => {
        const newState = { ...prev }
        delete newState[categoryId]
        return newState
      })
    }
  }

  const getDisplayAmount = (category: any) => {
    return editingAmounts[category.id] !== undefined 
      ? editingAmounts[category.id] 
      : category.amount.toString()
  }

  const getTotalPlanned = () => {
    return categories.reduce((sum, category) => sum + category.amount, 0)
  }

  const getTotalSpent = () => {
    return categories.reduce((sum, category) => {
      const categorySpent = category.expenses?.reduce((expSum: number, expense: any) => expSum + expense.amount, 0) || 0
      return sum + categorySpent
    }, 0)
  }

  const getMonthProgressPercentage = () => {
    return getMonthProgress(month, year)
  }

  const getSpendingProgress = () => {
    if (!budget?.income) return 0
    const spent = getTotalSpent()
    return budget.income > 0 ? (spent / budget.income) * 100 : 0
  }

  const getAverageDailySpending = () => {
    const totalSpent = getTotalSpent()
    const daysPassed = getDaysPassed(month, year)
    return daysPassed > 0 ? totalSpent / daysPassed : 0
  }

  const getProjectedMonthlySpending = () => {
    const avgDaily = getAverageDailySpending()
    const totalDays = getDaysInMonth(month, year)
    return avgDaily * totalDays
  }

  const getRemainingBudget = () => {
    // Only use budget income if it exists, don't fall back to category totals
    if (!budget?.income) return 0
    return budget.income - getTotalSpent()
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>План vs Факт</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">Загрузка...</div>
        </CardContent>
      </Card>
    )
  }

  const totalPlanned = getTotalPlanned()
  const totalSpent = getTotalSpent()
  const monthProgress = getMonthProgressPercentage()
  const spendingProgress = getSpendingProgress()
  const avgDailySpending = getAverageDailySpending()
  const projectedSpending = getProjectedMonthlySpending()
  const remainingBudget = getRemainingBudget()

  return (
    <Card>
      <CardHeader>
        <CardTitle>План vs Факт</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Overall Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {budget?.income ? formatCurrency(budget.income) : '0,00 ₽'}
            </div>
            <div className="text-sm text-muted-foreground">Бюджет</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {formatCurrency(totalSpent)}
            </div>
            <div className="text-sm text-muted-foreground">Потрачено</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">
              {formatCurrency(remainingBudget)}
            </div>
            <div className="text-sm text-muted-foreground">Остаток</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {formatCurrency(avgDailySpending)}
            </div>
            <div className="text-sm text-muted-foreground">Средн. в день</div>
          </div>
        </div>

        {/* Progress Bars */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Прогресс месяца</span>
              <span>{monthProgress}%</span>
            </div>
            <Progress value={monthProgress} className="h-2" />
          </div>
          
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Прогресс трат</span>
              <span>{spendingProgress.toFixed(1)}%</span>
            </div>
            <Progress 
              value={spendingProgress} 
              className={`h-2 ${spendingProgress > monthProgress ? 'text-red-600' : 'text-green-600'}`}
            />
          </div>
        </div>

        {/* Projection and Unspent Transfer Info */}
        <div className="space-y-4">
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-medium">Прогноз месячных трат</div>
                <div className="text-sm text-muted-foreground">
                  На основе текущего среднего в день
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold">
                  {formatCurrency(projectedSpending)}
                </div>
                <div className={`text-sm ${budget?.income && projectedSpending > budget.income ? 'text-red-600' : 'text-green-600'}`}>
                  {budget?.income ? (projectedSpending > budget.income ? 'Превышение бюджета' : 'В рамках бюджета') : 'Бюджет не установлен'}
                </div>
              </div>
            </div>
          </div>
          
          {remainingBudget > 0 && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium text-blue-800">Неиспользованные средства</div>
                  <div className="text-sm text-blue-600">
                    Автоматически переводятся в копилку в конце месяца
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-blue-800">
                    {formatCurrency(remainingBudget)}
                  </div>
                  <div className="text-sm text-blue-600">
                    К переводу в копилку
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Category Table */}
        <div className="space-y-3">
          <h4 className="font-medium">Таблица План/Факт</h4>
          {!isLoading && categories.length > 0 ? (
            <div className="overflow-x-auto -mx-2 sm:mx-0">
              <div className="min-w-[600px] px-2 sm:px-0">
                <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-3 font-medium">Категория</th>
                    <th className="text-right py-2 px-3 font-medium">План</th>
                    <th className="text-right py-2 px-3 font-medium">Факт</th>
                    <th className="text-right py-2 px-3 font-medium">Остаток</th>
                    <th className="text-center py-2 px-3 font-medium">%</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((category) => {
                    const categorySpent = category.expenses?.reduce((sum: number, expense: any) => sum + expense.amount, 0) || 0
                    const categoryProgress = category.amount > 0 ? (categorySpent / category.amount) * 100 : 0
                    const remaining = Math.max(0, category.amount - categorySpent) // Ensure remaining is never negative for display
                    const canEdit = category.type === 'variable' // Only variable categories can be edited
                    
                    return (
                      <tr key={category.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: category.color }}
                            />
                            <span className="font-medium">{category.name}</span>
                            {category.type === 'recurring' && (
                              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Постоянная</span>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-3 text-right">
                          {canEdit ? (
                            <Input
                              type="number"
                              value={getDisplayAmount(category)}
                              onChange={(e) => handleAmountChange(category.id, e.target.value)}
                              onBlur={() => handleAmountBlur(category.id)}
                              className="w-24 text-right font-semibold"
                              min="0"
                              step="0.01"
                            />
                          ) : (
                            <span className="font-semibold">{formatCurrency(category.amount)}</span>
                          )}
                        </td>
                        <td className="py-3 px-3 text-right">
                          <span className={`font-semibold ${
                            categorySpent > category.amount ? 'text-red-600' : 'text-green-600'
                          }`}>
                            {formatCurrency(categorySpent)}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <span className={`font-semibold ${
                            categorySpent > category.amount ? 'text-red-600' : 'text-green-600'
                          }`}>
                            {formatCurrency(remaining)}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center">
                          <div className="flex flex-col items-center gap-1">
                            <span className={`text-sm font-medium ${
                              categoryProgress > 100 ? 'text-red-600' : 'text-gray-700'
                            }`}>
                              {categoryProgress.toFixed(1)}%
                            </span>
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full transition-all ${
                                  categoryProgress > 100 ? 'bg-red-500' : 'bg-green-500'
                                }`}
                                style={{ width: `${Math.min(categoryProgress, 100)}%` }}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
                </table>
              </div>
            </div>
          ) : null}
        </div>

        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">
            Загрузка данных...
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            Категории не найдены. Создайте категории для просмотра анализа план vs факт.
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}
