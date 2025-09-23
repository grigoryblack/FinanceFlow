import { prisma } from '../../../shared/lib/prisma'
import type { SavingsGoal, SavingsTransaction, CreateSavingsGoalData, UpdateSavingsGoalData, CreateSavingsTransactionData, TransactionType } from '../model/types'

export class SavingsService {
  static async getAllSavingsGoals(): Promise<SavingsGoal[]> {
    const goals = await prisma.savingsGoal.findMany({
      include: {
        transactions: {
          orderBy: {
            date: 'desc'
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return goals.map(goal => ({
      ...goal,
      targetAmount: Number(goal.targetAmount),
      currentAmount: Number(goal.currentAmount),
      transactions: goal.transactions?.map(transaction => ({
        ...transaction,
        amount: Number(transaction.amount)
      }))
    }))
  }

  static async getSavingsGoalById(id: string): Promise<SavingsGoal | null> {
    const goal = await prisma.savingsGoal.findUnique({
      where: { id },
      include: {
        transactions: {
          orderBy: {
            date: 'desc'
          }
        }
      }
    })

    if (!goal) return null

    return {
      ...goal,
      targetAmount: Number(goal.targetAmount),
      currentAmount: Number(goal.currentAmount),
      transactions: goal.transactions?.map(transaction => ({
        ...transaction,
        amount: Number(transaction.amount)
      }))
    }
  }

  static async createSavingsGoal(data: CreateSavingsGoalData): Promise<SavingsGoal> {
    const goal = await prisma.savingsGoal.create({
      data: {
        name: data.name,
        targetAmount: data.targetAmount,
        deadline: data.deadline
      },
      include: {
        transactions: true
      }
    })

    return {
      ...goal,
      targetAmount: Number(goal.targetAmount),
      currentAmount: Number(goal.currentAmount),
      transactions: goal.transactions?.map(transaction => ({
        ...transaction,
        amount: Number(transaction.amount)
      }))
    }
  }

  static async updateSavingsGoal(id: string, data: UpdateSavingsGoalData): Promise<SavingsGoal> {
    const goal = await prisma.savingsGoal.update({
      where: { id },
      data,
      include: {
        transactions: {
          orderBy: {
            date: 'desc'
          }
        }
      }
    })

    return {
      ...goal,
      targetAmount: Number(goal.targetAmount),
      currentAmount: Number(goal.currentAmount),
      transactions: goal.transactions?.map(transaction => ({
        ...transaction,
        amount: Number(transaction.amount)
      }))
    }
  }

  static async deleteSavingsGoal(id: string): Promise<void> {
    await prisma.savingsGoal.delete({
      where: { id }
    })
  }

  static async createTransaction(data: CreateSavingsTransactionData): Promise<SavingsTransaction> {
    const transaction = await prisma.savingsTransaction.create({
      data: {
        amount: data.amount,
        type: data.type,
        description: data.description,
        savingsGoalId: data.savingsGoalId,
        date: data.date || new Date()
      },
      include: {
        savingsGoal: true
      }
    })

    // Update savings goal current amount
    const amountChange = data.type === 'DEPOSIT' ? data.amount : -data.amount
    await prisma.savingsGoal.update({
      where: { id: data.savingsGoalId },
      data: {
        currentAmount: {
          increment: amountChange
        }
      }
    })

    return {
      ...transaction,
      amount: Number(transaction.amount),
      savingsGoal: transaction.savingsGoal ? {
        ...transaction.savingsGoal,
        targetAmount: Number(transaction.savingsGoal.targetAmount),
        currentAmount: Number(transaction.savingsGoal.currentAmount)
      } : undefined
    }
  }

  static async deleteTransaction(id: string): Promise<void> {
    const transaction = await prisma.savingsTransaction.findUnique({
      where: { id }
    })

    if (transaction) {
      // Reverse the amount change
      const amountChange = transaction.type === 'DEPOSIT' ? -Number(transaction.amount) : Number(transaction.amount)
      await prisma.savingsGoal.update({
        where: { id: transaction.savingsGoalId },
        data: {
          currentAmount: {
            increment: amountChange
          }
        }
      })

      await prisma.savingsTransaction.delete({
        where: { id }
      })
    }
  }
}
