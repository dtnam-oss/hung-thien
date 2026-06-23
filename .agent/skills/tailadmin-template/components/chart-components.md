# Chart Components Reference

> ApexCharts visualizations in TailAdmin.

---

## Overview

TailAdmin uses **ApexCharts** via `react-apexcharts` for all data visualizations.

**Dependencies:**
```json
{
  "apexcharts": "^4.1.0",
  "react-apexcharts": "^1.7.0"
}
```

---

## Line Charts

**Path:** `components/charts/line/`

| Chart | File | Features |
|-------|------|----------|
| LineChartOne | `LineChartOne.tsx` | Area chart with gradient fill |
| LineChartTwo | `LineChartTwo.tsx` | Simple line chart |
| LineChartThree | `LineChartThree.tsx` | Multi-series with legend |
| PortfolioPerformance | `PortfolioPerformance.tsx` | Stock portfolio chart |

### LineChartOne Example

Area chart with gradient fill:

```tsx
import LineChartOne from "../components/charts/line/LineChartOne";

<LineChartOne />
```

### Custom Line Chart

```tsx
import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

function CustomLineChart({ data }) {
  const options: ApexOptions = {
    colors: ["#465FFF", "#9CB9FF"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      height: 310,
      type: "line",
      toolbar: { show: false },
    },
    stroke: {
      curve: "smooth",  // or "straight", "step"
      width: [2, 2],
    },
    fill: {
      type: "gradient",
      gradient: {
        opacityFrom: 0.55,
        opacityTo: 0,
      },
    },
    markers: {
      size: 0,
      hover: { size: 6 },
    },
    grid: {
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
    },
    dataLabels: { enabled: false },
    tooltip: { enabled: true },
    xaxis: {
      type: "category",
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        style: { fontSize: "12px", colors: ["#6B7280"] },
      },
    },
  };

  const series = [
    { name: "Sales", data: [180, 190, 170, 160, 175, 165, 170, 205, 230, 210, 240, 235] },
    { name: "Revenue", data: [40, 30, 50, 40, 55, 40, 70, 100, 110, 120, 150, 140] },
  ];

  return (
    <div className="max-w-full overflow-x-auto custom-scrollbar">
      <div className="min-w-[1000px] 2xl:min-w-full">
        <Chart options={options} series={series} type="area" height={310} />
      </div>
    </div>
  );
}
```

---

## Bar Charts

**Path:** `components/charts/bar/`

| Chart | File | Features |
|-------|------|----------|
| BarChartOne | `BarChartOne.tsx` | Vertical bar chart |
| BarChartTwo | `BarChartTwo.tsx` | Grouped bar chart |

### BarChartOne Example

```tsx
import BarChartOne from "../components/charts/bar/BarChartOne";

<BarChartOne />
```

### Custom Bar Chart

```tsx
import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

function CustomBarChart({ data }) {
  const options: ApexOptions = {
    colors: ["#465fff"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "bar",
      height: 180,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "39%",
        borderRadius: 5,
        borderRadiusApplication: "end",
      },
    },
    dataLabels: { enabled: false },
    stroke: {
      show: true,
      width: 4,
      colors: ["transparent"],
    },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    legend: {
      show: true,
      position: "top",
      horizontalAlign: "left",
      fontFamily: "Outfit",
    },
    yaxis: { title: { text: undefined } },
    grid: {
      yaxis: { lines: { show: true } },
    },
    fill: { opacity: 1 },
    tooltip: {
      y: { formatter: (val: number) => `${val}` },
    },
  };

  const series = [
    { name: "Sales", data: [168, 385, 201, 298, 187, 195, 291, 110, 215, 390, 280, 112] },
  ];

  return (
    <div className="max-w-full overflow-x-auto custom-scrollbar">
      <div className="min-w-[1000px]">
        <Chart options={options} series={series} type="bar" height={180} />
      </div>
    </div>
  );
}
```

### Horizontal Bar Chart

