# Component Map — Orinium Website

> Детальная карта всех компонентов, их типов, зависимостей и пропсов.

---

## Layout Components (`components/layout/`)

### Navbar.tsx
- **Type**: Client (`"use client"`)
- **Props**: none
- **Uses**: `useTranslations("common")`, `navLinks` from config, `Logo`, `LanguageDropdown`
- **Features**: Fixed top navbar, mobile hamburger menu, anchor navigation
- **Styling**: `bg-white border-b border-black`, max-w-7xl container

### Footer.tsx
- **Type**: Client (`"use client"`)
- **Props**: none
- **Uses**: `useTranslations("common")`, `navLinks`, `siteConfig`, `socialLinks`
- **Features**: Logo + copyright, nav links, social icons (letter-based fallback icons)

### LanguageDropdown.tsx
- **Type**: Client (`"use client"`)
- **Props**: none
- **Uses**: `usePathname`, `useRouter` from `next/navigation`
- **Features**: Dropdown to switch locales (EN/TR/RU), detects current locale from URL path
- **Note**: Uses native `next/navigation` instead of `next-intl/navigation`

### PortableTextRenderer.tsx
- **Type**: Client (`"use client"`)
- **Props**: `{ value: any[] }` — Sanity Portable Text blocks
- **Uses**: `@portabletext/react`, `ImageWithSkeleton`, `react-syntax-highlighter`
- **Features**: Custom renderers for images (with caption), code blocks (VSC Dark Plus theme), blockquotes, lists
- **Wrapped in**: `prose prose-lg max-w-none` (Tailwind Typography)

---

## Section Components (`components/sections/`)

### Hero (`sections/Hero/`)

#### index.tsx (Server)
- **Props**: `{ data: HeroData | null }`
- **Uses**: `getTranslations("home")`, `ButtonLink`, `getAnchorLink`
- **Pattern**: Sanity data with i18n fallback
- **Section ID**: `#home`
- **Features**: Full-height hero, slogan + title + subtitle, 2 CTA buttons, scroll indicator

#### BlogHero.tsx
- **Type**: Simple presentational component for blog page

### AboutSection (`sections/AboutSection/`)

#### index.tsx (Server)
- **Props**: `{ data: AboutData | null }`
- **Uses**: `getTranslations("home")`, renders `AboutSectionClient`
- **Pattern**: Server fetches translations → passes to client as plain props
- **Fallback data**: Hardcoded milestones array with translations

#### AboutSection.client.tsx (Client)
- **Props**: `{ title, description, milestonesTitle, milestones, imgeUrl, imageAlt }`
- **Features**: Content section with image, milestone timeline

### TeamSection (`sections/TeamSection/`)

#### index.tsx (Server)
- **Props**: `{ data: TeamData | null }`
- **Uses**: `getTranslations("home")`, renders `View`
- **Section ID**: `#team`

#### View.tsx (Client)
- **Features**: Founders & leads display with profile pictures

---

## Feature Components (`components/features/`)

### ContactForm (`features/ContactForm/`)

#### index.tsx (Server)
- **Props**: none
- **Uses**: `getTranslations("home.contact")`, dynamic import of client
- **Pattern**: `next/dynamic` with `ContactFormSkeleton` as loading state, `ssr: true`
- **Section ID**: `#contact`

#### ContactForm.client.tsx (Client)
- **Props**: `ContactFormClientProps` (title, formStrings, locationStrings)
- **Features**: Full contact form with Turnstile captcha, subject dropdown, form submission
- **Uses**: `sendContactForm()` from `lib/actions.ts`

#### ContactForm.skeleton.tsx
- **Type**: Static skeleton loading UI

#### MapBlock.tsx
- **Type**: Client, map placeholder/embed

### ProjectsGrid (`features/ProjectsGrid/`)

#### index.tsx (Server)
- **Props**: `{ data: ProjectSectionData | null }`
- **Uses**: `getTranslations("home")`
- **Section ID**: `#projects`

#### ProjectsGrid.client.tsx (Client)
- **Features**: Grid display of project cards with images

### RDGrid (`features/RDGrid/`)

#### index.tsx (Server)
- **Props**: `{ data: RndData | null }`
- **Uses**: `getTranslations("home")`
- **Section ID**: `#rd`

#### RDGrid.client.tsx (Client)
- **Features**: R&D subsection items display

### PartnersGrid (`features/PartnersGrid/`)

#### index.tsx (Server)
- **Props**: `{ data: PartnersData | null }`
- **Uses**: `getTranslations("home")`
- **Section ID**: `#partners`
- **Note**: Single file (no client component separation)

---

## UI Components (`components/ui/`)

### Button (`ui/Button/index.tsx`)
- **Type**: Server-compatible (no `"use client"`)
- **Exports**: `ButtonLink` (default)
- **Props**: `ButtonProps & StandartProps` — `{ href, color?: 'primary'|'secondary', size?: 'sm'|'md' }`
- **Uses**: `tailwind-variants` (`tv()`), `cn()`, Next.js `Link`
- **Variants**:
  - `primary`: `bg-black text-white hover:bg-gray-900`
  - `secondary`: `border-black bg-white hover:bg-black hover:text-white`

### ImageWithSkeleton (`ui/ImageWithSkeleton/index.tsx`)
- **Type**: Client (`"use client"`)
- **Props**: Same as `next/image` (`ComponentProps<typeof Image>`)
- **Features**: Gray skeleton overlay while loading, opacity transition on load

### Logo (`ui/Logo.tsx`)
- **Type**: Server-compatible
- **Props**: `{ className?: string }`
- **Renders**: `<Image src="/logo.png" />` (previously had SVG, now PNG)

---

## Provider Components (`components/providers/`)

### ThemeProvider
- Wraps `next-themes` ThemeProvider — **prepared but not currently used** in layouts

### TurnstileProvider
- Cloudflare Turnstile context provider

---

## Component Architecture Summary

```
app/[locale]/page.tsx (Server)
  ├── Hero/index.tsx (Server) → static render
  ├── AboutSection/index.tsx (Server) → AboutSection.client.tsx (Client)
  ├── RDGrid/index.tsx (Server) → RDGrid.client.tsx (Client)
  ├── ProjectsGrid/index.tsx (Server) → ProjectsGrid.client.tsx (Client)
  ├── PartnersGrid/index.tsx (Server) → static render
  ├── TeamSection/index.tsx (Server) → View.tsx (Client)
  └── ContactForm/index.tsx (Server) → dynamic(ContactForm.client.tsx) + skeleton
```

### Pattern Rules
1. **Server components** (`index.tsx`) — fetch data, get translations, pass as plain props
2. **Client components** (`*.client.tsx`) — receive translated strings as props, handle interactivity
3. **UI primitives** — stateless or minimal state, reusable across sections
4. **No direct i18n usage in client components** — all strings come from server as props
