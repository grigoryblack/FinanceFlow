'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../shared/ui/tabs'
import { FinancePage } from '../../../pages/finance/ui/finance-page'
import { AnalyticsPage } from '../../../pages/analytics/ui/analytics-page'
import { Wallet, BarChart3, Menu, X } from 'lucide-react'
import { Button } from '../../../shared/ui/button'

export function FinanceApp() {
  const [activeTab, setActiveTab] = useState('finance')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Десктопная навигация */}
      <div className="hidden md:block">
        <div className="bg-white border-b shadow-sm">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-2">
                <Wallet className="h-8 w-8 text-blue-600" />
                <h1 className="text-xl font-bold text-gray-900">FinanceFlow</h1>
              </div>
              
              <nav className="flex space-x-8">
                <button
                  onClick={() => setActiveTab('finance')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-xl font-medium transition-colors ${
                    activeTab === 'finance'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Wallet className="h-5 w-5" />
                  <span>Финансы</span>
                </button>
                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-xl font-medium transition-colors ${
                    activeTab === 'analytics'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <BarChart3 className="h-5 w-5" />
                  <span>Аналитика</span>
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Мобильный заголовок */}
      <div className="md:hidden">
        <div className="bg-white border-b shadow-sm">
          <div className="px-4">
            <div className="flex items-center justify-center h-16">
              <div className="flex items-center space-x-2">
                <Wallet className="h-6 w-6 text-blue-600" />
                <h1 className="text-lg font-bold text-gray-900">FinanceFlow</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Контент */}
      <div className="pb-20 md:pb-0 min-h-[calc(100vh-4rem)] md:min-h-0">
        {activeTab === 'finance' && <FinancePage />}
        {activeTab === 'analytics' && <AnalyticsPage />}
      </div>

      {/* Нижняя навигация для мобильных */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50">
        <div className="grid grid-cols-2 h-16">
          <button
            onClick={() => setActiveTab('finance')}
            className={`flex flex-col items-center justify-center py-2 px-2 text-xs font-medium transition-colors ${
              activeTab === 'finance'
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Wallet className="h-6 w-6 mb-1" />
            <span className="text-xs">Финансы</span>
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex flex-col items-center justify-center py-2 px-2 text-xs font-medium transition-colors ${
              activeTab === 'analytics'
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <BarChart3 className="h-6 w-6 mb-1" />
            <span className="text-xs">Аналитика</span>
          </button>
        </div>
      </div>
    </div>
  )
}
