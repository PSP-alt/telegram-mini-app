const crypto = require('crypto')

/**
 * Проверяет подлинность Telegram initData по алгоритму HMAC-SHA256.
 * Документация: https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
 */
function verifyInitData(rawInitData, botToken) {
  if (!rawInitData) return null

  const params = new URLSearchParams(rawInitData)
  const hash = params.get('hash')
  if (!hash) return null

  // Формируем data-check-string: все поля кроме hash, отсортированные по ключу
  params.delete('hash')
  const dataCheckString = [...params.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join('\n')

  // secret_key = HMAC-SHA256("WebAppData", BOT_TOKEN)
  const secretKey = crypto.createHmac('sha256', 'WebAppData').update(botToken).digest()
  const expectedHash = crypto.createHmac('sha256', secretKey).update(dataCheckString).digest('hex')

  if (expectedHash !== hash) return null

  // Проверяем свежесть данных (не старше 1 часа)
  const authDate = parseInt(params.get('auth_date') ?? '0', 10)
  const now = Math.floor(Date.now() / 1000)
  if (now - authDate > 3600) return null

  // Возвращаем распарсенные данные пользователя
  const userStr = params.get('user')
  if (!userStr) return null

  try {
    return JSON.parse(userStr)
  } catch {
    return null
  }
}

/** Express middleware — добавляет req.telegramUser или возвращает 401 */
function validateInitData(req, res, next) {
  const rawInitData = req.headers['x-telegram-init-data']
  const botToken = process.env.BOT_TOKEN

  if (!botToken) {
    console.error('BOT_TOKEN не задан в переменных окружения!')
    return res.status(500).json({ message: 'Server configuration error' })
  }

  const user = verifyInitData(rawInitData, botToken)
  if (!user) {
    return res.status(401).json({ message: 'Unauthorized: invalid Telegram init data' })
  }

  req.telegramUser = user
  next()
}

module.exports = { validateInitData, verifyInitData }
