# Telegram Mini App

Fullstack Telegram Mini App — React + Vite + Node.js + PostgreSQL.

## Структура проекта

```
telegram-mini-app/
├── frontend/       # React 18 + Vite + TypeScript + Tailwind CSS
└── backend/        # Node.js + Express + PostgreSQL
```

## Быстрый старт

### 1. Клонировать репозиторий

```bash
git clone https://github.com/psp-alt/telegram-mini-app.git
cd telegram-mini-app
```

### 2. Настроить переменные окружения

```bash
# Бэкенд
cp backend/.env.example backend/.env
# Отредактируйте backend/.env — вставьте BOT_TOKEN и DATABASE_URL

# Фронтенд
cp frontend/.env.example frontend/.env
# При необходимости измените VITE_API_URL
```

### 3. Установить зависимости

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 4. Применить миграции БД

```bash
cd backend
npm run migrate
```

### 5. Запустить в режиме разработки

```bash
# Терминал 1 — бэкенд (порт 3001)
cd backend && npm run dev

# Терминал 2 — фронтенд (порт 5173)
cd frontend && npm run dev
```

## Деплой

- **Frontend:** Vercel / Netlify (статический хостинг)
- **Backend:** Railway / Render / VPS
- **Database:** Supabase / Railway PostgreSQL

> Не забудьте настроить HTTPS — Telegram требует HTTPS для Mini Apps!

## Безопасность

- `BOT_TOKEN` хранится только в `backend/.env` (исключён из git)
- Каждый запрос к API проверяет подлинность Telegram `initData` через HMAC-SHA256
- `.env` файлы добавлены в `.gitignore`
