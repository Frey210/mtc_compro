# Build Plan

## Delivery order

1. **Research agent** — keep `RESEARCH.md` source register current; flag owner confirmation. No invented claims.
2. **Product agent** — maintain `PRODUCT.md`; freeze users, jobs, constraints, terminology.
3. **Design agent** — maintain `DESIGN.md`; use `ui-ux-pro-max` and `impeccable`; validate contrast, responsive behavior, and anti-generic composition.
4. **UX/content agent** — write Indonesian page copy from `RESEARCH.md`; link evidence; mark synthetic telemetry.
5. **Frontend agent** — build smallest app in target repository; semantic HTML, responsive CSS, accessible chatbot.
6. **Data/security agent** — create Supabase schema, RLS, server validation, rate limit, secret handling.
7. **AI agent** — implement constrained consultation response; deterministic package rules first; unknowns route to team.
8. **QA agent** — run focused tests, keyboard flow, mobile/desktop checks, `unslop-anything` review.
9. **Release agent** — connect Vercel, env vars, Supabase, remote git, deployment smoke test.

## First repository check

```powershell
git init
git remote add origin https://github.com/Frey210/mtc_compro.git
git fetch origin
git branch -a
git status
```

Do not overwrite existing remote files. Inspect before choosing merge or new app root.

## Agent prompts

### Research

> Read `RESEARCH.md`, source files, and current public evidence. Add only traceable facts. Mark stale, inaccessible, owner-confirmation, and synthetic content. Never expose secrets.

### Product/design

> Read `PRODUCT.md`, `RESEARCH.md`, `DESIGN.md`, and `MASTER.md`. Keep product truth separate from visual decisions. Apply accessible, evidence-led Field Signal direction. Do not invent claims, prices, logos, testimonials, or metrics.

### Frontend

> Build profile page and guided consultation flow from `PRD.md`. Use existing dependencies first. Keep chatbot usable without AI provider through deterministic rules. Add loading, error, empty, reset, back, validation, keyboard, mobile, and reduced-motion states.

### Data/security

> Add only needed Supabase migration/table. Enable RLS. Server-only service role. Validate enums, length, contact, consent. Prevent duplicate submits and abuse. Add one runnable self-check.

### QA

> Test 375/768/1024/1440 widths, keyboard-only, focus, errors, long copy, reduced motion, network failure, duplicate submit, and recommendation correctness. Run `unslop-anything` after implementation. Fix only material findings.

## Supabase free-tier setup

1. Create project in Supabase dashboard.
2. Run migration from `PRD.md` table definition.
3. Enable RLS; deny public select/update/delete.
4. Store URL and anon key in Vercel; service role only in server environment.
5. Add retention policy later only after owner confirms operational need.
6. Test insert with invalid enum, missing consent, oversized contact, duplicate submit, and valid lead.

## Vercel setup

1. Import `https://github.com/Frey210/mtc_compro`.
2. Select detected framework; do not add framework if repository already has one.
3. Add environment variables for Supabase and AI provider.
4. Deploy preview.
5. Test consultation, lead insert, WhatsApp handoff, mobile layout, and logs.
6. Promote production only after QA.

## AI boundary

- Approved context: product facts and tier descriptions in versioned source.
- User answers drive recommendation.
- Structured output: `product`, `scheme`, `tier`, `reason`, `assumptions`, `confirmation_needed`, `handoff`.
- Reject requests for unsupported prices/specs/guarantees; say `Perlu dikonfirmasi tim Aerasea`.
- Keep API key server-side. Redact contact data from model logs.
- Fallback to deterministic response when provider fails or quota ends.

## Focused checks

```powershell
npm run lint
npm run build
npm test
```

If scripts differ, run repository-provided equivalents. One focused runnable test must cover recommendation rules and lead validation. No broad test scaffolding before feature exists.

## Release gate

- [ ] `PRODUCT.md`, `DESIGN.md`, `PRD.md`, `RESEARCH.md` aligned.
- [ ] No unsupported public claim.
- [ ] Supabase RLS verified.
- [ ] Secrets absent from git and client bundle.
- [ ] Chatbot recommendation and fallback verified.
- [ ] Contact links exact: `+62 851-7960-8280`, `ptmediateknologicelebes@gmail.com`.
- [ ] Accessibility and responsive checks pass.
- [ ] Vercel preview smoke test passes.
- [ ] `unslop-anything` review complete.
- [ ] Commit and push only after owner review of claims and assets.
