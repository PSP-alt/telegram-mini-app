export function Loader() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div
        className="w-10 h-10 rounded-full border-4 border-t-transparent animate-spin"
        style={{ borderColor: 'var(--tg-theme-button-color)', borderTopColor: 'transparent' }}
      />
    </div>
  )
}
