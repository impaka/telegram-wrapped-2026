# Деплой: Telegram Wrapped bot на 72.56.77.73

Бот живёт изолированно: отдельный system-пользователь `wrappedbot`, каталог `/srv/wrapped-bot`,
свой systemd-юнит и только локальный порт `127.0.0.1:8091`. Чужие сервисы не задействованы.

## Состав

```
/srv/wrapped-bot/
  wrapped-bot          # Linux amd64 бинарник (CGO_ENABLED=0)
  wrapped-bot.prev     # предыдущая версия для быстрого отката
  wrapped-bot.env      # секреты, 0600, владелец wrappedbot
  data/                # единственный каталог, куда сервис может писать
```

`/etc/systemd/system/wrapped-bot.service` — юнит с `ProtectSystem=strict`, `ProtectHome=true`,
`PrivateTmp=true`, `NoNewPrivileges=true`, `ReadWritePaths=/srv/wrapped-bot/data`.

## Переменные окружения (`wrapped-bot.env`)

| Переменная | Значение |
| --- | --- |
| `BOT_TOKEN` | токен от @BotFather |
| `REQUIRED_CHANNEL_ID` | `-1003922001149` (t.me/hi_hup) |
| `REQUIRED_CHANNEL_URL` | `https://t.me/hi_hup` |
| `MINI_APP_URL` | `https://impaka.github.io/telegram-wrapped-2026/` |
| `HOST` | `127.0.0.1` — наружу не светим |
| `PORT` | `8091` |
| `ALLOWED_ORIGIN` | `https://impaka.github.io` |

Файл не коммитится в git: только на сервере, права `0600`.

## Сборка и выкладка

```bash
cd backend
GOOS=linux GOARCH=amd64 CGO_ENABLED=0 go build -trimpath -buildvcs=false \
  -ldflags="-s -w" -o /tmp/wrapped-bot .

scp /tmp/wrapped-bot root@72.56.77.73:/srv/wrapped-bot/wrapped-bot.new
ssh root@72.56.77.73 'chown wrappedbot:wrappedbot /srv/wrapped-bot/wrapped-bot.new
  chmod 0755 /srv/wrapped-bot/wrapped-bot.new
  cd /srv/wrapped-bot && cp -a wrapped-bot wrapped-bot.prev && mv wrapped-bot.new wrapped-bot
  systemctl restart wrapped-bot && sleep 3 && curl -s localhost:8091/health'
```

## Откат

```bash
ssh root@72.56.77.73 'cd /srv/wrapped-bot && cp -a wrapped-bot.prev wrapped-bot && systemctl restart wrapped-bot'
```

## Эксплуатация

```bash
systemctl status wrapped-bot
journalctl -u wrapped-bot -f
curl -s http://127.0.0.1:8091/health   # {"ok":true}
```

## Особенности

- `getUpdates` использует long-poll `timeout: 25`, поэтому HTTP-клиент бота имеет таймаут 50 с.
  С меньшим таймаутом каждый поллинг обрывался и бот не видел сообщений.
- Бот должен быть администратором канала, иначе `getChatMember` возвращает
  `Bad Request: member list is inaccessible`. Проверено — статус `administrator`.
- IPv4-only входящие порты уже заняты чужими сервисами, поэтому API отдаётся только на loopback.
  Для доступа из Telegram Mini App нужен HTTPS-хост; вариант — отдельный nginx-vhost
  на свободном домене, проксирующий `/api/` и `/health` на `127.0.0.1:8091`.
