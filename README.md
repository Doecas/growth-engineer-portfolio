# Nehema Dorcas — Portfolio

Personal portfolio for **Nehema Dorcas**, Full Stack Software Engineer | AI & Growth Engineering.

The site presents software engineering as the core capability, with AI integration, analytics, and growth systems as complementary strengths. Demonstration projects are labeled honestly. No fabricated clients, metrics, or employment history.

## Stack

- Next.js (App Router), React, TypeScript
- Tailwind CSS
- Zod
- Vitest / Playwright (configured; run after `npm install`)

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional environment variables are documented in `.env.example` (OpenAI-compatible API, Resend, PostHog). The site and demos work without them.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm test` | Unit tests |
| `npm run test:e2e` | Playwright |

## Flagship demonstrations

- AI Lead Intelligence — `/demos/lead-intelligence`
- Product Analytics Dashboard — `/demos/growth-dashboard`
- Conversion Optimization Lab — `/demos/conversion-lab`

All three use synthetic or local data unless you configure real providers.

## Deploy

Vercel is the intended host. Set `NEXT_PUBLIC_SITE_URL` in production.

## Contact

- Email: dorcasnehema06@gmail.com
- GitHub: [Doecas](https://github.com/Doecas)
- LinkedIn: [dorcas-nehema-0b29a629a](https://www.linkedin.com/in/dorcas-nehema-0b29a629a)
