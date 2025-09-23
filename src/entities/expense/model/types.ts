export interface Expense {
  id: string
  description: string
  amount: number
  categoryId: string
  date: Date
  createdAt: Date
  updatedAt: Date
  category?: {
    id: string
    name: string
    color: string
    type: string
    amount: number
    isRecurring: boolean
    month: number
    year: number
    createdAt: Date
    updatedAt: Date
  }
}

export interface CreateExpenseData {
  description: string
  amount: number
  categoryId: string
  date?: Date
}
