# Employee Dashboard — People Analytics

A client-side **Employee Dashboard** built with **React 19**, **TypeScript**, **AG Grid**, and **Tailwind CSS**. It presents workforce data through summary KPIs, a full employee data grid, and derived department/skills analytics — designed for fast filtering, sorting, and responsive use on desktop and mobile.

---

## Quick Start

```bash
# Install dependencies
yarn

# Start dev server
yarn dev

# Production build
yarn build

# Preview production build
yarn preview

# Lint
yarn lint
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

---

## Tech Stack

| Layer | Technology | Why it was chosen |
|-------|------------|-------------------|
| UI Framework | **React 19** | Component-based UI, hooks, memoization |
| Language | **TypeScript** | Strong typing for employee data and grid columns |
| Build Tool | **Vite 8** | Fast HMR and optimized production builds |
| Styling | **Tailwind CSS v4** | Utility-first styling, dark mode via `dark:` classes |
| Data Grid | **AG Grid Community** | Enterprise-grade sorting, filtering, pagination |
| State (theme) | **React Context API** | Lightweight global theme without extra libraries |
| Data Source | **Static JSON** | `employees.json` — no backend required for demo |

---

## Features

### 1. Summary KPI Cards
- **Total Employees** — active headcount only (`isActive: true`)
- **Departments** — unique department count among active employees
- **Avg Salary** — company-wide average (INR formatting)
- **Unique Skills** — distinct skills across active employees

### 2. Employee Grid (AG Grid)
Full employee table with:
- **Sortable & filterable columns** (text, number, date, set filters)
- **Quick search** across all visible fields
- **Pagination** (10 / 20 rows per page)
- **Custom cell renderers** for skills (badges) and active status (Active/Inactive pill)
- **Formatted values** — salary (INR), hire date, location, performance rating

| Column | Field | Notes |
|--------|-------|-------|
| ID | `id` | Sorted ascending by default |
| First / Last Name | `firstName`, `lastName` | Text filter |
| Department | `department` | Text filter |
| Position | `position` | Title-cased display |
| Hire Date | `hireDate` | `en-IN` date format |
| Age | `age` | Number filter |
| Location | `location` | Capitalized city name |
| Rating | `performanceRating` | 1 decimal place |
| Projects | `projectsCompleted` | Number filter |
| Status | `isActive` | Active / Inactive badge |
| Salary | `salary` | INR currency |
| Manager | `manager` | Text filter |
| Skills | `skills[]` | Chip badges |

### 3. Department Analytics Grid
Derived from active employees:
- Headcount per department
- Average salary
- Total payroll

### 4. Skills Breakdown Grid
Derived from active employees:
- Employee count per skill
- Departments where each skill appears
- Sorted by popularity (highest count first)

### 5. Dark / Light Theme
- Toggle in header
- Persists preference in `localStorage`
- Supports **system** preference via `prefers-color-scheme`
- AG Grid theme switches between `ag-theme-quartz` and `ag-theme-quartz-dark`

### 6. Loading State (Shimmer UI)
Simulated 600ms load delay with skeleton placeholders for stat cards and tables — demonstrates UX for async data fetching.

### 7. Responsive & Accessible Design
- Mobile-friendly layout with horizontal scroll hint on small screens
- Sticky header with backdrop blur
- Skip link to main content
- ARIA labels, live regions, screen-reader-only headings
- Respects `prefers-reduced-motion` (disables row animations)
- Minimum 44px touch targets on interactive elements

---

## Project Structure

```
src/
├── App.tsx                    # Root — renders DashboardPage
├── main.tsx                   # React entry, AG Grid module registration, ThemeProvider
├── index.css                  # Tailwind + global styles
├── data/
│   └── employees.json         # 20 employee records (source of truth)
├── types/
│   └── employee.ts            # Employee, DepartmentStat, SkillStat, DashboardStats
├── lib/
│   └── selectors.ts           # Data transformation & formatting utilities
├── pages/
│   └── DashboardPage.tsx      # Orchestrates data, loading state, layout sections
├── context/
│   └── ThemeProvider.tsx      # Theme context (light / dark / system)
├── hooks/
│   └── useMediaQuery.ts       # Responsive & reduced-motion hooks
└── components/
    ├── layout/                # DashboardLayout, SectionCard, SkipLink
    ├── stats/                 # SummaryStatCards
    ├── grids/                 # EmployeeGrid, DepartmentGrid, SkillsGrid
    ├── shimmer/               # Loading skeletons
    └── theme/                 # ThemeToggle
