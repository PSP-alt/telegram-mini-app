const express = require('express')
const { validateInitData } = require('../middleware/validateInitData')
const { pool } = require('../db')

const router = express.Router()

/**
 * POST /api/auth
 * Создаёт или обновляет пользователя на основе валидированного initData.
 * Возвращает данные пользователя из БД.
 */
router.post('/', validateInitData, async (req, res) => {
  const tgUser = req.telegramUser

  try {
    // UPSERT: создаём пользователя или обновляем его данные при повторном входе
    const { rows } = await pool.query(
      `INSERT INTO users (telegram_id, first_name, last_name, username, photo_url, language_code)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (telegram_id) DO UPDATE SET
         first_name    = EXCLUDED.first_name,
         last_name     = EXCLUDED.last_name,
         username      = EXCLUDED.username,
         photo_url     = EXCLUDED.photo_url,
         language_code = EXCLUDED.language_code
       RETURNING *`,
      [
        tgUser.id,
        tgUser.first_name,
        tgUser.last_name ?? null,
        tgUser.username ?? null,
        tgUser.photo_url ?? null,
        tgUser.language_code ?? null,
      ],
    )

    return res.json({ user: rows[0] })
  } catch (err) {
    console.error('Auth error:', err)
    return res.status(500).json({ message: 'Internal server error' })
  }
})

module.exports = router
