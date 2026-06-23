# UI Components Reference

> 22 UI primitive components in TailAdmin.

---

## Alert

**Path:** `components/ui/alert/Alert.tsx`

Display contextual feedback messages.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `"success" \| "error" \| "warning" \| "info"` | Required | Alert type/color |
| `title` | `string` | Required | Alert heading |
| `message` | `string` | Required | Alert content |
| `showLink` | `boolean` | `false` | Show action link |
| `linkHref` | `string` | `"#"` | Link URL |
| `linkText` | `string` | `"Learn more"` | Link text |

### Usage

```tsx
import Alert from "../components/ui/alert/Alert";

// Success
<Alert
  variant="success"
  title="Operation successful"
  message="Your changes have been saved."
/>

// Error with link
<Alert
  variant="error"
  title="Upload failed"
  message="File size exceeds the limit."
  showLink
  linkHref="/help/uploads"
  linkText="View limits"
/>

// Warning
<Alert variant="warning" title="Attention needed" message="Please review." />

// Info
<Alert variant="info" title="Tip" message="You can customize settings." />
```

---

## Avatar

**Path:** `components/ui/avatar/`

User profile images with fallback.

```tsx
import Avatar from "../components/ui/avatar/Avatar";

<Avatar src="/images/user.jpg" alt="John Doe" size="md" />
<Avatar src="" alt="JD" size="lg" fallback="JD" />
```

---

## Badge

**Path:** `components/ui/badge/Badge.tsx`

Status indicators and labels.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `"light" \| "solid"` | `"light"` | Style variant |
| `color` | `"primary" \| "success" \| "error" \| "warning" \| "info" \| "light" \| "dark"` | `"primary"` | Color theme |
| `size` | `"sm" \| "md"` | `"md"` | Badge size |
| `startIcon` | `ReactNode` | - | Icon before text |
| `endIcon` | `ReactNode` | - | Icon after text |
| `children` | `ReactNode` | Required | Badge content |

### Usage

```tsx
import Badge from "../components/ui/badge/Badge";

// Light variants
<Badge color="success">Active</Badge>
<Badge color="error">Inactive</Badge>
<Badge color="warning">Pending</Badge>
<Badge color="info">New</Badge>

// Solid variants
<Badge variant="solid" color="primary">Pro</Badge>
<Badge variant="solid" color="success">Verified</Badge>

// With icons
<Badge color="success" startIcon={<CheckIcon />}>Completed</Badge>

// Sizes
<Badge size="sm" color="primary">Small</Badge>
<Badge size="md" color="primary">Medium</Badge>
```

### Colors Reference

| Color | Light Variant | Solid Variant |
|-------|--------------|---------------|
| `primary` | `bg-brand-50 text-brand-500` | `bg-brand-500 text-white` |
| `success` | `bg-success-50 text-success-600` | `bg-success-500 text-white` |
| `error` | `bg-error-50 text-error-600` | `bg-error-500 text-white` |
| `warning` | `bg-warning-50 text-warning-600` | `bg-warning-500 text-white` |
| `info` | `bg-blue-light-50 text-blue-light-500` | `bg-blue-light-500 text-white` |

---

## Breadcrumb

**Path:** `components/ui/breadcrumb/`

Navigation trail.

```tsx
import Breadcrumb from "../components/ui/breadcrumb/Breadcrumb";

<Breadcrumb items={[
  { label: "Home", path: "/" },
  { label: "Products", path: "/products" },
  { label: "Details" }  // Current page (no path)
]} />
```

---

## Button

**Path:** `components/ui/button/Button.tsx`

Primary action buttons.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | Required | Button content |
| `size` | `"sm" \| "md"` | `"md"` | Button size |
| `variant` | `"primary" \| "outline"` | `"primary"` | Button style |
| `startIcon` | `ReactNode` | - | Icon before text |
| `endIcon` | `ReactNode` | - | Icon after text |
| `onClick` | `() => void` | - | Click handler |
| `disabled` | `boolean` | `false` | Disabled state |
| `className` | `string` | `""` | Custom classes |

### Usage

```tsx
import Button from "../components/ui/button/Button";
import { PlusIcon, ArrowRightIcon } from "../icons";

// Primary
<Button onClick={handleSave}>Save Changes</Button>

// Outline
<Button variant="outline">Cancel</Button>

// With icons
<Button startIcon={<PlusIcon />}>Add New</Button>
<Button endIcon={<ArrowRightIcon />}>Continue</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>

// Disabled
<Button disabled>Loading...</Button>
```

### Styles

| Variant | Classes |
|---------|---------|
| `primary` | `bg-brand-500 text-white hover:bg-brand-600` |
| `outline` | `bg-white text-gray-700 ring-1 ring-gray-300` |
| `disabled` | `opacity-50 cursor-not-allowed` |

---

## ButtonsGroup

