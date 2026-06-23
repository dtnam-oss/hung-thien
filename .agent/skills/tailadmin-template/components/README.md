# Components Reference

> Index of all component categories in TailAdmin React Pro.

---

## Component Categories (31)

| Category | Path | Description |
|----------|------|-------------|
| **UI Primitives** | `components/ui/` | Base UI components (22 types) |
| **Forms** | `components/form/` | Form inputs and controls |
| **Tables** | `components/tables/` | Basic and data tables |
| **Charts** | `components/charts/` | ApexCharts visualizations |
| **Cards** | `components/cards/` | Card variants |
| **Common** | `components/common/` | Shared utilities |
| | | |
| **Domain Components** | | |
| Analytics | `components/analytics/` | Analytics dashboard |
| CRM | `components/crm/` | CRM dashboard |
| E-commerce | `components/ecommerce/` | E-commerce features |
| Marketing | `components/marketing/` | Marketing dashboard |
| Logistics | `components/logistics/` | Logistics tracking |
| Stocks | `components/stocks/` | Stock trading |
| SaaS | `components/saas/` | SaaS metrics |
| AI | `components/ai/` | AI generator UI |
| Auth | `components/auth/` | Auth forms |
| Chats | `components/chats/` | Chat interface |
| Email | `components/email/` | Email UI |
| File Manager | `components/file-manager/` | File browser |
| Header | `components/header/` | Header components |
| Invoice | `components/invoice/` | Invoice components |
| Task | `components/task/` | Task management |
| Support | `components/support/` | Support tickets |
| Transactions | `components/transactions/` | Transaction UI |
| User Profile | `components/UserProfile/` | Profile UI |
| API Keys | `components/api-keys/` | API management |
| Integration | `components/integration/` | Integration cards |
| FAQ | `components/faqs/` | FAQ accordion |
| Price Table | `components/price-table/` | Pricing UI |
| Links | `components/links/` | Link styles |
| List | `components/list/` | List components |

---

## Quick Reference

### UI Components (22)

See [ui-components.md](./ui-components.md)

| Component | Import Path |
|-----------|-------------|
| Alert | `components/ui/alert/` |
| Avatar | `components/ui/avatar/` |
| Badge | `components/ui/badge/` |
| Breadcrumb | `components/ui/breadcrumb/` |
| Button | `components/ui/button/` |
| ButtonsGroup | `components/ui/buttons-group/` |
| Card | `components/ui/card/` |
| Carousel | `components/ui/carousel/` |
| Dropdown | `components/ui/dropdown/` |
| Images | `components/ui/images/` |
| Link | `components/ui/link/` |
| Modal | `components/ui/modal/` |
| Notification | `components/ui/notification/` |
| Pagination | `components/ui/pagination/` |
| Popover | `components/ui/popover/` |
| Progressbar | `components/ui/progressbar/` |
| Ribbons | `components/ui/ribbons/` |
| Spinner | `components/ui/spinner/` |
| Table | `components/ui/table/` |
| Tabs | `components/ui/tabs/` |
| Tooltip | `components/ui/tooltip/` |
| Videos | `components/ui/videos/` |

### Form Components

See [form-components.md](./form-components.md)

| Component | Path |
|-----------|------|
| Input | `components/form/input/` |
| Select | `components/form/Select.tsx` |
| MultiSelect | `components/form/MultiSelect.tsx` |
| DatePicker | `components/form/date-picker.tsx` |
| Switch | `components/form/switch/` |
| Checkbox | `components/form/form-elements/` |
| Radio | `components/form/form-elements/` |
| Textarea | `components/form/form-elements/` |
| GroupInput | `components/form/group-input/` |
| File Upload | `components/form/input/` |

### Table Components

See [table-components.md](./table-components.md)

| Component | Path |
|-----------|------|
| BasicTable (3 variants) | `components/tables/BasicTables/` |
| DataTable (2 variants) | `components/tables/DataTables/` |

### Chart Components

See [chart-components.md](./chart-components.md)

| Component | Path |
|-----------|------|
| Line Charts | `components/charts/line/` |
| Bar Charts | `components/charts/bar/` |
| Pie Charts | `components/charts/pie/` |

### Card Components

See [card-components.md](./card-components.md)

| Component | Path |
|-----------|------|
| CardWithIcon | `components/cards/card-with-icon/` |
| CardWithImage | `components/cards/card-with-image/` |
| CardWithLink | `components/cards/card-with-link/` |
| HorizontalCard | `components/cards/horizontal-card/` |

### Common Components

See [common-components.md](./common-components.md)

| Component | Purpose |
|-----------|---------|
| ChartTab | Tab switcher for charts |
| ComponentCard | Wrapper for component demos |
| CountdownTimer | Countdown display |
| GridShape | Decorative grid pattern |
| PageBreadCrumb | Page breadcrumb nav |
| PageMeta | SEO meta tags |
| ScrollToTop | Scroll restoration |
| TableDropdown | Table action menu |
| ThemeToggleButton | Dark/Light toggle |
| ThemeTogglerTwo | Alternative toggle |

---

## Import Patterns

### Direct Import

```tsx
import Alert from "../components/ui/alert/Alert";
import Button from "../components/ui/button/Button";
```

### Barrel Imports (if index.ts exists)

```tsx
import { Alert, Button, Modal } from "../components/ui";
```

### Domain Components

```tsx
import EcommerceMetrics from "../components/ecommerce/EcommerceMetrics";
import StatisticsChart from "../components/ecommerce/StatisticsChart";
import RecentOrders from "../components/ecommerce/RecentOrders";
```

---

## Component Conventions

### File Structure

```
component-name/
├── ComponentName.tsx    # Main component
├── SubComponent.tsx     # Sub-components (if any)
└── index.ts            # Barrel export (optional)
```

### Props Pattern

```tsx
interface ComponentProps {
  children?: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  onClick?: () => void;
}
```

### Styling Pattern

```tsx
import { cn } from "../../utils";

function Component({ className, variant = "primary", ...props }) {
  return (
    <div
      className={cn(
        "base-styles",
        variant === "primary" && "primary-styles",
        variant === "secondary" && "secondary-styles",
        className
      )}
      {...props}
    />
  );
}
```
