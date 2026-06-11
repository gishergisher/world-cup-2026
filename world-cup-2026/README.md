# World Cup 2026

A production-oriented Next.js, TypeScript and Tailwind CSS application for the FIFA World Cup 2026.

## Features

- Server-side schedule, standings, team and match-detail fetching.
- API-FOOTBALL integration with typed normalization.
- Chronological schedule, group standings and knockout bracket views.
- Team pages, match pages, search and filtering.
- Hebrew and English routes with RTL support for Hebrew.
- Mobile-first FotMob/Sofascore-inspired interface.
- Automatic route refresh while live matches are present.
- Loading and error states for every major route.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Configure `API_FOOTBALL_KEY` in `.env.local`. The default API-FOOTBALL league id for the FIFA World Cup is `1`; confirm your provider account exposes the 2026 season before launch.

## Useful Commands

```bash
npm run typecheck
npm run lint
npm run build
```
