'use client'

import { useState, useEffect } from 'react'
import { BudgetWidget } from '../../../widgets/budget/ui/budget-widget'
import { SavingsWidget } from '../../../widgets/savings/ui/savings-widget'
import { CategoriesWidget } from '../../../widgets/categories/ui/categories-widget'
import { PlanFactWidget } from '../../../widgets/plan-fact/ui/plan-fact-widget'
import { ExpenseList } from '../../../features/expense-management/ui/expense-list'
import { AddExpenseForm } from '../../../features/expense-management/ui/add-expense-form'
import { CategoryService } from '../../../entities/category/api/category-service'
import { MonthNavigation } from '../../../shared/ui/month-navigation'
import { getCurrentMonth, getCurrentYear } from '../../../shared/lib/date-utils'
import { ApiClient } from '../../../shared/lib/api-client'

export function FinancePage() {
  const [currentMonth, setCurrentMonth] = useState(getCurrentMonth())
  const [currentYear, setCurrentYear] = useState(getCurrentYear())
  const [categories, setCategories] = useState<any[]>([])
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  useEffect(() => {
    loadCategories()
    // Auto-create recurring categories when switching months
    autoCreateRecurringCategories()
  }, [currentMonth, currentYear])

  const autoCreateRecurringCategories = async () => {
    try {
      await ApiClient.createRecurringCategories(currentMonth, currentYear)
      // Reload categories after auto-creation
      setTimeout(() => {
        loadCategories()
      }, 500)
    } catch (error) {
      console.error('Error auto-creating recurring categories:', error)
    }
  }

  const loadCategories = async () => {
    try {
      const data = await ApiClient.getCategories(currentMonth, currentYear)
      setCategories(data as any[])
    } catch (error) {
      console.error('Error loading categories:', error)
    }
  }

  const handleExpenseAdded = () => {
    setRefreshTrigger(prev => prev + 1)
    loadCategories() // Refresh categories to update spending amounts
  }

  return (
    <div className="w-full max-w-none sm:max-w-7xl mx-auto px-2 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-6 overflow-x-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-xl sm:text-2xl font-bold">Финансы</h1>
        <MonthNavigation 
          currentMonth={currentMonth}
          currentYear={currentYear}
          onMonthChange={setCurrentMonth}
          onYearChange={setCurrentYear}
        />
      </div>

      <div className="w-full space-y-4 sm:space-y-6">
        {/* Первый ряд: Бюджет и Копилка */}
        <div className="w-full grid gap-4 sm:gap-6 lg:grid-cols-2">
          <div className="w-full min-w-0">
            <BudgetWidget month={currentMonth} year={currentYear} />
          </div>
          <div className="w-full min-w-0">
            <SavingsWidget />
          </div>
        </div>
        
        {/* Второй ряд: План/Факт и Категории */}
        <div className="w-full grid gap-4 sm:gap-6 lg:grid-cols-3">
          <div className="w-full min-w-0 lg:col-span-2 order-2 lg:order-1">
            <PlanFactWidget 
              month={currentMonth} 
              year={currentYear} 
              categories={categories}
              onCategoryUpdate={loadCategories}
            />
          </div>
          <div className="w-full min-w-0 lg:col-span-1 order-1 lg:order-2">
            <CategoriesWidget 
              month={currentMonth} 
              year={currentYear} 
              onCategoriesUpdate={loadCategories}
            />
          </div>
        </div>
        
        {/* Третий ряд: История расходов и Добавить расход */}
        <div className="w-full grid gap-4 sm:gap-6 lg:grid-cols-2">
          <div className="w-full min-w-0">
            <ExpenseList 
              month={currentMonth} 
              year={currentYear}
              refreshTrigger={refreshTrigger}
            />
          </div>
          <div className="w-full min-w-0">
            <AddExpenseForm 
              categories={categories} 
              onExpenseAdded={handleExpenseAdded}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default FinancePage
