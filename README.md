# Aiti Admin — Тестовое задание

Административная панель управления товарами. Реализована на **Next.js 14 (App Router)** с полным стеком современных инструментов.

---

## 🚀 Быстрый старт

### Локально

```bash
# 1. Установить зависимости
npm install

# 2. Запустить dev-сервер
npm run dev
```

Приложение доступно на [http://localhost:3000](http://localhost:3000)

**Тестовые учётные данные:**

- Username: `emilys`
- Password: `emilyspass`

---

### Docker (production)

```bash
# Собрать и запустить
docker compose up --build


```

## Приложение доступно на [http://localhost:3880]

## 🧪 Тесты

```bash
# Запустить тесты
npm test

# Режим watch
npm run test:watch

# С покрытием
npm run test:coverage
```

Тесты покрывают:

- DTO → Domain маппер (`productMapper.test.ts`)
- Zustand stores: `productsStore`, `authStore`
- Shared утилиты: `cn`, `debounce`, `formatPrice`

---

## 🛠 Технологии

| Категория    | Технология                   | Почему                                             |
| ------------ | ---------------------------- | -------------------------------------------------- |
| Framework    | Next.js 14 (App Router)      | SSR, file-based routing, Edge middleware           |
| UI           | React 18 + TypeScript strict | Типобезопасность, актуальный стандарт              |
| Стилизация   | Tailwind CSS + shadcn/ui     | Быстрая разработка, кастомизируемость              |
| Server State | **TanStack React Query v5**  | Кеширование, refetch, staleTime, devtools          |
| Client State | **Zustand**                  | Минимальный бойлерплейт, devtools, простое API     |
| Формы        | React Hook Form + Zod        | Декларативная валидация, типобезопасные схемы      |
| HTTP         | Axios                        | Интерсепторы для автоматического добавления токена |
| Тесты        | Vitest + Testing Library     | Быстрее Jest, нативная TypeScript поддержка        |
| Контейнер    | Docker + docker-compose      | Multi-stage build, standalone output               |

---

## 🏗 Архитектура — Feature-Sliced Design (FSD)

## 🔑 Ключевые решения

### Почему React Query для сервер-стейта, Zustand для клиент-стейта?

**React Query** идеально подходит для серверных данных — он берёт на себя кеширование, дедупликацию запросов, фоновое обновление и состояния `loading/error`. Для `GET /products` и `GET /products/search` это оптимальный инструмент.

**Zustand** используется для чисто клиентского состояния: `sort`, `localProducts` (товары добавленные без API), `searchQuery`. Минимальный API без бойлерплейта Redux.

### DTO / Domain разделение

Каждая сущность имеет два уровня:

- `ProductDto` — точное отражение API ответа (не меняется под нас)
- `Product` — domain модель (только нужные поля, `brand` с fallback `"—"`)

Маппер `mapProductDtoToProduct` изолирует UI от изменений в API.

### Запоминание сессии

- `rememberMe = true` → `localStorage` + persistent cookie (7 дней)
- `rememberMe = false` → `sessionStorage` + session cookie (до закрытия вкладки)
- Cookie синхронизируется для Edge middleware (он не имеет доступа к localStorage)

### Debounce поиска

400ms задержка через кастомный `debounce` из `shared/lib`. При пустом запросе автоматически переключается на `getProducts`, при вводе — на `searchProducts`.

---

## ⚠️ Использование ИИ

Проект создан с использованием **Claude Sonnet 4.6** (Anthropic).

Промпты использовались для:

- Генерации структуры FSD-проекта
- Написания TypeScript типов и маппер-функций
- Создания Zustand stores с корректной типизацией
- Настройки Vitest + тестов для stores и маппер-функций

Весь код проверен, адаптирован и доработан вручную.
