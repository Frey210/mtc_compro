# PRD — MTC / Aerasea Company Profile

## 1. Goal

Ship responsive Indonesian company profile for PT Media Teknologi Celebes / Aerasea with AI-assisted package consultation. Optimize for qualified consultation leads, not unsupported ecommerce checkout.

## 2. Users and jobs

- Farm/hatchery operator: understand fit, select `Beli` or `Sewa`, request quote.
- Institution/partner: evaluate evidence, propose `Kemitraan` or pilot.
- MTC team: receive structured lead with enough context for follow-up.

## 3. MVP scope

### Public pages/sections

1. Header and accessible navigation.
2. Hero: company + Aquanotes mechanism + consultation CTA.
3. How it works: sensor → data → alert/action.
4. Product sections: Aquanotes and FufuVision.
5. Scheme comparison: Beli, Sewa Basic/Standard/Complete, Kemitraan.
6. Evidence: field deployments, Unhas ecosystem, publication DOI, grants; each claim source-linked or labeled.
7. About/team: only verified roles.
8. Contact with supplied phone/email.
9. Consultation chatbot.

### Chatbot flow

1. Intro and consent boundary.
2. Commodity.
3. Water type.
4. Farm scale.
5. Main problem.
6. Preference: Beli / Sewa / Kemitraan.
7. Region.
8. Optional name, phone/email, consent.
9. Recommendation card.
10. WhatsApp handoff and email fallback.

Recommendation rules remain deterministic first:

- Natural feed density problem → FufuVision consultation, commercial readiness confirmation required.
- Water-quality monitoring problem → Aquanotes.
- Household/small budget + rental → Sewa Basic.
- Mobile real-time need → Sewa Standard.
- Automation/full cultivation cycle → Sewa Complete, technical confirmation required.
- Institutional/pilot/program → Kemitraan.
- Purchase preference → Beli, quote required.

AI may explain or ask follow-up using approved product facts. It may not create prices, specifications, availability, guarantees, customers, or metrics.

## 4. Non-goals

- Online payment or checkout.
- Public exact pricing.
- Live sensor integration in MVP.
- Medical/financial advice.
- Claiming AI knows current stock or technical bundle.
- Admin dashboard unless lead review proves necessary.

## 5. Data model

Supabase table `consultation_leads`:

- `id uuid primary key`
- `created_at timestamptz default now()`
- `name text null`
- `contact text not null`
- `contact_type text check (contact_type in ('whatsapp','email'))`
- `commodity text not null`
- `water_type text not null`
- `scale text not null`
- `pain_point text not null`
- `scheme text not null`
- `region text not null`
- `recommendation text not null`
- `consent boolean not null default false`
- `source text null`

Enable RLS. Browser may insert only through protected server route or narrowly scoped insert policy; no public select/update/delete. Keep service-role key server-only. Validate length, enum values, contact format, and rate limit before insert.

## 6. Technical architecture

- Vercel-hosted web app.
- Server route handles lead validation, Supabase insert, and optional AI provider call.
- Supabase free tier stores leads and minimal content/config if needed.
- Static approved facts in versioned code; no hidden prompt treated as source of truth.
- WhatsApp URL generated from validated recommendation summary; avoid leaking sensitive fields in URL.
- Environment variables: `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` server-only, AI provider key server-only.

## 7. Acceptance criteria

- Visitor understands company, product, and next action within first viewport.
- Consultation works keyboard-only and mobile.
- Every field has label, validation, error, loading, success, retry.
- Recommendation names product and scheme/tier, gives reason, states quote confirmation.
- Lead saves once only after consent; duplicate submit prevented.
- No unsupported factual claims in shipped copy.
- No secrets in repository, client bundle, logs, or URLs.
- Responsive at 375, 768, 1024, 1440px; no horizontal scroll.
- `prefers-reduced-motion` respected.

## 8. Content governance

Source hierarchy: owner-supplied facts → official company/institution sources → reputable secondary sources. Mark stale or unconfirmed. `RESEARCH.md` is evidence register; update before adding public claim.

## 9. Risks

- Product tiers and sensor bundles may change: centralize copy and label confirmation.
- AI hallucination: deterministic recommendation, constrained context, explicit unknown handling.
- Free-tier abuse: request size cap, honeypot, rate limit, CAPTCHA only if abuse appears.
- Contact spam: consent, validation, server-side throttling.
