# scalbl.io CRM

A simple web-based CRM.

## Stack

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [Prisma](https://www.prisma.io/) + PostgreSQL

## Getting started

```bash
npm install
cp .env.example .env   # then set DATABASE_URL
npm run prisma:migrate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
prisma/
  schema.prisma       # Data model: User, Company, Contact, Deal, Activity
src/
  app/                 # Routes (Next.js App Router)
    api/health/        # Example API route
    contacts/
    companies/
    deals/
  components/
    ui/                # Reusable UI components
  lib/
    prisma.ts          # Prisma client singleton
    utils.ts           # Shared helpers
  types/                # Shared TypeScript types
```

## Scripts

| Command                  | Description                       |
| ------------------------ | ---------------------------------- |
| `npm run dev`             | Start the dev server               |
| `npm run build`           | Production build                   |
| `npm run start`           | Start the production server        |
| `npm run lint`            | Lint the codebase                  |
| `npm run typecheck`       | Type-check without emitting        |
| `npm run prisma:generate` | Regenerate the Prisma client       |
| `npm run prisma:migrate`  | Run Prisma migrations (dev)        |
| `npm run prisma:studio`   | Open Prisma Studio                 |
