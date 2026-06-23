---
description: Build a professional Admin Dashboard using the TailAdmin Pro template.
---

# Build Admin Dashboard Workflow

This workflow streamlines the creation of a new Admin Dashboard project using the **TailAdmin React Pro v2.2.2** template.

## Prerequisites

- Node.js installed (v16+)
- npm or yarn

## Workflow Steps

1.  **Project Initialization**
    - Ask the user for the **Project Name** (Required).
    - Ask the user for the **Logo** (Optional - URL or local path).
    - Ask the user for the **Target Directory**.
    - If not provided, suggest a default name based on the project name (e.g., `my-dashboard`).
    - **Plan Integration:** Check if the user provided a **Plan File** (e.g., `PLAN-xxx.md`).

2.  **Plan Analysis (Optional)**
    - If a **Plan File** is provided:
        - Read the plan content using `read_file`.
        - Analyze the "Features" or "Requirements" section.
        - Map plan requirements to TailAdmin components (e.g., "Login" -> `pages/auth.md`, "Product List" -> `pages/ecommerce.md`).
        - Create a specific `implementation_plan.md` based on this analysis.

3.  **Scaffold Template**
    - Copy the full content from `.agent/skills/tailadmin-template/scaffolding/` to the target directory.
    - **Important:** Ensure hidden files (like `.gitignore`) are also copied.
4.  **Customize Branding**
    - If a **Logo** was provided:
        - Replace `public/images/logo/logo.svg` (and `logo-dark.svg`, `logo-icon.svg`) with the user's logo.
        - If the logo is an image (PNG/JPG), ensure it is placed correctly and references in the code are updated if necessary (though replacing the SVG file is preferred if possible, or converting).
    - Update `index.html` title tag to the **Project Name**.
    - Update `package.json` name to the **Project Name** (kebab-case).

5.  **Environment Setup**
    - Create a `.env` file in the project root if one doesn't exist (copy from `.env.example` if available).

6.  **Backend Setup (Optional)**
    - Ask the user if they want to **include a Backend API** (Node/Express/Prisma).
    - If **Yes**:
        - **MANDATORY:** Ask the user for the **PostgreSQL Connection String**.
            - *Validation:* Do not proceed until a valid string is provided (non-empty).
        - **MANDATORY:** Ask the user for the **Google Drive Credentials JSON** content (Service Account Key).
            - *Validation:* Ensure it looks like valid JSON.
        - Create a `backend` directory in the project root.
        - Copy template files using `cp -r .agent/skills/backend-scaffolding/scaffolding/* ./backend/`.
        - **Configuration:**
            - Update `./backend/.env`: Replace `DATABASE_URL` with the connection string.
            - Write the provided Google Drive JSON content to `./backend/google-credentials.json`.
        - Initialize the backend:
            - Run `npm install` inside the `backend` directory.
            - Generate Prisma Client: `npx prisma generate` (inside `backend`).
            - Push Schema to DB: `npx prisma db push` (inside `backend`) to create the mandatory tables.

7.  **Dependency Installation**
    - Run `npm install` (or `yarn`) in the new project directory to install frontend dependencies.

8.  **Core Features Implementation (MANDATORY)**
    - **Step 8.1: Auth Integration**
        - Connect `pages/auth/Signin` (and Signup) to the Backend API.
        - Ensure a successful login redirects the user to the Main Layout (Dashboard).
        - Implement "Login History" tracking on the backend during login.
    - **Step 8.2: Main Navigation Setup**
        - Update the Sidebar configuration (`layout/AppSidebar` or equivalent context).
        - **REQUIRED:** Add navigation links for ALL mandatory system tables:
            - Users (`/users`)
            - Roles (`/roles`)
            - Permissions (`/permissions`)
            - Login History (`/login-history`)
            - Settings (`/settings`)
    - **Step 8.3: File Upload Integration (MANDATORY)**
        - Use the `services/googleDriveService.js` to implement an upload endpoint (`POST /api/upload`).
        - **Integration Test:** Implement the **User Avatar Upload** feature in the User Profile page using this API.
            - Verify that uploaded images appear correctly in the profile.

9.  **Verification**
    - Run `npm run dev` to start the development server.
    - **Test Login:** Manually verify that logging in works and redirects correctly.
    - **Test Navigation:** specific verification that all sidebar links appear and work.

10. **Handover & Workflow Chaining**
    - Provide the user with the localhost URL.
    - List available scripts (`dev`, `build`, `start`, `lint`).
    - **AUTO-SUGGESTION**: "The database is ready with mandatory tables: `User`, `Role`, `Permission`, `LoginHistory`. Would you like to generate the Admin Forms for these tables now?"
    - If **Yes**, trigger the `/tao_form_input` workflow for each table sequentially:
        - `Model: Role`
        - `Model: Permission`
        - `Model: User`

## Usage Example

```bash
/build-admin "My CRM Dashboard"
```

## Standard Development Guidelines

**CRITICAL:** Any UI/UX development triggered by this workflow MUST adhere to the following standards:

### 1. View / List Pages
- **Format:** MUST use **DataTables** (Reference: `Invoices` view in template).
- **Mandatory Features:**
    - **Pagination:** Server-side or client-side depending on data volume.
    - **Search:** Real-time search box.
    - **Filtering:** Advanced column filtering where applicable.
- **Row Actions:**
    - **View Details:** Modal or separate page.
    - **Edit:** Modal or separate page.
    - **Delete:** Confirmation dialog before deletion.
- **Header Actions:**
    - **Add New:** Distinct button to open Create Form.

### 2. Forms (Create / Edit)
- **Completeness:** Forms MUST include inputs for **ALL** entity fields defined in the schema.
    - *Exception:* Auto-generated fields (ID, CreatedAt, UpdatedAt).
- **Validation:** Strict client-side validation for required fields, data types, and formats (email, phone).
- **UX:** Use appropriate input types (DatePickers for dates, Selects for enums, Toggles for booleans).

## Internal Note for Agents

- **Skill:** Use the `tailadmin-template` skill.
- **Source:** `.agent/skills/tailadmin-template/scaffolding/`
- **Action:** `cp -r` (copy recursive)
