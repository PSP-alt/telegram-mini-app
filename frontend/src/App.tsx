import { useTelegram } from '@/hooks/useTelegram'
import { Home } from '@/pages/Home'
import { Loader } from '@/components/Loader'

export function App() {
  const { isReady } = useTelegram()

  if (!isReady) return <Loader />

  return <Home />
}
