# Context & Hooks Reference

> React Context providers and custom hooks in TailAdmin.

---

## Overview

| Name | Type | Purpose |
|------|------|---------|
| `SidebarContext` | Context | Sidebar state (expand, collapse, mobile) |
| `ThemeContext` | Context | Dark/Light mode management |
| `useModal` | Hook | Modal open/close logic |
| `useGoBack` | Hook | Navigate back with fallback |

---

## SidebarContext

**File:** `src/context/SidebarContext.tsx`

Manages sidebar state including:
- Expand/Collapse
- Mobile drawer
- Hover state
- Active menu item
- Submenu state

### Type Definition

```typescript
type SidebarContextType = {
  isExpanded: boolean;           // Desktop sidebar expanded state
  isMobileOpen: boolean;         // Mobile drawer open state
  isHovered: boolean;            // Mouse hover on collapsed sidebar
  activeItem: string | null;     // Currently active menu item
  openSubmenu: string | null;    // Currently open submenu
  toggleSidebar: () => void;     // Toggle expand/collapse
  toggleMobileSidebar: () => void; // Toggle mobile drawer
  setIsHovered: (isHovered: boolean) => void;
  setActiveItem: (item: string | null) => void;
  toggleSubmenu: (item: string) => void;
  setIsMobileOpen: (open: boolean) => void;
};
```

### Usage

```tsx
import { useSidebar, SidebarProvider } from "../context/SidebarContext";

// Wrap app
<SidebarProvider>
  <App />
</SidebarProvider>

// Use in components
function Header() {
  const { 
    isMobileOpen, 
    toggleSidebar, 
    toggleMobileSidebar 
  } = useSidebar();

  const handleToggle = () => {
    if (window.innerWidth >= 1280) {
      toggleSidebar();  // Desktop
    } else {
      toggleMobileSidebar();  // Mobile
    }
  };

  return (
    <button onClick={handleToggle}>
      {isMobileOpen ? "✕" : "☰"}
    </button>
  );
}
```

### Sidebar Behavior

```tsx
function Sidebar() {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();

  return (
    <aside
      className={`
        ${isExpanded || isMobileOpen ? "w-[290px]" : isHovered ? "w-[290px]" : "w-[90px]"}
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        xl:translate-x-0
      `}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Sidebar content */}
    </aside>
  );
}
```

### Key Features

1. **Responsive**: Automatically hides on mobile (`< 1280px`)
2. **Collapsible**: Icon-only mode on desktop
3. **Hover Expand**: Expands on hover when collapsed
4. **Submenu Support**: Accordion-style submenus
5. **Route-aware**: Auto-closes on mobile after navigation

---

## ThemeContext

**File:** `src/context/ThemeContext.tsx`

See [theme-system.md](./theme-system.md) for full documentation.

### Quick Reference

```tsx
import { useTheme, ThemeProvider } from "../context/ThemeContext";

// Provider
<ThemeProvider>
  <App />
</ThemeProvider>

// Usage
function Component() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      Current: {theme}
    </button>
  );
}
```

---

## useModal Hook

**File:** `src/hooks/useModal.ts`

Generic hook for managing modal state.

### Implementation

```typescript
import { useState, useCallback } from "react";

export const useModal = (initialState: boolean = false) => {
  const [isOpen, setIsOpen] = useState(initialState);

  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => setIsOpen(false), []);
  const toggleModal = useCallback(() => setIsOpen((prev) => !prev), []);

  return { isOpen, openModal, closeModal, toggleModal };
};
```

### Usage

```tsx
import { useModal } from "../hooks/useModal";
import Modal from "../components/ui/modal/Modal";

function ProductList() {
  const { isOpen, openModal, closeModal } = useModal();

  return (
    <>
      <button onClick={openModal}>Add Product</button>
      
      <Modal isOpen={isOpen} onClose={closeModal}>
        <h2>Add New Product</h2>
        <form>
          {/* Form content */}
          <button type="button" onClick={closeModal}>Cancel</button>
          <button type="submit">Save</button>
        </form>
      </Modal>
    </>
  );
}
```

### Multiple Modals

```tsx
function Dashboard() {
  const deleteModal = useModal();
  const editModal = useModal();
  const createModal = useModal();

  return (
    <>
      <button onClick={createModal.openModal}>Create</button>
      <button onClick={editModal.openModal}>Edit</button>
      <button onClick={deleteModal.openModal}>Delete</button>

      <Modal isOpen={createModal.isOpen} onClose={createModal.closeModal}>
        {/* Create form */}
      </Modal>
      
      <Modal isOpen={editModal.isOpen} onClose={editModal.closeModal}>
        {/* Edit form */}
      </Modal>
      
      <Modal isOpen={deleteModal.isOpen} onClose={deleteModal.closeModal}>
        {/* Delete confirmation */}
      </Modal>
    </>
  );
}
```

---

## useGoBack Hook

**File:** `src/hooks/useGoBack.ts`

Navigate back with fallback to home.

### Implementation

```typescript
import { useNavigate } from "react-router";

const useGoBack = () => {
  const navigate = useNavigate();

  const goBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1); // Go back to previous page
    } else {
      navigate("/"); // Redirect to home if no history
    }
  };

  return goBack;
};

export default useGoBack;
```

### Usage

```tsx
import useGoBack from "../hooks/useGoBack";

function DetailPage() {
  const goBack = useGoBack();

  return (
    <div>
      <button onClick={goBack}>
        ← Back
      </button>
      
      <div>
        {/* Page content */}
      </div>
    </div>
  );
}
```

### Use Cases

- Detail pages (e.g., single invoice, product detail)
- Error pages
- Form pages after submission
- Modal confirmations

---

## Utility Function: cn

**File:** `src/utils/index.ts`

Merges Tailwind classes conditionally.

```typescript
import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(...inputs));
}
```

### Usage

```tsx
import { cn } from "../utils";

function Button({ variant, className, children }) {
  return (
    <button
      className={cn(
        // Base styles
        "px-4 py-2 rounded-lg font-medium",
        // Variant styles
        variant === "primary" && "bg-brand-500 text-white",
        variant === "secondary" && "bg-gray-100 text-gray-700",
        variant === "danger" && "bg-error-500 text-white",
        // Custom classes override
        className
      )}
    >
      {children}
    </button>
  );
}
```

---

## Provider Hierarchy

Recommended order in `main.tsx`:

```tsx
import { SidebarProvider } from "./context/SidebarContext";
import { ThemeProvider } from "./context/ThemeContext";
import { HelmetProvider } from "react-helmet-async";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HelmetProvider>
      <ThemeProvider>
        <SidebarProvider>
          <App />
        </SidebarProvider>
      </ThemeProvider>
    </HelmetProvider>
  </React.StrictMode>
);
```
