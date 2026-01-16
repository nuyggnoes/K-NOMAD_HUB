# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

K-Nomad is a Korean digital nomad city evaluation platform. It helps remote workers find the best Korean cities to live and work in by providing city comparisons and filtering by budget, region, environment, and seasonal preferences.

**Target**: Korean digital nomads (developers, designers, marketers, freelancers)
**Language**: Korean (한국어)

## Development Commands

```bash
pnpm install        # Install dependencies
pnpm dev            # Development server (localhost:3000)
pnpm build          # Production build
pnpm start          # Start production server
pnpm lint           # Run ESLint
pnpm type-check     # TypeScript type checking
```

## Tech Stack

- **Framework**: Next.js 16 (App Router) with React 19
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 + shadcn/ui components
- **Icons**: Lucide React
- **Auth**: Supabase Auth (@supabase/ssr, @supabase/supabase-js)
- **Package Manager**: pnpm

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage (main entry)
│   ├── layout.tsx         # Root layout with Header/Footer
│   ├── login/             # Login page
│   ├── register/          # Registration pages
│   ├── (auth)/actions.ts  # Auth server actions
│   └── auth/callback/     # OAuth callback route
├── components/
│   ├── ui/                # shadcn/ui base components
│   ├── home/              # Homepage sections
│   │   ├── Hero.tsx       # Hero with email CTA
│   │   ├── CityGrid.tsx   # City cards container
│   │   ├── CityCard.tsx   # Individual city card
│   │   ├── FilterBar.tsx  # Filter controls
│   │   ├── ActivityFeed.tsx
│   │   ├── ReviewSlider.tsx
│   │   ├── CTASection.tsx
│   │   └── SocialProof.tsx
│   ├── layout/
│   │   ├── Header.tsx     # Navigation header
│   │   └── Footer.tsx
│   └── auth/              # Auth components
├── lib/
│   ├── utils.ts           # cn() utility for class merging
│   └── supabase/          # Supabase client setup
│       ├── client.ts      # Browser client
│       └── server.ts      # Server client
├── data/
│   └── mock-cities.ts     # Mock city data (10 cities)
├── types/
│   └── city.ts            # City, Review, Activity types
└── middleware.ts          # Supabase auth middleware
```

## Key Types (src/types/city.ts)

```typescript
type Budget = "100만원 이하" | "100~200만원" | "200만원 이상"
type Region = "수도권" | "경상도" | "전라도" | "충청도" | "강원도" | "제주도"
type Environment = "자연친화" | "도심선호" | "카페작업" | "코워킹 필수"
type Season = "봄" | "여름" | "가을" | "겨울"

interface City {
  id: string
  name: string
  nameEn: string
  province: string
  emoji: string
  budget: Budget
  region: Region
  environment: Environment[]
  bestSeason: Season[]
  likes: number
  dislikes: number
}
```

## Architecture Notes

### Homepage Flow
`page.tsx` renders sections in order: Hero → SocialProof → ActivityFeed → FilterBar → CityGrid → ReviewSlider → CTASection

### Auth Flow
- Uses Supabase Auth with server-side helpers
- Auth state managed via middleware and server actions in `(auth)/actions.ts`
- OAuth callback handled at `/auth/callback/route.ts`

### Data
Currently uses mock data from `src/data/mock-cities.ts`. The filter system supports filtering by budget, region, environment (multi-select), and season (multi-select).

### Styling Conventions
- Use `cn()` from `@/lib/utils` for conditional class merging
- Import path alias: `@/*` maps to `./src/*`
- Mobile-first responsive design (1 col → 2 cols → 4 cols)

## Ongoing Improvement Plan

See `SPEC.md` for the phased implementation plan:
- Phase 1: ✅ Cleanup (Header, Footer, CityCard simplification)
- Phase 2: ✅ Data structure (new filter-based City type)
- Phase 3: 🚧 Filter system reconstruction
- Phase 4: Card component redesign
- Phase 5: Like/dislike system
- Phase 6: Sorting and final polish