**Path:** `components/ui/buttons-group/`

Grouped button actions.

```tsx
<ButtonsGroup>
  <Button>Left</Button>
  <Button>Center</Button>
  <Button>Right</Button>
</ButtonsGroup>
```

---

## Card

**Path:** `components/ui/card/`

Content container.

```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>
    Content here
  </CardContent>
</Card>
```

---

## Carousel

**Path:** `components/ui/carousel/`

Image/content slider using Swiper.

```tsx
import Carousel from "../components/ui/carousel/Carousel";

<Carousel
  slides={[
    { image: "/img1.jpg", title: "Slide 1" },
    { image: "/img2.jpg", title: "Slide 2" },
  ]}
  showNavigation
  showPagination
/>
```

---

## Dropdown

**Path:** `components/ui/dropdown/`

Context menu for actions.

```tsx
import Dropdown from "../components/ui/dropdown/Dropdown";

<Dropdown
  trigger={<Button>Actions</Button>}
  items={[
    { label: "Edit", onClick: handleEdit },
    { label: "Delete", onClick: handleDelete, danger: true },
  ]}
/>
```

---

## Images

**Path:** `components/ui/images/`

Responsive image components with aspect ratios.

```tsx
<ResponsiveImage
  src="/image.jpg"
  alt="Description"
  aspectRatio="16:9"
/>
```

---

## Link

**Path:** `components/ui/link/`

Styled navigation links.

```tsx
import Link from "../components/ui/link/Link";

<Link href="/dashboard" variant="primary">Go to Dashboard</Link>
<Link href="/help" variant="secondary">Help</Link>
```

---

## Modal

**Path:** `components/ui/modal/index.tsx`

Dialog overlays.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isOpen` | `boolean` | Required | Modal visibility |
| `onClose` | `() => void` | Required | Close callback |
| `children` | `ReactNode` | Required | Modal content |
| `className` | `string` | - | Custom classes |
| `showCloseButton` | `boolean` | `true` | Show X button |
| `isFullscreen` | `boolean` | `false` | Fullscreen mode |

### Usage

```tsx
import { Modal } from "../components/ui/modal";
import { useModal } from "../hooks/useModal";

function Component() {
  const { isOpen, openModal, closeModal } = useModal();

  return (
    <>
      <Button onClick={openModal}>Open Modal</Button>
      
      <Modal isOpen={isOpen} onClose={closeModal}>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Modal Title</h2>
          <p>Modal content here</p>
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="outline" onClick={closeModal}>Cancel</Button>
            <Button>Confirm</Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
```

### Features

- Escape key closes modal
- Click outside closes modal
- Body scroll locked when open
- Backdrop blur effect
- Optional close button
- Fullscreen mode available

---

## Notification

**Path:** `components/ui/notification/`

Toast-style notifications.

```tsx
<Notification
  type="success"
  title="Saved!"
  message="Your changes were saved."
  onClose={handleDismiss}
/>
```

---

## Pagination

**Path:** `components/ui/pagination/`

Page navigation for lists.

```tsx
<Pagination
  currentPage={1}
  totalPages={10}
  onPageChange={setPage}
/>
```

---

## Popover

**Path:** `components/ui/popover/`

Floating content panels (uses `@floating-ui/react`).

```tsx
<Popover trigger={<Button>Info</Button>}>
  <p>Popover content</p>
</Popover>
```

---

## Progressbar

**Path:** `components/ui/progressbar/`

Progress indicators.

```tsx
<Progressbar value={75} color="success" showLabel />
```

---

## Ribbons

**Path:** `components/ui/ribbons/`

Corner ribbons for cards.

```tsx
<Card>
  <Ribbon color="success">New</Ribbon>
  <CardContent>...</CardContent>
</Card>
```

---

## Spinner

**Path:** `components/ui/spinner/`

Loading indicators.

```tsx
<Spinner size="md" />
<Spinner size="lg" color="brand" />
```

---

## Table

**Path:** `components/ui/table/`

Base table structure.

```tsx
<Table>
  <TableHead>
    <TableRow>
      <TableHeader>Name</TableHeader>
      <TableHeader>Status</TableHeader>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell>John</TableCell>
      <TableCell><Badge color="success">Active</Badge></TableCell>
    </TableRow>
  </TableBody>
</Table>
```

---

## Tabs

**Path:** `components/ui/tabs/`

Tabbed content navigation.

```tsx
<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
</Tabs>
```

---

## Tooltip

**Path:** `components/ui/tooltip/`

Hover information (uses `@floating-ui/react`).

```tsx
<Tooltip content="This is a tooltip">
  <Button>Hover me</Button>
</Tooltip>
```

---

## Videos

**Path:** `components/ui/videos/`

Video player components.

```tsx
<VideoPlayer
  src="/video.mp4"
  poster="/poster.jpg"
  controls
/>
```
