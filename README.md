# Telegram Wrapped 2026

Персональный годовой отчёт в Telegram: PWA-приложение на React + минимальный Go-бекенд бота, который проверяет подписку на канал и выдаёт кнопку Mini App.

```
web/       — PWA (React 19 + Vite 7 + Tailwind 4), деплоится на GitHub Pages
backend/   — Go-сервис: /start, проверка подписки, POST /api/access, GET /health
```

## PWA

```bash
cd web
npm ci
npm run dev      # http://localhost:5173, /api проксируется на localhost:8080
npm run build    # dist/
npm run preview
```

Установка как приложение: манифест `public/manifest.webmanifest`, service worker `public/sw.js`
(офлайн-оболочка, регистрируется только в production и не внутри Telegram), иконки 192/512 + maskable.

Адрес API задаётся на сборке:

```bash
VITE_API_BASE_URL=https://api.example.com npm run build
```

Без переменной приложение работает от того же origin (`/api/...`). Если API недоступен, Wrapped
всё равно открывается: цифры генерируются локально детерминированно из seed пользователя.

### Деплой на GitHub Pages

Workflow `.github/workflows/deploy-pages.yml` собирает `web/` и публикует `web/dist`.
Нужно один раз включить: **Settings → Pages → Source: GitHub Actions**.

`vite.config.ts` использует `base: './'`, поэтому сборка работает и в подкаталоге
`https://<user>.github.io/<repo>/`.

## Backend

```bash
cd backend
BOT_TOKEN=... REQUIRED_CHANNEL_ID=-100... REQUIRED_CHANNEL_URL=https://t.me/... \
MINI_APP_URL=https://<user>.github.io/<repo>/ ALLOWED_ORIGIN=https://<user>.github.io \
PORT=8080 go run .
```

- `GET /health` → `{"ok":true}`
- `POST /api/access` с `{"initData":"..."}` — проверяет HMAC-подпись Telegram `initData`, свежесть
  `auth_date` (24 ч) и подписку на канал; `403` отдаёт `channelUrl`.
- Бот: `/start` выдаёт кнопку Mini App либо кнопки «Подписаться» + «Я подписался».

Бота нужно добавить администратором канала, иначе Telegram не даст надёжно проверять участников.
Токен бота держится только на сервере, `initDataUnsafe` как доказательство личности не используется.

Приложение ожидает от бекенда PWA-эндпоинты `POST /api/session`, `GET /api/config`, `POST /api/event`.
Этот минимальный сервис их не реализует — на текущем бекенде Wrapped работает в демо-режиме
с локальной генерацией.

## Важно

Wrapped — развлекательный проект: цифры генерируются детерминированно из seed и не являются
выгрузкой реальной статистики Telegram.
