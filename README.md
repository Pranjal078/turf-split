# Turf Split — Kota, Rajasthan

A mobile-first, PWA-installable web app where individual players in Kota join cricket and football games and split the turf cost per person.

## Tech Stack
- **Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS v4 + shadcn-style UI primitives + custom design tokens
- **Backend (Phase 2)**: Supabase (Postgres, Phone OTP Auth, RLS, Realtime)
- **Payments (Phase 3)**: Razorpay UPI

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy environment variables (optional in Phase 1 mock mode):
   ```bash
   cp .env.example .env.local
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Project Structure
- `src/app/` — App Router pages (`/`, `/games/[id]`, `/host`, `/my-games`, `manifest.ts`)
- `src/components/` — Reusable UI components (`GameCard`, `SlotMeter`, `JoinSheet`, `AppShell`, `ThemeToggle`)
- `src/data/seed.ts` — 8 seeded Kota games with fictional turf names
- `src/lib/` — INR currency formatting, date helpers, and className utilities
- `src/types/` — Shared TypeScript domain types
