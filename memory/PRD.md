# RipDrone — Product Requirements Document

## Original Problem Statement
Build a professional marketing website for **RipDrone**, an innovative pre-operational beach safety startup founded by Henry & Grace Kennedy. The company is designing an autonomous, rapid-response drone ecosystem to prevent drowning incidents caused by rip currents (~100 deaths annually). The ecosystem combines Smart-Sync Wristbands, a Beach Base Station, and an Autonomous UAV that drops a self-inflating yellow floatie. Three customer tiers: Consumer ($800 / Families — B2C), Business ($2,000 / Hotels & Resorts — B2B), and Government ($4,000 / Municipalities — B2G). The team is in idea/prototyping phase and is actively seeking strategic funding.

## User Choices (captured 2026-05-28)
- Site scope: Marketing site + investor inquiry form + waitlist signup + contact/lead capture form.
- Visual direction: Design agent decided. Resulting aesthetic: Swiss Brutalist + Organic Rescue Tech (hazard yellow #FFCC00, ocean teal #1B93A4, black, off-white). Fonts: Outfit (display), IBM Plex Sans (body), IBM Plex Mono (overline/mono).
- Integrations: AI chatbot (Claude Sonnet 4.5 via emergentintegrations Universal Key) + Resend email notifications.
- Pricing: not shown publicly — every tier says "Contact for Pricing".
- Logo: user-provided wordmark with yellow/black hazard stripes + teal.
- Notification recipient: henryykennedy@gmail.com.

## Architecture
- **Frontend**: React 19 (CRA + craco), TailwindCSS, shadcn/ui base, sonner (toasts), lucide-react (icons). Single-page landing with anchored sections; floating AI chatbot widget bottom-right.
- **Backend**: FastAPI + Motor (Mongo). All routes prefixed `/api`.
- **DB**: MongoDB collections `leads` (waitlist/contact/investor) and `chat_messages`.
- **Integrations**: emergentintegrations.LlmChat → Anthropic claude-sonnet-4-5-20250929. Resend SDK (async via `asyncio.to_thread`) sending HTML notification email to `NOTIFY_EMAIL`.

## Tasks Done (2026-05-28 — MVP)
- Hero with “~100 lives / We're sending help in seconds” headline + drone image + stats.
- Marquee mission bar.
- Mission section (the problem, ocean image, 4 problem cards).
- HowItWorks bento (Wristband → Base Station → UAV) with images.
- Product Tiers (Consumer/Business/Government) — all show **Contact for Pricing**, no $ exposed.
- Competitive Advantage comparison table (Signs vs Lifeguards vs RipDrone).
- Customer Segments (Families / Hotels & Resorts / Municipalities) with images.
- Founders cards (Henry Kennedy, Grace Kennedy).
- Waitlist form → POST /api/waitlist → Mongo + Resend email.
- Investor Inquiry form → POST /api/investor → Mongo + Resend email.
- Contact form (deep-linked from tiers & segments to pre-fill subject/org) → POST /api/contact → Mongo + Resend email.
- Floating AI chatbot (RipBot) with quick replies → POST /api/chat (Claude Sonnet 4.5).
- Footer with hazard-stripe top border and section links.
- Backend secured: `/api/leads` requires `x-admin-token` header.
- `data-testid` on all interactive elements; sonner toast notifications.

## Core Requirements (Static)
- Pricing tiers must NEVER expose $ amounts; CTA must always read "Contact for Pricing".
- All forms must persist to Mongo even if email delivery fails.
- AI chatbot must use the RipDrone-specific system prompt (no hallucinated specs/partnerships).
- All interactive elements need unique `data-testid`.

## User Personas
- **Henry / Grace (Founders)** — receive all lead notifications; need protected leads list.
- **Investor (Angel / Fund GP)** — fills investor inquiry; expects follow-up within 48h.
- **Resort Operator / City Procurement Officer** — submits contact form via tier or segment CTA.
- **Beach-going Family** — joins waitlist for consumer pre-order.

## What's Implemented vs Backlog
### Implemented (2026-05-28)
- All forms (waitlist, investor, contact) wired end-to-end with email + DB.
- AI chatbot with persistent session history.
- Marketing site sections per design guidelines.
- Admin-protected leads endpoint.

### Backlog (P1)
- Admin dashboard UI for viewing/exporting leads.
- Blog / press kit / media kit page for journalists.
- Pilot program landing page with deeper FAQ for municipalities.
- SEO meta tags / Open Graph / favicon swap.
- Analytics (Plausible / GA4).
- Resend domain verification → allow sending to leads (not just henryykennedy@).

### Backlog (P2)
- Image gallery of prototype/render assets.
- Investor data room (password-gated PDF).
- Multi-language (Spanish for coastal markets).

## Environment Variables
- `MONGO_URL`, `DB_NAME` — Mongo connection.
- `EMERGENT_LLM_KEY` — Universal LLM key.
- `RESEND_API_KEY`, `SENDER_EMAIL`, `NOTIFY_EMAIL` — Resend.
- `ADMIN_TOKEN` — required for GET /api/leads.
