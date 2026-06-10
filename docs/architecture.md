# Architecture Documentation — LIVVO Retirement Simulator

## 1. General Architecture

The LIVVO Retirement Simulator follows a **client-only, modular frontend architecture**. All application logic executes in the browser without a backend server. The system is organized into three primary layers:

```
┌─────────────────────────────────────────────────────────┐
│                    Presentation Layer                    │
│         index.html + Tailwind CSS + styles.css          │
├─────────────────────────────────────────────────────────┤
│                   Application Layer                      │
│    main.js → navigation, events, state orchestration     │
├─────────────────────────────────────────────────────────┤
│                    Domain Layer                          │
│  calculator.js, validation.js, charts.js, pdf-export.js │
├─────────────────────────────────────────────────────────┤
│                   Infrastructure                         │
│   config.js, utils.js, storage.js, external CDNs        │
└─────────────────────────────────────────────────────────┘
```

### Design Principles

- **Separation of concerns** — HTML structure, CSS presentation, and JS behavior are fully decoupled.
- **ES Modules** — Each module has a single responsibility and explicit imports/exports.
- **No build step required** — The project runs with static file serving and CDN dependencies.
- **Calculation integrity** — Financial logic is isolated in `calculator.js` to prevent UI-side drift.

---

## 2. Data Flow

### Simulation Pipeline

```
User Input (Form)
       │
       ▼
readFormInputs()          ← utils.js
       │
       ▼
validateInputs()          ← validation.js
       │
       ▼
calculateSimulation()     ← calculator.js
       │
       ├── annualRate (from risk profile)
       ├── projectAccumulation()
       ├── determineGoal()
       └── calculateRequiredMonthly()
       │
       ▼
Application State         ← main.js (in-memory)
       │
       ├── renderResults()           ← results-renderer.js
       ├── renderComparisonChart()   ← charts.js
       └── saveFormToStorage()       ← storage.js (optional)
```

### State Object

The application maintains a central state in `main.js`:

```javascript
{
  user: { name, avatar },
  inputs: { /* form values */ },
  results: { /* simulation output */ },
  annualRate: number,
  charts: { comparison: ChartInstance | null }
}
```

State is **not persisted** across page reloads for results — only form inputs are optionally saved to LocalStorage.

---

## 3. Module Responsibilities

| Module | Responsibility |
|--------|----------------|
| `tailwind-config.js` | Extends Tailwind theme (colors, animations, keyframes). Loaded before Tailwind CDN. |
| `config.js` | Application constants: risk rates, default goal, avatar seeds, chart colors, storage key. |
| `utils.js` | Currency/date formatting and DOM form input reading. |
| `validation.js` | Business rule validation (e.g., retirement age > current age). |
| `calculator.js` | Core financial mathematics: accumulation, goal resolution, reverse calculation, delay projection. |
| `charts.js` | Chart.js line chart creation and destruction. |
| `navigation.js` | Multi-view SPA routing and avatar radio selection. |
| `results-renderer.js` | DOM updates for KPIs, analysis text, lifestyle metaphor, splash card sync. |
| `pdf-export.js` | html2pdf.js wrapper for report download. |
| `storage.js` | LocalStorage read/write/clear for form persistence. |
| `main.js` | Event binding, state management, application lifecycle (`init`). |

---

## 4. View System

The application implements a lightweight **single-page view router** without a framework:

| View ID | Section | Purpose |
|---------|---------|---------|
| `splash` | `#view-splash` | Landing page and marketing content |
| `form` | `#view-form` | Financial profile input |
| `results` | `#view-results` | Simulation output and report |

Navigation is triggered via `data-nav` attributes on buttons, handled by `navigation.js`:

```javascript
navigateTo('form')  → hides all .view-section, shows #view-form
```

CSS classes `.view-section` and `.active` control visibility with a brief transition delay.

---

## 5. Component Breakdown

### 5.1 Landing Page (`view-splash`)

