# AI Agent Instructions — Orinium Website

> Этот файл — точка входа для любого AI-агента. Прочитай его ПЕРВЫМ.

## 📖 Документация проекта

Вся документация находится в `.ai/` директории. Читай файлы в этом порядке:

| # | Файл | Что содержит | Когда читать |
|---|------|-------------|--------------|
| 1 | `PROJECT_CARD.md` | **Обзор проекта**: стек, структура, архитектура, env variables | **ВСЕГДА** — читай первым |
| 2 | `CONVENTIONS.md` | Правила, паттерны, пошаговые гайды | **ВСЕГДА** при изменении кода |
| 3 | `COMPONENT_MAP.md` | Карта всех компонентов, пропсы, зависимости | При работе с UI |
| 4 | `SANITY_MAP.md` | Схемы CMS, GROQ запросы, типы данных | При работе с контентом/данными |

---

## 🚀 Quick Start

```
Проект: Orinium — сайт R&D стартапа (робототехника, ИИ)
Стек:   Next.js 15 (App Router) + TypeScript + Tailwind CSS + Sanity CMS
i18n:   3 языка (en, ru, tr), default: tr
CMS:    Sanity v4, встроен в /admin
Стиль:  Минимализм, чёрно-белый, border-black, Inter + Poppins
PM:     pnpm
```

## ⚡ Critical Rules (из CONVENTIONS.md)

1. **Server→Client pattern**: `index.tsx` (server, получает данные) → `*.client.tsx` (client, рендерит)
2. **НЕ используй `useTranslations()` в client** — передавай строки как пропсы
3. **Комментарии на русском** — сохраняй этот стиль
4. **При добавлении текста** → обнови ВСЕ 3 локали (en, ru, tr)
5. **Path aliases**: `@/`, `@components/`, `@ui/`, etc. — НЕ relative paths

---

## 📁 File Structure Summary

```
app/[locale]/page.tsx    ← Homepage (7 секций из Sanity + fallback i18n)
app/[locale]/blog/       ← Blog (listing + [slug])
app/admin/               ← Sanity Studio
app/api/contact/         ← Email form (Resend + Turnstile)
app/api/revalidate/      ← Sanity ISR webhook

components/sections/     ← Visual sections (Hero, About, Team)
components/features/     ← Data-driven features (ContactForm, ProjectsGrid, RDGrid, PartnersGrid)
components/layout/       ← Navbar, Footer, LanguageDropdown, PortableTextRenderer
components/ui/           ← Button, ImageWithSkeleton, Logo

config/                  ← Site config, navigation, contacts
i18n/                    ← Locale routing, request handler
locales/{en,ru,tr}/      ← Static translations (JSON)
sanity/                  ← CMS: schemas, queries, client, config
types/                   ← Global TS types (d.ts files)
```
