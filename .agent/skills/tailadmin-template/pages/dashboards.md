# Dashboard Pages Reference

> 7 Dashboard types in TailAdmin.

---

## Overview

| Dashboard | Path | Focus |
|-----------|------|-------|
| Ecommerce | `/` | Sales, Revenue, Orders |
| Analytics | `/analytics` | Traffic, Users, Conversions |
| Marketing | `/marketing` | Campaigns, Engagement |
| CRM | `/crm` | Customers, Deals, Activities |
| Stocks | `/stocks` | Trading, Portfolio |
| SaaS | `/saas` | Subscriptions, MRR, Churn |
| Logistics | `/logistics` | Delivery, Shipping, Tracking |

---

## Ecommerce Dashboard

**Path:** `pages/Dashboard/Ecommerce.tsx`  
**Route:** `/`

**Components:**
- `EcommerceMetrics` - Key metric cards
- `MonthlySalesChart` - Sales chart
- `StatisticsChart` - Revenue statistics
- `MonthlyTarget` - Target gauge
- `RecentOrders` - Orders table
- `DemographicCard` - Customer demographics
- `CountryMap` - Sales by country

**Layout:**
```tsx
<>
  <div className="grid grid-cols-12 gap-4 md:gap-6">
    {/* Metrics row - full width */}
    <div className="col-span-12">
      <EcommerceMetrics />
    </div>
    
    {/* Charts - 2/3 + 1/3 */}
    <div className="col-span-12 xl:col-span-8">
      <MonthlySalesChart />
    </div>
    <div className="col-span-12 xl:col-span-4">
      <MonthlyTarget />
    </div>
    
    {/* Full width chart */}
    <div className="col-span-12">
      <StatisticsChart />
    </div>
    
    {/* Orders table */}
    <div className="col-span-12">
      <RecentOrders />
    </div>
  </div>
</>
```

---

## Analytics Dashboard

**Path:** `pages/Dashboard/Analytics.tsx`  
**Route:** `/analytics`

**Components:**
- Traffic overview cards
- User behavior charts
- Conversion funnel
- Traffic sources pie chart
- Browser/Device breakdown
- Top pages table

**Metrics:**
- Page Views
- Unique Visitors
- Bounce Rate
- Session Duration

---

## Marketing Dashboard

**Path:** `pages/Dashboard/Marketing.tsx`  
**Route:** `/marketing`

**Components:**
- Campaign performance metrics
- Engagement charts
- Social media stats
- Email campaign results
- Lead generation

**Metrics:**
- Impressions
- Clicks
- Conversions
- ROI

---

## CRM Dashboard

**Path:** `pages/Dashboard/Crm.tsx`  
**Route:** `/crm`

**Components:**
- Customer overview cards
- Deals pipeline
- Recent activities
- Contact list
- Calendar events

**Metrics:**
- Total Customers
- Active Deals
- Revenue Pipeline
- Conversion Rate

---

## Stocks Dashboard

**Path:** `pages/Dashboard/Stocks.tsx`  
**Route:** `/stocks`

**Components:**
- Portfolio overview
- Stock slider (Swiper)
- Performance chart
- Holdings table
- Market news

**Features:**
- Real-time-style data display
- Trend indicators (up/down)
- Stock cards with mini charts

---

## SaaS Dashboard

**Path:** `pages/Dashboard/Saas.tsx`  
**Route:** `/saas`

**Components:**
- MRR/ARR metrics
- Subscription charts
- Churn analysis
- Customer growth
- Revenue breakdown

**Metrics:**
- Monthly Recurring Revenue
- Annual Recurring Revenue
- Churn Rate
- Customer Lifetime Value
- Active Subscriptions

---

## Logistics Dashboard

**Path:** `pages/Dashboard/Logistics.tsx`  
**Route:** `/logistics`

**Components:**
- Delivery metrics
- Shipping status
- Delivery timeline
- Total revenue chart
- Activity table

**Metrics:**
- In Transit
- Delivered
- Pending
- Returns

---

## Building a Custom Dashboard

### Step 1: Create Component Files

```tsx
// components/my-dashboard/MyMetrics.tsx
export default function MyMetrics() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard title="Metric 1" value="1,234" />
      <MetricCard title="Metric 2" value="5,678" />
      {/* ... */}
    </div>
  );
}
```

### Step 2: Create Page

```tsx
// pages/Dashboard/MyDashboard.tsx
import PageMeta from "../../components/common/PageMeta";
import MyMetrics from "../../components/my-dashboard/MyMetrics";
import MyChart from "../../components/my-dashboard/MyChart";
import MyTable from "../../components/my-dashboard/MyTable";

export default function MyDashboard() {
  return (
    <>
      <PageMeta title="My Dashboard - TailAdmin" />
      
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12">
          <MyMetrics />
        </div>
        
        <div className="col-span-12 xl:col-span-8">
          <MyChart />
        </div>
        
        <div className="col-span-12 xl:col-span-4">
          <MySideWidget />
        </div>
        
        <div className="col-span-12">
          <MyTable />
        </div>
      </div>
    </>
  );
}
```

### Step 3: Add Route

```tsx
// App.tsx
<Route element={<AppLayout />}>
  {/* ... existing routes */}
  <Route path="/my-dashboard" element={<MyDashboard />} />
</Route>
```

### Step 4: Add to Sidebar

```tsx
// layout/AppSidebar.tsx
const navItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Dashboard",
    subItems: [
      // ... existing items
      { name: "My Dashboard", path: "/my-dashboard", new: true },
    ],
  },
];
```

---

## Common Dashboard Components

### Metric Card

```tsx
<div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
  <div className="flex items-center justify-between">
    <div>
      <span className="text-sm text-gray-500 dark:text-gray-400">
        Total Revenue
      </span>
      <h4 className="mt-2 text-2xl font-bold text-gray-800 dark:text-white/90">
        $45,231
      </h4>
    </div>
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-500/15">
      <DollarIcon className="h-6 w-6 text-brand-500" />
    </div>
  </div>
  <div className="mt-4 flex items-center gap-1">
    <ArrowUpIcon className="h-4 w-4 text-success-500" />
    <span className="text-sm text-success-500">+12.5%</span>
    <span className="text-sm text-gray-500 dark:text-gray-400">vs last month</span>
  </div>
</div>
```

### Chart Card

```tsx
<div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
  <div className="mb-6 flex items-center justify-between">
    <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
      Sales Overview
    </h3>
    <ChartTab tabs={["Week", "Month", "Year"]} />
  </div>
  <LineChartOne />
</div>
```
