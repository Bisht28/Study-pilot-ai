# StudyPilot AI

An AI study platform for CBSE students in Classes 10–12. It brings NCERT textbooks, video lessons and an AI tutor together in one place, free to use.

[![Live site](https://img.shields.io/badge/live-studypilotai--hub.vercel.app-4f46e5)](https://studypilotai-hub.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-15.5-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE.md)

[Live site](https://studypilotai-hub.vercel.app) · [Features](#features) · [Getting started](#getting-started) · [Configuration](#configuration) · [Deployment](#deployment)

## Features

**Learn**

- 156 chapters, each with its NCERT textbook PDF and a video lesson
- Class 10: Mathematics, Science, English, Hindi and Social Studies
- Classes 11 and 12: Physics, Chemistry and Mathematics
- An AI tutor on every chapter page

**Ask**

- Chat that explains answers step by step, with typeset maths and chemical formulas
- Questions from photos, PDFs (including scanned pages) and voice recordings
- Answers in English and Hindi

**Revise**

- AI-generated notes, flashcards and mind maps
- Practice exams, and worked solutions for previous years' papers
- Focus timer, progress tracking and achievements

AI answers can contain mistakes. Check important ones against the textbook.

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router), React 18, TypeScript |
| Styling | Tailwind CSS, Material Tailwind |
| Database | PostgreSQL with Prisma |
| AI | Groq, or OpenAI as an alternative |
| Authentication | JWT in HTTP-only cookies |
| Maths and PDFs | MathJax, pdf-parse |
| Hosting | Vercel and Neon |

## Getting started

You need [Node.js](https://nodejs.org/) 22.3 or later, a PostgreSQL database ([Neon](https://neon.tech/) has a free plan) and a [Groq API key](https://console.groq.com/keys).

1. Clone the repository and install its packages.

   ```bash
   git clone https://github.com/Bisht28/study-pilot-ai.git
   cd study-pilot-ai
   npm install
   ```

2. Create your settings file, then fill in `DATABASE_URL`, `GROQ_API_KEY` and `JWT_SECRET`.

   ```bash
   cp .env.example .env
   ```

3. Create the database tables.

   ```bash
   npm run db:push
   ```

4. Start the app and open <http://localhost:3000>.

   ```bash
   npm run dev
   ```

## Configuration

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `GROQ_API_KEY` | Yes, unless using OpenAI | AI features |
| `OPENAI_API_KEY` | No | Used for AI when no Groq key is set, and for natural-sounding read-aloud voices |
| `JWT_SECRET` | Recommended | Signs login sessions. Generate one with `openssl rand -hex 32` |
| `ADMIN_EMAILS` | No | Comma-separated emails of existing accounts that may open the admin panel |
| `NEXT_PUBLIC_APP_URL` | For emails | Site address used in email links |
| `SENDGRID_API_KEY`, `EMAIL_FROM` | For emails | Verification and password-reset emails |
| `GROQ_TOKENS_PER_MINUTE` | No | Raise this from the default of 8000 on a paid Groq plan |

Never commit `.env` files. They are ignored by Git.

Groq's free plan has daily limits that are shared by everyone using the site. The app switches between models to make the most of them, and tells students when a limit has been reached.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run db:push` | Apply the Prisma schema to the database |
| `npm run db:studio` | Browse the database in Prisma Studio |

> [!WARNING]
> `npm run db:reset` deletes all data, and `npm run db:seed` adds demo accounts with publicly known passwords. Never run either against a live database.

## Project structure

```text
src/
├── app/            Pages and API routes
│   ├── app/        Signed-in study tools: chat, notes, flashcards, exams
│   ├── learning/   NCERT chapters
│   ├── admin/      Admin panel
│   └── api/        Server endpoints
├── components/     Shared interface components
├── contexts/       Signed-in user state
├── data/           Chapters, textbook links and videos
├── lib/            AI client, authentication, database access
└── utils/          Text formatting, PDF reading, language detection
prisma/             Database schema
services/ocr/       Reading text from photos
```

## Deployment

The site runs on Vercel.

1. Import the repository into Vercel.
2. Add the variables from [Configuration](#configuration) to the Production environment.
3. Run `npm run db:push` once against the production database.
4. Deploy, and redeploy after changing any variable.

## Content credits

Textbooks are published by [NCERT](https://ncert.nic.in/) and are linked from its website, not stored in this repository. Video lessons belong to their creators and are embedded from YouTube. See [LEARNING_MATERIAL_LINKS.md](LEARNING_MATERIAL_LINKS.md) for the full list.

StudyPilot AI is an independent project and is not affiliated with NCERT or CBSE.

## License

Released under the [MIT License](LICENSE.md).
