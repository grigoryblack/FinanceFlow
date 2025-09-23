'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../shared/ui/card'
import { getCurrentMonth, getCurrentYear } from '../../../shared/lib/date-utils'

export function AnalyticsPage() {
  const [currentMonth, setCurrentMonth] = useState(getCurrentMonth())
  const [currentYear, setCurrentYear] = useState(getCurrentYear())

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Аналитика</h1>
        <div className="flex items-center gap-2">
          <select
            value={currentMonth}
            onChange={(e) => setCurrentMonth(Number(e.target.value))}
            className="px-3 py-1 border rounded-md text-sm"
          >
            {Array.from({ length: 12 }, (_, i) => {
              const months = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь']
              return (
                <option key={i + 1} value={i + 1}>
                  {months[i]}
                </option>
              )
            })}
          </select>
          <select
            value={currentYear}
            onChange={(e) => setCurrentYear(Number(e.target.value))}
            className="px-3 py-1 border rounded-md text-sm"
          >
            {Array.from({ length: 5 }, (_, i) => (
              <option key={2022 + i} value={2022 + i}>
                {2022 + i}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Распределение расходов</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center text-muted-foreground">
              График будет реализован с помощью Chart.js
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>План vs Факт</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center text-muted-foreground">
              График будет реализован с помощью Chart.js
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Средние ежедневные траты</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">0 ₽</div>
            <p className="text-sm text-muted-foreground">
              На основе трат текущего месяца
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Месячные тренды</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center text-muted-foreground">
              График трендов будет реализован с помощью Chart.js
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default AnalyticsPage
