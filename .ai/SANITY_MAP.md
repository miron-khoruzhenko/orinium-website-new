# Sanity CMS Schema Map — Orinium Website

> Полная карта всех Sanity схем, их полей, GROQ-запросов и связей.

---

## Schema Architecture

### Structure Groups
Каждая схема имеет свойство `structureGroup`:
- **`singleton`** — единственный документ на язык (секции homepage). Показываются в Studio как "Homepage → Sections"
- **`list`** — коллекция документов, разделённых по языкам (проекты, посты). Показываются как отдельные списки с фильтром по языку

### Internationalization
- **Plugin**: `@sanity/document-internationalization`
- **Field**: `language` (string, readonly, hidden) — присутствует в каждой схеме
- **Languages**: `en`, `ru`, `tr`
- **Metadata documents**: Создаются автоматически с `slug` полем
- **Weak references**: `weakReferences: true` (для безопасного удаления)

---

## Home Page Schemas (`sanity/schemas/home/`)

### heroSection (singleton)
```
Fields:
  - language: string (hidden, readonly)
  - slogan: string
  - title: string
  - subtitle: string
```

### aboutSection (singleton)
```
Fields:
  - language: string (hidden, readonly)
  - title: string
  - content: array of block (Portable Text)
  - image: image (hotspot: true)
    - alt: string
  - subsection_title: string
  - subsection_items: array of object
    - item_title: string
    - item_content: string
```

### rndSection (singleton)
```
Fields:
  - language: string (hidden, readonly)
  - title: string
  - content: array of block (Portable Text)
  - subsection_items: array of object
    - item_title: string
    - item_content: string
```

### projectSection (singleton)
```
Fields:
  - language: string (hidden, readonly)
  - title: string
  - subtitle: string
  - featuredProjects: array of reference → project
```

### project (list)
```
Fields:
  - project_name: string (required, 2-100 chars)
  - project_title: string (optional, display title)
  - project_subtitle: string
  - slug: slug (source: project_name, custom slugify)
  - image: image (hotspot: true, ratio validation 600x400)
    - alt: string
  - content: array of block (Portable Text)
  - language: string (hidden, readonly)
```

### partnersSection (singleton)
```
Fields:
  - language: string (hidden, readonly)
  - title: string
  - subtitle: string
  - partners: array of object
    - name: string
    - website: url
```

### teamSection (singleton)
```
Fields:
  - language: string (hidden, readonly)
  - title: string
  - subtitle: string
  - founders: array of object
    - name: string
    - status: string
    - profilePicture: image
      - alt: string
  - leads: array of object
    - name: string
    - status: string
    - profilePicture: image
      - alt: string
```

---

## Blog Schemas (`sanity/schemas/blog/`)

### post (list)
```
Fields:
  - title: string
  - slug: slug
  - mainImage: image
    - alt: string
  - excerpt: text
  - publishedAt: datetime
  - author: reference → author
  - body: array of block + image (Portable Text with images)
    - image fields: alt, caption
  - language: string (hidden, readonly)
```

### author (list)
```
Fields:
  - name: string
  - picture: image
```

---

## GROQ Queries (`sanity/lib/queries.ts`)

### HOME_PAGE_QUERY
Fetches all homepage data in one query:
```groq
{
  "hero": *[_type == "heroSection" && language == $lang][0],
  "about": *[_type == "aboutSection" && language == $lang][0] {
    ..., "imageUrl": image.asset->url, "imageAlt": image.alt
  },
  "rnd": *[_type == "rndSection" && language == $lang][0],
  "projectSection": *[_type == "projectSection" && language == $lang][0] {
    title, subtitle,
    "projects": featuredProjects[]->{
      _id, "slug": slug.current, "name": project_name,
      "imageUrl": image.asset->url, "imageAlt": image.alt,
      "title": project_title, "subtitle": project_subtitle, "content": content
    }
  },
  "partners": *[_type == "partnersSection" && language == $lang][0] {
    title, subtitle, partners[]{ name, website }
  },
  "team": *[_type == "teamSection" && language == $lang][0] {
    title, subtitle,
    founders[]{ name, status, "profilePictureUrl": profilePicture.asset->url, "alt": profilePicture.alt },
    leads[]{ name, status, "profilePictureUrl": profilePicture.asset->url, "alt": profilePicture.alt }
  }
}
```
**Params**: `{ lang: locale }`  
**Returns**: `HomePageData`

### POSTS_QUERY
```groq
*[_type == "post" && language == $lang] | order(publishedAt desc) {
  _id, title, "slug": slug.current,
  "mainImageUrl": mainImage.asset->url, "mainImageAlt": mainImage.alt,
  excerpt, publishedAt
}
```

### POST_BY_SLUG_QUERY
```groq
*[_type == "post" && language == $lang && slug.current == $slug][0] {
  _id, title, "slug": slug.current,
  "mainImageUrl": mainImage.asset->url, "mainImageAlt": mainImage.alt,
  publishedAt,
  author->{ name, "pictureUrl": picture.asset->url },
  body[]{
    ...,
    _type == "image" => { "imageUrl": asset->url, "alt": alt, "caption": caption }
  }
}
```

---

## Sanity Client Configuration

### Connection
```typescript
projectId: '9a2roeky'
dataset: 'production'
apiVersion: '2025-10-06'
useCdn: false
```

### Caching Strategy
- **Production**: `revalidate: 60` (ISR with 60s TTL)
- **Development**: `cache: 'no-store'` (always fresh)
- **Webhook**: `/api/revalidate` — triggered by Sanity on content change
  - Section changes → revalidate `/${language}`
  - Project changes → revalidate `/${language}/projects/${slug}`

### Studio
- **URL**: `/admin`
- **Title**: "Orinium CMS"
- **Plugins**: structureTool, visionTool, codeInput, documentInternationalization

---

## TypeScript Types (`types/sanity.d.ts`)

```typescript
HomePageData = {
  hero: HeroData        // { slogan, title, subtitle }
  about: AboutData       // { title, content[], imageUrl, imageAlt, subsection_title, subsection_items[] }
  rnd: RndData           // { title, content[], subsection_items[] }
  projectSection: ProjectSectionData  // { title, subtitle, projects: ProjectCard[] }
  partners: PartnersData // { title, subtitle, partners: Partner[] }
  team: TeamData         // { title, subtitle, founders: TeamMember[], leads: TeamMember[] }
}
```

---

## Data Relationship Diagram

```
Homepage (app/[locale]/page.tsx)
    │
    ├── heroSection ──────────── singleton per language
    ├── aboutSection ─────────── singleton per language (has image)
    ├── rndSection ───────────── singleton per language
    ├── projectSection ──────┐── singleton per language
    │                        └── featuredProjects[] ──→ project (list, many-per-language)
    ├── partnersSection ──────── singleton per language (inline partners[])
    └── teamSection ──────────── singleton per language (inline founders[], leads[])

Blog (app/[locale]/blog/)
    ├── post ─────────────────── list per language (has Portable Text body)
    │   └── author ──────────→── reference to author document
    └── author ───────────────── list (name + picture)
```
