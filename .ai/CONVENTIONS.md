# Conventions & Rules — Orinium Website

> Правила, соглашения и паттерны, которым НЕОБХОДИМО следовать при работе с проектом.

---

## 🔴 Critical Rules

### 1. Server vs Client Components
- **НЕ добавляй `"use client"` без необходимости** — по умолчанию всё серверное
- Клиент нужен ТОЛЬКО для: `useState`, `useEffect`, `onClick`, `framer-motion`, etc.
- Паттерн для секций: **Server wrapper (`index.tsx`) → Client renderer (`*.client.tsx`)**
- **НЕ используй `useTranslations()` в client components** — передавай строки через пропсы из серверного компонента

### 2. i18n
- **Три локали**: `en`, `ru`, `tr` (default: `tr`)
- При добавлении текста → обнови ВСЕ три `locales/{en,ru,tr}/` файла
- **Namespace structure**: `common.json` (навигация, общее) + `home/*.json` (секции)
- Серверные компоненты: `getTranslations("namespace")`
- Клиентские: строки приходят как пропсы, НЕ через хуки i18n

### 3. Sanity Schemas
- **Каждая схема ДОЛЖНА иметь** поле `language` (hidden, readonly) и `structureGroup`
- Singletons: одна запись на язык, используются для секций homepage
- Lists: коллекции (проекты, посты), группируются по языку в Studio
- **При добавлении новой схемы**: зарегистрируй в `sanity/schemas/index.ts`

### 4. Types
- **Глобальные типы** (`Locale`, `StandartProps`, `LocaleLayoutProps`) — в `types/*.d.ts` без export
- **Типы для Sanity данных** — в `types/sanity.d.ts` с export
- **Типы для пропсов компонентов** — в `types/home.d.ts`

---

## 📏 Code Style

### Язык
- **Комментарии в коде** — на русском (это сознательное решение, сохраняй)
- **Названия переменных/файлов** — на английском
- **Commit messages** — Conventional Commits (feat, fix, refactor, docs, style, test, chore)

### Файловая структура компонентов
```
ComponentName/
├── index.tsx              # Server wrapper (точка входа, экспорт default)
├── ComponentName.client.tsx  # Client компонент (если нужна интерактивность)
├── ComponentName.skeleton.tsx  # Loading skeleton (если нужен)
└── SubComponent.tsx       # Вспомогательные компоненты
```

### Imports
- Используй path aliases: `@/`, `@components/`, `@ui/`, `@layout/`, etc.
- **НЕ** используй relative paths через `../../` — всегда через aliases
- Единственное исключение: импорт из той же папки (`./ComponentName.client`)

### Styling
- Tailwind CSS с кастомными переменными
- `cn()` для condtional classes
- `tailwind-variants` (`tv()`) для компонентов с вариантами
- **Минималистичный стиль**: `border-black`, `bg-white`, чёткие линии, контраст

---

## 📐 Data Flow Pattern

### Добавление новой секции на homepage
1. **Sanity schema** → `sanity/schemas/home/new-section.ts` (с `structureGroup`, `language`)
2. **Register** → `sanity/schemas/index.ts`
3. **GROQ query** → добавь в `HOME_PAGE_QUERY` в `sanity/lib/queries.ts`
4. **TypeScript type** → `types/sanity.d.ts` (data type) + обнови `HomePageData`
5. **Translations** → `locales/{en,ru,tr}/home/new-section.json` + обнови `index.ts`
6. **Component** → `components/sections/` или `components/features/` (server→client pattern)
7. **Page** → добавь компонент в `app/[locale]/page.tsx`
8. **Navigation** → обнови `config/navigation.ts` (ANCHORS + navLinks) + `locales/*/common.json`

### Добавление новой страницы
1. **Route** → `app/[locale]/new-page/page.tsx`
2. **Layout** → наследуется от `app/[locale]/layout.tsx` (Navbar + Footer автоматически)
3. **Translations** → новый namespace в `locales/`, зарегистрировать в `i18n/request.ts`
4. **Sitemap** → обнови `app/sitemap.ts`

---

## 🛠️ Development Workflow

### Запуск
```bash
pnpm dev    # Dev server на http://localhost:3000
```

### Sanity Studio
- Доступ: `http://localhost:3000/admin`
- Не требует отдельного запуска — встроен в Next.js

### Деплой
- URL: `https://orinium.co`
- Webhook для ISR: `/api/revalidate` (настраивается в Sanity Dashboard)

---

## ⚠️ Known Quirks

1. **`postcss.config.js` и `postcss.config.mjs`** — оба существуют, mjs более новый
2. **ThemeProvider подготовлен**, но не подключён в layout — dark mode CSS variables определены, но не активированы
3. **`scripts/` директория пуста** — зарезервирована для утилит
4. **Image ratio validation** — кастомная валидация в `sanity/utils/image-validator.ts` для проектных изображений (600x400)
5. **`StandartProps`** (с опечаткой) — используется как глобальный интерфейс, НЕ исправлять без необходимости (ломает все компоненты)
