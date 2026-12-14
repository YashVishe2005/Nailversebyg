# Nailversebyg — Bespoke Clip-On Nails & Studio Artistry

Interactive React + Vite website and Supabase backend for **Nailversebyg**, a nail art studio based in Kalyan West, Maharashtra offering studio appointments, natural nail art, and custom reusable clip-on (press-on) nails delivered across Mumbai.

## Tech Stack

- **Frontend**: React 18, Vite 6, Lucide React
- **Backend & Database**: Supabase (`@supabase/supabase-js`)
  - `public.bookings` — Studio visits & online clip-on consultation requests
  - `public.orders` — Online clip-on & custom set orders with delivery/pickup details
  - `public.inquiries` — General inquiries & custom quote messages

## Getting Started

1. Copy `.env.example` to `.env` and fill in your Supabase URL and publishable key:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
   ```
2. Install dependencies and start the development server:
   ```bash
   # Using Node.js / npm
   npm install
   npm run dev

   # Or using Deno
   deno install
   deno task dev
   ```
3. Build for production:
   ```bash
   npm run build
   # or: deno task build
   ```
