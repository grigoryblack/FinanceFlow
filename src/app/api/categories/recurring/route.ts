import { NextRequest, NextResponse } from 'next/server'
import { CategoryService } from '../../../../entities/category/api/category-service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { month, year } = body

    if (!month || !year) {
      return NextResponse.json(
        { error: 'Month and year are required' },
        { status: 400 }
      )
    }

    const categories = await CategoryService.createRecurringCategories(month, year)
    return NextResponse.json(categories, { status: 201 })
  } catch (error) {
    console.error('Error creating recurring categories:', error)
    return NextResponse.json(
      { error: 'Failed to create recurring categories' },
      { status: 500 }
    )
  }
}
