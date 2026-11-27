# CRMP Community

Сайт-платформа для CRMP-сервера: главная, форум, чаты, личный кабинет, админка.
Тёмная «уличная» эстетика, mobile-first (60–70% игроков заходят с телефона).

## Стек

- **Frontend:** Next.js 14 (App Router), React 18, Tailwind CSS 3, Framer Motion
- **Данные:** моковые (lib/mock-data.ts) + API-заглушки в app/api
- **Целевой бэкенд:** PostgreSQL + Redis, спецификации в `docs/`

## Быстрый старт

```bash
npm install
npm run dev
```

Открой http://localhost:3000

## Тестирование с телефона

Вариант 1 — по локальной сети (телефон и комп в одном Wi-Fi):

```bash
npm run dev -- -H 0.0.0.0
```

Узнай IP компьютера (Windows: `ipconfig`, macOS/Linux: `ifconfig | grep inet`)
и открой на телефоне `http://<IP-компа>:3000`.

Вариант 2 — через GitHub: запушь репозиторий и импортируй его в Vercel
(vercel.com/new) — получишь публичную ссылку, которую можно открыть с любого
устройства. Ничего дополнительно настраивать не нужно, проект работает на моках.

## Структура

```
app/            страницы (главная, форум, чаты, кабинет, админка) и API-роуты
components/     общие компоненты (Navbar, Avatar, Tag, ServerStatus, TopicCard)
lib/            типы, моковые данные, заготовка Socket.io
docs/           схема БД (database.sql), спецификация API, реалтайм, интеграция с игрой, дорожная карта
```

## Куда двигаться дальше

1. Раскатай `docs/database.sql` в локальный PostgreSQL.
2. Подними бэкенд по `docs/api.md` (NestJS) и подставь реальные запросы вместо моков.
3. Включи Socket.io по `docs/realtime.md` — заготовка уже в `lib/socket.ts`.
4. Планируй этапы по `docs/roadmap.md`.
