const BASE_URL = import.meta.env.VITE_API_URL ?? '/api'

interface ApiOptions {
  initData: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: unknown
}

async function request<T>(endpoint: string, options: ApiOptions): Promise<T> {
  const { initData, method = 'GET', body } = options

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      // Telegram initData передаётся в заголовке для валидации на бэкенде
      'X-Telegram-Init-Data': initData,
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown error' }))
    throw new Error(error.message ?? `HTTP ${response.status}`)
  }

  return response.json() as Promise<T>
}

export interface AppUser {
  id: number
  telegram_id: number
  first_name: string
  last_name: string | null
  username: string | null
  photo_url: string | null
  created_at: string
}

export const api = {
  /** Аутентификация / создание пользователя по initData */
  auth: (initData: string) =>
    request<{ user: AppUser; token: string }>('/auth', { initData, method: 'POST' }),

  /** Получить текущего пользователя */
  getMe: (initData: string) =>
    request<{ user: AppUser }>('/users/me', { initData }),
}
