export class ApiClient {
  private static baseUrl = '/api'

  private static async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`
    
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Unknown error' }))
      throw new Error(error.error || `HTTP ${response.status}`)
    }

    return response.json()
  }

  // Budget API
  static async getBudget(month: number, year: number) {
    return this.request(`/budget?month=${month}&year=${year}`)
  }

  static async upsertBudget(data: { income: number; month: number; year: number }) {
    return this.request('/budget', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // Categories API
  static async getCategories(month: number, year: number) {
    return this.request(`/categories?month=${month}&year=${year}`)
  }

  static async createCategory(data: any) {
    return this.request('/categories', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  static async updateCategory(id: string, data: any) {
    return this.request(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  static async deleteCategory(id: string) {
    return this.request(`/categories/${id}`, {
      method: 'DELETE',
    })
  }

  static async createRecurringCategories(month: number, year: number) {
    return this.request('/categories/recurring', {
      method: 'POST',
      body: JSON.stringify({ month, year }),
    })
  }

  // Expenses API
  static async getExpenses(month: number, year: number) {
    return this.request(`/expenses?month=${month}&year=${year}`)
  }

  static async getExpensesByCategory(categoryId: string) {
    return this.request(`/expenses?categoryId=${categoryId}`)
  }

  static async createExpense(data: any) {
    return this.request('/expenses', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  static async deleteExpense(id: string) {
    return this.request(`/expenses/${id}`, {
      method: 'DELETE',
    })
  }

  // Savings API
  static async getSavingsGoals() {
    return this.request('/savings')
  }

  static async getSavingsGoal(id: string) {
    return this.request(`/savings/${id}`)
  }

  static async createSavingsGoal(data: any) {
    return this.request('/savings', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  static async updateSavingsGoal(id: string, data: any) {
    return this.request(`/savings/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  static async deleteSavingsGoal(id: string) {
    return this.request(`/savings/${id}`, {
      method: 'DELETE',
    })
  }

  static async createSavingsTransaction(data: any) {
    return this.request('/savings/transactions', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  static async deleteSavingsTransaction(id: string) {
    return this.request(`/savings/transactions/${id}`, {
      method: 'DELETE',
    })
  }
}
