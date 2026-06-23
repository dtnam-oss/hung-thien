# Theme System - Dark/Light Mode

> Theme management using React Context and Tailwind CSS v4.

---

## Architecture

```
ThemeContext (src/context/ThemeContext.tsx)
    │
    ├── ThemeProvider    → Wraps app, manages state
    ├── useTheme()       → Hook to access theme state
    └── toggleTheme()    → Function to switch themes
```

---

## ThemeContext Implementation

**File:** `src/context/ThemeContext.tsx`

```typescript
"use client";

import type React from "react";
import { createContext, useState, useContext, useEffect } from "react";

type Theme = "light" | "dark";

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [theme, setTheme] = useState<Theme>("light");
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem("theme") as Theme | null;
    const initialTheme = savedTheme || "light";
    setTheme(initialTheme);
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      // Save to localStorage
      localStorage.setItem("theme", theme);
      
      // Apply class to document
      if (theme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  }, [theme, isInitialized]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
```

---

## Usage

### Provider Setup (main.tsx)

```tsx
import { ThemeProvider } from "./context/ThemeContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
```

### Using in Components

```tsx
import { useTheme } from "../context/ThemeContext";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme}>
      {theme === "light" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
```

---

## ThemeToggleButton Component

**File:** `src/components/common/ThemeToggleButton.tsx`

A pre-built toggle button with animations:

```tsx
import { ThemeToggleButton } from "../components/common/ThemeToggleButton";

// In header or settings
<ThemeToggleButton />
```

**Features:**
- Smooth transition animations
- Sun/Moon icons
- Accessible
- Persists preference

---

## Tailwind CSS v4 Dark Mode Configuration

**File:** `src/index.css`

```css
@custom-variant dark (&:is(.dark *));
```

This enables class-based dark mode where:
- Adding `.dark` class to `<html>` activates dark styles
- All `dark:` prefixed utilities become active

---

## Dark Mode Patterns

### Background Colors

```jsx
// Light: white, Dark: dark gray
<div className="bg-white dark:bg-gray-900">

// Light: gray-50, Dark: slight transparency
<div className="bg-gray-50 dark:bg-white/[0.03]">

// Sidebar/cards
<div className="bg-white dark:bg-gray-dark">
```

### Text Colors

```jsx
// Primary text
<p className="text-gray-800 dark:text-white/90">

// Secondary text
<p className="text-gray-600 dark:text-gray-400">

// Muted text
<p className="text-gray-500 dark:text-gray-400">
```

### Borders

```jsx
<div className="border border-gray-200 dark:border-gray-800">
<div className="border border-gray-200 dark:border-white/5">
```

### Interactive States

```jsx
<button className="
  bg-gray-100 hover:bg-gray-200 
  dark:bg-gray-800 dark:hover:bg-gray-700
">

<a className="
  text-brand-500 hover:text-brand-600
  dark:text-brand-400 dark:hover:text-brand-300
">
```

### Shadows

```jsx
// Shadows are more subtle in dark mode
<div className="shadow-theme-sm dark:shadow-theme-xl">
```

---

## Color Mappings (Light → Dark)

| Light Mode | Dark Mode |
|------------|-----------|
| `bg-white` | `dark:bg-gray-900` |
| `bg-gray-50` | `dark:bg-gray-dark` or `dark:bg-white/[0.03]` |
| `bg-gray-100` | `dark:bg-gray-800` |
| `text-gray-900` | `dark:text-white` |
| `text-gray-800` | `dark:text-white/90` |
| `text-gray-700` | `dark:text-gray-300` |
| `text-gray-600` | `dark:text-gray-400` |
| `text-gray-500` | `dark:text-gray-400` |
| `border-gray-200` | `dark:border-gray-800` |
| `brand-500` | `dark:brand-400` |

---

## Brand Colors in Dark Mode

```jsx
// Primary button
<button className="bg-brand-500 dark:bg-brand-500">  // Same
<span className="text-brand-500 dark:text-brand-400"> // Lighter

// Active states
<div className="bg-brand-50 dark:bg-brand-500/[0.12]">
```

---

## Menu Item Dark Mode Classes

Pre-built utility classes for navigation:

```css
.menu-item-active {
  @apply bg-brand-50 text-brand-500 
         dark:bg-brand-500/[0.12] dark:text-brand-400;
}

.menu-item-inactive {
  @apply text-gray-700 hover:bg-gray-100 
         dark:text-gray-300 dark:hover:bg-white/5;
}

.menu-item-icon-active {
  @apply text-brand-500 dark:text-brand-400;
}

.menu-item-icon-inactive {
  @apply text-gray-500 dark:text-gray-400;
}
```

---

## Logo Handling

Show different logos for light/dark mode:

```tsx
<>
  <img
    className="dark:hidden"
    src="/images/logo/logo.svg"
    alt="Logo"
  />
  <img
    className="hidden dark:block"
    src="/images/logo/logo-dark.svg"
    alt="Logo"
  />
</>
```

---

## Best Practices

1. **Always test both modes** - Use browser devtools to toggle
2. **Use semantic color tokens** - `gray-*`, `brand-*` instead of raw colors
3. **Consider contrast** - Ensure text is readable in both modes
4. **Hover states** - Define for both light and dark
5. **Shadows** - May need adjustment for dark mode
6. **Images/Icons** - Consider dark-mode variants or use CSS filters
