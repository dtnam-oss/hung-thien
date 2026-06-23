---
description: Generate strict, relationship-aware CRUD interface from Database Schema.
---

# Tao Form Input Workflow

This workflow automates the creation of professional Admin Forms and Tables based on your Database constraints.

## Prerequisites
- A valid `schema.prisma` file.
- A running backend project with Prisma.

> **Batch Mode Note**: If this workflow is triggered automatically (e.g., from `/build-admin`), you may process multiple models in sequence. However, you **MUST** still perform the **Step 2: Field Configuration Audit** for each model to ensure the UI matches the user's specific intent.

## Workflow Steps

1.  **Input Collection**
    - Ask: "Which **Model Name** do you want to generate CRUD for?" (e.g., `Product`, `User`).

2.  **Field Configuration Audit (INTERACTIVE)**
    - Read `schema.prisma` for the selected Model.
    - **Identify Ambiguous Fields**:
        - **Long Strings**: "Should `description` be a `Textarea` or `Rich Text Editor`?"
        - **Enums/Status**: "Should `status` be a `Select Dropdown` or `Radio Group`?"
        - **Relations**: "For `categoryId`:
            - Where do I get the data? (Default: `/api/categories`)
            - Which field to display? (Default: `name`)
            - Any filters needed?"
    - **Wait for User Response**: Do not proceed until the User confirms the "Field Mapping Strategy".

3.  **Schema Audit (CRITICAL)**
    - Read `prisma/schema.prisma`.
    - Locate the specified Model.
    - **Check Relations**: Identify every field ending in `Id` (e.g., `categoryId`).
    - **Verify**: Does `categoryId` have a corresponding `@relation` field?
        - **FAIL**: If no relation exists, STOP. Tell user: *"Field `categoryId` exists but has no Relation. Please add `@relation` in Prisma first so I can generate the Dropdown."*
        - **PASS**: Proceed.

3.  **Backend Generation**
    - Create `routes/[model].js` (or similar).
    - **Endpoint 1 (Main)**: CRUD (GET, POST, PUT, DELETE) for the Model.
    - **Endpoint 2 (Relations)**: Check if APIs exist for the *Related Models* (e.g., `GET /api/categories`).
        - If NOT, generate simple "List All" endpoints for them immediately (needed for Dropdowns).

4.  **Frontend Generation**
    - **View Page**: Create `pages/[Model]/List.tsx`.
        - Use **DataTable** pattern.
        - Include Columns for all primitive fields.
        - For ID columns (Foreign Keys), try to display the *Related Name* if available, not just the ID.
    - **Form Page**: Create `pages/[Model]/Form.tsx`.
        - Import `react-hook-form` and `zod`.
        - Generate Zod Schema matching Prisma.
        - **Wiring**: For every Relation, add logic to fetch the list of options on mount.

5.  **Integration Verification (Auto-Test)**
    - Create a temporary test script `tests/verify_[model]_crud.js` (using Puppeteer or simple API call).
    - **Action**:
        1.  Call the "Related Resource" APIs to ensure they return data (for dropdowns).
        2.  Attempt to Create a new item via API/Form.
    - Report success or failure.

## Usage Example

```bash
/tao_form_input
# System asks: Model Name? -> "Product"
```
