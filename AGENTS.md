# Project rules

## Skill routing
- Company profile UI: use `ui-ux-pro-max` and `impeccable` before design or frontend changes.
- Anti-generic UI review: use `unslop-anything` after UI implementation or when asked to polish/review.
- Real stock photos: use `pexels-stock-photos`.
- Unsplash design assets: use `unsplash-asset-images`.
- Web research and current facts: use `tavily-search`; use `tavily-research`, `tavily-list`, `tavily-entity`, `tavily-monitor`, `tavily-sdk` when task matches.
- Live web extraction, website inspection, QA, SEO, or design cloning: use Firecrawl skills through configured Firecrawl MCP.
- `ponytail`: follow minimum-code rule. Prefer native platform features, existing dependencies, deletion, and shortest working diff. Add no abstraction without need.
- `context7` / `contex7`: use when available for current library documentation. Do not invent a tool if unavailable; use Firecrawl developer docs or official docs instead.
- `caveman`: answer terse. Keep code identifiers, paths, commands, and errors exact.

## Firecrawl
Use project MCP server `firecrawl`:
`https://mcp.firecrawl.dev/v2/mcp-oauth`

## Required checks
- Preserve accessibility, validation, error handling, and existing behavior.
- Run one focused runnable check for non-trivial logic.
- Do not invent company claims, metrics, testimonials, logos, or contact details.
