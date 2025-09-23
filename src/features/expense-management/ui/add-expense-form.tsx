'use client'

import { useState } from 'react'
import { Button } from '../../../shared/ui/button'
import { Input } from '../../../shared/ui/input'
import { Label } from '../../../shared/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '../../../shared/ui/card'
import { ApiClient } from '../../../shared/lib/api-client'

interface AddExpenseFormProps {
  categories: any[]
  onExpenseAdded: () => void
}

export function AddExpenseForm({ categories, onExpenseAdded }: AddExpenseFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    categoryId: '',
    date: new Date().toISOString().split('T')[0]
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.description || !formData.amount || !formData.categoryId) return

    setIsLoading(true)
    try {
      await ApiClient.createExpense({
        description: formData.description,
        amount: parseFloat(formData.amount),
        categoryId: formData.categoryId,
        date: formData.date
      })
      
      setFormData({
        description: '',
        amount: '',
        categoryId: '',
        date: new Date().toISOString().split('T')[0]
      })
      
      onExpenseAdded()
    } catch (error) {
      console.error('Error creating expense:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Добавить расход</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="description">Описание</Label>
            <Input
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="На что потратили?"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="amount">Сумма</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="0.00"
                required
              />
            </div>
            <div>
              <Label htmlFor="date">Дата</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="category">Категория</Label>
            <select
              id="category"
              value={formData.categoryId}
              onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
              className="w-full px-3 py-2 border rounded-md"
              required
            >
              <option value="">Выберите категорию</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <Button type="submit" disabled={isLoading || categories.length === 0}>
            {isLoading ? 'Добавление...' : 'Добавить расход'}
          </Button>

          {categories.length === 0 && (
            <p className="text-sm text-muted-foreground">
              Сначала создайте категории для добавления расходов
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
