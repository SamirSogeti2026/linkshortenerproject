# Agent Instructions

This document serves as the central reference for LLM agents working on the Link Shortener project. For detailed information, refer to the specific instruction files in the `/docs` directory.

## Quick Reference

- **Project Type**: Next.js 16 + TypeScript + Drizzle ORM
- **Database**: Neon (serverless PostgreSQL)
- **Authentication**: Clerk
- **UI Framework**: Tailwind CSS + shadcn/ui
- **Package Manager**: npm
- **Node Version**: Latest LTS

## Documentation Structure

**CRITICAL**: All agent instructions are organized in the `/docs` directory. It is **incredibly important to ALWAYS read the relevant individual instruction files within `/docs` BEFORE generating any code**. This ensures consistency with project standards and prevents rework.

Refer to the appropriate `.md` file for your task:

## Essential Commands

```bash
# Development
npm run dev          # Start development server on http://localhost:3000

# Building & Deployment
npm run build        # Create production build
npm start            # Run production server

# Code Quality
npm run lint         # Run ESLint

# Database
npx drizzle-kit generate  # Generate migrations
npx drizzle-kit migrate   # Run migrations
```

## Key Technologies

- **Next.js**: App Router for file-based routing
- **TypeScript**: Strict typing for all code
- **Drizzle ORM**: Type-safe database operations
- **Clerk**: User authentication and management
- **Tailwind CSS**: Utility-first CSS with PostCSS v4
- **shadcn/ui**: Accessible React components

## Before Starting

1. Review [PROJECT_OVERVIEW.md](/docs/PROJECT_OVERVIEW.md) to understand the project goals
2. Check [CODING_STANDARDS.md](/docs/CODING_STANDARDS.md) for code style expectations
3. Consult [ARCHITECTURE.md](/docs/ARCHITECTURE.md) to understand how components fit together
4. Reference specific guides based on your task (API, UI, Database, etc.)

## Important Notes

- All TypeScript files must maintain strict type safety (`strict: true` in tsconfig.json)
- Use path aliases with `@/` prefix for imports (configured in tsconfig.json)
- Follow Tailwind CSS utility conventions for styling
- All async operations should use proper error handling
- Protected routes require Clerk authentication
- Database changes must include migrations
- **CRITICAL**: `middleware.ts` is **DEPRECATED** in this project's Next.js version. Use `proxy.js` instead for request routing and middleware logic

## Environment Setup

Required environment variables (should be configured in `.env.local`):
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `DATABASE_URL` (Neon PostgreSQL connection string)

## Getting Help

When working on specific features:

- **User features**: See [AUTHENTICATION.md](/docs/AUTHENTICATION.md)
- **UI development**: See [UI_COMPONENTS.md](/docs/UI_COMPONENTS.md)


---

*Last Updated: February 13, 2026*
