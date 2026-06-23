# Sidebar Reference

> Collapsible sidebar navigation in TailAdmin.

---

## Overview

**Path:** `layout/AppSidebar.tsx`

The sidebar provides main navigation with:
- Expand/Collapse on desktop
- Drawer on mobile
- Hover expand when collapsed
- Submenu support
- Active state tracking

---

## Configuration

### Navigation Structure

```typescript
type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;          // Direct link (no submenu)
  new?: boolean;          // "New" badge
  subItems?: {
    name: string;
    path: string;
    pro?: boolean;        // "Pro" badge
    new?: boolean;        // "New" badge
  }[];
};
```

### Default Menu Groups

The sidebar has 3 menu groups:

1. **Menu** (navItems)
   - Dashboard (7 sub-items)
   - AI Assistant
   - E-commerce
   - Calendar
   - User Profile
   - Task
   - Forms
   - Tables
   - Pages

2. **Support** (supportItems)
   - Chat
   - Support Ticket
   - Email

3. **Others** (othersItems)
   - Charts
   - UI Elements
   - Authentication

---

## Customizing Navigation

### Adding a New Menu Item

```tsx
// In AppSidebar.tsx, add to navItems array:

const navItems: NavItem[] = [
  // ... existing items
  {
    icon: <YourIcon />,
    name: "Your Feature",
    path: "/your-feature",  // Direct link
  },
];
```

### Adding Submenu

```tsx
{
  icon: <SettingsIcon />,
  name: "Settings",
  subItems: [
    { name: "General", path: "/settings/general" },
    { name: "Security", path: "/settings/security" },
    { name: "Notifications", path: "/settings/notifications", new: true },
  ],
}
```

### Adding Badges

```tsx
// "New" badge on parent
{
  icon: <FeatureIcon />,
  name: "New Feature",
  new: true,  // Shows "new" badge
  subItems: [...],
}

// "Pro" badge on submenu item
{
  name: "Task",
  icon: <TaskIcon />,
  subItems: [
    { name: "List", path: "/task-list", pro: true },   // Shows "Pro" badge
    { name: "Kanban", path: "/task-kanban", pro: true },
  ],
}
```

---

## Sidebar Context

**Path:** `context/SidebarContext.tsx`

### Available State

```typescript
const {
  isExpanded,           // Desktop: sidebar expanded
  isMobileOpen,         // Mobile: drawer open
  isHovered,            // Hover state (collapsed mode)
  activeItem,           // Currently active menu
  openSubmenu,          // Currently open submenu
  toggleSidebar,        // Toggle expand/collapse
  toggleMobileSidebar,  // Toggle mobile drawer
  setIsHovered,         // Set hover state
  setActiveItem,        // Set active menu
  toggleSubmenu,        // Toggle submenu
  setIsMobileOpen,      // Set mobile drawer
} = useSidebar();
```

### Using in Components

```tsx
import { useSidebar } from "../context/SidebarContext";

function SomeComponent() {
  const { isExpanded, toggleSidebar } = useSidebar();

  return (
    <button onClick={toggleSidebar}>
      {isExpanded ? "Collapse" : "Expand"}
    </button>
  );
}
```

---

## Styling Classes

### Menu Item Utilities

Defined in `src/index.css`:

```css
/* Base menu item */
@utility menu-item {
  @apply relative flex items-center w-full gap-3 px-3 py-2 
         font-medium rounded-lg text-theme-sm;
}

/* Active state */
@utility menu-item-active {
  @apply bg-brand-50 text-brand-500 
         dark:bg-brand-500/[0.12] dark:text-brand-400;
}

/* Inactive state */
@utility menu-item-inactive {
  @apply text-gray-700 hover:bg-gray-100 
         dark:text-gray-300 dark:hover:bg-white/5;
}

/* Icon styles */
@utility menu-item-icon-active {
  @apply text-brand-500 dark:text-brand-400;
}

@utility menu-item-icon-inactive {
  @apply text-gray-500 dark:text-gray-400;
}
```

---

## Responsive Behavior

### Desktop (≥ xl / 1280px)

- Sidebar visible
- Toggle between expanded (290px) and collapsed (90px)
- Hover to expand when collapsed
- Icons + text when expanded
- Icons only when collapsed

### Mobile (< xl)

- Sidebar hidden by default
- Opens as drawer overlay
- Backdrop behind drawer
- Close on route change
- Close on backdrop click

---

## Sidebar Width

```tsx
// In AppSidebar.tsx
className={`
  ${isExpanded || isMobileOpen
    ? "w-[290px]"           // Expanded
    : isHovered
    ? "w-[290px]"           // Hovered (collapsed)
    : "w-[90px]"            // Collapsed
  }
`}
```

---

## Logo Configuration

```tsx
// In AppSidebar.tsx
<Link to="/">
  {isExpanded || isHovered || isMobileOpen ? (
    <>
      <img className="dark:hidden" src="/images/logo/logo.svg" alt="Logo" />
      <img className="hidden dark:block" src="/images/logo/logo-dark.svg" alt="Logo" />
    </>
  ) : (
    <img src="/images/logo/logo-icon.svg" alt="Logo" />
  )}
</Link>
```

**Logo Files:**
- `/images/logo/logo.svg` - Full logo (light mode)
- `/images/logo/logo-dark.svg` - Full logo (dark mode)
- `/images/logo/logo-icon.svg` - Icon only (collapsed)

---

## SidebarWidget

**Path:** `layout/SidebarWidget.tsx`

Footer widget shown when sidebar is expanded:

```tsx
{isExpanded || isHovered || isMobileOpen ? <SidebarWidget /> : null}
```

Contains:
- Upgrade to Pro CTA
- Help/Support links
- Version info

---

## Adding Icons

Icons are imported from `src/icons/index.ts`:

```tsx
import {
  GridIcon,
  CalenderIcon,
  UserCircleIcon,
  // ... more icons
} from "../icons";

// Usage in nav item
{
  icon: <GridIcon />,
  name: "Dashboard",
  // ...
}
```

**Available icons:** 64 SVG icons (see `src/icons/` directory)
