require('dotenv').config()
const express = require('express')
const cors = require('cors')
const authRouter = require('./routes/auth')
const usersRouter = require('./routes/users')

const app = express()
const PORT = process.env.PORT ?? 3001

// CORS: в продакшне замените origin на домен вашего фронтенда
app.use(cors({
  origin: process.env.FRONTEND_URL ?? 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}))

app.use(express.json())

// Health check
app.get('/health', (_req, res) => res.json({ status: 'ok' }))

// API маршруты
app.use('/api/auth', authRouter)
app.use('/api/users', usersRouter)

// Глобальный обработчик ошибок
app.use((err, _req, res, _next) => {
  console.error('Unhandled error:', err)
  res.status(500).json({ message: 'Internal server error' })
})

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`)
})
