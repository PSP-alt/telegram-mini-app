import { useEffect, useState } from 'react'
import { Layout } from '@/components/Layout'
import { UserCard } from '@/components/UserCard'
import { Loader } from '@/components/Loader'
import { useTelegram } from '@/hooks/useTelegram'
import { api, type AppUser } from '@/services/api'

export function Home() {
  const { webApp, initData, isReady } = useTelegram()
  const [appUser, setAppUser] = useState<AppUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isReady || !initData) return

    const authenticate = async () => {
      try {
        const { user } = await api.auth(initData)
        setAppUser(user)

        // Показываем MainButton после успешной авторизации
        if (webApp) {
          webApp.MainButton.text = 'Продолжить'
          webApp.MainButton.show()
          webApp.MainButton.onClick(() => {
            webApp.HapticFeedback.impactOccurred('light')
            // TODO: переход к следующему экрану
          })
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ошибка авторизации')
      } finally {
        setLoading(false)
      }
    }

    authenticate()
  }, [isReady, initData, webApp])

  if (loading) return <Loader />

  if (error) {
    return (
      <Layout>
        <div className="tg-card text-center">
          <p className="text-2xl mb-2">⚠️</p>
          <p className="font-semibold mb-1">Ошибка</p>
          <p className="tg-hint text-sm">{error}</p>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6" style={{ color: 'var(--tg-theme-text-color)' }}>
        Добро пожаловать!
      </h1>

      {appUser && <UserCard user={appUser} />}

      <div className="mt-6 space-y-3">
        <div className="tg-card">
          <p className="font-medium mb-1">О приложении</p>
          <p className="tg-hint text-sm">
            Это ваш Telegram Mini App MVP. Здесь вы можете добавить любую функциональность.
          </p>
        </div>

        <div className="tg-card">
          <p className="font-medium mb-2">Статус</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-sm tg-hint">Авторизован через Telegram</span>
          </div>
        </div>
      </div>
    </Layout>
  )
}
