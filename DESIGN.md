---
name: PT Media Teknologi Celebes / Aerasea
description: Evidence-led aquatech company profile and package consultation
colors:
  ink: "#102A2E"
  ocean: "#0B7285"
  aqua: "#14B8A6"
  signal: "#F4B942"
  surface: "#F4F7F5"
  paper: "#FFFFFF"
  line: "#C9D9D5"
  danger: "#B42318"
typography:
  display: "Archivo"
  body: "Public Sans"
  data: "JetBrains Mono"
spacing:
  unit: "4px"
radius:
  control: "8px"
  card: "14px"
  panel: "22px"
---

# Design System

## Direction

**Working name:** Field Signal. Aquaculture operators work with changing water, field notes, probes, and practical budgets. Website translates that world into calm, evidence-led signal panels: not sci-fi dashboard cosplay, not generic eco marketing.

**Scene:** daylight field operations, wet equipment cases, pond edges, phone screens, printed sampling sheets. Light surface with deep ink and restrained ocean/aqua signals. Use dark field panels only for telemetry proof and chatbot recommendation output.

**Thesis:** show Aquanotes doing useful work before asking visitors to believe claims. Primary action is package consultation, not newsletter signup.

## Colors

- `#F4F7F5` page ground; `#FFFFFF` content surfaces.
- `#102A2E` primary text and dark proof panels; never use pure black.
- `#0B7285` links, primary action, water signal.
- `#14B8A6` positive telemetry and active states.
- `#F4B942` attention, pending confirmation, field markers.
- `#B42318` validation and error only.
- Meet WCAG AA for body text. Color never carries status alone; pair with label/icon/text.

## Typography

- `Archivo` for display and section headings; compact industrial geometry without all-caps overload.
- `Public Sans` for body, labels, form content, and navigation.
- `JetBrains Mono` for sensor names, units, timestamps, source labels, and package codes.
- Display headings use short lines. Do not force paragraphs into narrow card columns.
- Indonesian primary copy. Keep technical terms with plain-language explanation on first use.

## Layout

- Max content width: `1200px`; mobile gutter `20px`, desktop gutter `32px`.
- Use asymmetric editorial composition: proof panel or field image can interrupt text rhythm.
- Hero must contain one concrete Aquanotes signal view or labeled synthetic telemetry panel, plus consultation action.
- Section order: navigation → mechanism hero → how it works → products → schemes/tiers → field/research evidence → consultation → contact/footer.
- Avoid logo walls, invented counters, testimonial carousel, and card-grid-only pages.

## Shapes

- Controls `8px`; cards `14px`; major panels `22px`.
- Hairline borders `1px #C9D9D5`; shadows rare and soft, used only for floating chatbot or modal.
- Use rectangular field labels, slim rules, clipped image corners, and one or two waterline curves. No blob soup.
- Icons use one consistent SVG set, preferably Lucide. No emoji icons.

## Components

### Buttons
- Primary: ocean background, white text, `12px 18px`, `8px` radius.
- Secondary: transparent or white background, ink text, ocean border.
- Hover changes color/outline, not layout position. Focus uses `3px` visible ring with offset.
- Primary labels: `Konsultasikan Paket`; secondary: `Lihat Cara Kerja` / `Hubungi Tim`.

### Telemetry proof
- Dark ink panel with labeled parameter rows: `pH`, `DO`, `Suhu`, `Salinitas`, `Amonia`.
- Every synthetic value carries `DATA DEMO` label. Never imply live production feed.
- Status includes text: `Dalam rentang`, `Perlu cek`, or `Data belum tersedia`.

### Cards / Containers
- White cards, hairline border, no default shadow. Internal padding `20–24px`.
- Product cards explain mechanism, evidence, fit, and next action; no fake price badges.
- Package comparison uses rows and explicit `Konfirmasi tim` where detail is unsettled.

### Chatbot
- Desktop: right-side floating launcher opens a wide panel; mobile: full-height modal sheet with close, heading, and persistent input/action.
- Conversation is guided first: selectable answers reduce hallucination and data-entry burden.
- Recommendation card shows product, scheme/tier, reason, assumptions, and `Harga dikonfirmasi tim`.
- Always expose reset, back, loading, validation, error, and handoff states.

### Forms
- Labels above fields; helper text before input when needed. Never placeholder-only labels.
- Validate phone/email at boundary; announce errors with `aria-live`.
- Consent checkbox before saving lead. Do not collect unnecessary sensitive data.

## Motion

- 150–250ms opacity/color transitions. Telemetry line may draw once on entry; no perpetual animation.
- Respect `prefers-reduced-motion`; retain visible content and state.
- Chatbot typing indicator is optional and never delays answer availability.

## Content Rules

- Mark evidence source and date where useful.
- Separate verified fact, owner-confirmation item, and recommendation.
- No unverified logos, testimonials, revenue, headcount, price, availability, or outcome metrics.
- Use current brochure contact: `+62 851-7960-8280`, `ptmediateknologicelebes@gmail.com` when available. Current brochure address: `Jl. Keindahan 1, BTP Blok AA No.19, Kec. Tamalanrea, Kota Makassar 90245`.

## Responsive and Accessibility

- Test `375px`, `768px`, `1024px`, `1440px`.
- No horizontal scroll. Chat panel remains keyboard reachable and closable.
- Semantic landmarks, skip link, logical heading order, visible focus, reduced motion, keyboard-complete controls, and 4.5:1 contrast.
