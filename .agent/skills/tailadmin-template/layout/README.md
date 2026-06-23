# Layout Reference

> Layout system overview in TailAdmin.

---

## Architecture

```
main.tsx
└── App.tsx
    └── BrowserRouter
        ├── AppLayout (main dashboard)
        │   ├── AppSidebar
        │   ├── AppHeader
        │   └── <Outlet /> (page content)
        │
        ├── AlternativeLayout (AI generator pages)
        │   ├── AppSidebar
        │   ├── Backdrop
        │   └── <Outlet />
        │
        └── Standalone pages (auth, errors)
```

---

## Layout Components

| Component | File | Purpose |
|-----------|------|---------|
| AppLayout | `layout/AppLayout.tsx` | Main dashboard wrapper |
| AlternativeLayout | `layout/AlternativeLayout.tsx` | AI generator pages |
| AppSidebar | `layout/AppSidebar.tsx` | Collapsible sidebar |
| AppHeader | `layout/AppHeader.tsx` | Top navigation bar |
| Backdrop | `layout/Backdrop.tsx` | Mobile overlay |
| SidebarWidget | `layout/SidebarWidget.tsx` | Sidebar footer widget |

---

## AppLayout

**Path:** `layout/AppLayout.tsx`

Main dashboard layout with sidebar and header.

```tsx
// App.tsx routing example
<Route element={<AppLayout />}>
  <Route index path="/" element={<Ecommerce />} />
  <Route path="/analytics" element={<Analytics />} />
  {/* More dashboard pages */}
</Route>
```

### Structure

```tsx
<SidebarProvider>
  <ThemeProvider>
    <div className="flex h-screen overflow-hidden">
      <AppSidebar />
      <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
        <AppHeader />
        <main className="p-4 mx-auto max-w-screen-2xl md:p-6">
          <Outlet /> {/* Page content renders here */}
        </main>
      </div>
    </div>
  </ThemeProvider>
</SidebarProvider>
```

---

## AlternativeLayout

**Path:** `layout/AlternativeLayout.tsx`

Simplified layout for AI generator pages.

```tsx
<Route element={<AlternativeLayout />}>
  <Route path="/text-generator" element={<TextGeneratorPage />} />
  <Route path="/image-generator" element={<ImageGeneratorPage />} />
</Route>
```

### Differences from AppLayout

- No header (simpler interface)
- Sidebar still present
- Mobile backdrop for sidebar

---

## Responsive Behavior

| Breakpoint | Sidebar | Header | Content |
|------------|---------|--------|---------|
| Mobile (`< xl`) | Hidden/Drawer | Hamburger menu | Full width |
| Desktop (`≥ xl`) | Visible | Full header | With sidebar |

### Key Widths

```css
/* Sidebar widths */
--sidebar-expanded: 290px;
--sidebar-collapsed: 90px;

/* Content max-width */
max-w-screen-2xl /* 1536px */
```

---

## Related Documentation

- [Sidebar](./sidebar.md) - Sidebar configuration and navigation
- [Header](./header.md) - Header components and features
