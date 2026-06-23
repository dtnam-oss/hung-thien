# Card Components Reference

> Card variants for content display.

---

## Overview

**Path:** `components/cards/`

| Type | Path | Description |
|------|------|-------------|
| CardWithIcon | `card-with-icon/` | Cards with icon header |
| CardWithImage | `card-with-image/` | Cards with image header |
| CardWithLink | `card-with-link/` | Cards with clickable areas |
| HorizontalCard | `horizontal-card/` | Side-by-side layout |

---

## CardWithIcon

Cards featuring an icon as the primary visual element.

```tsx
import CardWithIcon from "../components/cards/card-with-icon/CardWithIcon";

<CardWithIcon
  icon={<ShoppingCartIcon />}
  title="Total Orders"
  value="3,456"
  change="+12.5%"
  changeType="increase"
/>
```

### Metric Card Pattern

```tsx
<div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
  <div className="flex items-center justify-between">
    <div>
      <span className="text-sm text-gray-500 dark:text-gray-400">
        Total Revenue
      </span>
      <h4 className="mt-2 text-2xl font-bold text-gray-800 dark:text-white/90">
        $45,231.89
      </h4>
      <span className="mt-1 flex items-center gap-1 text-sm text-success-500">
        <ArrowUpIcon className="h-4 w-4" />
        +20.1% from last month
      </span>
    </div>
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
      <DollarIcon className="h-6 w-6" />
    </div>
  </div>
</div>
```

---

## CardWithImage

Cards with an image as the header.

```tsx
import CardWithImage from "../components/cards/card-with-image/CardWithImage";

<CardWithImage
  image="/images/product.jpg"
  title="Premium Headphones"
  description="Wireless noise-canceling headphones"
  price="$299.00"
  badge="New"
/>
```

### Product Card Pattern

```tsx
<div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
  {/* Image */}
  <div className="relative aspect-video">
    <img
      src="/images/product.jpg"
      alt="Product"
      className="h-full w-full object-cover"
    />
    <Badge className="absolute left-4 top-4" color="success">
      New
    </Badge>
  </div>
  
  {/* Content */}
  <div className="p-5">
    <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
      Product Title
    </h3>
    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
      Product description goes here...
    </p>
    <div className="mt-4 flex items-center justify-between">
      <span className="text-xl font-bold text-brand-500">$99.00</span>
      <Button size="sm">Add to Cart</Button>
    </div>
  </div>
</div>
```

---

## CardWithLink

Cards with clickable navigation.

```tsx
import CardWithLink from "../components/cards/card-with-link/CardWithLink";

<CardWithLink
  href="/products/123"
  title="View Details"
  description="Click to see more information"
/>
```

### Clickable Card Pattern

```tsx
import { Link } from "react-router";

<Link
  to="/products/123"
  className="block rounded-2xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-theme-md dark:border-gray-800 dark:bg-white/[0.03]"
>
  <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
    Card Title
  </h3>
  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
    Description text
  </p>
  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-500">
    Learn more
    <ArrowRightIcon className="h-4 w-4" />
  </span>
</Link>
```

---

## HorizontalCard

Side-by-side image and content layout.

```tsx
import HorizontalCard from "../components/cards/horizontal-card/HorizontalCard";

<HorizontalCard
  image="/images/article.jpg"
  title="Article Title"
  description="Brief description of the article..."
  meta="5 min read"
/>
```

### Horizontal Card Pattern

```tsx
<div className="flex overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
  {/* Image */}
  <div className="w-1/3">
    <img
      src="/images/article.jpg"
      alt="Article"
      className="h-full w-full object-cover"
    />
  </div>
  
  {/* Content */}
  <div className="flex flex-1 flex-col justify-center p-6">
    <span className="text-xs text-gray-400">March 15, 2025</span>
    <h3 className="mt-2 text-lg font-semibold text-gray-800 dark:text-white/90">
      Article Title
    </h3>
    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
      Brief description of the article content...
    </p>
    <div className="mt-4 flex items-center gap-4">
      <Button variant="outline" size="sm">Read More</Button>
    </div>
  </div>
</div>
```

---

## Common Card Styles

### Base Card Container

```tsx
<div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
  {/* Card content */}
</div>
```

### Card with Header

```tsx
<div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
  <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4 dark:border-gray-800">
    <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
      Card Title
    </h3>
    <Button variant="outline" size="sm">Action</Button>
  </div>
  <div className="p-6">
    {/* Card body */}
  </div>
</div>
```

### Card with Footer

```tsx
<div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
  <div className="p-6">
    {/* Card body */}
  </div>
  <div className="flex items-center justify-end gap-3 border-t border-gray-100 px-6 py-4 dark:border-gray-800">
    <Button variant="outline">Cancel</Button>
    <Button>Save</Button>
  </div>
</div>
```

---

## Card Hover Effects

```tsx
// Scale on hover
<div className="... transition-transform hover:scale-[1.02]">

// Shadow on hover
<div className="... transition-shadow hover:shadow-theme-md">

// Border color on hover
<div className="... transition-colors hover:border-brand-200 dark:hover:border-brand-800">
```

---

## ComponentCard Wrapper

**Path:** `components/common/ComponentCard.tsx`

Wrapper for UI component demos:

```tsx
import ComponentCard from "../components/common/ComponentCard";

<ComponentCard title="Buttons">
  <Button>Primary</Button>
  <Button variant="outline">Outline</Button>
</ComponentCard>
```
