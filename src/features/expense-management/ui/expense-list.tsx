'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../shared/ui/card'
import { Button } from '../../../shared/ui/button'
import { Badge } from '../../../shared/ui/badge'
import { ApiClient } from '../../../shared/lib/api-client'
import { formatCurrency, formatDate } from '../../../shared/lib/date-utils'
import { Trash2 } from 'lucide-react'

interface ExpenseListProps {
  month: number
  year: number
  refreshTrigger: number
}

export function ExpenseList({ month, year, refreshTrigger }: ExpenseListProps) {
  const [expenses, setExpenses] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadExpenses()
  }, [month, year, refreshTrigger])

  const loadExpenses = async () => {
    setIsLoading(true)
    try {
      const data = await ApiClient.getExpenses(month, year)
      setExpenses(data as any[])
    } catch (error) {
      console.error('Error loading expenses:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await ApiClient.deleteExpense(id)
      await loadExpenses()
    } catch (error) {
      console.error('Error deleting expense:', error)
    }
  }

  const getTotalExpenses = () => {
    return expenses.reduce((sum, expense) => sum + expense.amount, 0)
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Последние расходы</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">Загрузка расходов...</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Последние расходы</span>
          <div className="text-lg font-bold text-red-600">
            {formatCurrency(getTotalExpenses())}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {expenses.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            Расходы за этот месяц не записаны
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {expenses.map((expense) => (
              <div
                key={expense.id}
                className="flex items-center justify-between p-3 border rounded-lg"
              >
                <div className="flex-1">
                  <div className="font-medium">{expense.description}</div>
                  <div className="text-sm text-muted-foreground">
                    {expense.category?.name} • {formatDate(new Date(expense.date))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-red-600">
                    -{formatCurrency(expense.amount)}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(expense.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
