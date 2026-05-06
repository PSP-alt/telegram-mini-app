const express = require('express')
const { validateInitData } = require('../middleware/validateInitData')
const { pool } = require('../db')

const router = express.Router()

/**
 * GET /api/users/me
 * Возвращает профиль текущего авторизованного пользователя.
 */
router.get('/me', validateInitData, async (req, res) => {
  const { id: telegramId } = req.telegramUser

  try {
    const { rows } = await pool.query(
      'SELECT * FROM users WHERE telegram_id = $1',
      [telegramId],
    )

    if (rows.length === 0) {
      return res.status(404).json({ message: 'User not found. Please call /api/auth first.' })
    }

    return res.json({ user: rows[0] })
  } catch (err) {
    console.error('Get user error:', err)
    return res.status(500).json({ message: 'Internal server error' })
  }
})

module.exports = router
