import { NextRequest, NextResponse } from 'next/server'
import { SavingsService } from '../../../../entities/savings/api/savings-service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { amount, type, description, savingsGoalId, date } = body

    if (!amount || !type || !savingsGoalId) {
      return NextResponse.json(
        { error: 'Amount, type, and savingsGoalId are required' },
        { status: 400 }
      )
    }

    if (!['DEPOSIT', 'WITHDRAWAL'].includes(type)) {
      return NextResponse.json(
        { error: 'Type must be either DEPOSIT or WITHDRAWAL' },
        { status: 400 }
      )
    }

    const transaction = await SavingsService.createTransaction({
      amount,
      type,
      description,
      savingsGoalId,
      date: date ? new Date(date) : undefined
    })

    return NextResponse.json(transaction, { status: 201 })
  } catch (error) {
    console.error('Error creating savings transaction:', error)
    return NextResponse.json(
      { error: 'Failed to create savings transaction' },
      { status: 500 }
    )
  }
}
