# Common Components Reference

> Shared utility components across the template.

---

## Overview

**Path:** `components/common/`

| Component | File | Purpose |
|-----------|------|---------|
| ChartTab | `ChartTab.tsx` | Tab switcher for chart time ranges |
| ComponentCard | `ComponentCard.tsx` | Demo wrapper for UI components |
| CountdownTimer | `CountdownTimer.tsx` | Countdown display |
| GridShape | `GridShape.tsx` | Decorative grid pattern |
| PageBreadCrumb | `PageBreadCrumb.tsx` | Page navigation breadcrumb |
| PageMeta | `PageMeta.tsx` | SEO meta tags |
| ScrollToTop | `ScrollToTop.tsx` | Scroll restoration on route change |
| TableDropdown | `TableDropdown.tsx` | Action menu for table rows |
| ThemeToggleButton | `ThemeToggleButton.tsx` | Dark/Light mode toggle |
| ThemeTogglerTwo | `ThemeTogglerTwo.tsx` | Alternative theme toggle |

---

## ChartTab

Tab switcher for filtering chart data by time period.

```tsx
import ChartTab from "../components/common/ChartTab";

const [activeTab, setActiveTab] = useState("monthly");

<ChartTab
  tabs={[
    { id: "daily", label: "Daily" },
    { id: "weekly", label: "Weekly" },
    { id: "monthly", label: "Monthly" },
    { id: "yearly", label: "Yearly" },
  ]}
  activeTab={activeTab}
  onChange={setActiveTab}
/>
```

**Styling:**
- Horizontal pill-style tabs
- Active tab has brand color
- Light/dark mode support

---

## ComponentCard

Wrapper for component demonstrations with title.

```tsx
import ComponentCard from "../components/common/ComponentCard";

<ComponentCard title="Button Variants">
  <div className="flex flex-wrap gap-4">
    <Button>Primary</Button>
    <Button variant="outline">Outline</Button>
  </div>
</ComponentCard>
```

**Features:**
- Title header
- Consistent padding
- Border styling

---

## CountdownTimer

Countdown display for coming soon or sale pages.

```tsx
import CountdownTimer from "../components/common/CountdownTimer";

<CountdownTimer
  targetDate={new Date("2025-12-31")}
  onComplete={() => console.log("Countdown complete!")}
/>
```

**Display:**
- Days, Hours, Minutes, Seconds
- Animated flip effect
- Callback on completion

---

## GridShape

Decorative background grid pattern.

```tsx
import GridShape from "../components/common/GridShape";

<div className="relative">
  <GridShape className="absolute inset-0 opacity-30" />
  <div className="relative z-10">
    {/* Content */}
  </div>
</div>
```

**Used in:**
- Hero sections
- Auth page backgrounds
- Coming Soon page

---

## PageBreadCrumb

Navigation breadcrumb for page hierarchy.

```tsx
import PageBreadCrumb from "../components/common/PageBreadCrumb";

<PageBreadCrumb
  pageTitle="Product Details"
  items={[
    { label: "Dashboard", path: "/" },
    { label: "Products", path: "/products" },
    { label: "Product Details" },  // Current page (no path)
  ]}
/>
```

**Styling:**
```tsx
// Renders as:
// Dashboard / Products / Product Details
//                        ↑ current (not linked)
```

---

## PageMeta

SEO meta tags using `react-helmet-async`.

```tsx
import PageMeta from "../components/common/PageMeta";

<PageMeta
  title="Dashboard - TailAdmin"
  description="Admin dashboard overview"
/>
```

**Generated Tags:**
```html
<title>Dashboard - TailAdmin</title>
<meta name="description" content="Admin dashboard overview" />
```

---

## ScrollToTop

Automatic scroll restoration on route change.

```tsx
// In App.tsx
import { ScrollToTop } from "../components/common/ScrollToTop";

<Router>
  <ScrollToTop />
  <Routes>
    {/* Routes */}
  </Routes>
</Router>
```

**Behavior:**
- Scrolls to top on every route change
- Uses React Router location

---

## TableDropdown

Action menu for table row actions.

```tsx
import TableDropdown from "../components/common/TableDropdown";

<TableDropdown
  actions={[
    {
      label: "View",
      icon: <EyeIcon />,
      onClick: () => handleView(item.id),
    },
    {
      label: "Edit",
      icon: <PencilIcon />,
      onClick: () => handleEdit(item.id),
    },
    { type: "divider" },
    {
      label: "Delete",
      icon: <TrashIcon />,
      onClick: () => handleDelete(item.id),
      danger: true,
    },
  ]}
/>
```

**Features:**
- Three-dot trigger button
- Dropdown menu with icons
- Danger state for destructive actions
- Divider support
- Click outside to close

---

## ThemeToggleButton

Dark/Light mode toggle button.

```tsx
import { ThemeToggleButton } from "../components/common/ThemeToggleButton";

// In header
<ThemeToggleButton />
```

**Features:**
- Animated sun/moon icons
- Smooth transition
- Uses ThemeContext
- Accessible

---

## ThemeTogglerTwo

Alternative theme toggle with different styling.

```tsx
import { ThemeTogglerTwo } from "../components/common/ThemeTogglerTwo";

<ThemeTogglerTwo />
```

**Difference:**
- Different icon animation
- Alternative positioning

---

## Usage Patterns

### Page Layout with Breadcrumb

```tsx
function ProductDetailsPage() {
  return (
    <>
      <PageMeta title="Product Details - TailAdmin" />
      
      <PageBreadCrumb
        pageTitle="Product Details"
        items={[
          { label: "Dashboard", path: "/" },
          { label: "Products", path: "/products" },
          { label: "Product Details" },
        ]}
      />
      
      {/* Page content */}
    </>
  );
}
```

### Table with Actions

```tsx
<table>
  <tbody>
    {items.map((item) => (
      <tr key={item.id}>
        <td>{item.name}</td>
        <td>{item.status}</td>
        <td>
          <TableDropdown
            actions={[
              { label: "Edit", onClick: () => edit(item.id) },
              { label: "Delete", onClick: () => delete(item.id), danger: true },
            ]}
          />
        </td>
      </tr>
    ))}
  </tbody>
</table>
```

### Dashboard Card with Chart Tab

```tsx
<div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
  <div className="flex items-center justify-between mb-6">
    <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
      Revenue Overview
    </h3>
    <ChartTab
      tabs={[
        { id: "week", label: "Week" },
        { id: "month", label: "Month" },
        { id: "year", label: "Year" },
      ]}
      activeTab={period}
      onChange={setPeriod}
    />
  </div>
  
  {period === "week" && <WeeklyChart />}
  {period === "month" && <MonthlyChart />}
  {period === "year" && <YearlyChart />}
</div>
```
