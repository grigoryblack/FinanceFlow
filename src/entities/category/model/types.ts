import { CategoryType as PrismaCategoryType } from '@prisma/client'

export const CategoryType = PrismaCategoryType

export type CategoryType = PrismaCategoryType

export interface Category {
  id: string
  name: string
  color: string
  type: CategoryType
  amount: number
  isRecurring: boolean
  month: number
  year: number
  createdAt: Date
  updatedAt: Date
  expenses?: Expense[]
}

export interface Expense {
  id: string
  description: string
  amount: number
  categoryId: string
  date: Date
  createdAt: Date
  updatedAt: Date
  category?: Category
}

export interface CreateCategoryData {
  name: string
  color: string
  type: CategoryType
  amount: number
  isRecurring?: boolean
  month: number
  year: number
}

export interface UpdateCategoryData {
  name?: string
  color?: string
  type?: CategoryType
  amount?: number
  isRecurring?: boolean
}

export interface CreateExpenseData {
  description: string
  amount: number
  categoryId: string
  date?: Date
}
