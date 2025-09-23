import { prisma } from '../../../shared/lib/prisma'
import type { Budget, CreateBudgetData, UpdateBudgetData } from '../model/types'

export class BudgetService {
  static async getBudgetByMonth(month: number, year: number): Promise<Budget | null> {
    const budget = await prisma.budget.findUnique({
      where: {
        month_year: {
          month,
          year
        }
      }
    })

    if (!budget) return null

    return {
      ...budget,
      income: Number(budget.income)
    }
  }

  static async createBudget(data: CreateBudgetData): Promise<Budget> {
    const budget = await prisma.budget.create({
      data: {
        income: data.income,
        month: data.month,
        year: data.year
      }
    })

    return {
      ...budget,
      income: Number(budget.income)
    }
  }

  static async updateBudget(month: number, year: number, data: UpdateBudgetData): Promise<Budget> {
    const budget = await prisma.budget.update({
      where: {
        month_year: {
          month,
          year
        }
      },
      data: {
        income: data.income
      }
    })

    return {
      ...budget,
      income: Number(budget.income)
    }
  }

  static async upsertBudget(data: CreateBudgetData): Promise<Budget> {
    const budget = await prisma.budget.upsert({
      where: {
        month_year: {
          month: data.month,
          year: data.year
        }
      },
      update: {
        income: data.income
      },
      create: {
        income: data.income,
        month: data.month,
        year: data.year
      }
    })

    return {
      ...budget,
      income: Number(budget.income)
    }
  }
}
