'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../shared/ui/card'
import { Button } from '../../../shared/ui/button'
import { Input } from '../../../shared/ui/input'
import { Label } from '../../../shared/ui/label'
import { ApiClient } from '../../../shared/lib/api-client'
import { formatCurrency, getMonthName } from '../../../shared/lib/date-utils'

interface BudgetWidgetProps {
  month: number
  year: number
}

export function BudgetWidget({ month, year }: BudgetWidgetProps) {
  const [budget, setBudget] = useState<any>(null)
  const [income, setIncome] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    loadBudget()
  }, [month, year])

  const loadBudget = async () => {
    try {
      const data = await ApiClient.getBudget(month, year)
      setBudget(data as any)
      setIncome((data as any)?.income?.toString() || '')
    } catch (error) {
      console.error('Error loading budget:', error)
      setBudget(null)
      setIncome('')
    }
  }

  const handleSave = async () => {
    if (!income || parseFloat(income) <= 0) return

    setIsLoading(true)
    try {
      const data = await ApiClient.upsertBudget({
        income: parseFloat(income),
        month,
        year
      })
      setBudget(data)
      setIsEditing(false)
    } catch (error) {
      console.error('Error saving budget:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = () => {
    setIsEditing(true)
    setIncome(budget?.income?.toString() || '')
  }

  const handleCancel = () => {
    setIsEditing(false)
    setIncome(budget?.income?.toString() || '')
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="relative">
          <div className="flex flex-col">
            <span className="text-lg font-semibold">Бюджет</span>
            <span className="text-sm text-muted-foreground font-normal">{getMonthName(month)} {year}</span>
          </div>
          {!isEditing && budget && (
            <Button variant="outline" size="sm" onClick={handleEdit} className="absolute top-0 right-0">
              Изменить
            </Button>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <div className="space-y-4">
            <div>
              <Label htmlFor="income">Месячный доход</Label>
              <Input
                id="income"
                type="number"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                placeholder="Введите ваш месячный доход"
                className="mt-1"
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleSave} disabled={isLoading || !income}>
                {isLoading ? 'Сохранение...' : 'Сохранить'}
              </Button>
              <Button variant="outline" onClick={handleCancel}>
                Отмена
              </Button>
            </div>
          </div>
        ) : budget ? (
          <div className="space-y-2">
            <div className="text-2xl font-bold text-green-600">
              {formatCurrency(budget.income)}
            </div>
            <p className="text-sm text-muted-foreground">
              Месячный доход за {getMonthName(month)} {year}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-muted-foreground">
              Бюджет не установлен для {getMonthName(month)} {year}
            </p>
            <div>
              <Label htmlFor="income">Месячный доход</Label>
              <Input
                id="income"
                type="number"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                placeholder="Введите ваш месячный доход"
                className="mt-1"
              />
            </div>
            <Button onClick={handleSave} disabled={isLoading || !income}>
              {isLoading ? 'Сохранение...' : 'Установить бюджет'}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
