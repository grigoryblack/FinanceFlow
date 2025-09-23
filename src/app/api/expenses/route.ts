import { NextRequest, NextResponse } from 'next/server'
import { ExpenseService } from '../../../entities/expense/api/expense-service'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const month = parseInt(searchParams.get('month') || '0')
    const year = parseInt(searchParams.get('year') || '0')
    const categoryId = searchParams.get('categoryId')

    if (categoryId) {
      const expenses = await ExpenseService.getExpensesByCategory(categoryId)
      return NextResponse.json(expenses)
    }

    if (!month || !year) {
      return NextResponse.json(
        { error: 'Month and year are required when not filtering by category' },
        { status: 400 }
      )
    }

    const expenses = await ExpenseService.getExpensesByMonth(month, year)
    return NextResponse.json(expenses)
  } catch (error) {
    console.error('Error fetching expenses:', error)
    return NextResponse.json(
      { error: 'Failed to fetch expenses' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { description, amount, categoryId, date } = body

    if (!description || !amount || !categoryId) {
      return NextResponse.json(
        { error: 'Description, amount, and categoryId are required' },
        { status: 400 }
      )
    }

    const expense = await ExpenseService.createExpense({
      description,
      amount,
      categoryId,
      date: date ? new Date(date) : undefined
    })

    return NextResponse.json(expense, { status: 201 })
  } catch (error) {
    console.error('Error creating expense:', error)
    return NextResponse.json(
      { error: 'Failed to create expense' },
      { status: 500 }
    )
  }
}
