'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../shared/ui/card'
import { Button } from '../../../shared/ui/button'
import { Input } from '../../../shared/ui/input'
import { Label } from '../../../shared/ui/label'
import { Badge } from '../../../shared/ui/badge'
import { ApiClient } from '../../../shared/lib/api-client'
import { formatCurrency } from '../../../shared/lib/date-utils'
import { CategoryType } from '../../../entities/category/model/types'
import { Plus, Trash2, Edit2, Check, X } from 'lucide-react'

interface CategoriesWidgetProps {
  month: number
  year: number
  onCategoriesUpdate?: () => void
}

export function CategoriesWidget({ month, year, onCategoriesUpdate }: CategoriesWidgetProps) {
  const [categories, setCategories] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingCategory, setEditingCategory] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    color: '#3b82f6',
    type: CategoryType.VARIABLE,
    amount: '',
    isRecurring: false
  })

  useEffect(() => {
    loadCategories()
  }, [month, year])

  const loadCategories = async () => {
    try {
      const data = await ApiClient.getCategories(month, year)
      setCategories(data as any[])
    } catch (error) {
      console.error('Error loading categories:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.amount) return

    setIsLoading(true)
    try {
      await ApiClient.createCategory({
        ...formData,
        amount: parseFloat(formData.amount),
        month,
        year
      })
      await loadCategories()
      // Notify parent component
      if (onCategoriesUpdate) {
        onCategoriesUpdate()
      }
      setFormData({
        name: '',
        color: '#3b82f6',
        type: CategoryType.VARIABLE,
        amount: '',
        isRecurring: false
      })
      setShowForm(false)
    } catch (error) {
      console.error('Error creating category:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await ApiClient.deleteCategory(id)
      await loadCategories()
      if (onCategoriesUpdate) {
        onCategoriesUpdate()
      }
    } catch (error) {
      console.error('Error deleting category:', error)
    }
  }

  const handleEdit = (category: any) => {
    setEditingCategory(category.id)
    setFormData({
      name: category.name,
      color: category.color,
      type: category.type,
      amount: category.amount.toString(),
      isRecurring: category.isRecurring
    })
    setShowForm(true)
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.amount || !editingCategory) return

    setIsLoading(true)
    try {
      await ApiClient.updateCategory(editingCategory, {
        ...formData,
        amount: parseFloat(formData.amount)
      })
      await loadCategories()
      if (onCategoriesUpdate) {
        onCategoriesUpdate()
      }
      setFormData({
        name: '',
        color: '#3b82f6',
        type: CategoryType.VARIABLE,
        amount: '',
        isRecurring: false
      })
      setEditingCategory(null)
      setShowForm(false)
    } catch (error) {
      console.error('Error updating category:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancelEdit = () => {
    setEditingCategory(null)
    setShowForm(false)
    setFormData({
      name: '',
      color: '#3b82f6',
      type: CategoryType.VARIABLE,
      amount: '',
      isRecurring: false
    })
  }

  const createRecurringCategories = async () => {
    try {
      await ApiClient.createRecurringCategories(month, year)
      await loadCategories()
    } catch (error) {
      console.error('Error creating recurring categories:', error)
    }
  }

  const getTotalSpent = (category: any) => {
    return category.expenses?.reduce((sum: number, expense: any) => sum + expense.amount, 0) || 0
  }

  const getProgress = (category: any) => {
    const spent = getTotalSpent(category)
    return Math.min((spent / category.amount) * 100, 100)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Категории</span>
          <Button
            size="sm"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus className="w-4 h-4 mr-1" />
            Добавить категорию
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {showForm && (
          <form onSubmit={editingCategory ? handleUpdate : handleSubmit} className="space-y-4 p-4 border rounded-lg">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Название</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Название категории"
                />
              </div>
              <div>
                <Label htmlFor="amount">Сумма</Label>
                <Input
                  id="amount"
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="Сумма бюджета"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="type">Тип</Label>
                <select
                  id="type"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as CategoryType })}
                  className="w-full px-3 py-2 border rounded-md"
                >
                  <option value={CategoryType.VARIABLE}>Переменная</option>
                  <option value={CategoryType.FIXED}>Фиксированная</option>
                </select>
              </div>
              <div>
                <Label htmlFor="color">Цвет</Label>
                <input
                  id="color"
                  type="color"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  className="w-full h-10 border rounded-md"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                id="recurring"
                type="checkbox"
                checked={formData.isRecurring}
                onChange={(e) => setFormData({ ...formData, isRecurring: e.target.checked })}
              />
              <Label htmlFor="recurring">Повторять ежемесячно</Label>
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (editingCategory ? 'Обновление...' : 'Создание...') : (editingCategory ? 'Обновить категорию' : 'Создать категорию')}
              </Button>
              <Button type="button" variant="outline" onClick={editingCategory ? handleCancelEdit : () => setShowForm(false)}>
                Отмена
              </Button>
            </div>
          </form>
        )}

        <div className="space-y-3">
          {categories.map((category) => {
            const spent = getTotalSpent(category)
            const progress = getProgress(category)
            
            return (
              <div key={category.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                    <span className="font-medium">{category.name}</span>
                  </div>
                  <div className="flex gap-1 items-center">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(category)}
                      className="p-1 h-8 w-8"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(category.id)}
                      className="p-1 h-8 w-8"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="flex gap-2 mb-2">
                  <Badge variant={category.type === CategoryType.FIXED ? 'secondary' : 'outline'}>
                    {category.type}
                  </Badge>
                  {category.isRecurring && (
                    <Badge variant="outline">Recurring</Badge>
                  )}
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{formatCurrency(spent)} потрачено</span>
                    <span>{formatCurrency(category.amount)} бюджет</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {progress.toFixed(1)}% использовано
                  </div>
                </div>
              </div>
            )
          })}
          
          {categories.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              Категории еще не созданы. Добавьте первую категорию для отслеживания расходов.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
