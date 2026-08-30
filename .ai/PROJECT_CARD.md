# Orinium Website — Project Card

> **Orinium** — R&D студенческий стартап в области робототехники, ИИ и автономных систем.  
> Сайт: `https://orinium.co` | Repo: `miron-khoruzhenko/orinium-website-new`

---

## 🔑 Quick Facts

| Параметр | Значение |
|---|---|
| **Framework** | Next.js 15.2.4 (App Router) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS 3.4 + CSS Variables (shadcn/ui pattern) |
| **CMS** | Sanity v4 (встроен как `/admin` через `next-sanity`) |
| **i18n** | `next-intl` (latest) — 3 локали: `en`, `ru`, `tr` (default: `tr`) |
| **Email** | Resend (form@orinium.co → orinium.tech@gmail.com) |
| **Captcha** | Cloudflare Turnstile |
| **Fonts** | Inter (body, `--font-inter`) + Poppins (display, `--font-poppins`) |
| **Package Manager** | pnpm |
| **Animations** | Framer Motion |
| **Icons** | Lucide React |
| **Code Quality** | Husky + Commitlint (Conventional Commits) |
| **Deploy target** | orinium.co (URL из NEXT_PUBLIC_SITE_URL) |

---

## 📁 Directory Structure

```
ROOT/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout: fonts (Inter, Poppins), global CSS
│   ├── favicon.ico
│   ├── robots.ts                 # SEO: robots.txt
│   ├── sitemap.ts                # SEO: sitemap.xml (per locale)
│   ├── [locale]/                 # i18n dynamic segment
│   │   ├── layout.tsx            # Locale layout: NextIntlClientProvider, Navbar, Footer
│   │   ├── page.tsx              # HOME PAGE — fetches all Sanity data, renders sections
│   │   ├── team/page.tsx         # TEAM PAGE — hierarchical department structure
│   │   └── blog/
│   │       ├── page.tsx          # Blog listing page
│   │       └── [slug]/           # Individual blog post (dynamic)
│   ├── admin/
│   │   └── [[...index]]/page.tsx # Sanity Studio (NextStudio)
│   └── api/
│       ├── contact/route.ts      # POST: contact form → Turnstile verify → Resend email
│       └── revalidate/route.ts   # POST: Sanity webhook → revalidatePath (with catch-all)
│
├── components/
│   ├── features/                 # Data-driven feature components
│   │   ├── ContactForm/          # Server→Client wrapper (dynamic import + skeleton)
│   │   ├── PartnersGrid/index.tsx  # Logos with grayscale→color hover
│   │   ├── ProjectsGrid/        # Server→Client wrapper
│   │   └── RDGrid/              # Server→Client wrapper
│   ├── layout/                   # Structural components
│   │   ├── Navbar.tsx            # Fixed nav, supports anchor + route links
│   │   ├── Footer.tsx, LanguageDropdown.tsx, PortableTextRenderer.tsx
│   ├── pages/                    # Full-page components
│   │   └── TeamPage/
│   │       ├── TeamPage.client.tsx  # Hierarchical department layout
│   │       └── MemberCard.tsx       # Reusable card: photo, name, role, social icons
│   ├── providers/
│   ├── sections/                 # Homepage visual sections
│   │   ├── Hero/, AboutSection/
│   │   └── TeamSection/          # Now includes "View Full Team" button
│   └── ui/                       # Button, ImageWithSkeleton, Logo
│
├── config/
│   ├── index.ts                  # Re-exports: navigation, site, contacts
│   ├── site.ts                   # siteConfig: name, title, description, copyright
│   ├── navigation.ts            # ANCHORS map + navLinks array
│   └── contacts.ts              # socialLinks (LinkedIn, Instagram, YouTube, X) + contactInfo
│
├── i18n/
│   ├── locale-list.ts           # locales: ['en','ru','tr'], defaultLocale: 'tr'
│   ├── routes.ts                # defineRouting + createNavigation (localePrefix: 'as-needed')
│   ├── request.ts               # getRequestConfig — parallel namespace loading
│   └── loaders.ts               # loadRouteNamespace utility
│
├── lib/
│   ├── utils.ts                 # cn() — clsx + tailwind-merge
│   └── actions.ts               # sendContactForm() — fetch('/api/contact')
│
├── locales/                     # Static translations
│   ├── en/
│   │   ├── common.json          # nav, actions, state, form, validation keys
│   │   └── home/
│   │       ├── index.ts         # Aggregates all section JSONs
│   │       ├── hero.json
│   │       ├── about.json
│   │       ├── rd.json
│   │       ├── projects.json
│   │       ├── partners.json
│   │       ├── team.json
│   │       └── contact.json
│   ├── ru/ (same structure)
│   └── tr/ (same structure)
│
├── sanity/
│   ├── config/
│   │   ├── sanity.client.ts     # baseOptions: projectId, dataset, apiVersion
│   │   ├── sanity.language.ts   # supportedLanguages: en, ru, tr
│   │   ├── sanity.types.ts      # Filters non-i18n schemas from i18n plugin
│   │   ├── sanity.structure.ts  # Custom Studio: singletons + lists + shared docs
│   │   └── sanity.structure-groups.ts  # 'singleton' | 'list' | 'shared'
│   ├── lib/
│   │   ├── client.ts            # sanityClient + sanityFetch<T> (revalidate:60 in prod)
│   │   └── queries.ts           # HOME_PAGE_QUERY, TEAM_PAGE_QUERY, POSTS_QUERY, POST_BY_SLUG_QUERY
│   ├── schemas/
│   │   ├── index.ts             # All schema exports
│   │   ├── home/                # Homepage section schemas (i18n singletons)
│   │   │   ├── partners-section.ts  # NOW uses references to partner docs
│   │   │   └── ... (hero, about, rnd, project-section, team-schema)
│   │   ├── team/                # Team page schemas
│   │   │   ├── team-member.ts   # SHARED (not i18n) — name, photo, socials
│   │   │   └── team-page.ts     # i18n singleton — founders refs, departments hierarchy
│   │   ├── common/
│   │   │   └── partner.ts       # SHARED (not i18n) — name, logo, website
│   │   └── blog/
│   │       ├── post-schema.ts, author-schema.ts
│   └── utils/
│
├── styles/
│   └── globals.css              # Tailwind directives + CSS variables (light/dark) + base resets
│
├── types/
│   ├── common.d.ts              # LocaleLayoutProps
│   ├── declaration.d.ts         # Module declarations for .scss, .css
│   ├── home.d.ts                # FormStrings, LocationStrings, ContactFormClientProps
│   ├── i18n.d.ts                # type Locale = 'en' | 'ru' | 'tr'
│   ├── sanity.d.ts              # HeroData, AboutData, ProjectCard, RndData, PartnersData, TeamData, HomePageData
│   └── standartProps.d.ts       # StandartProps interface (children, className, style, id)
│
├── public/
│   ├── logo.png
│   ├── favicon/
│   ├── home/
│   └── *.jpg (robot images)
│
├── scripts/                     # (empty)
│
├── sanity.config.ts             # Sanity Studio config (plugins, i18n, structure)
├── middleware.ts                 # next-intl middleware (locale routing)
├── next.config.ts               # withNextIntl wrapper, Sanity CDN images
├── tailwind.config.js           # Design tokens, fonts, typography plugin, colors
├── tsconfig.json                # Path aliases (@/*, @components/*, @ui/*, etc.)
├── components.json              # shadcn/ui configuration
├── package.json                 # pnpm, dependencies
├── postcss.config.js/mjs
├── notes.md                     # Conventional Commits reference table
└── .env.local                   # Secrets (see Environment section)
```

