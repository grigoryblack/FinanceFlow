import { NextRequest, NextResponse } from 'next/server'
import { CategoryService } from '../../../entities/category/api/category-service'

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

    const categories = await CategoryService.getCategoriesByMonth(month, year)
    return NextResponse.json(categories)
  } catch (error) {
    console.error('Error fetching categories:', error)
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, color, type, amount, isRecurring, month, year } = body

    if (!name || !color || !type || !amount || !month || !year) {
      return NextResponse.json(
        { error: 'Name, color, type, amount, month, and year are required' },
        { status: 400 }
      )
    }

    const category = await CategoryService.createCategory({
      name,
      color,
      type,
      amount,
      isRecurring,
      month,
      year
    })

    return NextResponse.json(category, { status: 201 })
  } catch (error) {
    console.error('Error creating category:', error)
    return NextResponse.json(
      { error: 'Failed to create category' },
      { status: 500 }
    )
  }
}
