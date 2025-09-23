import { NextRequest, NextResponse } from 'next/server'
import { ExpenseService } from '../../../../entities/expense/api/expense-service'

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await ExpenseService.deleteExpense(params.id)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting expense:', error)
    return NextResponse.json(
      { error: 'Failed to delete expense' },
      { status: 500 }
    )
  }
}
