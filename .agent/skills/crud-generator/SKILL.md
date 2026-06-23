---
name: crud-generator
description: Rules for generating strict, type-safe CRUD forms from Prisma Schema models.
allowed-tools: Read, Write, Edit, Grep
---

# CRUD Generator Patterns

> **Principle**: The Database Schema is the source of truth, but **User Preference** overrides default inference.

---

## 0. User Override Priority

Before generating code, you must check if the user specified any overrides during the "Field Configuration Audit":

- **Input Type Override**: If user says "Radio" for an Enum, generate `<RadioGroup>` instead of `<Select>`.
- **Data Source Override**: If user provides a custom API endpoint (e.g., `/api/active-users`), use that in the `useQuery` / `useEffect` hook instead of the default generic endpoint.
- **Rich Text**: If user requests "Editor" for a String, use the project's standard Rich Text component.

---

## 1. Type Mapping Rules (Strict Defaults)

When generating forms, map Prisma types to UI components as follows (unless overridden):

| Prisma Type | UI Component | Input Type | Validation (Zod) |
|-------------|--------------|------------|------------------|
| `String` | `<Input />` | `text` | `z.string()` |
| `String` (Long) | `<Textarea />` | - | `z.string()` |
| `Int` | `<Input />` | `number` | `z.number().int()` |
| `Float`/`Decimal`| `<Input />` | `number` | `z.number()` |
| `Boolean` | `<Switch />` or `<Checkbox />` | - | `z.boolean()` |
| `DateTime` | `<DatePicker />` | - | `z.date()` |
| `Json` | `<CodeEditor />` or `<Textarea />` | - | `z.any()` |
| `Enum` | `<Select />` (Hardcoded Options) | - | `z.enum([...])` |

---

## 2. Relationship Mapping Rules (CRITICAL)

**Detection**:
If a field is a Foreign Key (e.g., `roleId` has a corresponding `role` relation field), you **MUST NOT** use a simple Input.

**Action**:
1.  **Component**: Use `<Select />` or `<Combobox />` (for search).
2.  **Data Source**: You **MUST** generate a `useQuery` or `useEffect` hook to fetch the related data list (e.g., `GET /api/roles`).
3.  **Binding**:
    - Value: `role.id`
    - Label: `role.name` (or `title`, `email` - smart guess).

**Example**:
```tsx
// ❌ WRONG: Input for roleId
<input name="roleId" type="number" />

// ✅ CORRECT: Select fetching Roles
<Select name="roleId" options={roles.map(r => ({label: r.name, value: r.id}))} />
```

---

## 3. Validation Logic

- **Required**: If Prisma field is NOT nullable (`String`), Zod must have `.min(1, "Required")`.
- **Optional**: If Prisma field IS nullable (`String?`), Zod must have `.optional()`.
- **Email**: If field name contains "email", add `.email()`.
- **Unique**: Handle "Unique constraint failed" errors from backend gracefully in the UI.

---

## 4. Code Generation Checklist

Before writing the Form file, ask:
1. [ ] Have I identified all Relations?
2. [ ] Do I have an API endpoint to fetch those relations?
3. [ ] Does the Zod schema match the Prisma schema requirements exactly?
4. [ ] Is the submit handler typed correctly?
