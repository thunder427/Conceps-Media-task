# Product Dashboard

A modern, responsive admin dashboard built with **React 19**, **TypeScript**, **Vite**, and **Material UI**. Consumes public REST APIs to display real product and user data, with full dark/light theming, lazy-loaded routes, and a suite of data visualizations via ApexCharts.

---

## ✨ Features

| Area | Details |
|---|---|
| **Auth** | Sign In, Sign Up, OTP Verification pages |
| **Dashboard** | Live stat cards, bar chart (avg price by category), donut chart (product distribution), scrollable product table |
| **Products** | Card grid fetched from DummyJSON API, detail modal with stock/rating/badge info |
| **Users** | Paginated, searchable table with role badges; Create User form with full validation |
| **Theming** | System-aware dark / light toggle; auth pages pinned to light |
| **Performance** | Code-split lazy routes (dashboard pages only); auth pages in the initial bundle |
| **Responsiveness** | Mobile-first CSS grid layouts; charts stack vertically on ≤ 768 px |

---

## 🛠 Tech Stack

### Core
| Package | Version | Purpose |
|---|---|---|
| [React](https://react.dev) | 19 | UI framework |
| [TypeScript](https://www.typescriptlang.org) | ~5.9 | Static typing |
| [Vite](https://vitejs.dev) | ^7 | Build tool & dev server |
| [React Router DOM](https://reactrouter.com) | ^7 | Client-side routing + lazy loading |

### UI / Styling
| Package | Version | Purpose |
|---|---|---|
| [MUI Material](https://mui.com) | ^7 | Component library (Table, Modal, Alert, etc.) |
| [MUI Icons Material](https://mui.com/material-ui/material-icons/) | ^7 | Icon set |
| [Emotion](https://emotion.sh) | ^11 | CSS-in-JS (MUI peer dependency) |
| Vanilla CSS + CSS Variables | — | Custom component styles & design tokens |

### Data & Charts
| Package | Version | Purpose |
|---|---|---|
| [ApexCharts](https://apexcharts.com) | ^5 | Bar and donut chart engine |
| [react-apexcharts](https://github.com/apexcharts/react-apexcharts) | ^2 | React wrapper for ApexCharts |
| [DummyJSON API](https://dummyjson.com) | — | Mock products & users REST API |

### Dev Tools
| Package | Purpose |
|---|---|
| ESLint + typescript-eslint | Linting |
| eslint-plugin-react-hooks | Hooks rule enforcement |

---

## 📁 Project Structure

```
src/
├── components/          # Shared reusable components (FormField, StatCard, PageLoader…)
├── constants/           # Centralised string/option constants
│   ├── dashboard.constants.ts
│   └── userForm.constants.ts
├── context/
│   └── ThemeContext.tsx # Global dark/light theme provider + useThemeMode hook
├── features/            # Page-level feature modules
│   ├── auth/            # SignIn, SignUp, OtpVerification
│   ├── dashboard/       # DashboardPage
│   ├── products/        # ProductList
│   └── users/           # UsersPage, CreateUserPage
├── layouts/
│   ├── AuthLayout.tsx   # Pinned to light theme (data-theme="light")
│   └── DashboardLayout.tsx
├── routes.tsx           # React Router config; auth = eager, dashboard = lazy
├── styles/              # CSS per feature + global index.css design tokens
│   ├── auth/
│   ├── dashboard/
│   ├── products/
│   └── users/
└── types/               # TypeScript interfaces (Product, User, API responses)
```

---

## 🎨 Theming Architecture

All colours are CSS custom properties defined in `src/index.css`:

```css
/* Light (default) */
:root { --bg-app: #f7f8fa; --text-primary: #111827; … }

/* Dark — toggled by setting data-theme="dark" on <html> */
[data-theme="dark"] { --bg-app: #0f1117; --text-primary: #e2e8f0; … }
```

- The `ThemeContext` toggles the attribute on `<html>` and passes the current mode to MUI's `createTheme`.
- `AuthLayout` sets `data-theme="light"` on its root `div`, permanently pinning auth pages to light colours regardless of toggle state.
- MUI inputs in auth pages use explicit `color: '#111827'` in `sx` props to prevent MUI's emotion styles from applying dark-mode text colour.
- ApexCharts tooltips read the current mode via `useThemeMode()` and pass it as `tooltip.theme`.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18 (LTS recommended)
- **npm** ≥ 9

### Installation

```bash
# 1. Clone the repository
git clone <repo-url>
cd product-dashboard

# 2. Install dependencies
npm install
```

### Running Locally

```bash
npm run dev
```

The dev server starts at **http://localhost:5173** with HMR enabled.

### Building for Production

```bash
npm run build
```

Output is placed in `dist/`. Vite automatically code-splits lazy routes into separate chunks.

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

---

## 🌐 API Reference

All data is sourced from the free [DummyJSON](https://dummyjson.com) mock API — no API key required.

| Endpoint | Used in |
|---|---|
| `GET /products?limit=30` | Dashboard stats, charts, and product table |
| `GET /products/:id` | Product detail modal |
| `GET /users?limit=20` | Users page paginated table |
| `POST /users/add` | Create User form submission |

---

## 📐 Key Design Decisions

### Lazy Route Splitting
Auth pages (`SignIn`, `SignUp`, `OtpVerification`) are **eagerly bundled** — users land on them first, so there should be zero loading delay. All dashboard feature pages are **lazy-loaded** via `React.lazy()`, each producing a separate Vite chunk fetched only when the user navigates to it.

### Constants Extraction
All hardcoded UI strings — labels, placeholders, validation messages, dropdown options, chart colours, API URLs — live in `src/constants/`. Components import and reference constants by name, making copy changes and i18n preparation a single-file operation.

### CSS Variable Design Tokens
Rather than a CSS-in-JS theme for custom components, all design tokens (colours, shadows, badge backgrounds) are CSS custom properties. This gives instant theme switching via a single attribute change on `<html>`, with zero JavaScript re-renders for styled elements.

---

## 📸 Pages at a Glance

| Route | Page |
|---|---|
| `/signin` | Sign In |
| `/signup` | Sign Up |
| `/verify-otp` | OTP Verification |
| `/dashboard` | Overview (stats + charts + table) |
| `/dashboard/products` | Product card grid + detail modal |
| `/dashboard/users` | User table with search + pagination |
| `/dashboard/users/create` | Create User form |

