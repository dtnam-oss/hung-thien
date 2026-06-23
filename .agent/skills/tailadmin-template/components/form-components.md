# Form Components Reference

> Form inputs, selects, and controls in TailAdmin.

---

## Input Field

**Path:** `components/form/input/InputField.tsx`

Text input with validation states.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `"text" \| "number" \| "email" \| "password" \| "date" \| "time"` | `"text"` | Input type |
| `id` | `string` | - | Element ID |
| `name` | `string` | - | Form field name |
| `placeholder` | `string` | - | Placeholder text |
| `value` | `string \| number` | - | Controlled value |
| `onChange` | `(e) => void` | - | Change handler |
| `disabled` | `boolean` | `false` | Disabled state |
| `success` | `boolean` | `false` | Success styling |
| `error` | `boolean` | `false` | Error styling |
| `hint` | `string` | - | Helper/error text |
| `min` | `string` | - | Min value (number/date) |
| `max` | `string` | - | Max value (number/date) |
| `step` | `number` | - | Step increment |
| `className` | `string` | `""` | Custom classes |

### Usage

```tsx
import Input from "../components/form/input/InputField";

// Basic text input
<Input
  id="name"
  name="name"
  placeholder="Enter your name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

// Email input
<Input type="email" placeholder="Email address" />

// Password input
<Input type="password" placeholder="Password" />

// Number input with constraints
<Input
  type="number"
  min="0"
  max="100"
  step={5}
  placeholder="Quantity"
/>

// Date input
<Input type="date" placeholder="Select date" />

// With error state
<Input
  error
  hint="This field is required"
  placeholder="Username"
/>

// With success state
<Input
  success
  hint="Username is available"
  value="johndoe"
/>

// Disabled
<Input disabled placeholder="Not editable" />
```

### Style States

| State | Border | Focus Ring |
|-------|--------|------------|
| Default | `border-gray-300` | `ring-brand-500/20` |
| Error | `border-error-500` | `ring-error-500/20` |
| Success | `border-success-500` | `ring-success-500/20` |
| Disabled | `border-gray-300 opacity-40` | None |

---

## Select

**Path:** `components/form/Select.tsx`

Dropdown select input.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `options` | `{value: string, label: string}[]` | Required | Select options |
| `placeholder` | `string` | `"Select an option"` | Default text |
| `onChange` | `(value: string) => void` | Required | Selection handler |
| `defaultValue` | `string` | `""` | Initial value |
| `className` | `string` | `""` | Custom classes |

### Usage

```tsx
import Select from "../components/form/Select";

const countryOptions = [
  { value: "us", label: "United States" },
  { value: "uk", label: "United Kingdom" },
  { value: "ca", label: "Canada" },
];

<Select
  options={countryOptions}
  placeholder="Select a country"
  onChange={(value) => setCountry(value)}
  defaultValue="us"
/>
```

---

## MultiSelect

**Path:** `components/form/MultiSelect.tsx`

Multi-selection dropdown with tags.

### Usage

```tsx
import MultiSelect from "../components/form/MultiSelect";

const tagOptions = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "angular", label: "Angular" },
];

<MultiSelect
  options={tagOptions}
  placeholder="Select technologies"
  onChange={(values) => setTags(values)}
  defaultValues={["react"]}
/>
```

---

## DatePicker

**Path:** `components/form/date-picker.tsx`

Date input using Flatpickr.

### Usage

```tsx
import DatePicker from "../components/form/date-picker";

<DatePicker
  id="startDate"
  placeholder="Select start date"
  onChange={(date) => setStartDate(date)}
  defaultValue={new Date()}
/>

// Date range picker
<DatePicker
  mode="range"
  placeholder="Select date range"
  onChange={(range) => setDateRange(range)}
/>
```

### Config Options

Flatpickr supports:
- Single date selection
- Date range selection
- Time picker
- Min/max date constraints
- Disabled dates

---

## Checkbox

**Path:** `components/form/input/Checkbox.tsx`

Toggle checkboxes.

### Usage

