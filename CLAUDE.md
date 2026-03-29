# CLAUDE.md

## Project Overview

**internl-website** is a multi-tenant stay management platform built with Next.js. It serves client-specific pages based on subdomain routing (e.g., `nike.localhost:3000` renders Nike's page).

## Tech Stack

- **Framework:** Next.js 16.2.1 (App Router)
- **UI:** React 19, Tailwind CSS 4
- **Fonts:** Geist Sans / Geist Mono (Vercel)
- **Language:** JavaScript (no TypeScript)
- **Linting:** ESLint 9 with `eslint-config-next`

## Project Structure

```
app/
  layout.js          # Root layout — Geist fonts, Tailwind base styles
  page.js            # Home page — subdomain-aware client landing
  globals.css        # Tailwind imports + CSS custom properties (light/dark)
  stays/
    page.js          # Stays listing page — shows client's stays with prices
lib/
  getClientData.js   # Looks up client by subdomain from clients.json
data/
  clients.json       # Static client data source (name, heroTitle, stays[])
public/              # Static assets
```

## Key Patterns

### Multi-Tenant Subdomain Routing
All pages extract the subdomain server-side using `headers()` from `next/headers`:
```js
const host = (await headers()).get('host') // e.g. "nike.localhost:3000"
const subdomain = host.split('.')[0]       // "nike"
```
- Root domain or `localhost` → landing page
- Known subdomain → client-specific page
- Unknown subdomain → "Client not found"

### Data Layer
Client data lives in `data/clients.json`. The `lib/getClientData.js` utility does a simple JSON lookup — no database, no API calls. Prices are in Indian Rupees (₹).

### Server Components
All pages are `async` server components. No `"use client"` directives exist yet.

## Dev Commands

```bash
npm run dev     # Start dev server on http://localhost:3000
npm run build   # Production build
npm run start   # Start production server
npm run lint    # Run ESLint
```

## Local Testing with Subdomains

To test multi-tenant routing locally, use subdomain URLs:
- `http://localhost:3000` — landing page
- `http://nike.localhost:3000` — Nike client page
- `http://nike.localhost:3000/stays` — Nike stays listing
- `http://gatorade.localhost:3000` — Gatorade client page

## Adding a New Client

Add an entry to `data/clients.json`:
```json
"clientkey": {
  "name": "Display Name",
  "heroTitle": "Tagline here",
  "stays": [
    { "name": "Stay Name", "price": 5000 }
  ]
}
```
The subdomain `clientkey.localhost:3000` will work immediately — no code changes needed.

## Current State & Limitations

- No components directory — all UI is inline in page files
- Tailwind CSS is configured but mostly unused (inline styles used instead)
- No API routes, middleware, authentication, or database
- Default boilerplate metadata in `layout.js` (not customized)
- `next.config.mjs` is empty (default config)
