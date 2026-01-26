# Replit.md - Click Tracker Application

## Overview

This is a full-stack click tracking application built with React frontend and Express backend. Users can click numbered buttons (1-4) and the application records each click with a timestamp in a PostgreSQL database. The interface displays click counts per button and a chronological activity history for the current day. The UI is in Portuguese (Brazilian).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack Query (React Query) for server state with 2-second auto-refresh polling
- **Styling**: Tailwind CSS with custom design system using CSS variables
- **UI Components**: shadcn/ui component library (New York style) with Radix UI primitives
- **Animations**: Framer Motion for button interactions and list animations
- **Build Tool**: Vite with path aliases (@/, @shared/, @assets/)

### Backend Architecture
- **Framework**: Express 5 on Node.js with TypeScript
- **API Style**: REST endpoints defined in shared route contracts (`shared/routes.ts`)
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Validation**: Zod schemas with drizzle-zod for type-safe request/response handling
- **Build**: esbuild bundles server code, Vite builds client

### Data Storage
- **Database**: PostgreSQL via node-postgres (pg) connection pool
- **Schema**: Single `clicks` table with id, buttonId (text), and clickedAt (timestamp)
- **Migrations**: Drizzle Kit with `db:push` command for schema sync

### Project Structure
```
client/           # React frontend
  src/
    components/   # UI components including shadcn/ui
    hooks/        # Custom React hooks (use-clicks, use-toast)
    pages/        # Route pages (Home, not-found)
    lib/          # Utilities (queryClient, utils)
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route handlers
  storage.ts      # Database access layer
  db.ts           # Database connection
shared/           # Shared code between client/server
  schema.ts       # Drizzle database schema
  routes.ts       # API route contracts with Zod validation
```

### API Design Pattern
Routes are defined as typed contracts in `shared/routes.ts` with:
- HTTP method and path
- Zod input schema for validation
- Zod response schemas per status code

This enables type-safe API calls on the client and automatic validation on the server.

### Development vs Production
- **Development**: Vite dev server with HMR, tsx for TypeScript execution
- **Production**: Vite builds static assets to `dist/public`, esbuild bundles server to `dist/index.cjs`

## External Dependencies

### Database
- **PostgreSQL**: Required via `DATABASE_URL` environment variable
- **connect-pg-simple**: Session store support (available but not currently used for sessions)

### Core Libraries
- **drizzle-orm + drizzle-kit**: Database ORM and migration tooling
- **@tanstack/react-query**: Server state management with caching
- **zod**: Runtime type validation for API contracts
- **date-fns**: Date formatting (Portuguese locale support)
- **framer-motion**: Animation library for UI interactions

### UI Framework
- **Radix UI**: Accessible component primitives (dialogs, tooltips, toasts, etc.)
- **class-variance-authority**: Component variant styling
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal**: Error overlay in development
- **@replit/vite-plugin-cartographer**: Development tooling
- **@replit/vite-plugin-dev-banner**: Development banner