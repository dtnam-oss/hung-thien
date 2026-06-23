---
name: tailadmin-template
description: TailAdmin React Pro v2.2.2 admin dashboard template. Use for Admin Dashboard projects. Provides complete component library, 7 dashboard types, design system, and ready-to-use layouts.
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
---

# TailAdmin Template - Admin Dashboard Scaffolding

> Production-ready React admin dashboard template with Tailwind CSS v4.

---

## Tech Stack

| Component | Technology | Version |
|-----------|------------|---------|
| Framework | React | 19.0.0 |
| Build Tool | Vite | 6.1.0 |
| Styling | Tailwind CSS | 4.0.0 |
| Language | TypeScript | 5.7.2 |
| Router | React Router | 7.1.5 |
| Charts | ApexCharts | 4.1.0 |
| Calendar | FullCalendar | 6.1.15 |
| Date Picker | Flatpickr | 4.6.13 |

---

## 🎯 Selective Reading Rule

**Read ONLY files relevant to the current task!**

| File | When to Read |
|------|--------------|
| `design-tokens.md` | Setting up colors, typography, spacing |
| `theme-system.md` | Implementing dark/light mode |
| `context-hooks.md` | Using React contexts or custom hooks |
| `components/ui-components.md` | Building UI with alerts, badges, buttons... |
| `components/form-components.md` | Creating forms and inputs |
| `components/table-components.md` | Building data tables |
| `components/chart-components.md` | Adding charts and visualizations |
| `layout/sidebar.md` | Customizing sidebar navigation |
| `layout/header.md` | Customizing header |
| `pages/dashboards.md` | Creating dashboard pages |
| `pages/ecommerce.md` | E-commerce features |
| `pages/crud.md` | CRUD patterns |

---

## Quick Start

### Scaffold New Project

```bash
# Copy template to new project
cp -r .agent/skills/tailadmin-template/scaffolding/* /path/to/new-project/

# Install dependencies
cd /path/to/new-project
npm install

# Start development server
npm run dev
```

### Available Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## Template Structure

```
scaffolding/
├── src/
│   ├── components/          # Reusable components (31 categories)
│   │   ├── ui/              # UI primitives (22 types)
│   │   ├── form/            # Form components
│   │   ├── tables/          # Table components
│   │   ├── charts/          # Chart components
│   │   ├── common/          # Common utilities
│   │   └── ...              # Domain-specific components
│   ├── context/             # React Context providers
│   │   ├── SidebarContext.tsx
│   │   └── ThemeContext.tsx
│   ├── hooks/               # Custom hooks
│   │   ├── useGoBack.ts
│   │   └── useModal.ts
│   ├── icons/               # SVG icon components (64 icons)
│   ├── layout/              # Layout components
│   │   ├── AppLayout.tsx
│   │   ├── AppSidebar.tsx
│   │   ├── AppHeader.tsx
│   │   └── AlternativeLayout.tsx
│   ├── pages/               # Page components
│   │   ├── Dashboard/       # 7 dashboard types
│   │   ├── Ecommerce/       # E-commerce pages
│   │   ├── AuthPages/       # Authentication
│   │   └── ...              # Other pages
│   ├── utils/               # Utility functions
│   ├── App.tsx              # Main app with routes
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles + design tokens
├── public/                   # Static assets
├── index.html               # HTML template
└── package.json             # Dependencies
```

---

## Features Included

### Dashboards (7)
- Ecommerce, Analytics, Marketing, CRM, Stocks, SaaS, Logistics

### Applications
- Chat, Email (Inbox, Details), File Manager, Calendar
- Task Management (List, Kanban)
- Support Tickets

### E-commerce
- Product List, Add Product, Billing
- Invoices (List, Single, Create)
- Transactions (List, Details)

### UI Components (22)
Alert, Avatar, Badge, Breadcrumb, Button, ButtonsGroup, Card, Carousel, Dropdown, Images, Link, Modal, Notification, Pagination, Popover, Progressbar, Ribbons, Spinner, Table, Tabs, Tooltip, Videos

### Forms
Input, Textarea, Select, MultiSelect, Checkbox, Radio, Switch, DatePicker, File Upload

### Charts
Line Chart, Bar Chart, Pie Chart (ApexCharts)

### Special Pages
- AI Generator Suite (Text, Image, Code, Video)
- API Keys Management
- Integrations
- Pricing Tables, FAQ
- Error Pages (404, 500, 503)
- Coming Soon, Maintenance, Success

---

## Related Skills

| Skill | Use For |
|-------|---------|
| `frontend-design` | Design principles and patterns |
| `react-patterns` | React best practices |
| `tailwind-patterns` | Tailwind CSS v4 patterns |

---

## Usage Example

```
User: "Create an admin dashboard for inventory management"

Steps:
1. Read this SKILL.md
2. Scaffold from tailadmin-template
3. Read pages/dashboards.md for dashboard patterns
4. Read components/table-components.md for data tables
5. Customize sidebar navigation
6. Build inventory-specific pages
```
