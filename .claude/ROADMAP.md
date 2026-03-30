# Roadmap — Calculadora de Retroactivo

Development plan based on the specifications in `CLAUDE.MD`.

---

## Phase 1: Project Cleanup & Foundation

- [x] Remove Vite starter boilerplate (`App.tsx`, `App.css` content, unused assets)
- [x] Set up base Tailwind config with white & blue + orange accent color scheme
- [x] Define TypeScript types/interfaces for the data model:
  - `Fortnight`: `{ fortnight_number, fortnight_salary, off_salary }`
  - `Config`: `{ hourly_salary, new_hourly_salary }`
  - Computed types for stats, retroactive, summatory, and summary

## Phase 2: State Management & Calculation Engine

- [x] Create a calculation utility module (`src/utils/calculations.ts`) with pure functions:
  - `calcHoursWorked(fortnight_salary, hourly_salary)`
  - `calcAverageHours(hours_worked)`
  - `calcSalaryDifference(new_hourly_salary, hourly_salary)`
  - `calcRetroactiveHours(hours_worked, salary_difference)`
  - `calcRetroactiveOffHours(average_hours, salary_difference)`
  - `calcTotals(fortnights[])` — summatory & summary aggregations
- [x] Create a React context or top-level state (useState/useReducer) to hold:
  - Array of fortnights (user can add/remove rows)
  - Config values (`hourly_salary`, `new_hourly_salary`)

## Phase 3: UI Components

### 3a — Layout & Config

- [x] App shell: header with title, clean white & blue styling
- [x] Config section outside the table for `hourly_salary` and `new_hourly_salary` inputs

### 3b — Fortnight Table

- [x] Table component with columns matching the spreadsheet categories:
  - **Ingresos**: `fortnight_salary`, `off_salary` (editable inputs)
  - **Stats**: `hours_worked`, `average_hours` (computed, read-only)
  - **Retroactive**: `retroactive_hours`, `retroactive_off_hours` (computed)
- [x] Each row = one fortnight; `fortnight_number` auto-increments
- [x] "Agregar catorcena" button to append a new row
- [x] "Remove" action per row

### 3c — Summary Section

- [x] Display summatory row: `total_retroactive_hours`, `total_retroactive_off_hours`
- [x] Display summary values: `salary_difference`, `total_hours`, `estimated_retroactive`
- [x] Highlight `estimated_retroactive` as the main result

## Phase 4: Mobile Responsiveness

- [x] Make the table horizontally scrollable or convert to card layout on small screens
- [x] Ensure config and summary sections stack vertically on mobile
- [x] Touch-friendly input sizing

## Phase 5: Polish & Edge Cases

- [x] Input validation (non-negative numbers, hourly_salary ≠ 0 to avoid division by zero)
- [x] Format numbers as currency where appropriate
- [x] Currency symbol ($) prefix inside config and ingresos inputs
- [x] Fortnight table should always start with one row
- [x] Reset table button to clear all fortnights and restore initial state
- [ ] Persist data to localStorage so users don't lose progress on refresh
