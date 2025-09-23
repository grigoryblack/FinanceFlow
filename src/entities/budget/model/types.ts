export interface Budget {
  id: string
  income: number
  month: number
  year: number
  createdAt: Date
  updatedAt: Date
}

export interface CreateBudgetData {
  income: number
  month: number
  year: number
}

export interface UpdateBudgetData {
  income?: number
}
