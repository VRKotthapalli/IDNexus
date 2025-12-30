# IDNexus

A modern, secure identity management platform built with Next.js, Tailwind CSS, and Supabase.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database & Auth**: Supabase
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm/yarn

### Installation

1. Install dependencies:

```bash
npm install
# or
pnpm install
# or
yarn install
```

2. Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. Run the development server:

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
IDNexus/
├── app/
│   ├── admin/          # Admin dashboard (protected)
│   ├── org/            # Organization dashboard (protected)
│   ├── login/          # Login page with tab switching
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/
│   ├── ui/             # Reusable UI components
│   └── navbar.tsx      # Navigation bar
├── lib/
│   ├── supabaseClient.ts   # Client-side Supabase client
│   ├── supabaseServer.ts   # Server-side Supabase helper
│   └── types.ts            # Shared TypeScript types
└── styles/
    └── globals.css     # Global styles and Tailwind imports
```

## Features

- Clean, modern UI with white and blue theme
- Responsive navigation bar
- Login page with admin/organization tab switching
- Protected admin and organization dashboards
- TypeScript for type safety
- Tailwind CSS for styling

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Deployment

This project is configured for deployment on Vercel. Simply connect your GitHub repository to Vercel and it will automatically deploy.

