import { prisma } from '../../../shared/lib/prisma'
import type { Expense, CreateExpenseData } from '../model/types'

export class ExpenseService {
  static async getExpensesByMonth(month: number, year: number): Promise<Expense[]> {
    const startDate = new Date(year, month - 1, 1)
    const endDate = new Date(year, month, 0, 23, 59, 59)

    const expenses = await prisma.expense.findMany({
      where: {
        date: {
          gte: startDate,
          lte: endDate
        }
      },
      include: {
        category: true
      },
      orderBy: {
        date: 'desc'
      }
    })

    return expenses.map(expense => ({
      ...expense,
      amount: Number(expense.amount),
      category: expense.category ? {
        ...expense.category,
        amount: Number(expense.category.amount)
      } : undefined
    }))
  }

  static async createExpense(data: CreateExpenseData): Promise<Expense> {
    const expense = await prisma.expense.create({
      data: {
        description: data.description,
        amount: data.amount,
        categoryId: data.categoryId,
        date: data.date || new Date()
      },
      include: {
        category: true
      }
    })

    return {
      ...expense,
      amount: Number(expense.amount),
      category: expense.category ? {
        ...expense.category,
        amount: Number(expense.category.amount)
      } : undefined
    }
  }

  static async deleteExpense(id: string): Promise<void> {
    await prisma.expense.delete({
      where: { id }
    })
  }

  static async getExpensesByCategory(categoryId: string): Promise<Expense[]> {
    const expenses = await prisma.expense.findMany({
      where: { categoryId },
      include: {
        category: true
      },
      orderBy: {
        date: 'desc'
      }
    })

    return expenses.map(expense => ({
      ...expense,
      amount: Number(expense.amount),
      category: expense.category ? {
        ...expense.category,
        amount: Number(expense.category.amount)
      } : undefined
    }))
  }
}
