# E-commerce Pages Reference

> E-commerce features in TailAdmin.

---

## Overview

| Page | Route | Purpose |
|------|-------|---------|
| Product List | `/products-list` | Display all products |
| Add Product | `/add-product` | Create new product |
| Billing | `/billing` | Billing information |
| Invoices | `/invoices` | Invoice list |
| Single Invoice | `/single-invoice` | Invoice detail view |
| Create Invoice | `/create-invoice` | Create new invoice |
| Transactions | `/transactions` | Transaction list |
| Single Transaction | `/single-transaction` | Transaction detail |

---

## Product List

**Path:** `pages/Ecommerce/ProductList.tsx`  
**Component:** `components/ecommerce/ProductListTable.tsx`

### Features
- Product table with image, name, price
- Stock status badges
- Category tags
- Search and filter
- Pagination
- Action dropdown (view, edit, delete)

### Usage Pattern

```tsx
import ProductListTable from "../../components/ecommerce/ProductListTable";

export default function ProductList() {
  return (
    <>
      <PageMeta title="Products - TailAdmin" />
      <PageBreadCrumb
        pageTitle="Products"
        items={[
          { label: "Dashboard", path: "/" },
          { label: "E-commerce" },
          { label: "Products" },
        ]}
      />
      <div className="mt-6">
        <ProductListTable />
      </div>
    </>
  );
}
```

---

## Add Product

**Path:** `pages/Ecommerce/AddProduct.tsx`  
**Component:** `components/ecommerce/AddProductForm.tsx`

### Form Fields
- Product name
- Description (textarea)
- Category (select)
- Price
- Stock quantity
- SKU
- Images (file upload)
- Status (toggle)

### Form Structure

```tsx
<div className="grid grid-cols-12 gap-6">
  {/* Main form - 8 cols */}
  <div className="col-span-12 xl:col-span-8">
    <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
      <h3 className="mb-6 text-lg font-semibold">Product Information</h3>
      
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <Label htmlFor="name">Product Name</Label>
          <Input id="name" placeholder="Enter product name" />
        </div>
        
        <div>
          <Label htmlFor="sku">SKU</Label>
          <Input id="sku" placeholder="Enter SKU" />
        </div>
        
        <div className="md:col-span-2">
          <Label htmlFor="description">Description</Label>
          <TextArea id="description" rows={4} />
        </div>
        
        <div>
          <Label htmlFor="price">Price</Label>
          <GroupInput prefix="$" type="number" />
        </div>
        
        <div>
          <Label htmlFor="stock">Stock</Label>
          <Input id="stock" type="number" />
        </div>
      </div>
    </div>
  </div>
  
  {/* Sidebar - 4 cols */}
  <div className="col-span-12 xl:col-span-4">
    <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
      <h3 className="mb-6 text-lg font-semibold">Product Images</h3>
      <FileInput accept="image/*" multiple />
    </div>
    
    <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
      <h3 className="mb-6 text-lg font-semibold">Status</h3>
      <Switch id="status" label="Active" />
    </div>
  </div>
</div>
```

---

## Invoices

**Path:** `pages/Invoices.tsx`

### Invoice List Features
- Invoice table with ID, customer, amount, date, status
- Status badges (Paid, Pending, Overdue)
- Search and filter
- View invoice modal
- Download PDF action

---

## Single Invoice

**Path:** `pages/Ecommerce/SingleInvoice.tsx`

### Invoice Detail Sections
- Invoice header (logo, invoice number)
- Customer information
- Billing address
- Line items table
- Subtotal, tax, total
- Payment status
- Print/Download actions

### Layout Pattern

```tsx
<div className="rounded-2xl border border-gray-200 bg-white p-8 dark:border-gray-800 dark:bg-white/[0.03]">
  {/* Header */}
  <div className="flex items-start justify-between border-b pb-6">
    <div>
      <img src="/images/logo/logo.svg" alt="Logo" />
      <p className="mt-4 text-sm text-gray-500">Invoice #INV-2024-001</p>
    </div>
    <div className="text-right">
      <Badge color="success">Paid</Badge>
      <p className="mt-2 text-sm text-gray-500">Date: Jan 15, 2024</p>
    </div>
  </div>
  
  {/* Customer info */}
  <div className="mt-6 grid grid-cols-2 gap-6">
    <div>
      <h4 className="font-medium">Bill To:</h4>
      <p>Customer Name</p>
      <p>123 Street Address</p>
    </div>
    <div className="text-right">
      <h4 className="font-medium">From:</h4>
      <p>Your Company</p>
      <p>456 Business Ave</p>
    </div>
  </div>
  
  {/* Line items */}
  <div className="mt-8">
    <table className="w-full">
      <thead>
        <tr className="border-b">
          <th className="py-3 text-left">Item</th>
          <th className="py-3 text-right">Qty</th>
          <th className="py-3 text-right">Price</th>
          <th className="py-3 text-right">Total</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id} className="border-b">
            <td className="py-3">{item.name}</td>
            <td className="py-3 text-right">{item.quantity}</td>
            <td className="py-3 text-right">${item.price}</td>
            <td className="py-3 text-right">${item.total}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
  
  {/* Totals */}
  <div className="mt-6 flex justify-end">
    <div className="w-64">
      <div className="flex justify-between py-2">
        <span>Subtotal</span>
        <span>$900.00</span>
      </div>
      <div className="flex justify-between py-2">
        <span>Tax (10%)</span>
        <span>$90.00</span>
      </div>
      <div className="flex justify-between border-t py-2 font-semibold">
        <span>Total</span>
        <span>$990.00</span>
      </div>
    </div>
  </div>
  
  {/* Actions */}
  <div className="mt-8 flex justify-end gap-4">
    <Button variant="outline">Download PDF</Button>
    <Button>Print</Button>
  </div>
</div>
```

---

## Create Invoice

**Path:** `pages/Ecommerce/CreateInvoice.tsx`

### Form Sections
- Customer selection
- Invoice details (number, date, due date)
- Line items (dynamic add/remove)
- Notes
- Payment terms

---

## Transactions

**Path:** `pages/Ecommerce/Transactions.tsx`  
**Component:** `components/ecommerce/TransactionList.tsx`

### Features
- Transaction table
- Date range filter
- Status filter (Completed, Pending, Failed)
- Amount sorting
- Export options

---

## Single Transaction

**Path:** `pages/Ecommerce/SingleTransaction.tsx`

### Transaction Detail
- Transaction ID
- Date and time
- Customer info
- Payment method
- Amount
- Status
- Related order link

---

## Billing

**Path:** `pages/Ecommerce/Billing.tsx`

### Sections
- Current plan card
- Payment methods
- Billing history table
- Usage metrics

---

## E-commerce Components

### EcommerceMetrics

Dashboard metrics for e-commerce:

```tsx
import EcommerceMetrics from "../components/ecommerce/EcommerceMetrics";

<EcommerceMetrics />
// Shows: Revenue, Orders, Customers, Growth
```

### StatisticsChart

Revenue statistics with date picker:

```tsx
import StatisticsChart from "../components/ecommerce/StatisticsChart";

<StatisticsChart />
```

### RecentOrders

Recent orders table:

```tsx
import RecentOrders from "../components/ecommerce/RecentOrders";

<RecentOrders />
```

### MonthlyTarget

Progress toward monthly target:

```tsx
import MonthlyTarget from "../components/ecommerce/MonthlyTarget";

<MonthlyTarget />
```

### MonthlySalesChart

Sales bar chart:

```tsx
import MonthlySalesChart from "../components/ecommerce/MonthlySalesChart";

<MonthlySalesChart />
```