- Animated financial ticker (decorative, static data)
- Hero with CTA buttons
- Preview card with static defaults; syncs after first simulation via `updateSplashData()`
- Feature section with three informational cards

### 5.2 Financial Form (`view-form`)

Organized into three fieldsets:

1. **Client Identity** — Name and avatar selection
2. **Time Horizon** — Current age, retirement age, pension years
3. **Capital & Strategy** — Monthly savings, goal/pension modes, increment %, risk profile

### 5.3 Results Dashboard (`view-results`)

| Component | Data Source |
|-----------|-------------|
| KPI Cards | `state.results` + `state.inputs` |
| Strategy Analysis | Conditional HTML based on gap percentage |
| Growth Chart | `labelsYear`, `dataAccumulated`, delay array, `goal` |
| Lifestyle Metaphor | Thresholds: <50% Basic, 50–89% Standard, ≥90% Premium |
| Breakdown Table | `totalContributed`, `interestEarned`, `totalAccumulated` |

### 5.4 Chart Integration

`charts.js` creates a Chart.js line chart with three datasets:

1. **Projection** — User's accumulation trajectory
2. **Goal** — Horizontal target line
3. **With Delay** — Reduced trajectory after simulated years of inactivity

The delay slider (0–10 years) recalculates a shortened savings window and re-renders the chart without re-running the full simulation.

---

## 6. Financial Calculation Details

### Accumulation Loop

```
for each year (1 → yearsToSave):
  for each month (1 → 12):
    total += monthlyContribution
    total *= (1 + annualRate / 12)
  monthlyContribution *= (1 + annualIncrement)
```

### Goal Resolution

```
if desiredPension > 0:
  goal = desiredPension × (yearsPostRetire × 12)
  mode = 'pension'
else:
  goal = targetAmount || 9,600,000
  mode = 'manual'
```

### Reverse Calculation (Required Monthly Savings)

A unit-contribution factor is accumulated using the same loop structure. The required starting monthly amount is:

```
requiredStartMonthly = goal / factorAccumulated
```

---

## 7. External Dependencies

All third-party libraries are loaded via CDN in `index.html`:

| Library | Purpose | Load Order |
|---------|---------|------------|
| `tailwind-config.js` | Theme config | 1 |
| Tailwind CSS CDN | Utility classes | 2 |
| Chart.js CDN | Data visualization | 3 |
| html2pdf.js CDN | PDF generation | 4 |
| Font Awesome CDN | Icons | CSS |
| Google Fonts | Inter typeface | CSS |

DiceBear avatars are fetched at runtime from `api.dicebear.com`.

---

## 8. Accessibility Considerations

- Semantic landmarks: `<header>`, `<main>`, `<nav>`, `<section>`, `<article>`, `<footer>`
- Form labels linked via `for` / `id` attributes
- Avatar selection uses `role="radiogroup"` with `aria-checked`
- Decorative icons marked `aria-hidden="true"`
- Chart canvas has `aria-label`
- Table includes `<caption class="sr-only">`
- `prefers-reduced-motion` media query disables animations

---

## 9. File Reference Map

```
index.html
  ├── assets/css/styles.css
  ├── assets/js/tailwind-config.js  (before Tailwind CDN)
  └── assets/js/main.js             (type="module")
        ├── config.js
        ├── calculator.js
        ├── charts.js
        ├── navigation.js
        ├── pdf-export.js
        ├── results-renderer.js
        ├── storage.js
        ├── utils.js
        └── validation.js
```

---

## 10. Extension Points

Future development can extend the architecture at these boundaries:

| Extension | Target Module |
|-----------|---------------|
| New risk profiles | `config.js` + `calculator.js` |
| Additional chart types | `charts.js` |
| New validation rules | `validation.js` |
| API integration | New `api.js` module + `main.js` orchestration |
| i18n strings | New `i18n.js` module consumed by renderers |

---

*Last updated: June 2026*
