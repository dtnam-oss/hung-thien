# Table Components Reference

> Basic tables and data tables with sorting/filtering.

---

## Overview

| Type | Path | Features |
|------|------|----------|
| **Basic Tables** (5) | `components/tables/BasicTables/` | Static display, simple styling |
| **Data Tables** (3) | `components/tables/DataTables/` | Sorting, filtering, pagination |

---

## Basic Tables

Static tables for displaying data without interactivity.

### BasicTableOne

**Path:** `components/tables/BasicTables/BasicTableOne.tsx`

Simple table with avatar column.

```tsx
import BasicTableOne from "../components/tables/BasicTables/BasicTableOne";

// Displays: Name (with avatar), Position, Status, Revenue
<BasicTableOne />
```

**Features:**
- User avatar + name
- Status badges
- Revenue column

---

### BasicTableTwo

**Path:** `components/tables/BasicTables/BasicTableTwo.tsx`

Table with progress indicators.

```tsx
import BasicTableTwo from "../components/tables/BasicTables/BasicTableTwo";

<BasicTableTwo />
```

**Features:**
- Progress bar column
- Status indicators
- Trend arrows

---

### BasicTableThree

**Path:** `components/tables/BasicTables/BasicTableThree.tsx`

Table with checkboxes and actions.

```tsx
import BasicTableThree from "../components/tables/BasicTables/BasicTableThree";

<BasicTableThree />
```

**Features:**
- Checkbox selection
- Action dropdown menu
- Bulk actions

---

### BasicTableFour

**Path:** `components/tables/BasicTables/BasicTableFour.tsx`

Striped table variant.

```tsx
import BasicTableFour from "../components/tables/BasicTables/BasicTableFour";

<BasicTableFour />
```

---

### BasicTableFive

**Path:** `components/tables/BasicTables/BasicTableFive.tsx`

Bordered table variant.

```tsx
import BasicTableFive from "../components/tables/BasicTables/BasicTableFive";

<BasicTableFive />
```

---

## Data Tables

Interactive tables with sorting, filtering, and pagination.

### DataTableOne

**Path:** `components/tables/DataTables/TableOne/`

Sortable data table.

```tsx
import DataTableOne from "../components/tables/DataTables/TableOne";

<DataTableOne
  data={users}
  columns={[
    { key: "name", label: "Name", sortable: true },
    { key: "email", label: "Email", sortable: true },
    { key: "status", label: "Status", sortable: true },
    { key: "createdAt", label: "Created", sortable: true },
  ]}
/>
```

**Features:**
- Column sorting (asc/desc)
- Sort indicators
- Responsive design

---

### DataTableTwo

**Path:** `components/tables/DataTables/TableTwo/`

Filterable data table.

```tsx
import DataTableTwo from "../components/tables/DataTables/TableTwo";

<DataTableTwo
  data={products}
  columns={columns}
  searchable
  filterable
/>
```

**Features:**
- Search input
- Column filters
- Clear filters

---

### DataTableThree

**Path:** `components/tables/DataTables/TableThree/`

Full-featured data table with pagination.

```tsx
import DataTableThree from "../components/tables/DataTables/TableThree";

<DataTableThree
  data={orders}
  columns={columns}
  pagination={{
    pageSize: 10,
    pageSizeOptions: [10, 25, 50, 100],
  }}
  searchable
  sortable
  selectable
/>
```

**Features:**
- Sorting
- Searching
- Pagination
- Row selection
- Bulk actions
- Export options

---

## Building Custom Tables

### Base Table Structure

```tsx
<div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
  <div className="overflow-x-auto">
    <table className="min-w-full">
      <thead>
        <tr className="border-b border-gray-100 dark:border-gray-800">
          <th className="px-5 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
            Name
          </th>
          <th className="px-5 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
            Status
          </th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr
            key={item.id}
            className="border-b border-gray-100 dark:border-gray-800"
          >
            <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">
              {item.name}
            </td>
            <td className="px-5 py-4">
              <Badge color={item.active ? "success" : "error"}>
                {item.active ? "Active" : "Inactive"}
              </Badge>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>
```

### Table with User Avatar

```tsx
<td className="px-5 py-4">
  <div className="flex items-center gap-3">
    <img
      src={user.avatar}
      alt={user.name}
      className="h-10 w-10 rounded-full object-cover"
    />
    <div>
      <p className="font-medium text-gray-800 dark:text-white/90">
        {user.name}
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        {user.email}
      </p>
    </div>
  </div>
</td>
```

### Table with Actions Dropdown

```tsx
import TableDropdown from "../components/common/TableDropdown";

<td className="px-5 py-4">
  <TableDropdown
    actions={[
      { label: "View", onClick: () => handleView(item.id) },
      { label: "Edit", onClick: () => handleEdit(item.id) },
      { label: "Delete", onClick: () => handleDelete(item.id), danger: true },
    ]}
  />
</td>
```

### Table with Selection

```tsx
const [selectedIds, setSelectedIds] = useState<string[]>([]);

const toggleSelect = (id: string) => {
  setSelectedIds((prev) =>
    prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
  );
};

const toggleSelectAll = () => {
  setSelectedIds((prev) =>
    prev.length === data.length ? [] : data.map((d) => d.id)
  );
};

// Header checkbox
<th className="px-5 py-3">
  <Checkbox
    checked={selectedIds.length === data.length}
    onChange={toggleSelectAll}
  />
</th>

// Row checkbox
<td className="px-5 py-4">
  <Checkbox
    checked={selectedIds.includes(item.id)}
    onChange={() => toggleSelect(item.id)}
  />
</td>
```

### Pagination Component

```tsx
<div className="flex items-center justify-between px-5 py-4 border-t border-gray-100 dark:border-gray-800">
  <div className="text-sm text-gray-500 dark:text-gray-400">
    Showing {startIndex + 1} to {endIndex} of {totalItems} results
  </div>
  
  <div className="flex items-center gap-2">
    <button
      onClick={() => setPage(page - 1)}
      disabled={page === 1}
      className="px-3 py-1 rounded border border-gray-200 disabled:opacity-50"
    >
      Previous
    </button>
    
    {/* Page numbers */}
    {[...Array(totalPages)].map((_, i) => (
      <button
        key={i}
        onClick={() => setPage(i + 1)}
        className={`px-3 py-1 rounded ${
          page === i + 1
            ? "bg-brand-500 text-white"
            : "border border-gray-200"
        }`}
      >
        {i + 1}
      </button>
    ))}
    
    <button
      onClick={() => setPage(page + 1)}
      disabled={page === totalPages}
      className="px-3 py-1 rounded border border-gray-200 disabled:opacity-50"
    >
      Next
    </button>
  </div>
</div>
```

---

## Table Styling Classes

| Element | Classes |
|---------|---------|
| Container | `overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]` |
| Header | `border-b border-gray-100 dark:border-gray-800` |
| Header Cell | `px-5 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400` |
| Body Row | `border-b border-gray-100 last:border-b-0 dark:border-gray-800` |
| Body Cell | `px-5 py-4 text-sm text-gray-700 dark:text-gray-300` |
| Hover Row | `hover:bg-gray-50 dark:hover:bg-white/[0.02]` |

---

## Responsive Tables

```tsx
<div className="overflow-hidden">
  <div className="overflow-x-auto">
    <table className="min-w-full">
      {/* Scrolls horizontally on mobile */}
    </table>
  </div>
</div>
```
