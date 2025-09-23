import { NextRequest, NextResponse } from 'next/server'
import { SavingsService } from '../../../../../entities/savings/api/savings-service'

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await SavingsService.deleteTransaction(params.id)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting savings transaction:', error)
    return NextResponse.json(
      { error: 'Failed to delete savings transaction' },
      { status: 500 }
    )
  }
}
