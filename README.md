# Vertical Real Estate

A full-stack multi-tenant SaaS platform built with React Router v7, Supabase, and AI capabilities.

## Tech Stack

- **Frontend**: React 19, React Router v7, TailwindCSS v4, Radix UI
- **Backend**: React Router SSR, Supabase (Auth + Database)
- **Database**: PostgreSQL with Drizzle ORM + Row Level Security
- **AI**: Vercel AI SDK with MCP tools
- **State Management**: Zustand, TanStack Query
- **Package Manager**: pnpm (monorepo)

## Project Structure

```
├── api/                         # Kevins magic
│   ├── src
│   │   ├── ...
│   │   ├── ...
│   │   └── ...
│   └── ...
├── db/                          # Database package (@repo/db)
│   ├── src/schema/              # Drizzle schema definitions
│   │   ├── profile.ts           # User profiles
│   │   ├── organization.ts      # Organizations & members
│   │   └── project.ts           # Projects & members
│   └── migrations/              # SQL migrations
│
├── web/                         # Web application (@repo/web)
│   ├── app/
│   │   ├── _shared/             # Shared utilities & components
│   │   │   ├── client/
│   │   │   │   ├── components/  # UI components (shadcn/ui)
│   │   │   │   └── hooks/       # Custom React hooks
│   │   │   └── server/
│   │   │       └── libs/        # Server utilities (Supabase client)
│   │   │
│   │   ├── auth/                # Authentication module
│   │   │   ├── pages/           # Login, Signup pages
│   │   │   └── server/          # Auth actions & middleware
│   │   │
│   │   ├── organization/        # Organization management
│   │   │   ├── pages/           # Org pages (team, settings)
│   │   │   └── server/          # Org API endpoints
│   │   │
│   │   ├── project/             # Project management
│   │   │   ├── pages/           # Project pages
│   │   │   └── server/          # Project API endpoints
│   │   │
│   │   ├── chat/                # AI Chat feature
│   │   │   ├── pages/           # Chat UI
│   │   │   └── server/          # AI agents & tools
│   │   │
│   │   ├── profile/             # User profile & onboarding
│   │   └── routes.ts            # Route definitions
│   │
│   ├── public/                  # Static assets
│   └── Dockerfile               # Production Docker build
│
└── docker-compose.yml           # Local development (optional)
```

## Features

- **Authentication**: Email/password auth via Supabase
- **Multi-tenancy**: Organizations with role-based access (Owner, Admin, Member)
- **Projects**: Nested under organizations with separate member roles
- **AI Chat**: Per-project AI assistant with MCP tool integrations
- **RLS Security**: Row Level Security policies on all database tables

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 9+
- Supabase project (for auth & database)

### Installation

```bash
pnpm install
```

### Environment Variables

Create `.env` files in the root and `web/` directory:

```env
# Supabase
SUPABASE_URL=your-supabase-url
SUPABASE_ANON_KEY=your-anon-key

# Database (for Drizzle)
DATABASE_URL=your-postgres-connection-string

# Vertical AI API (required for chat)
VERTICAL_API_KEY=your-vertical-api-key
VERTICAL_BASE_URL=https://studio-api-staging.verticalstudio.ai/v1

# MCP Omgevingswet (optional - enables Dutch zoning/permits tools)
VERTICAL_MCP_API_KEY=your-mcp-api-key
OMGEVINGSWET_MCP_URL=https://studio-api-staging.verticalstudio.ai/mcp/omgevingswet/mcp
```

> **Note**: Get your API keys from AWS Secrets Manager:
>
> - `VERTICAL_API_KEY`: `studio/auth/api-key`
> - `VERTICAL_MCP_API_KEY`: `studio/auth/mcp`

### Development

```bash
# Start the dev server
pnpm dev

# Run database migrations
pnpm db:migrate

# Open Drizzle Studio
pnpm db:studio
```

### Build

```bash
pnpm build
pnpm start
```

## Available Scripts

| Command            | Description                 |
| ------------------ | --------------------------- |
| `pnpm dev`         | Start development server    |
| `pnpm build`       | Build for production        |
| `pnpm start`       | Run production server       |
| `pnpm db:generate` | Generate Drizzle migrations |
| `pnpm db:migrate`  | Apply migrations            |
| `pnpm db:push`     | Push schema changes         |
| `pnpm db:studio`   | Open Drizzle Studio         |

## Environments & CI

| Environment | Trigger                        | Description          |
| ----------- | ------------------------------ | -------------------- |
| `dev`       | Pull request open/sync         | PR testing           |
| `staging`   | Push to `main`                 | Pre-production       |
| `prod`      | Git tag `v*`                   | Production release   |

### Deployment Flow

1. Open a PR → runs migrations against `dev`
2. Merge to `main` → automatically deploys to `staging`
3. Run workflow dispatch on `main` → creates a semantic release (tag + changelog)
4. Tag creation triggers `prod` deployment

Releases follow [conventional commits](https://www.conventionalcommits.org/) for automatic versioning.

## Data Model

- **Profile**: User profiles linked to Supabase auth
- **Organization**: Multi-tenant workspaces
- **OrganizationMember**: User ↔ Organization with roles (OWNER, ADMIN, MEMBER)
- **Project**: Projects within organizations
- **ProjectMember**: User ↔ Project with roles (OWNER, ADMIN, MEMBER, VIEWER)
