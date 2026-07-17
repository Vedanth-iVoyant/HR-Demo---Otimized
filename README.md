# Employee Performance Dashboard — React Performance Demo

A deliberately **slow** React + Vite + TypeScript app for a technical talk on
React performance optimization. It renders 500 fake employees and is built with
**no optimizations** so the problems are easy to see and fix live.

> ⚠️ The slowness is intentional. Do not "fix" it before the presentation.

## Run it

```bash
npm install
npm run dev
```

Open the printed URL, open **React DevTools → Profiler**, record a profile, and
type in the search box.

## What to demo

Open the browser console — you'll see `EmployeeCard rendered`,
`EmployeeList rendered`, and `Statistics rendered` flooding the log on every
keystroke.

| # | Problem | Where | Fix to show later |
|---|---------|-------|-------------------|
| 1 | Parent re-render re-renders every card | `App.tsx` | — |
| 2 | `EmployeeCard` not memoized | `components/EmployeeCard.tsx` | `React.memo` |
| 3 | Inline callbacks create new refs each render | `App.tsx`, `EmployeeList.tsx` | `useCallback` |
| 4 | Filtering + sorting in render, no memo | `App.tsx` | `useMemo` |
| 5 | Search updates state every keystroke | `SearchInput.tsx` | Debounce |
| 6 | CPU-heavy score calc inside each card | `utils/calculations.ts` | `useMemo` / fewer renders |
| 7 | Console logs to visualize re-renders | all components | — |

## Profiler walkthrough

1. **Ranked view** — after typing one character, the bar chart is dominated by
   `EmployeeCard` (× ~500). That's the cost of unnecessary re-renders plus the
   heavy per-card calculation.
2. **"Why did this render?"** — click a card in the flame graph. It says the
   props changed (the inline `onSelect` function is a new reference every time)
   and the parent re-rendered.

Fixing the items above one at a time — `useMemo` for the derived list,
`React.memo` on the card, `useCallback` for the handler, and a debounced search
— makes the same profile go quiet.

## Constraints (kept simple on purpose)

No Redux, no Context, no virtualization, no lazy loading, no API calls.
Just components, `useState`, and the problems listed above.
