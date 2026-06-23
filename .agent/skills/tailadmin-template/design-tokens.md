# Design Tokens - TailAdmin React Pro v2.2.2

> Complete design token reference extracted from `src/index.css`.

---

## Font Family

```css
--font-outfit: Outfit, sans-serif;
```

**Import:**
```css
@import url("https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap") layer(base);
```

---

## Typography Scale

| Token | Size | Line Height | Usage |
|-------|------|-------------|-------|
| `text-title-2xl` | 72px | 90px | Hero headings |
| `text-title-xl` | 60px | 72px | Page titles |
| `text-title-lg` | 48px | 60px | Section headings |
| `text-title-md` | 36px | 44px | Card titles |
| `text-title-sm` | 30px | 38px | Subsection titles |
| `text-theme-xl` | 20px | 30px | Large body text |
| `text-theme-sm` | 14px | 20px | Body text |
| `text-theme-xs` | 12px | 18px | Captions, labels |

**Usage:**
```jsx
<h1 className="text-title-lg">Dashboard</h1>
<p className="text-theme-sm text-gray-600">Description here</p>
```

---

## Breakpoints

| Token | Value | Usage |
|-------|-------|-------|
| `2xsm` | 375px | Small phones |
| `xsm` | 425px | Phones |
| `sm` | 640px | Large phones |
| `md` | 768px | Tablets |
| `lg` | 1024px | Small laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Large screens |
| `3xl` | 2000px | Ultra-wide |

**Usage:**
```jsx
<div className="hidden xl:block">Desktop only</div>
<div className="w-full md:w-1/2 lg:w-1/3">Responsive grid</div>
```

---

## Color Palette

### Brand Colors (Primary)

| Token | Value | Preview |
|-------|-------|---------|
| `brand-25` | #f2f7ff | Background tint |
| `brand-50` | #ecf3ff | Light background |
| `brand-100` | #dde9ff | Hover states |
| `brand-200` | #c2d6ff | Borders |
| `brand-300` | #9cb9ff | Light accents |
| `brand-400` | #7592ff | Secondary |
| `brand-500` | #465fff | **Primary** ⭐ |
| `brand-600` | #3641f5 | Hover |
| `brand-700` | #2a31d8 | Active |
| `brand-800` | #252dae | Dark accent |
| `brand-900` | #262e89 | Deep |
| `brand-950` | #161950 | Darkest |

**Usage:**
```jsx
<button className="bg-brand-500 hover:bg-brand-600 text-white">
  Primary Button
</button>
```

### Blue Light

| Token | Value | Usage |
|-------|-------|-------|
| `blue-light-25` | #f5fbff | Background |
| `blue-light-50` | #f0f9ff | Card bg |
| `blue-light-100` | #e0f2fe | Hover |
| `blue-light-200` | #b9e6fe | Border |
| `blue-light-300` | #7cd4fd | Accent |
| `blue-light-400` | #36bffa | Secondary |
| `blue-light-500` | #0ba5ec | **Primary** |
| `blue-light-600` | #0086c9 | Hover |
| `blue-light-700` | #026aa2 | Active |
| `blue-light-800` | #065986 | Dark |
| `blue-light-900` | #0b4a6f | Deep |
| `blue-light-950` | #062c41 | Darkest |

### Gray (Neutral)

| Token | Value | Usage |
|-------|-------|-------|
| `gray-25` | #fcfcfd | Subtle bg |
| `gray-50` | #f9fafb | Page bg |
| `gray-100` | #f2f4f7 | Card bg |
| `gray-200` | #e4e7ec | Borders |
| `gray-300` | #d0d5dd | Disabled |
| `gray-400` | #98a2b3 | Placeholder |
| `gray-500` | #667085 | Secondary text |
| `gray-600` | #475467 | Body text |
| `gray-700` | #344054 | Primary text |
| `gray-800` | #1d2939 | Headings |
| `gray-900` | #101828 | Dark headings |
| `gray-950` | #0c111d | Darkest |
| `gray-dark` | #1a2231 | Dark mode bg |

### Success (Green)

| Token | Value | Usage |
|-------|-------|-------|
| `success-25` | #f6fef9 | Light bg |
| `success-50` | #ecfdf3 | Badge bg |
| `success-100` | #d1fadf | Hover |
| `success-200` | #a6f4c5 | Border |
| `success-300` | #6ce9a6 | Accent |
| `success-400` | #32d583 | Secondary |
| `success-500` | #12b76a | **Primary** ⭐ |
| `success-600` | #039855 | Hover |
| `success-700` | #027a48 | Active |
| `success-800` | #05603a | Dark |
| `success-900` | #054f31 | Deep |
| `success-950` | #053321 | Darkest |

### Error (Red)

| Token | Value | Usage |
|-------|-------|-------|
| `error-25` | #fffbfa | Light bg |
| `error-50` | #fef3f2 | Badge bg |
| `error-100` | #fee4e2 | Hover |
| `error-200` | #fecdca | Border |
| `error-300` | #fda29b | Accent |
| `error-400` | #f97066 | Secondary |
| `error-500` | #f04438 | **Primary** ⭐ |
| `error-600` | #d92d20 | Hover |
| `error-700` | #b42318 | Active |
| `error-800` | #912018 | Dark |
| `error-900` | #7a271a | Deep |
| `error-950` | #55160c | Darkest |

