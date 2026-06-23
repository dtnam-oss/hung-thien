# Header Reference

> Top navigation header in TailAdmin.

---

## Overview

**Path:** `layout/AppHeader.tsx`

The header provides:
- Sidebar toggle button
- Search input (desktop)
- Theme toggle
- Notifications dropdown
- User dropdown

---

## Components

### Structure

```tsx
<header className="sticky top-0 ... z-99999">
  <div className="flex flex-col xl:flex-row">
    
    {/* Left section */}
    <div className="flex items-center">
      <SidebarToggle />
      <Logo /> {/* Mobile only */}
      <ApplicationMenu /> {/* Mobile only */}
      <SearchInput /> {/* Desktop only */}
    </div>
    
    {/* Right section */}
    <div className="flex items-center">
      <ThemeToggleButton />
      <NotificationDropdown />
      <UserDropdown />
    </div>
    
  </div>
</header>
```

---

## Sidebar Toggle

```tsx
<button
  className="..."
  onClick={handleToggle}
  aria-label="Toggle Sidebar"
>
  {isMobileOpen ? <CloseIcon /> : <MenuIcon />}
</button>

const handleToggle = () => {
  if (window.innerWidth >= 1280) {
    toggleSidebar();        // Desktop: expand/collapse
  } else {
    toggleMobileSidebar();  // Mobile: open/close drawer
  }
};
```

---

## Search Input

**Desktop only** (`hidden xl:block`)

```tsx
<form>
  <div className="relative">
    <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2" />
    <input
      ref={inputRef}
      type="text"
      placeholder="Search or type command..."
      className="h-11 w-[430px] rounded-lg border ..."
    />
    <button className="absolute right-2.5 ...">
      ⌘ K
    </button>
  </div>
</form>
```

**Keyboard Shortcut:**
```tsx
useEffect(() => {
  const handleKeyDown = (event: KeyboardEvent) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "k") {
      event.preventDefault();
      inputRef.current?.focus();
    }
  };
  document.addEventListener("keydown", handleKeyDown);
  return () => document.removeEventListener("keydown", handleKeyDown);
}, []);
```

---

## ThemeToggleButton

**Path:** `components/common/ThemeToggleButton.tsx`

```tsx
import { ThemeToggleButton } from "../components/common/ThemeToggleButton";

<ThemeToggleButton />
```

Features:
- Animated sun/moon icons
- Uses ThemeContext
- Persists to localStorage

---

## NotificationDropdown

**Path:** `components/header/NotificationDropdown.tsx`

```tsx
import NotificationDropdown from "../components/header/NotificationDropdown";

<NotificationDropdown />
```

Features:
- Bell icon with badge
- Dropdown with notification list
- "View All" link
- Click outside to close

### Customizing Notifications

```tsx
// In NotificationDropdown.tsx
const notifications = [
  {
    id: 1,
    avatar: "/images/user-1.jpg",
    title: "New order received",
    description: "Order #12345 has been placed",
    time: "5 min ago",
    unread: true,
  },
  // ... more notifications
];
```

---

## UserDropdown

**Path:** `components/header/UserDropdown.tsx`

```tsx
import UserDropdown from "../components/header/UserDropdown";

<UserDropdown />
```

Features:
- User avatar and name
- Dropdown menu
- Profile link
- Settings link
- Logout action

### Menu Items

```tsx
const menuItems = [
  { label: "Edit profile", href: "/profile" },
  { label: "Account settings", href: "/settings" },
  { label: "Support", href: "/support" },
  { type: "divider" },
  { label: "Sign out", onClick: handleLogout, danger: true },
];
```

---

## Responsive Behavior

### Desktop (≥ xl)

- Full header with search
- All controls visible
- Horizontal layout

### Mobile (< xl)

- Hamburger menu
- Application menu dots
- Controls in dropdown
- Vertical layout

---

## Z-Index

```css
z-99999  /* Header stays above sidebar */
```

---

## Styling Classes

```css
/* Sticky header */
.sticky .top-0 .z-99999

/* Background */
.bg-white .dark:bg-gray-900

/* Border (desktop only) */
.xl:border-b .border-gray-200 .dark:border-gray-800
```

---

## Adding Header Elements

### Add a Shortcut Button

```tsx
// In AppHeader.tsx, add to right section:
<button
  onClick={() => navigate("/quick-action")}
  className="flex h-10 w-10 items-center justify-center rounded-lg 
             text-gray-500 hover:bg-gray-100 
             dark:text-gray-400 dark:hover:bg-gray-800"
>
  <PlusIcon className="h-5 w-5" />
</button>
```

### Add a Custom Dropdown

```tsx
import { useState, useRef } from "react";

function CustomDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  return (
    <div className="relative" ref={dropdownRef}>
      <button onClick={() => setIsOpen(!isOpen)}>
        Trigger
      </button>
      
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 rounded-lg border 
                        border-gray-200 bg-white shadow-theme-lg 
                        dark:border-gray-800 dark:bg-gray-900">
          {/* Dropdown content */}
        </div>
      )}
    </div>
  );
}
```

---

## Mobile Application Menu

Three-dot menu for mobile that shows header actions:

```tsx
<button
  onClick={toggleApplicationMenu}
  className="xl:hidden ..."
>
  <DotsIcon />
</button>

<div className={`${isApplicationMenuOpen ? "flex" : "hidden"} xl:flex ...`}>
  <ThemeToggleButton />
  <NotificationDropdown />
  <UserDropdown />
</div>
```
