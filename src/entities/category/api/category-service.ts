import { prisma } from '../../../shared/lib/prisma'
import type { Category, CreateCategoryData, UpdateCategoryData, CategoryType } from '../model/types'

export class CategoryService {
  static async getCategoriesByMonth(month: number, year: number): Promise<Category[]> {
    const categories = await prisma.category.findMany({
      where: {
        month,
        year
      },
      include: {
        expenses: true
      },
      orderBy: {
        createdAt: 'asc'
      }
    })

    return categories.map(category => ({
      ...category,
      amount: Number(category.amount),
      expenses: category.expenses?.map(expense => ({
        ...expense,
        amount: Number(expense.amount)
      }))
    }))
  }

  static async createCategory(data: CreateCategoryData): Promise<Category> {
    const category = await prisma.category.create({
      data: {
        name: data.name,
        color: data.color,
        type: data.type,
        amount: data.amount,
        isRecurring: data.isRecurring || false,
        month: data.month,
        year: data.year
      },
      include: {
        expenses: true
      }
    })

    return {
      ...category,
      amount: Number(category.amount),
      expenses: category.expenses?.map(expense => ({
        ...expense,
        amount: Number(expense.amount)
      }))
    }
  }

  static async updateCategory(id: string, data: UpdateCategoryData): Promise<Category> {
    const category = await prisma.category.update({
      where: { id },
      data,
      include: {
        expenses: true
      }
    })

    return {
      ...category,
      amount: Number(category.amount),
      expenses: category.expenses?.map(expense => ({
        ...expense,
        amount: Number(expense.amount)
      }))
    }
  }

  static async deleteCategory(id: string): Promise<void> {
    await prisma.category.delete({
      where: { id }
    })
  }

  static async createRecurringCategories(month: number, year: number): Promise<Category[]> {
    // Check if categories already exist for this month
    const existingCategories = await prisma.category.findMany({
      where: {
        month,
        year
      }
    })

    // Get all recurring categories from any previous month
    const recurringCategories = await prisma.category.findMany({
      where: {
        isRecurring: true
      },
      distinct: ['name'], // Get unique categories by name
      orderBy: {
        createdAt: 'desc' // Get the most recent version of each recurring category
      }
    })

    // Filter out categories that already exist in current month
    const existingNames = existingCategories.map(cat => cat.name)
    const categoriesToCreate = recurringCategories.filter(
      category => !existingNames.includes(category.name)
    )

    if (categoriesToCreate.length === 0) {
      return []
    }

    // Create categories for current month
    const newCategories = await Promise.all(
      categoriesToCreate.map(category =>
        prisma.category.create({
          data: {
            name: category.name,
            color: category.color,
            type: category.type,
            amount: category.amount,
            isRecurring: true,
            month,
            year
          },
          include: {
            expenses: true
          }
        })
      )
    )

    return newCategories.map(category => ({
      ...category,
      amount: Number(category.amount),
      expenses: category.expenses?.map(expense => ({
        ...expense,
        amount: Number(expense.amount)
      }))
    }))
  }

  static async autoCreateRecurringCategories(month: number, year: number): Promise<void> {
    try {
      await this.createRecurringCategories(month, year)
    } catch (error) {
      console.error('Error auto-creating recurring categories:', error)
    }
  }
}