---

## 🏗️ Architecture Patterns

### 1. Server → Client Component Pattern
Большинство секций используют паттерн **Server Wrapper → Client Renderer**:
- `index.tsx` — серверный компонент, который получает переводы через `getTranslations()` и данные из Sanity
- `*.client.tsx` — клиентский компонент с анимациями (Framer Motion), интерактивностью
- Серверный компонент передаёт все строки как пропсы, чтобы клиент не зависел от i18n

### 2. Data Flow: Sanity + Fallback Translations
```
Sanity CMS (language == $lang) → Server Component → Client Component
                                      ↓ (fallback)
                              i18n JSON files (locales/)
```
- Основной контент приходит из Sanity CMS (через GROQ запросы с `language == $lang`)
- Если данных из Sanity нет — используются статические переводы из `locales/`
- Пример: `props.data?.title || t("hero.title")`

### 3. i18n Architecture
```
URL: /en/page → middleware → [locale] segment → getRequestConfig → load namespaces
URL: /page    → middleware → redirect to /tr/page (default locale with 'as-needed' prefix)
```
- **Namespaces**: `common` (JSON) + `home` (TS index aggregating JSONs per section)
- **Locale prefix**: `as-needed` — дефолтный `tr` без префикса, `en`/`ru` с префиксом
- **Translations access**: Server → `getTranslations()`, Client → `useTranslations()`

### 4. Sanity CMS Architecture
- **Studio**: встроен в `/admin` через `NextStudio`
- **Document types**: три группы:
  - `singleton` — i18n секции (hero, about, rnd, projectSection, partners, team, teamPage)
  - `list` — i18n коллекции (project, post, author)
  - `shared` — language-independent (teamMember, partner) — НЕ интернационализируются
- **i18n**: `@sanity/document-internationalization` — только для схем с `internationalization !== false`
- **Structure**: Homepage (singletons) → Lists by language → Shared Data
- **Webhook**: `/api/revalidate` — ISR ревалидация с catch-all fallback и логированием
- **Caching**: `revalidate: 60` в production, `no-store` в development

