# Session Handoff — 2026-03-28

## What was done

### Phase 1 (committed) — Project Cleanup & Foundation
- Removed Vite boilerplate, set up Tailwind with blue/orange color scheme
- Defined TypeScript types: `Fortnight`, `Config`, computed types

### Phase 2 (committed) — State Management & Calculation Engine
- Created `src/utils/calculations.ts` with pure calculation functions
- Created `useCalculator` hook managing fortnight rows + config state

### Phase 3a–3b (uncommitted) — UI Components
- App shell: header "Calculadora de Retroactivo", white & blue styling
- Config section with `hourly_salary` and `new_hourly_salary` inputs
- `FortnightTable` component (`src/components/FortnightTable.tsx`):
  - Editable columns: `fortnight_salary`, `off_salary`
  - Computed columns: `hours_worked`, `average_hours`, `retroactive_hours`, `retroactive_off_hours`
  - Auto-incrementing `fortnight_number`, add/remove row actions
- Added Roboto font, set `lang="es"`, added Application Details to CLAUDE.md

### Phase 3c (uncommitted) — Summary Section
- Added `<tfoot>` totals row in FortnightTable with yellow background on values
- Created `SummaryCard` component (`src/components/SummaryCard.tsx`):
  - Displays: salary difference, total hours, estimated retroactive
  - Estimated retroactive highlighted with orange accent styling

### Phase 4a (uncommitted) — Mobile Card Layout
- Table headers styled with colored backgrounds (green/blue/yellow) matching spreadsheet
- Remove button restyled: red squircle with white text, hover effect
- Computed cells styled with `bg-gray-100` to look like disabled inputs
- Increased cell padding (`px-3`)
- Mobile card layout for FortnightTable (below `md:` breakpoint):
  - Each fortnight as a card with color-coded left borders
  - Full-width inputs, labeled read-only computed values
  - Totals card at the bottom
- Sticky header on mobile for "Catorcenas" title + "Agregar catorcena" button

## What's next (per ROADMAP)

1. **Phase 4b** — Ensure config and summary sections stack vertically on mobile
2. **Phase 4c** — Touch-friendly input sizing
3. **Phase 5 — Polish**: input validation, currency formatting, empty state, localStorage
