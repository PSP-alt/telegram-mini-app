import type { AppUser } from '@/services/api'

interface UserCardProps {
  user: AppUser
}

export function UserCard({ user }: UserCardProps) {
  const fullName = [user.first_name, user.last_name].filter(Boolean).join(' ')

  return (
    <div className="tg-card flex items-center gap-4">
      {user.photo_url ? (
        <img
          src={user.photo_url}
          alt={fullName}
          className="w-16 h-16 rounded-full object-cover flex-shrink-0"
        />
      ) : (
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0"
          style={{ backgroundColor: 'var(--tg-theme-button-color)', color: 'var(--tg-theme-button-text-color)' }}
        >
          {user.first_name[0]?.toUpperCase()}
        </div>
      )}

      <div className="min-w-0">
        <p className="font-semibold text-lg truncate" style={{ color: 'var(--tg-theme-text-color)' }}>
          {fullName}
        </p>
        {user.username && (
          <p className="tg-hint text-sm truncate">@{user.username}</p>
        )}
        <p className="tg-hint text-xs mt-1">ID: {user.telegram_id}</p>
      </div>
    </div>
  )
}
