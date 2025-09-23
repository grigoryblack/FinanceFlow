import { NextRequest, NextResponse } from 'next/server'
import { BudgetService } from '../../../entities/budget/api/budget-service'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const month = parseInt(searchParams.get('month') || '0')
    const year = parseInt(searchParams.get('year') || '0')

    if (!month || !year) {
      return NextResponse.json(
        { error: 'Month and year are required' },
        { status: 400 }
      )
    }

    const budget = await BudgetService.getBudgetByMonth(month, year)
    return NextResponse.json(budget)
  } catch (error) {
    console.error('Error fetching budget:', error)
    return NextResponse.json(
      { error: 'Failed to fetch budget' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { income, month, year } = body

    if (!income || !month || !year) {
      return NextResponse.json(
        { error: 'Income, month, and year are required' },
        { status: 400 }
      )
    }

    const budget = await BudgetService.upsertBudget({ income, month, year })
    return NextResponse.json(budget, { status: 201 })
  } catch (error) {
    console.error('Error creating/updating budget:', error)
    return NextResponse.json(
      { error: 'Failed to create/update budget' },
      { status: 500 }
    )
  }
}
