# Luma Health

A medical clinic website and appointment platform (in development).

**Live site:** https://luma-health-sigma.vercel.app/

The goal is for patients to book appointments and manage their profiles, and for clinic staff to run day-to-day operations from an admin dashboard. It is built with an AI-assisted workflow.

**Status:** The homepage is finished and deployed. Its banner, departments, doctors, and patient reviews load from a PostgreSQL database, using sample data. Sign-in, booking, and doctor profile pages are not built yet, so the **Sign in** and **View Profile** buttons don't lead anywhere for now.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4, shadcn/ui, next-themes |
| Icons | Lucide React |
| Database | PostgreSQL on Neon, Prisma 7 |
| Hosting | Vercel |

## What works today

- Homepage with a banner, departments, doctors, and patient reviews loaded from the database
- Error and empty states when a section's data can't be loaded
- Responsive layout: sticky header, footer, desktop nav, and a mobile menu
- Light and dark themes
- Book Appointment button that scrolls to the doctors section (booking itself isn't built yet)
- Loading states on the sign-in and view-profile buttons

## Database

The Prisma schema has 12 tables covering users, doctor profiles and leave, appointments, reviews, payments, and site content. The homepage currently uses five of them; the rest are there for the features below.

The homepage is generated at build time, so changes to the data appear after the next deployment.

## Project structure

| Folder | Contents |
| --- | --- |
| `app/` | Pages, layouts, and design tokens (`globals.css`) |
| `components/` | `ui` → `molecules` → `organisms` |
| `lib/actions/` | Functions that read from the database |
| `db/` | Prisma client, sample data, and seed scripts |
| `prisma/` | Schema and migrations |

## Coming next

1. **Authentication:** sign up, sign in, and sessions
2. **Doctor and patient profiles**
3. **Appointment scheduling:** book, view, and manage visits
4. **Payments**
5. **File uploads:** profile photos and documents
6. **Admin dashboard:** role-based access for doctors, appointments, users, and site content

## Getting started

You need Node.js and a PostgreSQL database (the project uses [Neon](https://neon.tech)).

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file with your connection string:

   ```bash
   DATABASE_URL="postgresql://..."
   ```

   `APP_TIMEZONE` is optional and defaults to `America/Toronto`.

3. Generate the Prisma client and start the app:

   ```bash
   npx prisma generate
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000). Sections show a message instead of content until the database has tables and data.
