# Pages Reference

> Page templates and patterns in TailAdmin.

---

## Overview

**Path:** `src/pages/`

| Category | Path | Pages |
|----------|------|-------|
| Dashboard | `pages/Dashboard/` | 7 dashboard types |
| E-commerce | `pages/Ecommerce/` | Products, Invoices, Transactions |
| AI | `pages/Ai/` | Text, Image, Code, Video generators |
| Auth | `pages/AuthPages/` | Sign In, Sign Up, Reset, 2FA |
| Forms | `pages/Forms/` | Form Elements, Form Layout |
| Tables | `pages/Tables/` | Basic Tables, Data Tables |
| Charts | `pages/Charts/` | Line, Bar, Pie |
| Chat | `pages/Chat/` | Chat interface |
| Email | `pages/Email/` | Inbox, Details |
| Task | `pages/Task/` | List, Kanban |
| Support | `pages/Support/` | Ticket List, Reply |
| UI Elements | `pages/UiElements/` | 22 UI component demos |
| Other | `pages/OtherPage/` | 404, 500, Coming Soon, etc. |

---

## Detailed Documentation

- [Dashboards](./dashboards.md) - 7 Dashboard types
- [E-commerce](./ecommerce.md) - Products, Invoices, Transactions
- [CRUD Patterns](./crud.md) - List, Detail, Create, Edit patterns
- [Auth](./auth.md) - Authentication pages

---

## Page Structure Pattern

### Standard Page

```tsx
import PageMeta from "../components/common/PageMeta";
import PageBreadCrumb from "../components/common/PageBreadCrumb";

export default function ProductsPage() {
  return (
    <>
      <PageMeta title="Products - TailAdmin" />
      
      <PageBreadCrumb
        pageTitle="Products"
        items={[
          { label: "Dashboard", path: "/" },
          { label: "E-commerce", path: "/ecommerce" },
          { label: "Products" },
        ]}
      />
      
      {/* Page content */}
      <div className="mt-6">
        <ProductList />
      </div>
    </>
  );
}
```

### Dashboard Page

```tsx
export default function EcommerceDashboard() {
  return (
    <>
      <PageMeta title="Ecommerce Dashboard - TailAdmin" />
      
      {/* Metrics row */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Revenue" value="$45,231" />
        <MetricCard title="Orders" value="2,420" />
        <MetricCard title="Customers" value="1,234" />
        <MetricCard title="Growth" value="+12.5%" />
      </div>
      
      {/* Charts row */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <SalesChart />
        <RevenueChart />
      </div>
      
      {/* Table */}
      <div className="mt-6">
        <RecentOrders />
      </div>
    </>
  );
}
```

---

## Routing

### App.tsx Route Structure

```tsx
<Routes>
  {/* Dashboard Layout */}
  <Route element={<AppLayout />}>
    <Route index path="/" element={<Ecommerce />} />
    <Route path="/analytics" element={<Analytics />} />
    {/* ... more pages */}
  </Route>
  
  {/* Alternative Layout */}
  <Route element={<AlternativeLayout />}>
    <Route path="/text-generator" element={<TextGeneratorPage />} />
  </Route>
  
  {/* Auth (no layout) */}
  <Route path="/signin" element={<SignIn />} />
  <Route path="/signup" element={<SignUp />} />
  
  {/* Error pages */}
  <Route path="*" element={<NotFound />} />
</Routes>
```

---

## Grid Patterns

### 4-Column Metrics

```tsx
<div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
  <Card>Metric 1</Card>
  <Card>Metric 2</Card>
  <Card>Metric 3</Card>
  <Card>Metric 4</Card>
</div>
```

### 2-Column Charts

```tsx
<div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
  <ChartCard>Chart 1</ChartCard>
  <ChartCard>Chart 2</ChartCard>
</div>
```

### 12-Column Custom Grid

```tsx
<div className="grid grid-cols-12 gap-6">
  <div className="col-span-12 xl:col-span-8">
    <MainContent />
  </div>
  <div className="col-span-12 xl:col-span-4">
    <Sidebar />
  </div>
</div>
```

---

## Available Pages

### Dashboards
- Ecommerce (`/`)
- Analytics (`/analytics`)
- Marketing (`/marketing`)
- CRM (`/crm`)
- Stocks (`/stocks`)
- SaaS (`/saas`)
- Logistics (`/logistics`)

### E-commerce
- Product List (`/products-list`)
- Add Product (`/add-product`)
- Billing (`/billing`)
- Invoices (`/invoices`)
- Single Invoice (`/single-invoice`)
- Create Invoice (`/create-invoice`)
- Transactions (`/transactions`)
- Single Transaction (`/single-transaction`)

### Applications
- Calendar (`/calendar`)
- Chat (`/chat`)
- File Manager (`/file-manager`)
- Task List (`/task-list`)
- Task Kanban (`/task-kanban`)
- Email Inbox (`/inbox`)
- Email Details (`/inbox-details`)
- Support Tickets (`/support-tickets`)
- Ticket Reply (`/support-ticket-reply`)

### AI Generator
- Text Generator (`/text-generator`)
- Image Generator (`/image-generator`)
- Code Generator (`/code-generator`)
- Video Generator (`/video-generator`)

### Forms
- Form Elements (`/form-elements`)
- Form Layout (`/form-layout`)

### Tables
- Basic Tables (`/basic-tables`)
- Data Tables (`/data-tables`)

### Charts
- Line Chart (`/line-chart`)
- Bar Chart (`/bar-chart`)
- Pie Chart (`/pie-chart`)

### Other Pages
- User Profile (`/profile`)
- Pricing Tables (`/pricing-tables`)
- FAQ (`/faq`)
- API Keys (`/api-keys`)
- Integrations (`/integrations`)
- Blank Page (`/blank`)
- 404 Error (`/error-404`)
- 500 Error (`/error-500`)
- 503 Error (`/error-503`)
- Coming Soon (`/coming-soon`)
- Maintenance (`/maintenance`)
- Success (`/success`)

### Authentication
- Sign In (`/signin`)
- Sign Up (`/signup`)
- Reset Password (`/reset-password`)
- Two-Step Verification (`/two-step-verification`)

### UI Elements (22 pages)
- Alerts, Avatars, Badges, Breadcrumb, Buttons, etc.
