# LIVVO Retirement Simulator

## Overview

**LIVVO Retirement Simulator** is a client-side financial planning web application that helps users project retirement wealth, estimate monthly pension income, and visualize the long-term impact of compound interest. The application runs entirely in the browser — no backend, no registration, and no sensitive data transmitted to external servers.

Built as a portfolio-grade frontend project, it demonstrates modular JavaScript architecture, accessible UI patterns, interactive data visualization, and PDF report generation.

---

## Features

| Feature | Description |
|---------|-------------|
| **Landing Page** | Branded hero section with animated preview card and feature highlights |
| **Financial Profile Form** | Collects age, savings horizon, monthly contributions, risk profile, and goals |
| **Dual Goal Modes** | Manual capital target **or** desired monthly pension calculation |
| **Compound Interest Engine** | Month-by-month projection with annual contribution increases |
| **Risk Profiles** | Low (5%), Medium (7%), High (9%) annual return scenarios |
| **KPI Dashboard** | Capital vs. goal, projected pension, gap analysis, and status messaging |
| **Growth Chart** | Interactive Chart.js line chart with goal line and delay simulation |
| **Delay Simulator** | Slider to model 0–10 years of delayed savings start |
| **Lifestyle Metaphor** | Visual tier indicator (Basic / Standard / Premium) based on goal progress |
| **Breakdown Table** | Contributions vs. compound interest with percentage split |
| **PDF Export** | One-click report download via html2pdf.js |
| **Form Persistence** | Optional LocalStorage auto-save for form inputs |
| **Responsive Design** | Mobile-first layout with Tailwind CSS utilities |
| **Accessibility** | Semantic HTML, ARIA attributes, keyboard-friendly controls |

---

## Technologies Used

| Category | Technology |
|----------|------------|
| Markup | HTML5 (semantic structure) |
| Styling | CSS3, [Tailwind CSS](https://tailwindcss.com/) (CDN) |
| Scripting | JavaScript ES Modules (ESM) |
| Charts | [Chart.js](https://www.chartjs.org/) v4 (CDN) |
| PDF | [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) (CDN) |
| Icons | [Font Awesome](https://fontawesome.com/) 6.4 |
| Fonts | [Google Fonts — Inter](https://fonts.google.com/specimen/Inter) |
| Avatars | [DiceBear Avataaars API](https://www.dicebear.com/) |
| Storage | Browser LocalStorage API |

---

## Project Structure

```
Simulador-Retiro/
│
├── index.html                      # Application entry point
│
├── assets/
│   ├── css/
│   │   └── styles.css              # Custom styles (animations, tooltips, utilities)
│   │
│   └── js/
│       ├── tailwind-config.js      # Tailwind theme extensions
│       ├── config.js               # Constants and configuration
│       ├── utils.js                # Formatting and DOM helpers
│       ├── validation.js           # Input validation
│       ├── calculator.js           # Financial simulation logic
│       ├── charts.js               # Chart.js integration
│       ├── navigation.js           # View routing and avatar selection
│       ├── results-renderer.js     # Results UI and visual metaphor
│       ├── pdf-export.js           # PDF report generation
│       ├── storage.js              # LocalStorage persistence
│       └── main.js                 # Application bootstrap and events
│
├── docs/
│   └── architecture.md             # Technical architecture documentation
│
├── screenshots/                    # Place project screenshots here
│   └── .gitkeep
│
├── LivvoImprove.html               # Original monolithic source (reference)
├── README.md
├── LICENSE
└── .gitignore
```

---

## Installation

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, or Edge)
- A local HTTP server (required for ES Modules)

### Steps

1. **Clone the repository**

```bash
git clone https://github.com/your-username/livvo-retirement-simulator.git
cd livvo-retirement-simulator
```

2. **Start a local server**

Using Python:

```bash
python -m http.server 8080
```

Using Node.js (npx):

```bash
npx serve .
```

3. **Open in browser**

```
http://localhost:8080
```

> **Note:** Opening `index.html` directly via `file://` may block ES Module imports due to browser security policies. Always use a local server.

---

## Usage

1. **Landing Page** — Review the overview and click **"Iniciar Proyección"** to begin.
2. **Financial Profile** — Fill in personal data, time horizon, savings, and strategy parameters.
3. **Generate Projection** — Submit the form to run the simulation.
4. **Review Results** — Explore KPIs, charts, gap analysis, and lifestyle tier.
5. **Simulate Delay** — Use the slider to see the cost of postponing savings.
6. **Export PDF** — Download a printable report for offline review.
7. **New Simulation** — Reset and start over, or return to the landing page.

### Calculation Modes

| Mode | Trigger | Goal Calculation |
|------|---------|------------------|
| **Manual** | Leave "Desired Monthly Pension" empty | Uses "Capital Target" field (default: $9,600,000 MXN) |
| **Pension** | Enter a desired monthly pension | Goal = pension × retirement months |

---

## Financial Simulation Logic

The engine performs a **month-by-month compound interest simulation**:

1. For each month until retirement age, the current monthly contribution is added to the accumulated balance.
2. Monthly interest is applied: `balance × (1 + annualRate / 12)`.
3. At the end of each year, the monthly contribution increases by the configured annual increment percentage.
4. The final accumulated capital is divided by post-retirement months to estimate monthly pension income.
5. A reverse calculation determines the monthly savings required to fully meet the goal.

**Risk-based annual rates:**

| Profile | Rate |
|---------|------|
| Low | 5% |
| Medium | 7% |
| High | 9% |

---

## User Workflow

```mermaid
flowchart TD
    A[Landing Page] -->|Start Projection| B[Financial Profile Form]
    B -->|Submit| C{Validation}
    C -->|Invalid| B
    C -->|Valid| D[Run Simulation]
    D --> E[Results Dashboard]
    E -->|Adjust Delay| F[Update Chart]
    F --> E
    E -->|Export PDF| G[Download Report]
    E -->|Edit Data| B
    E -->|New Simulation| B
    E -->|Go Home| A
    A -->|Load Current Data| H[Update Splash Card]
    H --> E
```

---

## Screenshots

Add your project screenshots to the `screenshots/` directory:

| File | Suggested Content |
|------|-------------------|
| `screenshots/landing.png` | Landing page hero section |
| `screenshots/form.png` | Financial profile form |
| `screenshots/results.png` | Results dashboard with chart |
| `screenshots/pdf-preview.png` | Exported PDF report sample |

Reference them in this README:

```markdown
![Landing Page](screenshots/landing.png)
```

---

## Future Improvements

- [ ] Replace Tailwind CDN with a production build pipeline (PostCSS + purge)
- [ ] Add unit tests for `calculator.js` financial logic
- [ ] Implement dark mode toggle with `prefers-color-scheme` support
- [ ] Replace `alert()` with accessible inline validation messages
- [ ] Add inflation-adjusted projections
- [ ] Internationalization (i18n) for English/Spanish toggle
- [ ] Progressive Web App (PWA) with offline support
- [ ] TypeScript migration for stronger type safety

---

## Contributing

Contributions are welcome. Please follow these guidelines:

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Keep changes focused — do not alter financial calculation results without documented justification.
4. Test in multiple browsers before submitting.
5. Open a Pull Request with a clear description of changes.

---

## License

This project is licensed under the [MIT License](LICENSE).

---

## Author

**LIVVO Financial Systems**

- Portfolio: [Add your portfolio URL]
- GitHub: [Add your GitHub profile]
- LinkedIn: [Add your LinkedIn profile]

---

*Built with precision for financial clarity.*