```tsx
plotOptions: {
  bar: {
    horizontal: true,  // Switch to horizontal
    barHeight: "60%",
    borderRadius: 5,
  },
},
```

---

## Pie Charts

**Path:** `components/charts/pie/`

| Chart | File | Features |
|-------|------|----------|
| PieChartOne | `PieChartOne.tsx` | Simple pie chart |
| PieChartTwo | `PieChartTwo.tsx` | Donut chart with center text |

### PieChartOne Example

```tsx
import PieChartOne from "../components/charts/pie/PieChartOne";

<PieChartOne />
```

### Custom Pie Chart

```tsx
import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

function CustomPieChart({ data }) {
  const options: ApexOptions = {
    colors: ["#465FFF", "#22C55E", "#F97316", "#EF4444"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "pie",
      height: 300,
    },
    labels: ["Desktop", "Mobile", "Tablet", "Other"],
    legend: {
      show: true,
      position: "bottom",
    },
    dataLabels: {
      enabled: true,
      formatter: (val: number) => `${val.toFixed(1)}%`,
    },
    responsive: [{
      breakpoint: 480,
      options: {
        chart: { width: 200 },
        legend: { position: "bottom" },
      },
    }],
  };

  const series = [44, 55, 13, 43];

  return (
    <Chart options={options} series={series} type="pie" height={300} />
  );
}
```

### Donut Chart

```tsx
const options: ApexOptions = {
  chart: { type: "donut" },
  plotOptions: {
    pie: {
      donut: {
        size: "65%",
        labels: {
          show: true,
          name: { show: true },
          value: {
            show: true,
            formatter: (val) => `$${val}`,
          },
          total: {
            show: true,
            label: "Total",
            formatter: (w) => {
              const total = w.globals.seriesTotals.reduce((a, b) => a + b, 0);
              return `$${total}`;
            },
          },
        },
      },
    },
  },
};
```

---

## Chart Styling

### TailAdmin ApexCharts Theme

Global styles in `src/index.css`:

```css
.apexcharts-legend-text {
  @apply !text-gray-700 dark:!text-gray-400;
}

.apexcharts-text {
  @apply !fill-gray-700 dark:!fill-gray-400;
}

.apexcharts-tooltip.apexcharts-theme-light {
  @apply gap-1 !rounded-lg !border-gray-200 p-3 !shadow-theme-sm 
         dark:!border-gray-800 dark:!bg-gray-900;
}

.apexcharts-gridline {
  @apply !stroke-gray-100 dark:!stroke-gray-800;
}
```

### Common Colors

| Purpose | Color | Hex |
|---------|-------|-----|
| Primary | Brand | `#465FFF` |
| Secondary | Light Blue | `#9CB9FF` |
| Success | Green | `#22C55E` |
| Warning | Orange | `#F97316` |
| Error | Red | `#EF4444` |

---

## Chart Card Pattern

```tsx
<div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
  <div className="flex items-center justify-between mb-6">
    <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
      Sales Overview
    </h3>
    <ChartTab /> {/* Date range selector */}
  </div>
  
  <LineChartOne />
</div>
```

---

## ChartTab Component

**Path:** `components/common/ChartTab.tsx`

Tab switcher for chart time ranges:

```tsx
import ChartTab from "../components/common/ChartTab";

<ChartTab
  tabs={["Daily", "Weekly", "Monthly", "Yearly"]}
  activeTab={activeTab}
  onChange={setActiveTab}
/>
```

---

## Dashboard Charts

Pre-built dashboard charts in domain components:

| Component | Path | Description |
|-----------|------|-------------|
| StatisticsChart | `components/ecommerce/StatisticsChart.tsx` | E-commerce revenue chart |
| MonthlySalesChart | `components/ecommerce/MonthlySalesChart.tsx` | Sales bar chart |
| MonthlyTarget | `components/ecommerce/MonthlyTarget.tsx` | Target gauge chart |
| SalesFunnelChart | `components/analytics/` | Funnel visualization |
| TrafficSourceChart | `components/analytics/` | Traffic pie chart |
