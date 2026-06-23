---
name: backend-scaffolding
description: Generates a Node.js/Express/Prisma backend with PostgreSQL support.
allowed-tools: Read, Write, Edit, Bash
---

# Backend Scaffolding Skill

This skill provides a template for creating a robust backend service using:
- **Node.js** & **Express**
- **Prisma ORM**
- **PostgreSQL** Database

## Usage

To scaffold a backend in a target directory:

```bash
# Copy template files
cp -r .agent/skills/backend-scaffolding/scaffolding/* /path/to/target/backend/
```

## Structure

The scaffolding includes:
- `package.json`: Dependencies (Express, Prisma, Dotenv, Cors)
- `server.js`: Basic server setup with health check
- `prisma/schema.prisma`: Initial database schema
- `.env.example`: Environment variable template

## Post-Installation Steps

After scaffolding, the user (or agent) must:
1.  Run `npm install` in the backend directory.
2.  Update `.env` with the actual `DATABASE_URL`.
3.  Run `npx prisma generate` and `npx prisma db push` (or migrate).
