import { NextRequest, NextResponse } from 'next/server'
import { SavingsService } from '../../../../entities/savings/api/savings-service'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const savingsGoal = await SavingsService.getSavingsGoalById(params.id)
    
    if (!savingsGoal) {
      return NextResponse.json(
        { error: 'Savings goal not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(savingsGoal)
  } catch (error) {
    console.error('Error fetching savings goal:', error)
    return NextResponse.json(
      { error: 'Failed to fetch savings goal' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { name, targetAmount, deadline } = body

    const savingsGoal = await SavingsService.updateSavingsGoal(params.id, {
      name,
      targetAmount,
      deadline: deadline ? new Date(deadline) : undefined
    })

    return NextResponse.json(savingsGoal)
  } catch (error) {
    console.error('Error updating savings goal:', error)
    return NextResponse.json(
      { error: 'Failed to update savings goal' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await SavingsService.deleteSavingsGoal(params.id)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting savings goal:', error)
    return NextResponse.json(
      { error: 'Failed to delete savings goal' },
      { status: 500 }
    )
  }
}