```

---

## Data Model

Each employee record includes:

```typescript
type Employee = {
  id: number
  firstName: string
  lastName: string
  department: string
  position: string
  hireDate: string          // ISO date, e.g. "2021-03-15"
  age: number
  location: string
  performanceRating: number // e.g. 3.4
  projectsCompleted: number
  isActive: boolean
  salary: number            // INR
  manager: string
  skills: string[]
}
```

**Business rule:** Dashboard stats, department stats, and skill stats only include **active** employees (`isActive === true`). The employee grid shows all records so inactive employees remain visible and filterable.

---

## Architecture Highlights

### Separation of Concerns
| Concern | Location |
|---------|----------|
| Raw data | `employees.json` |
| Types | `types/employee.ts` |
| Business logic / aggregation | `lib/selectors.ts` |
| Presentation | Grid & card components |
| Page composition | `DashboardPage.tsx` |

### Memoized Selectors
`useMemo` in `DashboardPage` recalculates stats only when employee data changes:

```typescript
const dashboardStats = useMemo(() => getDashboardStats(employees), [employees])
const departmentStats = useMemo(() => getDepartmentStats(employees), [employees])
const skillStats = useMemo(() => getSkillStats(employees), [employees])
```

### AG Grid Integration
- `ModuleRegistry.registerModules([AllCommunityModule])` in `main.tsx`
- Typed column definitions: `ColDef<Employee>[]`
- Custom React cell renderers for skills and status
- Theme synced with app dark mode via `key={gridThemeClass}` to force re-mount on theme change

### Theme System
- Context exposes `preference`, `resolvedTheme`, `isDark`, `toggleTheme`
- Document root gets `dark` class + `color-scheme` CSS property
- Listens to OS theme changes when preference is `system`

---

## Interview Talking Points

Use these when explaining the project in a technical round.

### Elevator pitch (30 seconds)
> "I built a People Analytics dashboard in React and TypeScript. It loads employee data from JSON, derives KPIs and aggregated views in pure functions, and renders everything in AG Grid tables with sorting, filtering, and pagination. It supports dark mode, responsive layout, loading skeletons, and accessibility best practices."

### Why React + TypeScript?
- Type-safe employee model prevents runtime errors in grid columns and selectors
- Components are reusable (`SectionCard`, grid wrappers, shimmer loaders)
- Hooks (`useMemo`, `useCallback`, custom `useMediaQuery`) keep performance predictable

### Why AG Grid instead of a basic HTML table?
- Built-in column filters (text, number, date, set)
- Pagination and quick filter out of the box
- Handles 100s–1000s of rows efficiently (virtualization)
- Custom cell renderers for rich UI (skill chips, status badges)
- Production-grade UX expected in enterprise dashboards

### How is data processed?
1. JSON imported in `DashboardPage`
2. `getActiveEmployees()` filters inactive records for stats
3. `getDashboardStats`, `getDepartmentStats`, `getSkillStats` aggregate with `Map` and `Set` for O(n) performance
4. Results passed as props to presentational components

### Scalability — what would you add next?
- **API integration:** Replace JSON import with `fetch` or React Query; keep selectors unchanged
- **Routing:** React Router for employee detail pages
- **State management:** Zustand or Context if filters/settings need to persist across pages
- **Testing:** Unit tests for selectors; component tests for grids with Testing Library
- **Export:** AG Grid CSV/Excel export for reports

### Accessibility decisions
- Skip link for keyboard users
- `aria-live` region announces loading state
- `sr-only` headings for screen reader structure
- `prefers-reduced-motion` respected for animations
- Focus-visible outlines on interactive controls

### Performance considerations
- `useMemo` for expensive aggregations
- `useCallback` for grid event handlers
- AG Grid handles row virtualization internally
- Static JSON — no network waterfall in current demo

---

## Scripts Reference

| Command | Description |
|---------|-------------|
| `yarn dev` | Start Vite dev server with HMR |
| `yarn build` | Type-check + production bundle to `dist/` |
| `yarn preview` | Serve production build locally |
| `yarn lint` | Run ESLint |

---

## Author

**Dinesh Shinde** — Front-end developer (React, TypeScript, Tailwind CSS, AG Grid)

Built as a learning/demo project showcasing dashboard UI patterns, data aggregation, and modern React practices.