```tsx
import Checkbox from "../components/form/input/Checkbox";

// Basic
<Checkbox
  id="terms"
  checked={agreed}
  onChange={(e) => setAgreed(e.target.checked)}
  label="I agree to the terms"
/>

// Without label
<Checkbox
  id="select-row"
  checked={selected}
  onChange={handleSelect}
/>
```

---

## Radio

**Path:** `components/form/input/Radio.tsx`

Radio button groups.

### Usage

```tsx
import Radio from "../components/form/input/Radio";

<div className="space-y-2">
  <Radio
    id="plan-free"
    name="plan"
    value="free"
    checked={plan === "free"}
    onChange={() => setPlan("free")}
    label="Free Plan"
  />
  <Radio
    id="plan-pro"
    name="plan"
    value="pro"
    checked={plan === "pro"}
    onChange={() => setPlan("pro")}
    label="Pro Plan"
  />
</div>
```

---

## Switch

**Path:** `components/form/switch/`

Toggle switches.

### Usage

```tsx
import Switch from "../components/form/switch/Switch";

<Switch
  id="notifications"
  checked={notificationsEnabled}
  onChange={setNotificationsEnabled}
  label="Enable notifications"
/>

// Sizes
<Switch size="sm" />
<Switch size="md" />
```

---

## Textarea

**Path:** `components/form/input/TextArea.tsx`

Multi-line text input.

### Usage

```tsx
import TextArea from "../components/form/input/TextArea";

<TextArea
  id="description"
  name="description"
  placeholder="Enter description..."
  value={description}
  onChange={(e) => setDescription(e.target.value)}
  rows={5}
  error={errors.description}
  hint={errors.description}
/>
```

---

## FileInput

**Path:** `components/form/input/FileInput.tsx`

File upload input.

### Usage

```tsx
import FileInput from "../components/form/input/FileInput";

<FileInput
  id="avatar"
  accept="image/*"
  onChange={(files) => handleUpload(files)}
  hint="PNG, JPG up to 5MB"
/>
```

---

## GroupInput

**Path:** `components/form/group-input/`

Input with prefix/suffix addons.

### Usage

```tsx
import GroupInput from "../components/form/group-input/GroupInput";

// With prefix
<GroupInput
  prefix="$"
  placeholder="0.00"
  type="number"
/>

// With suffix
<GroupInput
  suffix=".00"
  placeholder="Amount"
/>

// With icon prefix
<GroupInput
  prefixIcon={<SearchIcon />}
  placeholder="Search..."
/>
```

---

## Form & Label

**Path:** `components/form/Form.tsx`, `components/form/Label.tsx`

Form wrapper and label components.

### Usage

```tsx
import Form from "../components/form/Form";
import Label from "../components/form/Label";
import Input from "../components/form/input/InputField";

<Form onSubmit={handleSubmit}>
  <div className="space-y-4">
    <div>
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" />
    </div>
    
    <div>
      <Label htmlFor="password">Password</Label>
      <Input id="password" type="password" />
    </div>
    
    <Button type="submit">Submit</Button>
  </div>
</Form>
```

---

## Form Patterns

### Form Layout Example

```tsx
<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
  <div>
    <Label htmlFor="firstName">First Name</Label>
    <Input id="firstName" placeholder="John" />
  </div>
  
  <div>
    <Label htmlFor="lastName">Last Name</Label>
    <Input id="lastName" placeholder="Doe" />
  </div>
  
  <div className="md:col-span-2">
    <Label htmlFor="email">Email</Label>
    <Input id="email" type="email" placeholder="john@example.com" />
  </div>
  
  <div className="md:col-span-2">
    <Label htmlFor="bio">Bio</Label>
    <TextArea id="bio" rows={4} placeholder="Tell us about yourself..." />
  </div>
</div>
```

### Validation Pattern

```tsx
const [errors, setErrors] = useState({});

const validate = () => {
  const newErrors = {};
  if (!email) newErrors.email = "Email is required";
  if (!password) newErrors.password = "Password is required";
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

<Input
  id="email"
  type="email"
  error={!!errors.email}
  hint={errors.email}
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
```
