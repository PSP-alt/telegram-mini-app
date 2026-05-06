import type { ReactNode } from 'react'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen px-4 py-6 max-w-md mx-auto">
      {children}
    </div>
  )
}