### Warning (Orange)

| Token | Value | Usage |
|-------|-------|-------|
| `warning-25` | #fffcf5 | Light bg |
| `warning-50` | #fffaeb | Badge bg |
| `warning-100` | #fef0c7 | Hover |
| `warning-200` | #fedf89 | Border |
| `warning-300` | #fec84b | Accent |
| `warning-400` | #fdb022 | Secondary |
| `warning-500` | #f79009 | **Primary** ⭐ |
| `warning-600` | #dc6803 | Hover |
| `warning-700` | #b54708 | Active |
| `warning-800` | #93370d | Dark |
| `warning-900` | #7a2e0e | Deep |
| `warning-950` | #4e1d09 | Darkest |

### Orange (Accent)

| Token | Value |
|-------|-------|
| `orange-25` | #fffaf5 |
| `orange-50` | #fff6ed |
| `orange-100` | #ffead5 |
| `orange-200` | #fddcab |
| `orange-300` | #feb273 |
| `orange-400` | #fd853a |
| `orange-500` | #fb6514 |
| `orange-600` | #ec4a0a |
| `orange-700` | #c4320a |
| `orange-800` | #9c2a10 |
| `orange-900` | #7e2410 |
| `orange-950` | #511c10 |

### Special Colors

| Token | Value | Usage |
|-------|-------|-------|
| `theme-pink-500` | #ee46bc | Accents |
| `theme-purple-500` | #7a5af8 | Accents |

---

## Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `shadow-theme-xs` | `0px 1px 2px 0px rgba(16, 24, 40, 0.05)` | Subtle elevation |
| `shadow-theme-sm` | `0px 1px 3px 0px rgba(16, 24, 40, 0.1), 0px 1px 2px 0px rgba(16, 24, 40, 0.06)` | Cards |
| `shadow-theme-md` | `0px 4px 8px -2px rgba(16, 24, 40, 0.1), 0px 2px 4px -2px rgba(16, 24, 40, 0.06)` | Dropdowns |
| `shadow-theme-lg` | `0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)` | Modals |
| `shadow-theme-xl` | `0px 20px 24px -4px rgba(16, 24, 40, 0.08), 0px 8px 8px -4px rgba(16, 24, 40, 0.03)` | Large overlays |
| `shadow-focus-ring` | `0px 0px 0px 4px rgba(70, 95, 255, 0.12)` | Focus states |
| `shadow-tooltip` | `0px 4px 6px -2px rgba(16, 24, 40, 0.05), -8px 0px 20px 8px rgba(16, 24, 40, 0.05)` | Tooltips |
| `shadow-slider-navigation` | `0px 1px 2px 0px rgba(16, 24, 40, 0.1), 0px 1px 3px 0px rgba(16, 24, 40, 0.1)` | Carousel buttons |

**Usage:**
```jsx
<div className="shadow-theme-sm">Card with shadow</div>
<div className="shadow-theme-lg">Modal overlay</div>
```

---

## Z-Index Scale

| Token | Value | Usage |
|-------|-------|-------|
| `z-1` | 1 | Slightly above |
| `z-9` | 9 | Low priority overlays |
| `z-99` | 99 | Dropdowns |
| `z-999` | 999 | Modals |
| `z-9999` | 9999 | Tooltips |
| `z-99999` | 99999 | Highest priority |
| `z-999999` | 999999 | System overlays |

---

## Custom Utilities

### Menu Item Classes

```css
/* Base menu item styling */
.menu-item {
  @apply relative flex items-center w-full gap-3 px-3 py-2 font-medium rounded-lg text-theme-sm;
}

/* Active state */
.menu-item-active {
  @apply bg-brand-50 text-brand-500 dark:bg-brand-500/[0.12] dark:text-brand-400;
}

/* Inactive state */
.menu-item-inactive {
  @apply text-gray-700 hover:bg-gray-100 group-hover:text-gray-700 
         dark:text-gray-300 dark:hover:bg-white/5 dark:hover:text-gray-300;
}
```

### Scrollbar Utilities

```css
/* Hide scrollbar */
.no-scrollbar {
  &::-webkit-scrollbar { display: none; }
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Custom styled scrollbar */
.custom-scrollbar {
  &::-webkit-scrollbar { @apply size-1.5; }
  &::-webkit-scrollbar-track { @apply rounded-full; }
  &::-webkit-scrollbar-thumb { @apply bg-gray-200 rounded-full dark:bg-gray-700; }
}
```

---

## Dark Mode

TailAdmin uses class-based dark mode:

```css
@custom-variant dark (&:is(.dark *));
```

**Implementation:**
```jsx
// Toggle dark mode by adding/removing 'dark' class on <html>
document.documentElement.classList.add('dark');
document.documentElement.classList.remove('dark');

// Use in components
<div className="bg-white dark:bg-gray-900">
  <p className="text-gray-700 dark:text-gray-300">
    Content
  </p>
</div>
```

---

## Utility Function

Located at `src/utils/index.ts`:

```typescript
import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(...inputs));
}
```

**Usage:**
```tsx
import { cn } from "@/utils";

<button className={cn(
  "px-4 py-2 rounded-lg",
  isActive && "bg-brand-500 text-white",
  disabled && "opacity-50 cursor-not-allowed"
)}>
  Button
</button>
```
