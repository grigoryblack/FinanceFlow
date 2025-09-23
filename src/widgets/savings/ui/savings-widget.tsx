'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../shared/ui/card'
import { Button } from '../../../shared/ui/button'
import { Input } from '../../../shared/ui/input'
import { Label } from '../../../shared/ui/label'
import { Progress } from '../../../shared/ui/progress'
import { Badge } from '../../../shared/ui/badge'
import { ApiClient } from '../../../shared/lib/api-client'
import { formatCurrency, formatDate } from '../../../shared/lib/date-utils'
import { Plus, Trash2, TrendingUp, TrendingDown } from 'lucide-react'

export function SavingsWidget() {
  const [savingsGoals, setSavingsGoals] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showGoalForm, setShowGoalForm] = useState(false)
  const [showTransactionForm, setShowTransactionForm] = useState<string | null>(null)
  const [goalForm, setGoalForm] = useState({
    name: '',
    targetAmount: '',
    deadline: ''
  })
  const [transactionForm, setTransactionForm] = useState({
    amount: '',
    type: 'DEPOSIT',
    description: ''
  })

  useEffect(() => {
    loadSavingsGoals()
  }, [])

  const loadSavingsGoals = async () => {
    try {
      const data = await ApiClient.getSavingsGoals()
      setSavingsGoals(data as any[])
    } catch (error) {
      console.error('Error loading savings goals:', error)
    }
  }

  const handleCreateGoal = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!goalForm.name || !goalForm.targetAmount) return

    setIsLoading(true)
    try {
      await ApiClient.createSavingsGoal({
        name: goalForm.name,
        targetAmount: parseFloat(goalForm.targetAmount),
        deadline: goalForm.deadline ? goalForm.deadline : undefined
      })
      await loadSavingsGoals()
      setGoalForm({ name: '', targetAmount: '', deadline: '' })
      setShowGoalForm(false)
    } catch (error) {
      console.error('Error creating savings goal:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateTransaction = async (e: React.FormEvent, goalId: string) => {
    e.preventDefault()
    if (!transactionForm.amount) return

    setIsLoading(true)
    try {
      await ApiClient.createSavingsTransaction({
        amount: parseFloat(transactionForm.amount),
        type: transactionForm.type,
        description: transactionForm.description,
        savingsGoalId: goalId
      })
      await loadSavingsGoals()
      setTransactionForm({ amount: '', type: 'DEPOSIT', description: '' })
      setShowTransactionForm(null)
    } catch (error) {
      console.error('Error creating transaction:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteGoal = async (id: string) => {
    try {
      await ApiClient.deleteSavingsGoal(id)
      await loadSavingsGoals()
    } catch (error) {
      console.error('Error deleting savings goal:', error)
    }
  }

  const getProgress = (goal: any) => {
    return goal.targetAmount > 0 ? (goal.currentAmount / goal.targetAmount) * 100 : 0
  }

  const isOverdue = (goal: any) => {
    if (!goal.deadline) return false
    return new Date(goal.deadline) < new Date() && goal.currentAmount < goal.targetAmount
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Цели накоплений</span>
          <Button
            size="sm"
            onClick={() => setShowGoalForm(!showGoalForm)}
          >
            <Plus className="w-4 h-4 mr-1" />
            Добавить цель
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {showGoalForm && (
          <form onSubmit={handleCreateGoal} className="space-y-4 p-4 border rounded-lg">
            <div>
              <Label htmlFor="goalName">Название цели</Label>
              <Input
                id="goalName"
                value={goalForm.name}
                onChange={(e) => setGoalForm({ ...goalForm, name: e.target.value })}
                placeholder="например, Резервный фонд, Отпуск"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="targetAmount">Целевая сумма</Label>
                <Input
                  id="targetAmount"
                  type="number"
                  value={goalForm.targetAmount}
                  onChange={(e) => setGoalForm({ ...goalForm, targetAmount: e.target.value })}
                  placeholder="Целевая сумма"
                />
              </div>
              <div>
                <Label htmlFor="deadline">Срок (необязательно)</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={goalForm.deadline}
                  onChange={(e) => setGoalForm({ ...goalForm, deadline: e.target.value })}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Создание...' : 'Создать цель'}
              </Button>
              <Button type="button" variant="outline" onClick={() => setShowGoalForm(false)}>
                Отмена
              </Button>
            </div>
          </form>
        )}

        <div className="space-y-4">
          {savingsGoals.map((goal) => {
            const progress = getProgress(goal)
            const overdue = isOverdue(goal)
            
            return (
              <div key={goal.id} className="p-4 border rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">{goal.name}</h4>
                    {overdue && <Badge variant="destructive">Просрочено</Badge>}
                    {progress >= 100 && <Badge variant="secondary">Завершено</Badge>}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteGoal(goal.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{formatCurrency(goal.currentAmount)} накоплено</span>
                    <span>{formatCurrency(goal.targetAmount)} цель</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{progress.toFixed(1)}% выполнено</span>
                    {goal.deadline && (
                      <span>Срок: {formatDate(new Date(goal.deadline))}</span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowTransactionForm(goal.id)}
                  >
                    <TrendingUp className="w-4 h-4 mr-1" />
                    Пополнить
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setTransactionForm({ ...transactionForm, type: 'WITHDRAWAL' })
                      setShowTransactionForm(goal.id)
                    }}
                  >
                    <TrendingDown className="w-4 h-4 mr-1" />
                    Снять
                  </Button>
                </div>

                {showTransactionForm === goal.id && (
                  <form
                    onSubmit={(e) => handleCreateTransaction(e, goal.id)}
                    className="space-y-3 p-3 bg-muted rounded-lg"
                  >
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="amount">Сумма</Label>
                        <Input
                          id="amount"
                          type="number"
                          value={transactionForm.amount}
                          onChange={(e) => setTransactionForm({ ...transactionForm, amount: e.target.value })}
                          placeholder="Сумма"
                        />
                      </div>
                      <div>
                        <Label htmlFor="type">Тип</Label>
                        <select
                          id="type"
                          value={transactionForm.type}
                          onChange={(e) => setTransactionForm({ ...transactionForm, type: e.target.value })}
                          className="w-full px-3 py-2 border rounded-md"
                        >
                          <option value="DEPOSIT">Пополнение</option>
                          <option value="WITHDRAWAL">Снятие</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="description">Описание (необязательно)</Label>
                      <Input
                        id="description"
                        value={transactionForm.description}
                        onChange={(e) => setTransactionForm({ ...transactionForm, description: e.target.value })}
                        placeholder="Описание транзакции"
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button type="submit" size="sm" disabled={isLoading}>
                        {isLoading ? 'Добавление...' : 'Добавить транзакцию'}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setShowTransactionForm(null)}
                      >
                        Отмена
                      </Button>
                    </div>
                  </form>
                )}

                {goal.transactions && goal.transactions.length > 0 && (
                  <div className="space-y-2">
                    <h5 className="text-sm font-medium">Последние транзакции</h5>
                    <div className="space-y-1 max-h-32 overflow-y-auto">
                      {goal.transactions.slice(0, 3).map((transaction: any) => (
                        <div key={transaction.id} className="flex justify-between text-xs">
                          <span>
                            {transaction.type === 'DEPOSIT' ? '+' : '-'}
                            {formatCurrency(transaction.amount)}
                            {transaction.description && ` - ${transaction.description}`}
                          </span>
                          <span className="text-muted-foreground">
                            {formatDate(new Date(transaction.date))}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}

          {savingsGoals.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              Цели накоплений еще не созданы. Добавьте первую цель для начала накоплений!
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
