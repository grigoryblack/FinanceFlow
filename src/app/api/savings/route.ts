import { NextRequest, NextResponse } from 'next/server'
import { SavingsService } from '../../../entities/savings/api/savings-service'

export async function GET() {
  try {
    const savingsGoals = await SavingsService.getAllSavingsGoals()
    return NextResponse.json(savingsGoals)
  } catch (error) {
    console.error('Error fetching savings goals:', error)
    return NextResponse.json(
      { error: 'Failed to fetch savings goals' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, targetAmount, deadline } = body

    if (!name || !targetAmount) {
      return NextResponse.json(
        { error: 'Name and targetAmount are required' },
        { status: 400 }
      )
    }

    const savingsGoal = await SavingsService.createSavingsGoal({
      name,
      targetAmount,
      deadline: deadline ? new Date(deadline) : undefined
    })

    return NextResponse.json(savingsGoal, { status: 201 })
  } catch (error) {
    console.error('Error creating savings goal:', error)
    return NextResponse.json(
      { error: 'Failed to create savings goal' },
      { status: 500 }
    )
  }
}