### 5. Contact Form Flow
```
Client: fill form → Turnstile widget → submit
  ↓
lib/actions.ts: fetch('/api/contact')
  ↓
API route: verify Turnstile token → validate fields → Resend email
  ↓
Email: form@orinium.co → orinium.tech@gmail.com
```

---

## 🎨 Design System

### Fonts
- **Inter** (`font-sans`, `--font-inter`) — body text, headings H3-H4
- **Poppins** (`font-display`, `--font-poppins`) — display headings H1-H2, logo

### Color Palette
- **Primary**: Black & White (минималистичный стиль)
- **Gray scale**: 50/100/200/400/600/800/900
- **CSS Variables**: HSL-based (shadcn/ui pattern) — background, foreground, primary, secondary, etc.
- **Dark mode**: Подготовлен через CSS variables и `darkMode: ["class"]`, но не активирован

### Component Styling
- `tailwind-variants` (`tv()`) — для Button и подобных
- `clsx` + `tailwind-merge` через `cn()` helper
- `class-variance-authority` (CVA) — доступен, но основной — TV

### Border Style
- Характерный стиль: `border border-black` — прямые линии, минималистичные рамки

---

## 🌐 Homepage Sections (in order)

| # | Section | Component | Sanity Type | Section ID |
|---|---------|-----------|-------------|------------|
| 1 | Hero | `sections/Hero` | `heroSection` (singleton) | `#home` |
| 2 | About | `sections/AboutSection` | `aboutSection` (singleton) | `#about` |
| 3 | R&D | `features/RDGrid` | `rndSection` (singleton) | `#rd` |
| 4 | Projects | `features/ProjectsGrid` | `projectSection` → `project` refs (list) | `#projects` |
| 5 | Partners | `features/PartnersGrid` | `partnersSection` (singleton) | `#partners` |
| 6 | Team | `sections/TeamSection` | `teamSection` (singleton) | `#team` |
| 7 | Contact | `features/ContactForm` | — (client-only form) | `#contact` |

---

## 📦 Key Dependencies

| Package | Purpose |
|---------|---------|
| `next` 15.2.4 | Framework |
| `next-intl` | i18n (routing + translations) |
| `next-sanity` | Sanity integration (client, studio, webhooks) |
| `sanity` | CMS Studio |
| `@sanity/document-internationalization` | Multi-language documents |
| `framer-motion` | Animations |
| `resend` | Transactional email |
| `@marsidev/react-turnstile` | Cloudflare captcha |
| `@portabletext/react` | Sanity rich text rendering |
| `tailwind-variants` | Component variant styling |
| `tailwind-merge` + `clsx` | Utility class management |
| `lucide-react` | Icon library |
| `react-syntax-highlighter` | Code blocks in blog posts |

---

## 🔧 Path Aliases (tsconfig)

```
@/*          → ./*
@app/*       → ./app/*
@components/* → ./components/*
@ui/*        → ./components/ui/*
@layout/*    → ./components/layout/*
@sections/*  → ./components/sections/*
@features/*  → ./components/features/*
@lib/*       → ./lib/*
@config/*    → ./config/*
@locales/*   → ./locales/*
@types/*     → ./types/*
```

---

## 🔒 Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Production URL (https://orinium.co) |
| `RESEND_API_KEY` | Resend email API key |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile (public) |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile (server) |
| `NEXT_PUBLIC_TURNSTILE_DUMMY_SITE_KEY` | Dev dummy captcha key |
| `TURNSTILE_DUMMY_SECRET_KEY` | Dev dummy captcha secret |
| `SANITY_PROJECT_ID` | Sanity project: `9a2roeky` |
| `SANITY_DATASET` | Sanity dataset: `production` |
| `SANITY_REVALIDATE_SECRET` | Webhook secret for ISR |

---

## 🚀 Commands

```bash
pnpm dev        # Start dev server
pnpm build      # Production build
pnpm start      # Start production server
```

---

## ⚠️ Important Notes

1. **ESLint & TypeScript errors ignored in build** — `ignoreDuringBuilds: true`, `ignoreBuildErrors: true`
2. **Default locale is Turkish (`tr`)** — with `localePrefix: 'as-needed'` (no /tr/ prefix)
3. **Sanity Studio lives at `/admin`** — excluded from i18n middleware matcher
4. **Comments in code are in Russian** — this is intentional, maintain this pattern
5. **Global types** (`Locale`, `LocaleLayoutProps`, `StandartProps`) are declared in `types/*.d.ts` without export — available globally
6. **Image optimization**: Sanity CDN images whitelisted in `next.config.ts`
7. **Revalidation strategy**: ISR with 60s cache in production + webhook-triggered revalidation
