import { ApiClient } from './api-client'

export class MonthEndTransferService {
  /**
   * Transfers unspent budget money to savings goals at month end
   * If multiple goals exist, splits the amount equally
   */
  static async transferUnspentToSavings(month: number, year: number): Promise<void> {
    try {
      // Get current month data
      const [categories, savingsGoals] = await Promise.all([
        ApiClient.getCategories(month, year),
        ApiClient.getSavingsGoals()
      ])

      // Calculate total unspent amount
      const totalUnspent = this.calculateUnspentAmount(categories as any[])
      
      if (totalUnspent <= 0) {
        console.log('No unspent money to transfer')
        return
      }

      // Get active savings goals
      const activeGoals = (savingsGoals as any[]).filter(goal => 
        goal.currentAmount < goal.targetAmount
      )

      if (activeGoals.length === 0) {
        console.log('No active savings goals to transfer to')
        return
      }

      // Split amount equally between goals
      const amountPerGoal = totalUnspent / activeGoals.length

      // Create transactions for each goal
      const transferPromises = activeGoals.map(goal =>
        ApiClient.createSavingsTransaction({
          savingsGoalId: goal.id,
          amount: amountPerGoal,
          type: 'deposit',
          description: `Автоперевод неиспользованных средств за ${this.getMonthName(month)} ${year}`
        })
      )

      await Promise.all(transferPromises)

      console.log(`Transferred ${totalUnspent} to ${activeGoals.length} savings goals`)
    } catch (error) {
      console.error('Error transferring unspent money to savings:', error)
      throw error
    }
  }

  /**
   * Calculate total unspent amount from categories
   */
  private static calculateUnspentAmount(categories: any[]): number {
    return categories.reduce((total, category) => {
      const categorySpent = category.expenses?.reduce(
        (sum: number, expense: any) => sum + expense.amount, 
        0
      ) || 0
      const unspent = Math.max(0, category.amount - categorySpent)
      return total + unspent
    }, 0)
  }

  /**
   * Check if it's the last day of the month and auto-transfer if needed
   */
  static async checkAndAutoTransfer(): Promise<void> {
    const now = new Date()
    const tomorrow = new Date(now)
    tomorrow.setDate(tomorrow.getDate() + 1)

    // Check if tomorrow is a new month
    if (tomorrow.getMonth() !== now.getMonth()) {
      const currentMonth = now.getMonth() + 1
      const currentYear = now.getFullYear()
      
      console.log(`Month end detected, transferring unspent money for ${currentMonth}/${currentYear}`)
      await this.transferUnspentToSavings(currentMonth, currentYear)
    }
  }

  /**
   * Get month name in Russian
   */
  private static getMonthName(month: number): string {
    const months = [
      'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
      'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
    ]
    return months[month - 1] || 'Неизвестный месяц'
  }
}
