import { useEffect, useState } from 'react'

interface TelegramUser {
  id: number
  first_name: string
  last_name?: string
  username?: string
  photo_url?: string
  language_code?: string
}

interface UseTelegramReturn {
  webApp: typeof window.Telegram.WebApp | null
  user: TelegramUser | null
  initData: string
  colorScheme: 'light' | 'dark'
  isReady: boolean
}

declare global {
  interface Window {
    Telegram: {
      WebApp: {
        initData: string
        initDataUnsafe: { user?: TelegramUser }
        colorScheme: 'light' | 'dark'
        ready: () => void
        expand: () => void
        close: () => void
        MainButton: {
          text: string
          show: () => void
          hide: () => void
          onClick: (fn: () => void) => void
          offClick: (fn: () => void) => void
          showProgress: (leaveActive?: boolean) => void
          hideProgress: () => void
        }
        BackButton: {
          show: () => void
          hide: () => void
          onClick: (fn: () => void) => void
          offClick: (fn: () => void) => void
        }
        HapticFeedback: {
          impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void
          notificationOccurred: (type: 'error' | 'success' | 'warning') => void
        }
        onEvent: (event: string, fn: () => void) => void
        offEvent: (event: string, fn: () => void) => void
      }
    }
  }
}

export function useTelegram(): UseTelegramReturn {
  const [isReady, setIsReady] = useState(false)

  const webApp = typeof window !== 'undefined' ? window.Telegram?.WebApp ?? null : null
  const user = webApp?.initDataUnsafe?.user ?? null
  const initData = webApp?.initData ?? ''
  const colorScheme = webApp?.colorScheme ?? 'light'

  useEffect(() => {
    if (!webApp) return

    // Сигнализируем Telegram, что приложение готово
    webApp.ready()
    // Раскрываем на весь экран
    webApp.expand()
    setIsReady(true)
  }, [webApp])

  return { webApp, user, initData, colorScheme, isReady }
}
