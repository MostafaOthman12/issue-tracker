# 🐛 Issue Tracker

[![CI](https://github.com/MostafaOthman12/issue-tracker/actions/workflows/ci.yml/badge.svg)](https://github.com/MostafaOthman12/issue-tracker/actions/workflows/ci.yml)

A full-stack issue tracking application built with **Next.js 16**, **React 19**, **Prisma 7**, and **Radix UI Themes**. Create, browse, filter, sort, assign, and manage issues with Markdown support, Google OAuth authentication, automated Jest tests, and CI/CD.

---

## ✨ Features

- **Dashboard** — Live status summary cards, a Recharts bar chart, and the 5 most recent issues with assignee avatars
- **Issue Management** — Create, view, edit, and delete issues with full Markdown authoring and rendering
- **Status Tracking** — `Open`, `In Progress`, and `Closed` color-coded badges throughout the UI
- **Assignee Support** — Assign or unassign registered users via a cached React Query dropdown with optimistic rollback
- **Filtering & Sorting** — Filter by status; sort by title, status, or creation date (`asc` / `desc`)
- **Pagination** — Server-side pagination (10 issues per page) preserving active filters
- **Google OAuth** — Sign-in via NextAuth.js v5 (`Auth.js`) with Prisma database adapter
- **Responsive UI** — Mobile-friendly sticky navbar with collapsible drawer and Radix UI violet/slate theme
- **Observability & Analytics** — Error monitoring with Sentry and traffic insights via Vercel Web Analytics
- **Automated Testing & CI** — Component and validation test suites with Jest 30 + React Testing Library, verified on every push/PR via GitHub Actions

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| UI Runtime | [React 19](https://react.dev/) + TypeScript 5 |
| Database | MySQL / MariaDB / [TiDB Cloud Serverless](https://www.pingcap.com/tidb-cloud-serverless/) |
| ORM | [Prisma 7](https://www.prisma.io/) (`@prisma/adapter-mariadb` driver adapter with auto-TLS) |
| Auth | [NextAuth.js v5](https://authjs.dev/) — Google OAuth provider |
| UI Library | [Radix UI Themes](https://www.radix-ui.com/themes) |
| Styling | Tailwind CSS v4 + custom Markdown prose styles |
| Charts | [Recharts](https://recharts.org/) |
| Forms & Validation | React Hook Form + Zod v4 |
| Markdown | SimpleMDE (`react-simplemde-editor`) + `react-markdown` |
| Client Data Fetching | TanStack React Query v5 |
| Notifications | `react-hot-toast` |
| Monitoring & Analytics | `@sentry/nextjs` + `@vercel/analytics` |
| Testing & CI | Jest 30 + React Testing Library + GitHub Actions |

---

## 📁 Project Structure

```text
issue-tracker/
├── .github/
│   └── workflows/
│       └── ci.yml                 # GitHub Actions CI pipeline (install, prisma generate, jest)
├── __tests__/
│   └── components/                # Jest + React Testing Library test suites
│       ├── AssigneeSelect.test.tsx
│       ├── IssueActions.test.tsx
│       ├── IssueForm.test.tsx
│       ├── IssueStatusBadge.test.tsx
│       └── Pagination.test.tsx
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/    # NextAuth route handlers
│   │   ├── issues/
│   │   │   ├── route.tsx          # GET (paginated, filterable) + POST /api/issues
│   │   │   ├── latest/route.tsx   # GET /api/issues/latest (top 5 with assignee)
│   │   │   └── [id]/route.tsx     # GET, PATCH, DELETE /api/issues/:id
│   │   └── users/route.tsx        # GET /api/users (sorted alphabetically for assignee select)
│   ├── components/
│   │   ├── AssigneeSelect.tsx     # User assignee dropdown (client, React Query)
│   │   ├── IssueChart.tsx         # Bar chart by status (client, Recharts)
│   │   ├── IssueForm.tsx          # Shared create/edit form (client, RHF + Zod)
│   │   ├── IssuesStatuesFilter.tsx# Status filter dropdown (client)
│   │   ├── IssusSummary.tsx       # Status count cards (server)
│   │   ├── LatestIssues.tsx       # Latest 5 issues card (server)
│   │   ├── Pagination.tsx         # Prev/next pagination (client)
│   │   ├── issueStatusBadge.tsx   # Colored status badge
│   │   ├── links.tsx              # Radix + Next.js link wrapper
│   │   └── ReactQuery.tsx         # TanStack Query provider
│   ├── db/prisma.ts               # Prisma client singleton (MariaDB adapter + TLS support)
│   ├── generated/prisma/          # Generated Prisma Client output
│   ├── issues/
│   │   ├── [id]/
│   │   │   ├── edit/              # Edit issue page
│   │   │   ├── DeleteIssueButton.tsx
│   │   │   ├── EditIssueButton.tsx
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx           # Issue detail page
│   │   ├── new/                   # Create issue page
│   │   ├── loading.tsx            # Issues list skeleton
│   │   └── page.tsx               # Paginated, sortable issues list
│   ├── NavBar.tsx                 # Sticky responsive navbar
│   ├── globals.css                # Tailwind + prose styles
│   ├── layout.tsx                 # Root layout (Radix Theme, SessionProvider, ReactQuery)
│   └── page.tsx                   # Dashboard home page
├── prisma/
│   ├── migrations/                # SQL migration history
│   ├── schema.prisma              # Prisma data models
│   └── seed.ts                    # Idempotent database seed script (4 users, 20 issues)
├── auth.ts                        # NextAuth configuration
├── proxy.ts                       # Next.js 16 auth proxy
├── prisma.config.ts               # Prisma 7 CLI & seed configuration
├── jest.config.mjs                # Next.js SWC Jest configuration
└── jest.setup.ts                  # Testing Library matchers & jsdom polyfills
```

---

## 🗄 Database Schema

| Model | Description |
|---|---|
| `Issue` | `id`, `title`, `description`, `status` (`OPEN` / `IN_PROGRESS` / `CLOSED`), optional `assignedToUser` |
| `User` | Registered user; can authenticate via OAuth and be assigned to issues |
| `Account` | Linked OAuth provider accounts (NextAuth) |
| `Session` | User sessions (NextAuth) |
| `VerificationToken` | Verification tokens (NextAuth) |
| `Authenticator` | Optional WebAuthn credentials |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 20 (tested on Node 22 / 24)
- **MySQL**, **MariaDB**, or **TiDB Cloud Serverless**
- **Google Cloud OAuth 2.0** Client ID & Secret

### 1. Clone the repository

```bash
git clone https://github.com/MostafaOthman12/issue-tracker.git
cd issue-tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
# Prisma CLI connection URL (migrations & introspection)
# For TiDB Cloud / TLS, append ?sslaccept=strict
DATABASE_URL="mysql://root:your-password@localhost:3306/issueTracker"

# Runtime connection fields used by @prisma/adapter-mariadb (app/db/prisma.ts)
# TLS is enabled automatically for non-local hosts or port 4000 (override with DB_SSL="true"|"false")
DB_HOST="localhost"
DB_PORT="3306"
DB_USER="root"
DB_PASSWORD="your-password"
DB_NAME="issueTracker"

# App & NextAuth (Auth.js v5)
NEXT_PUBLIC_APP_URL="http://localhost:3000"
AUTH_SECRET="your-random-secret"
AUTH_GOOGLE_ID="your-google-client-id"
AUTH_GOOGLE_SECRET="your-google-client-secret"
```

### 4. Run database migrations & seed sample data

```bash
npx prisma migrate dev
npx prisma db seed
```

### 5. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

---

## 🧪 Testing & CI

Run the Jest + React Testing Library test suites locally:

```bash
npm test              # Run all test suites once
npm run test:watch    # Run Jest in interactive watch mode
npm run test:coverage # Generate V8 test coverage report
```

GitHub Actions ([.github/workflows/ci.yml](.github/workflows/ci.yml)) automatically runs `npm ci`, `npx prisma generate`, and `npm test` on Node 22 for every push to `main` and every Pull Request.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Generate Prisma Client and build for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run all Jest unit and component tests |
| `npm run test:watch` | Run Jest in watch mode |
| `npm run test:coverage` | Run Jest with V8 code coverage |
| `npx prisma migrate dev` | Apply pending database migrations and sync schema |
| `npx prisma db seed` | Seed sample users and issues (idempotent) |
| `npx prisma generate` | Regenerate the Prisma Client into `app/generated/prisma` |
| `npx prisma studio` | Open Prisma Studio visual database browser |

---

## 🔌 API Reference

### `GET /api/issues`

Returns a paginated, filterable, sortable list of issues.

| Query Param | Type | Default | Description |
|---|---|---|---|
| `status` | `OPEN \| IN_PROGRESS \| CLOSED` | — | Filter by status |
| `sort` | `title \| description \| status \| createdAt` | `createdAt` | Sort field |
| `order` | `asc \| desc` | `desc` | Sort direction |
| `page` | `number` | `1` | Page number (10 per page) |

**Response:**
```json
{ "issues": [...], "issueCount": 20 }
```

### `POST /api/issues`

Create a new issue.

```json
{ "title": "string (1–255 chars)", "description": "string (Markdown)" }
```

**Response:** `201 Created` with the created issue.

### `GET /api/issues/:id`

Fetch a single issue by ID.

### `PATCH /api/issues/:id`

Partially update an issue (`title`, `description`, `status`, or `assignedToUserId`).

```json
{
  "title": "Updated title",
  "description": "Updated Markdown description",
  "status": "IN_PROGRESS",
  "assignedToUserId": "cuid-or-null"
}
```

### `DELETE /api/issues/:id`

Delete an issue by ID (`204 No Content`).

### `GET /api/issues/latest`

Returns the 5 most recent issues including their `assignedToUser`.

### `GET /api/issues/summary`

Returns issue counts grouped by status:

```json
{ "open": 9, "inProgress": 5, "closed": 6 }
```

### `GET /api/users`

Returns all registered users sorted alphabetically by `name` (used by the assignee dropdown).

---

## 🔐 Authentication

Powered by **NextAuth.js v5** with the **Google OAuth** provider. Sessions use JWT strategy while user profiles and OAuth accounts are persisted via `@auth/prisma-adapter`.

| Route | Description |
|---|---|
| `/api/auth/signin` | Google sign-in page |
| `/api/auth/signout` | Sign-out confirmation |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Run `npm test` to verify all tests pass
4. Commit your changes: `git commit -m "feat: your change"`
5. Push to the branch: `git push origin feat/your-feature`
6. Open a Pull Request
