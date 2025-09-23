'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './button'

interface MonthNavigationProps {
  currentMonth: number
  currentYear: number
  onMonthChange: (month: number) => void
  onYearChange: (year: number) => void
}

export function MonthNavigation({ 
  currentMonth, 
  currentYear, 
  onMonthChange, 
  onYearChange 
}: MonthNavigationProps) {
  const [showDropdown, setShowDropdown] = useState(false)

  const months = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ]

  const handlePrevious = () => {
    if (currentMonth === 1) {
      onMonthChange(12)
      onYearChange(currentYear - 1)
    } else {
      onMonthChange(currentMonth - 1)
    }
  }

  const handleNext = () => {
    if (currentMonth === 12) {
      onMonthChange(1)
      onYearChange(currentYear + 1)
    } else {
      onMonthChange(currentMonth + 1)
    }
  }

  const handleMonthSelect = (month: number) => {
    onMonthChange(month)
    setShowDropdown(false)
  }

  const handleYearSelect = (year: number) => {
    onYearChange(year)
    setShowDropdown(false)
  }

  return (
    <div className="relative flex items-center gap-1">
      <Button
        variant="ghost"
        size="sm"
        onClick={handlePrevious}
        className="p-1 h-8 w-8"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="px-3 py-1 text-sm font-medium hover:bg-gray-100 rounded-md transition-colors min-w-[120px] text-center"
      >
        {months[currentMonth - 1]} {currentYear}
      </button>
      
      <Button
        variant="ghost"
        size="sm"
        onClick={handleNext}
        className="p-1 h-8 w-8"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>

      {showDropdown && (
        <div className="absolute top-full right-0 mt-1 bg-white border rounded-md shadow-lg z-50 min-w-[200px]">
          <div className="p-2">
            <div className="mb-2">
              <label className="text-xs font-medium text-gray-500 mb-1 block">Месяц</label>
              <div className="grid grid-cols-3 gap-1">
                {months.map((month, index) => (
                  <button
                    key={index}
                    onClick={() => handleMonthSelect(index + 1)}
                    className={`px-2 py-1 text-xs rounded hover:bg-gray-100 ${
                      currentMonth === index + 1 ? 'bg-blue-100 text-blue-700' : ''
                    }`}
                  >
                    {month.slice(0, 3)}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Год</label>
              <div className="grid grid-cols-3 gap-1">
                {Array.from({ length: 6 }, (_, i) => {
                  const year = 2022 + i
                  return (
                    <button
                      key={year}
                      onClick={() => handleYearSelect(year)}
                      className={`px-2 py-1 text-xs rounded hover:bg-gray-100 ${
                        currentYear === year ? 'bg-blue-100 text-blue-700' : ''
                      }`}
                    >
                      {year}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
      
      {showDropdown && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowDropdown(false)}
        />
      )}
    </div>
  )
}
