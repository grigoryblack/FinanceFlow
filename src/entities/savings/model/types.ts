import { TransactionType as PrismaTransactionType } from '@prisma/client'

export const TransactionType = PrismaTransactionType

export type TransactionType = PrismaTransactionType

export interface SavingsGoal {
  id: string
  name: string
  targetAmount: number
  currentAmount: number
  deadline?: Date | null
  createdAt: Date
  updatedAt: Date
  transactions?: SavingsTransaction[]
}

export interface SavingsTransaction {
  id: string
  amount: number
  type: TransactionType
  description?: string | null
  savingsGoalId: string
  date: Date
  createdAt: Date
  updatedAt: Date
  savingsGoal?: SavingsGoal
}

export interface CreateSavingsGoalData {
  name: string
  targetAmount: number
  deadline?: Date
}

export interface UpdateSavingsGoalData {
  name?: string
  targetAmount?: number
  deadline?: Date
}

export interface CreateSavingsTransactionData {
  amount: number
  type: TransactionType
  description?: string
  savingsGoalId: string
  date?: Date
}
